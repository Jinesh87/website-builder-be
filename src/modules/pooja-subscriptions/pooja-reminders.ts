/**
 * Monthly poojas paid month by month: a few days before each pooja day the devotee gets an email with a
 * Razorpay payment link (or, when the temple takes no online payments, a note to pay at the counter).
 * Links are then checked until paid. Each month is reminded once.
 */
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { escapeHtml } from "../email/templates/email.templates.js";
import { emailService } from "../email/services/email.service.js";
import { notificationService } from "../notifications/services/notification.service.js";
import { shopRazorpayAuth } from "../shop/services/shop-razorpay-auth.js";
import { createPayLink, fetchPayLink } from "./pooja-pay-link.js";
import { dayLabel, indiaToday, inr, poojaSite, type PoojaSite } from "./pooja-site.js";

const DAY_MS = 86_400_000;
export const REMIND_DAYS_BEFORE = 5;

type DueMonth = Awaited<ReturnType<typeof dueMonths>>[number];

function dueMonths(now: Date) {
  const today = indiaToday(now);
  return prisma.poojaSubscriptionMonth.findMany({
    where: {
      paid: false,
      remindedAt: null,
      poojaOn: { gte: today, lte: new Date(today.getTime() + REMIND_DAYS_BEFORE * DAY_MS) },
      subscription: { status: "ACTIVE", payMonthly: true },
    },
    include: { subscription: true },
    orderBy: { poojaOn: "asc" },
    take: 100,
  });
}

function reminderEmail(site: PoojaSite, month: DueMonth, link: string | null) {
  const sub = month.subscription;
  const when = dayLabel(month.poojaOn);
  const what = `${sub.productName} (${sub.star})`;
  const unit = sub.every === "YEAR" ? "year" : "month";
  const pay = link ? `Pay ${inr(month.amountPaise)} online: ${link}` : `Please pay ${inr(month.amountPaise)} at the temple counter before the day.`;
  const lines = [`Hi ${sub.buyerName},`, `Your ${unit}ly ${what} is on ${when} (${unit} ${month.monthIndex + 1} of ${sub.months}).`, sub.details, pay];
  const p = (html: string) => `<p style="margin:0 0 14px;line-height:1.55;">${html}</p>`;
  const button = link
    ? p(`<a href="${escapeHtml(link)}" style="display:inline-block;background:#8a1c1c;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;">Pay ${escapeHtml(inr(month.amountPaise))}</a>`)
    : p(escapeHtml(pay));
  const html = `<div style="font-family:Arial,sans-serif;color:#1f2430;max-width:560px;margin:0 auto;padding:24px;">
<p style="margin:0 0 18px;font-weight:bold;font-size:16px;">${escapeHtml(site.name)}</p>
<h1 style="margin:0 0 16px;font-size:20px;">Your ${unit}ly offering is coming up</h1>
${p(escapeHtml(lines[0]))}${p(escapeHtml(lines[1]))}
<p style="margin:0 0 14px;padding:12px 14px;background:#f8f3ea;border-radius:8px;">${escapeHtml(sub.details)}</p>
${button}</div>`;
  return { subject: `${sub.productName} on ${when} – ${site.name}`, html, text: lines.join("\n\n") };
}

async function remind(month: DueMonth, site: PoojaSite): Promise<void> {
  const sub = month.subscription;
  let link = month.paymentLinkUrl;
  const auth = link ? null : await shopRazorpayAuth(sub.websiteId).catch(() => null);
  let linkId = month.paymentLinkId;
  if (auth) {
    try {
      const made = await createPayLink(auth, {
        amountPaise: month.amountPaise,
        description: `${sub.productName} (${sub.star}) on ${dayLabel(month.poojaOn)}, ${sub.every === "YEAR" ? "year" : "month"} ${month.monthIndex + 1} of ${sub.months}`,
        name: sub.buyerName, email: sub.buyerEmail, phone: sub.buyerPhone,
        callbackUrl: site.baseUrl,
        notes: { websiteId: sub.websiteId, poojaMonthId: month.id, order: String(sub.orderNumber) },
      });
      link = made.short_url;
      linkId = made.id;
    } catch (error) {
      logger.warn({ err: error, websiteId: sub.websiteId }, "Monthly pooja payment link not made");
    }
  }
  if (sub.buyerEmail) {
    await emailService
      .sendRendered({ to: sub.buyerEmail, ...reminderEmail(site, month, link) })
      .catch((error: unknown) => logger.warn({ err: error, websiteId: sub.websiteId }, "Monthly pooja reminder not sent"));
  }
  await prisma.poojaSubscriptionMonth.update({
    where: { id: month.id },
    data: { remindedAt: new Date(), paymentLinkId: linkId, paymentLinkUrl: link },
  });
}

export async function sendPoojaReminders(now = new Date()): Promise<number> {
  const months = await dueMonths(now);
  const sites = new Map<string, PoojaSite | null>();
  for (const month of months) {
    const websiteId = month.subscription.websiteId;
    if (!sites.has(websiteId)) sites.set(websiteId, await poojaSite(websiteId));
    const site = sites.get(websiteId);
    if (site) await remind(month, site);
  }
  return months.length;
}

/** Marks months paid once their payment link is paid, and tells the temple. */
export async function checkPoojaPayLinks(now = new Date()): Promise<number> {
  const since = new Date(indiaToday(now).getTime() - 30 * DAY_MS);
  const open = await prisma.poojaSubscriptionMonth.findMany({
    where: { paid: false, paymentLinkId: { not: null }, poojaOn: { gte: since }, subscription: { status: "ACTIVE" } },
    include: { subscription: true },
    take: 200,
  });
  let paid = 0;
  for (const month of open) {
    const auth = await shopRazorpayAuth(month.subscription.websiteId).catch(() => null);
    if (!auth || !month.paymentLinkId) continue;
    const link = await fetchPayLink(auth, month.paymentLinkId).catch(() => null);
    if (link?.status !== "paid") continue;
    await prisma.poojaSubscriptionMonth.update({ where: { id: month.id }, data: { paid: true, paidVia: "LINK", paidAt: new Date() } });
    paid += 1;
    const site = await poojaSite(month.subscription.websiteId);
    if (site) {
      void notificationService
        .notifyClient(site.clientId, {
          kind: "pooja_month_paid",
          title: month.subscription.every === "YEAR" ? "Yearly offering paid" : "Monthly offering paid",
          body: `${month.subscription.buyerName} · ${month.subscription.productName} (${month.subscription.star}) · ${dayLabel(month.poojaOn)} · ${inr(month.amountPaise)}`,
          link: `/shop?section=orders`,
        })
        .catch(() => undefined);
    }
  }
  return paid;
}
