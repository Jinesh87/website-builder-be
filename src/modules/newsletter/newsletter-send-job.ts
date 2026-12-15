/**
 * One newsletter being sent by this server. It goes out a turn at a time, so several newsletters can
 * take turns, and progress is saved after every email so a restart carries on where it stopped.
 */
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { NewsletterCampaignStatus, NewsletterSender, NewsletterSubscriberStatus, type NewsletterCampaign } from "../../generated/prisma/client.js";
import { deliverNewsletter, loadNewsletterSite, type NewsletterSite } from "./newsletter-delivery.js";

/** Resend allows 2 requests a second by default: one email at a time per sending account, this far apart. */
export const PACE_MS = 600;
/** This many failures in a row means the account itself is failing (bad key, sending off): stop instead of burning the list. */
const MAX_FAILURES_IN_A_ROW = 5;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function reason(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).slice(0, 300);
}

/** Newsletters in the same lane share one sending account and its speed limit. */
export function laneOf(campaign: Pick<NewsletterCampaign, "sender" | "clientId">): string {
  return campaign.sender === NewsletterSender.OWN_ACCOUNT ? `own:${campaign.clientId}` : "platform";
}

/** "more" when emails are left for a later turn, "done" when the newsletter has finished (sent or stopped). */
export type TurnResult = "more" | "done";

type Reader = { id: string; email: string; token: string };

export class NewsletterSendJob {
  private cursor: string | null;
  private failuresInARow = 0;

  private constructor(
    readonly campaign: NewsletterCampaign,
    private readonly site: NewsletterSite,
  ) {
    this.cursor = campaign.cursor;
  }

  static async load(campaign: NewsletterCampaign): Promise<NewsletterSendJob> {
    return new NewsletterSendJob(campaign, await loadNewsletterSite(campaign.websiteId));
  }

  get id(): string {
    return this.campaign.id;
  }

  get lane(): string {
    return laneOf(this.campaign);
  }

  /** Sends up to `size` emails, one every PACE_MS. Stops early (returning "more") once `stopped()` says so. */
  async turn(size: number, stopped: () => boolean): Promise<TurnResult> {
    const { campaign } = this;
    const client = await prisma.client.findUnique({ where: { id: campaign.clientId }, select: { newsletterFeatureEnabled: true } });
    if (!client?.newsletterFeatureEnabled) {
      await this.finish(NewsletterCampaignStatus.FAILED, "Newsletters were turned off for this account before sending finished.");
      return "done";
    }
    // Only people subscribed before sending started: they're the list the quota was checked against.
    const readers = await prisma.newsletterSubscriber.findMany({
      where: {
        websiteId: campaign.websiteId,
        status: NewsletterSubscriberStatus.SUBSCRIBED,
        subscribedAt: { lte: campaign.startedAt ?? new Date() },
        ...(this.cursor ? { id: { gt: this.cursor } } : {}),
      },
      orderBy: { id: "asc" },
      take: size,
      select: { id: true, email: true, token: true },
    });
    if (readers.length === 0) {
      await this.finish(NewsletterCampaignStatus.SENT, null);
      return "done";
    }
    for (const reader of readers) {
      if (stopped()) return "more";
      const error = await this.sendOne(reader);
      this.cursor = reader.id;
      this.failuresInARow = error ? this.failuresInARow + 1 : 0;
      await prisma.newsletterCampaign.update({
        where: { id: campaign.id },
        data: { cursor: this.cursor, ...(error ? { failedCount: { increment: 1 }, lastError: error } : { sentCount: { increment: 1 } }) },
      });
      if (this.failuresInARow >= MAX_FAILURES_IN_A_ROW) {
        await this.finish(NewsletterCampaignStatus.FAILED, `Sending stopped after repeated failures: ${error}`);
        return "done";
      }
      await sleep(PACE_MS);
    }
    return "more";
  }

  /** The error message, or null when it was sent. */
  private async sendOne(reader: Reader): Promise<string | null> {
    try {
      await deliverNewsletter(this.site, this.campaign.sender!, reader.email, this.campaign, reader.token);
      return null;
    } catch (error) {
      logger.warn({ err: error, campaignId: this.campaign.id, subscriberId: reader.id }, "Newsletter email failed");
      return reason(error);
    }
  }

  private async finish(status: NewsletterCampaignStatus, lastError: string | null): Promise<void> {
    const row = await prisma.newsletterCampaign.update({
      where: { id: this.campaign.id },
      data: { status, finishedAt: new Date(), lockedUntil: null, ...(lastError ? { lastError } : {}) },
    });
    logger.info({ campaignId: row.id, status, sent: row.sentCount, failed: row.failedCount }, "Newsletter sending finished");
  }
}
