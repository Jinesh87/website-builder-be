/** Newsletters the website owner writes, tests and sends to their subscribers. */
import { AppError } from "../../common/errors/AppError.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import {
  NewsletterCampaignStatus,
  NewsletterSender,
  NewsletterSubscriberStatus,
  type NewsletterCampaign,
} from "../../generated/prisma/client.js";
import { clientEmailService } from "../email/services/client-email.service.js";
import { deliverNewsletter, loadNewsletterSite } from "./newsletter-delivery.js";
import { newsletterQuota } from "./newsletter-quota.js";
import { newsletterSendWorker } from "./newsletter-send.worker.js";
import type { CampaignContent, CampaignView } from "./newsletter.types.js";

const LIST_LIMIT = 100;
const NOT_FOUND = () => new AppError(404, "Newsletter not found", "NEWSLETTER_NOT_FOUND");

function toView(row: NewsletterCampaign): CampaignView {
  return {
    id: row.id,
    subject: row.subject,
    heading: row.heading,
    body: row.body,
    imageUrl: row.imageUrl,
    buttonLabel: row.buttonLabel,
    buttonUrl: row.buttonUrl,
    status: row.status,
    sender: row.sender,
    recipientCount: row.recipientCount,
    sentCount: row.sentCount,
    failedCount: row.failedCount,
    lastError: row.lastError,
    startedAt: row.startedAt?.toISOString() ?? null,
    finishedAt: row.finishedAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function optional(value: string | null | undefined): string | null {
  return value?.trim() ? value.trim() : null;
}

function contentData(input: CampaignContent) {
  return {
    subject: input.subject.trim(),
    heading: optional(input.heading),
    body: input.body.trim(),
    imageUrl: optional(input.imageUrl),
    buttonLabel: optional(input.buttonLabel),
    buttonUrl: optional(input.buttonUrl),
  };
}

function plural(count: number, word: string): string {
  return `${count.toLocaleString("en-IN")} ${word}${count === 1 ? "" : "s"}`;
}

export class NewsletterCampaignsService {
  async list(websiteId: string): Promise<CampaignView[]> {
    const rows = await prisma.newsletterCampaign.findMany({ where: { websiteId }, orderBy: { createdAt: "desc" }, take: LIST_LIMIT });
    return rows.map(toView);
  }

  async get(websiteId: string, id: string): Promise<CampaignView> {
    return toView(await this.findOrThrow(websiteId, id));
  }

  async create(websiteId: string, clientId: string, input: CampaignContent, actorId: string): Promise<CampaignView> {
    const row = await prisma.newsletterCampaign.create({ data: { websiteId, clientId, createdById: actorId, ...contentData(input) } });
    return toView(row);
  }

  async update(websiteId: string, id: string, input: CampaignContent): Promise<CampaignView> {
    const existing = await this.findOrThrow(websiteId, id);
    if (existing.status !== NewsletterCampaignStatus.DRAFT) {
      throw new AppError(409, "This newsletter was already sent, so it can't be changed. Make a copy instead.", "NEWSLETTER_NOT_DRAFT");
    }
    return toView(await prisma.newsletterCampaign.update({ where: { id }, data: contentData(input) }));
  }

  async remove(websiteId: string, id: string): Promise<void> {
    const existing = await this.findOrThrow(websiteId, id);
    if (existing.status === NewsletterCampaignStatus.SENDING) {
      throw new AppError(409, "This newsletter is being sent right now. Wait until it finishes.", "NEWSLETTER_SENDING");
    }
    await prisma.newsletterCampaign.delete({ where: { id } });
  }

  /** Sends the newsletter to the owner only, so they can see it in their inbox. Never counts toward the quota. */
  async sendTest(websiteId: string, id: string, to: string): Promise<void> {
    const campaign = await this.findOrThrow(websiteId, id);
    const site = await loadNewsletterSite(websiteId);
    const sender = (await clientEmailService.hasOwnAccount(site.clientId)) ? NewsletterSender.OWN_ACCOUNT : NewsletterSender.PLATFORM;
    await deliverNewsletter(site, sender, to, { ...campaign, subject: `[Test] ${campaign.subject}` }, null);
  }

  /**
   * Starts sending to every subscriber. Through the platform's account, the whole list must fit in
   * what's left of this month's quota; through the client's own account there's no limit.
   */
  async send(websiteId: string, id: string, actorId: string): Promise<CampaignView> {
    const started = await prisma.$transaction(async (tx) => {
      // One send decision per website at a time, so two sends can't both fit in the same remaining quota.
      await tx.$queryRaw`SELECT id FROM websites WHERE id = ${websiteId}::uuid FOR UPDATE`;
      const campaign = await tx.newsletterCampaign.findFirst({ where: { id, websiteId } });
      if (!campaign) throw NOT_FOUND();
      if (campaign.status !== NewsletterCampaignStatus.DRAFT) {
        throw new AppError(409, "This newsletter was already sent.", "NEWSLETTER_NOT_DRAFT");
      }
      const now = new Date();
      const recipients = await tx.newsletterSubscriber.count({
        where: { websiteId, status: NewsletterSubscriberStatus.SUBSCRIBED, subscribedAt: { lte: now } },
      });
      if (recipients === 0) {
        throw new AppError(400, "There are no subscribers to send to yet.", "NEWSLETTER_NO_SUBSCRIBERS");
      }
      const quota = await newsletterQuota(websiteId, campaign.clientId, tx, now);
      const sender = quota.ownAccount ? NewsletterSender.OWN_ACCOUNT : NewsletterSender.PLATFORM;
      if (sender === NewsletterSender.PLATFORM && quota.remaining !== null && recipients > quota.remaining) {
        const left =
          quota.monthlyLimit === 0
            ? "Your hosting plan doesn't include newsletter emails"
            : `Your plan has ${plural(quota.remaining, "email")} left this month`;
        throw new AppError(
          402,
          `${left}, and this newsletter needs ${plural(recipients, "email")}. Connect your own Resend or Brevo account in Account settings to send without a limit, or upgrade your plan.`,
          "NEWSLETTER_QUOTA_EXCEEDED",
        );
      }
      return tx.newsletterCampaign.update({
        where: { id },
        data: {
          status: NewsletterCampaignStatus.SENDING,
          sender,
          recipientCount: recipients,
          sentCount: 0,
          failedCount: 0,
          cursor: null,
          lockedUntil: null,
          lastError: null,
          startedAt: now,
          finishedAt: null,
        },
      });
    });
    logger.info({ websiteId, campaignId: id, actorId, recipients: started.recipientCount, sender: started.sender }, "Newsletter sending started");
    newsletterSendWorker.kick();
    return toView(started);
  }

  /** A new draft with the same content, e.g. to send an updated version. */
  async duplicate(websiteId: string, id: string, actorId: string): Promise<CampaignView> {
    const source = await this.findOrThrow(websiteId, id);
    return this.create(websiteId, source.clientId, { ...source, subject: `Copy of ${source.subject}`.slice(0, 200) }, actorId);
  }

  private async findOrThrow(websiteId: string, id: string): Promise<NewsletterCampaign> {
    const row = await prisma.newsletterCampaign.findFirst({ where: { id, websiteId } });
    if (!row) throw NOT_FOUND();
    return row;
  }
}

export const newsletterCampaignsService = new NewsletterCampaignsService();
