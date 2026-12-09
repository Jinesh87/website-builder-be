/**
 * Sends newsletters in the background, one email at a time at a pace email providers accept.
 * Progress is saved after every email, so a restart carries on where it stopped. A lease
 * (`lockedUntil`) keeps two servers from sending the same newsletter.
 */
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { NewsletterCampaignStatus, NewsletterSubscriberStatus, type NewsletterCampaign } from "../../generated/prisma/client.js";
import { deliverNewsletter, loadNewsletterSite, type NewsletterSite } from "./newsletter-delivery.js";

const POLL_MS = 60 * 1000;
const LEASE_MS = 2 * 60 * 1000;
const BATCH = 25;
/** Resend allows 2 requests a second by default. */
const PACE_MS = 600;
/** This many failures in a row means the account itself is failing (bad key, sending off): stop instead of burning the list. */
const MAX_FAILURES_IN_A_ROW = 5;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function reason(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).slice(0, 300);
}

class NewsletterSendWorker {
  private timer: NodeJS.Timeout | null = null;
  private running = false;
  private again = false;
  private stopped = true;

  start(): void {
    if (this.timer) return;
    this.stopped = false;
    this.timer = setInterval(() => this.kick(), POLL_MS);
    this.timer.unref();
    this.kick();
  }

  stop(): void {
    this.stopped = true;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  /** Look for newsletters to send now (called when one is started). */
  kick(): void {
    if (this.running) {
      this.again = true;
      return;
    }
    this.running = true;
    void this.drain().finally(() => {
      this.running = false;
      if (this.again && !this.stopped) {
        this.again = false;
        this.kick();
      }
    });
  }

  private async drain(): Promise<void> {
    try {
      for (let campaign = await this.claimNext(); campaign && !this.stopped; campaign = await this.claimNext()) {
        await this.sendCampaign(campaign);
      }
    } catch (error) {
      logger.error({ err: error }, "Newsletter sending stopped unexpectedly");
    }
  }

  /** A sending newsletter no other server holds, leased to this one. */
  private async claimNext(): Promise<NewsletterCampaign | null> {
    const now = new Date();
    const free = { status: NewsletterCampaignStatus.SENDING, OR: [{ lockedUntil: null }, { lockedUntil: { lt: now } }] };
    const candidate = await prisma.newsletterCampaign.findFirst({ where: free, orderBy: { startedAt: "asc" } });
    if (!candidate) return null;
    const { count } = await prisma.newsletterCampaign.updateMany({
      where: { id: candidate.id, ...free },
      data: { lockedUntil: new Date(now.getTime() + LEASE_MS) },
    });
    return count === 1 ? candidate : this.claimNext();
  }

  private async sendCampaign(campaign: NewsletterCampaign): Promise<void> {
    const site = await loadNewsletterSite(campaign.websiteId);
    let cursor = campaign.cursor;
    let failuresInARow = 0;

    while (!this.stopped) {
      const client = await prisma.client.findUnique({ where: { id: campaign.clientId }, select: { newsletterFeatureEnabled: true } });
      if (!client?.newsletterFeatureEnabled) {
        await this.finish(campaign.id, NewsletterCampaignStatus.FAILED, "Newsletters were turned off for this account before sending finished.");
        return;
      }
      // Only people subscribed before sending started: they're the list the quota was checked against.
      const readers = await prisma.newsletterSubscriber.findMany({
        where: {
          websiteId: campaign.websiteId,
          status: NewsletterSubscriberStatus.SUBSCRIBED,
          subscribedAt: { lte: campaign.startedAt ?? new Date() },
          ...(cursor ? { id: { gt: cursor } } : {}),
        },
        orderBy: { id: "asc" },
        take: BATCH,
        select: { id: true, email: true, token: true },
      });
      if (readers.length === 0) {
        await this.finish(campaign.id, NewsletterCampaignStatus.SENT, null);
        return;
      }
      await prisma.newsletterCampaign.update({ where: { id: campaign.id }, data: { lockedUntil: new Date(Date.now() + LEASE_MS) } });

      for (const reader of readers) {
        if (this.stopped) return;
        const error = await this.sendOne(site, campaign, reader);
        cursor = reader.id;
        failuresInARow = error ? failuresInARow + 1 : 0;
        await prisma.newsletterCampaign.update({
          where: { id: campaign.id },
          data: { cursor, ...(error ? { failedCount: { increment: 1 }, lastError: error } : { sentCount: { increment: 1 } }) },
        });
        if (failuresInARow >= MAX_FAILURES_IN_A_ROW) {
          await this.finish(campaign.id, NewsletterCampaignStatus.FAILED, `Sending stopped after repeated failures: ${error}`);
          return;
        }
        await sleep(PACE_MS);
      }
    }
  }

  /** The error message, or null when it was sent. */
  private async sendOne(site: NewsletterSite, campaign: NewsletterCampaign, reader: { id: string; email: string; token: string }): Promise<string | null> {
    try {
      await deliverNewsletter(site, campaign.sender!, reader.email, campaign, reader.token);
      return null;
    } catch (error) {
      logger.warn({ err: error, campaignId: campaign.id, subscriberId: reader.id }, "Newsletter email failed");
      return reason(error);
    }
  }

  private async finish(id: string, status: NewsletterCampaignStatus, lastError: string | null): Promise<void> {
    const row = await prisma.newsletterCampaign.update({
      where: { id },
      data: { status, finishedAt: new Date(), lockedUntil: null, ...(lastError ? { lastError } : {}) },
    });
    logger.info({ campaignId: id, status, sent: row.sentCount, failed: row.failedCount }, "Newsletter sending finished");
  }
}

export const newsletterSendWorker = new NewsletterSendWorker();
