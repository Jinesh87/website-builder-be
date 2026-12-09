/**
 * Visitors joining a website's newsletter: sign up on the site → subscribed at once → "You're subscribed" email.
 * Every email carries an unsubscribe link that works without logging in.
 */
import { AppError } from "../../common/errors/AppError.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { NewsletterSubscriberStatus, Prisma, type NewsletterSubscriber } from "../../generated/prisma/client.js";
import { clientEmailService } from "../email/services/client-email.service.js";
import { emailService } from "../email/services/email.service.js";
import { notificationService } from "../notifications/services/notification.service.js";
import { websiteInbox } from "../website-enquiries/website-enquiry-mail.js";
import { welcomeEmail } from "./newsletter-emails.js";
import { newToken, siteHomeUrl, siteUrlSelect, unsubscribeHeaders, unsubscribeUrl } from "./newsletter-links.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SUBSCRIBE_MESSAGES = {
  subscribed: "Thank you for subscribing! We've sent you a welcome email.",
  alreadySubscribed: "You're already subscribed. Thank you!",
  /** The feature is off for this website: nothing is saved, as before newsletters existed. */
  featureOff: "Thank you for subscribing!",
} as const;

const siteSelect = {
  id: true,
  clientId: true,
  name: true,
  businessName: true,
  contactEmail: true,
  ...siteUrlSelect,
  client: { select: { newsletterFeatureEnabled: true } },
} as const;

type Site = Prisma.WebsiteGetPayload<{ select: typeof siteSelect }>;

export type SubscriptionPageInfo = { siteName: string; siteUrl: string };

export function siteNameOf(site: { name: string; businessName: string | null }): string {
  return site.businessName?.trim() || site.name;
}

function pageInfo(site: Site): SubscriptionPageInfo {
  return { siteName: siteNameOf(site), siteUrl: siteHomeUrl(site) };
}

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 255 && EMAIL.test(email) ? email : null;
}

function clip(value: unknown, max: number): string | null {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : null;
}

/** Through the client's own email account when switched on, else the platform's, named after the website. */
async function sendWelcome(site: Site, subscriber: NewsletterSubscriber): Promise<void> {
  const siteName = siteNameOf(site);
  const email = welcomeEmail({ siteName, siteUrl: siteHomeUrl(site), unsubscribeUrl: unsubscribeUrl(subscriber.token) });
  const headers = unsubscribeHeaders(subscriber.token);
  const replyTo = (await websiteInbox(site)) ?? undefined;
  const sentByClient = await clientEmailService.sendRendered(site.clientId, { to: subscriber.email, replyTo, email, headers });
  if (!sentByClient) await emailService.sendRendered({ to: subscriber.email, ...email, replyTo, fromName: siteName, headers });
}

function isUniqueClash(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

export class NewsletterSubscribeService {
  /**
   * A visitor's signup from one of the website's newsletter boxes: subscribed straight away, then welcomed by
   * email. A failed welcome email doesn't undo the signup. Returns the message to show them.
   */
  async subscribe(websiteId: string, input: { email: string; source?: unknown; pagePath?: unknown }): Promise<string> {
    const site = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: siteSelect });
    if (!site.client.newsletterFeatureEnabled) return SUBSCRIBE_MESSAGES.featureOff;

    const email = normalizeEmail(input.email);
    if (!email) throw new AppError(400, "Please enter a valid email address.", "VALIDATION_ERROR");

    const subscriber = await this.claim(site, email, clip(input.source, 40), clip(input.pagePath, 300));
    if (!subscriber) return SUBSCRIBE_MESSAGES.alreadySubscribed;
    logger.info({ websiteId, subscriberId: subscriber.id }, "Newsletter subscribed");

    await notificationService
      .notifyClient(site.clientId, {
        kind: "newsletter_subscriber",
        title: "New newsletter subscriber",
        body: `${email} subscribed to ${siteNameOf(site)}.`,
        link: `/newsletter?website=${site.id}`,
      })
      .catch((error: unknown) => logger.warn({ err: error }, "Newsletter subscriber notification failed"));

    try {
      await sendWelcome(site, subscriber);
    } catch (error) {
      await prisma.newsletterSubscriber.update({ where: { id: subscriber.id }, data: { welcomeSentAt: null } });
      logger.warn({ err: error, websiteId, subscriberId: subscriber.id }, "Newsletter welcome email failed");
      return SUBSCRIBE_MESSAGES.featureOff;
    }
    return SUBSCRIBE_MESSAGES.subscribed;
  }

  /** Who the unsubscribe page is for, without changing anything (link scanners only open pages). */
  async lookup(token: string): Promise<(SubscriptionPageInfo & { email: string; subscribed: boolean }) | null> {
    const subscriber = await prisma.newsletterSubscriber.findUnique({ where: { token }, include: { website: { select: siteSelect } } });
    if (!subscriber) return null;
    return { ...pageInfo(subscriber.website), email: subscriber.email, subscribed: subscriber.status !== NewsletterSubscriberStatus.UNSUBSCRIBED };
  }

  async unsubscribe(token: string): Promise<SubscriptionPageInfo | null> {
    const subscriber = await prisma.newsletterSubscriber.findUnique({ where: { token }, include: { website: { select: siteSelect } } });
    if (!subscriber) return null;
    if (subscriber.status !== NewsletterSubscriberStatus.UNSUBSCRIBED) {
      await prisma.newsletterSubscriber.update({
        where: { id: subscriber.id },
        data: { status: NewsletterSubscriberStatus.UNSUBSCRIBED, unsubscribedAt: new Date() },
      });
      logger.info({ websiteId: subscriber.websiteId, subscriberId: subscriber.id }, "Newsletter unsubscribed");
    }
    return pageInfo(subscriber.website);
  }

  /**
   * Subscribes the email: a new row, or an unsubscribed one switched back on. Returns it only when this request
   * did that, so two quick clicks send one welcome email; null when they were already subscribed.
   */
  private async claim(site: Site, email: string, source: string | null, pagePath: string | null): Promise<NewsletterSubscriber | null> {
    const existing = await prisma.newsletterSubscriber.findUnique({ where: { websiteId_email: { websiteId: site.id, email } } });
    const now = new Date();
    if (existing) {
      if (existing.status === NewsletterSubscriberStatus.SUBSCRIBED) return null;
      const { count } = await prisma.newsletterSubscriber.updateMany({
        where: { id: existing.id, status: { not: NewsletterSubscriberStatus.SUBSCRIBED } },
        data: { status: NewsletterSubscriberStatus.SUBSCRIBED, subscribedAt: now, unsubscribedAt: null, welcomeSentAt: now, source, pagePath },
      });
      return count === 1 ? existing : null;
    }
    try {
      return await prisma.newsletterSubscriber.create({
        data: { websiteId: site.id, clientId: site.clientId, email, token: newToken(), source, pagePath, subscribedAt: now, welcomeSentAt: now },
      });
    } catch (error) {
      // The same email arrived twice at once; the other request subscribed them.
      if (isUniqueClash(error)) return null;
      throw error;
    }
  }
}

export const newsletterSubscribeService = new NewsletterSubscribeService();
