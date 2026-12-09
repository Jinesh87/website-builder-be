/**
 * How many newsletter emails a website may still send this month through the platform's email account.
 * The limit comes from the website's active hosting package; sending through the client's own
 * Resend/Brevo account is free and never counted. Months run on India time.
 */
import { prisma } from "../../config/prisma.js";
import { HostingStatus, NewsletterCampaignStatus, NewsletterSender, type Prisma } from "../../generated/prisma/client.js";
import { clientEmailService } from "../email/services/client-email.service.js";
import type { NewsletterQuota } from "./newsletter.types.js";

type Db = Prisma.TransactionClient | typeof prisma;

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** Start and end of the current calendar month in India. */
export function monthWindow(now = new Date()): { start: Date; end: Date } {
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  const year = ist.getUTCFullYear();
  const month = ist.getUTCMonth();
  return {
    start: new Date(Date.UTC(year, month, 1) - IST_OFFSET_MS),
    end: new Date(Date.UTC(year, month + 1, 1) - IST_OFFSET_MS),
  };
}

/** The website's monthly platform allowance: null = unlimited, 0 = none (no active plan, or a plan without newsletters). */
async function planLimit(websiteId: string, db: Db): Promise<{ limit: number | null; planName: string | null }> {
  const plan = await db.hostingSubscription.findUnique({
    where: { websiteId },
    select: { status: true, package: { select: { name: true, newsletterEmailsPerMonth: true } } },
  });
  const active = plan && (plan.status === HostingStatus.ACTIVE || plan.status === HostingStatus.GRACE);
  if (!active || !plan.package) return { limit: 0, planName: null };
  return { limit: plan.package.newsletterEmailsPerMonth, planName: plan.package.name };
}

/** Platform emails used this month: a newsletter still sending holds its whole list; a finished one, what it sent. */
export async function usedThisMonth(websiteId: string, db: Db = prisma, now = new Date()): Promise<number> {
  const { start } = monthWindow(now);
  const where = { websiteId, sender: NewsletterSender.PLATFORM, startedAt: { gte: start } };
  const [sending, finished] = await Promise.all([
    db.newsletterCampaign.aggregate({ where: { ...where, status: NewsletterCampaignStatus.SENDING }, _sum: { recipientCount: true } }),
    db.newsletterCampaign.aggregate({
      where: { ...where, status: { in: [NewsletterCampaignStatus.SENT, NewsletterCampaignStatus.FAILED] } },
      _sum: { sentCount: true },
    }),
  ]);
  return (sending._sum.recipientCount ?? 0) + (finished._sum.sentCount ?? 0);
}

export async function newsletterQuota(websiteId: string, clientId: string, db: Db = prisma, now = new Date()): Promise<NewsletterQuota> {
  const [ownAccount, plan, used] = await Promise.all([
    clientEmailService.hasOwnAccount(clientId),
    planLimit(websiteId, db),
    usedThisMonth(websiteId, db, now),
  ]);
  return {
    ownAccount,
    monthlyLimit: plan.limit,
    usedThisMonth: used,
    remaining: plan.limit === null ? null : Math.max(0, plan.limit - used),
    planName: plan.planName,
    resetsAt: monthWindow(now).end.toISOString(),
  };
}
