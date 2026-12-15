/**
 * Newsletters set to go out later. The owner picks a date and time; the send worker calls `startDue`
 * every minute and starts each one whose time has come, through the same quota check as "Send now".
 */
import { AppError } from "../../common/errors/AppError.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { NewsletterCampaignStatus, NewsletterSubscriberStatus } from "../../generated/prisma/client.js";
import { newsletterCampaignsService } from "./newsletter-campaigns.service.js";
import { newsletterQuota } from "./newsletter-quota.js";
import type { CampaignView } from "./newsletter.types.js";

const MIN_LEAD_MS = 60 * 1000;
const MAX_AHEAD_MS = 365 * 24 * 60 * 60 * 1000;
const DUE_BATCH = 20;

function reason(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).slice(0, 300);
}

export class NewsletterScheduleService {
  /** Sets (or moves) the time a draft or scheduled newsletter goes out. */
  async schedule(websiteId: string, id: string, sendAt: Date): Promise<CampaignView> {
    const campaign = await newsletterCampaignsService.findOrThrow(websiteId, id);
    if (campaign.status !== NewsletterCampaignStatus.DRAFT && campaign.status !== NewsletterCampaignStatus.SCHEDULED) {
      throw new AppError(409, "This newsletter was already sent.", "NEWSLETTER_NOT_DRAFT");
    }
    const now = Date.now();
    if (sendAt.getTime() < now + MIN_LEAD_MS) {
      throw new AppError(400, "Pick a time at least a minute from now, or use Send now.", "NEWSLETTER_SCHEDULE_PAST");
    }
    if (sendAt.getTime() > now + MAX_AHEAD_MS) {
      throw new AppError(400, "Newsletters can be scheduled up to a year ahead.", "NEWSLETTER_SCHEDULE_TOO_FAR");
    }
    const subscribers = await prisma.newsletterSubscriber.count({ where: { websiteId, status: NewsletterSubscriberStatus.SUBSCRIBED } });
    if (subscribers === 0) {
      throw new AppError(400, "There are no subscribers to send to yet.", "NEWSLETTER_NO_SUBSCRIBERS");
    }
    await this.warnIfOverQuota(websiteId, campaign.clientId, subscribers, sendAt);

    const row = await prisma.newsletterCampaign.update({
      where: { id },
      data: { status: NewsletterCampaignStatus.SCHEDULED, scheduledAt: sendAt, lastError: null },
    });
    logger.info({ websiteId, campaignId: id, sendAt: sendAt.toISOString() }, "Newsletter scheduled");
    return newsletterCampaignsService.get(websiteId, row.id);
  }

  /** Back to a draft; nothing is sent. */
  async unschedule(websiteId: string, id: string): Promise<CampaignView> {
    const { count } = await prisma.newsletterCampaign.updateMany({
      where: { id, websiteId, status: NewsletterCampaignStatus.SCHEDULED },
      data: { status: NewsletterCampaignStatus.DRAFT, scheduledAt: null },
    });
    if (count === 0) {
      const current = await newsletterCampaignsService.findOrThrow(websiteId, id);
      if (current.status === NewsletterCampaignStatus.DRAFT) return newsletterCampaignsService.get(websiteId, id);
      throw new AppError(409, "This newsletter isn't scheduled any more: it has already started sending.", "NEWSLETTER_NOT_SCHEDULED");
    }
    return newsletterCampaignsService.get(websiteId, id);
  }

  /**
   * Starts every scheduled newsletter whose time has come. Returns how many started. One that can't
   * start (quota used up, newsletters switched off) is marked Stopped with the reason, never retried in a loop.
   */
  async startDue(now = new Date()): Promise<number> {
    const due = await prisma.newsletterCampaign.findMany({
      where: { status: NewsletterCampaignStatus.SCHEDULED, scheduledAt: { lte: now } },
      orderBy: { scheduledAt: "asc" },
      take: DUE_BATCH,
      select: { id: true, websiteId: true, website: { select: { client: { select: { newsletterFeatureEnabled: true } } } } },
    });
    let started = 0;
    for (const item of due) {
      try {
        if (!item.website.client.newsletterFeatureEnabled) {
          throw new AppError(403, "Newsletters were turned off for this account before the scheduled time.", "NEWSLETTER_OFF");
        }
        await newsletterCampaignsService.start(item.websiteId, item.id, [NewsletterCampaignStatus.SCHEDULED]);
        started += 1;
        logger.info({ campaignId: item.id, websiteId: item.websiteId }, "Scheduled newsletter started");
      } catch (error) {
        // Another server started it, or the owner sent or unscheduled it in the meantime: nothing to do.
        if (error instanceof AppError && error.code === "NEWSLETTER_NOT_DRAFT") continue;
        await prisma.newsletterCampaign.updateMany({
          where: { id: item.id, status: NewsletterCampaignStatus.SCHEDULED },
          data: { status: NewsletterCampaignStatus.FAILED, lastError: `Couldn't send at the scheduled time: ${reason(error)}`, finishedAt: new Date() },
        });
        logger.warn({ err: error, campaignId: item.id }, "Scheduled newsletter couldn't start");
      }
    }
    return started;
  }

  /**
   * When the send time is still in this quota month, refuse now rather than fail at that time. A later month
   * has a fresh allowance, so it's checked when it goes out.
   */
  private async warnIfOverQuota(websiteId: string, clientId: string, subscribers: number, sendAt: Date): Promise<void> {
    const quota = await newsletterQuota(websiteId, clientId);
    if (quota.ownAccount || quota.remaining === null) return;
    if (sendAt.getTime() >= new Date(quota.resetsAt).getTime()) return;
    if (subscribers <= quota.remaining) return;
    throw new AppError(
      402,
      quota.monthlyLimit === 0
        ? "Your hosting plan doesn't include newsletter emails. Connect your own Resend or Brevo account in Account settings to send for free."
        : `Your plan has ${quota.remaining.toLocaleString("en-IN")} emails left this month and this newsletter needs ${subscribers.toLocaleString("en-IN")}. Schedule it for after ${new Date(quota.resetsAt).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}, connect your own email account, or upgrade your plan.`,
      "NEWSLETTER_QUOTA_EXCEEDED",
    );
  }
}

export const newsletterScheduleService = new NewsletterScheduleService();
