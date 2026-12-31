/**
 * Emails about tickets, and the owner's bell notifications. Sending never fails the request: the ticket
 * or reply is saved even if email is down.
 */
import { UserRole, UserStatus } from "../../../common/constants/roles.js";
import { env } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { emailService } from "../../email/services/email.service.js";
import { escapeHtml } from "../../email/templates/email.templates.js";
import { notificationService } from "../../notifications/services/notification.service.js";
import { websiteLiveInfo } from "../../websites/services/live-base-url.js";
import { SUPPORT_PORTAL_PATH } from "../utils/support-live-site.js";

export type TicketMailInfo = {
  id: string;
  websiteId: string;
  clientId: string;
  reference: string;
  subject: string;
  customerName: string;
  customerEmail: string;
  assigneeId: string | null;
};

type CustomerKind = "received" | "reply" | "resolved";

const CUSTOMER_COPY: Record<CustomerKind, { subject: string; heading: string; body: string }> = {
  received: {
    subject: "We received your ticket {ref} – {site}",
    heading: "We received your ticket",
    body: "Thanks for contacting {site}. Your ticket {ref} is with our team and we'll reply as soon as we can.",
  },
  reply: {
    subject: "New reply on your ticket {ref} – {site}",
    heading: "You have a new reply",
    body: "{site} replied to your ticket {ref}.",
  },
  resolved: {
    subject: "Your ticket {ref} is resolved – {site}",
    heading: "Your ticket is resolved",
    body: "{site} marked your ticket {ref} as resolved. If you still need help, just reply on the ticket and it opens again.",
  },
};

function quote(text: string): string {
  const short = text.length > 1200 ? `${text.slice(0, 1200)}…` : text;
  return `<div style="margin:0 0 16px;padding:12px 14px;background:#f3f5f9;border-radius:8px;white-space:pre-wrap;line-height:1.5;">${escapeHtml(short)}</div>`;
}

/** To the visitor. `message` is the reply text shown in the email (for "reply"). */
export function emailCustomer(kind: CustomerKind, ticket: TicketMailInfo, message?: string): void {
  void (async () => {
    const site = await websiteLiveInfo(ticket.websiteId);
    const fill = (text: string) => text.replaceAll("{site}", site.name).replaceAll("{ref}", ticket.reference);
    const copy = CUSTOMER_COPY[kind];
    const link = `${site.baseUrl}${SUPPORT_PORTAL_PATH}`;
    const p = (text: string) => `<p style="margin:0 0 14px;line-height:1.55;">${text}</p>`;
    const html = `<div style="font-family:Arial,sans-serif;color:#1f2430;max-width:560px;margin:0 auto;padding:24px;">
<p style="margin:0 0 18px;font-weight:bold;font-size:16px;">${escapeHtml(site.name)}</p>
<h1 style="margin:0 0 16px;font-size:20px;">${escapeHtml(copy.heading)}</h1>
${p(escapeHtml(`Hi ${ticket.customerName || "there"},`))}${p(escapeHtml(fill(copy.body)))}
${p(`<b>${escapeHtml(ticket.reference)}</b> · ${escapeHtml(ticket.subject)}`)}${message ? quote(message) : ""}
${p(`<a href="${escapeHtml(link)}" style="display:inline-block;background:#2447c7;color:#fff;text-decoration:none;padding:10px 18px;border-radius:6px;font-weight:bold;">View your ticket</a>`)}
<p style="margin:0;color:#7a8090;font-size:13px;line-height:1.5;">Sign in with ${escapeHtml(ticket.customerEmail)} to see all your tickets and reply. We'll email you a one-time code; there's no password.</p>
</div>`;
    const text = [
      `Hi ${ticket.customerName || "there"},`,
      fill(copy.body),
      `${ticket.reference} · ${ticket.subject}`,
      message ?? "",
      `View your ticket: ${link}`,
      `Sign in with ${ticket.customerEmail} to see your tickets and reply (we'll email you a one-time code).`,
    ]
      .filter(Boolean)
      .join("\n\n");
    await emailService.sendRendered({ to: ticket.customerEmail, subject: fill(copy.subject), html, text, fromName: site.name });
  })().catch((error: unknown) => logger.warn({ err: error, ticketId: ticket.id, kind }, "Ticket email to customer not sent"));
}

type CompanyEvent = "new" | "customer_reply" | "assigned";

/** Owner plus staff who see every ticket; skips disabled logins and the person who caused the event. */
async function companyRecipients(ticket: TicketMailInfo, event: CompanyEvent, exceptUserId?: string) {
  const assigneeOnly = event === "assigned" || (event === "customer_reply" && ticket.assigneeId !== null);
  if (assigneeOnly && !ticket.assigneeId) return [];
  const rows = await prisma.user.findMany({
    where: assigneeOnly
      ? {
          id: ticket.assigneeId!,
          clientId: ticket.clientId,
          status: UserStatus.ACTIVE,
          // Not to staff who lost access to tickets since it was assigned.
          NOT: { role: UserRole.STAFF, staffMember: { NOT: { permissions: { has: "support.tickets" } } } },
        }
      : {
          clientId: ticket.clientId,
          status: UserStatus.ACTIVE,
          OR: [{ role: { in: [UserRole.CLIENT] } }, { role: UserRole.STAFF, staffMember: { ticketAccess: "ALL", permissions: { has: "support.tickets" } } }],
        },
    select: { id: true, email: true, fullName: true },
  });
  return rows.filter((row) => row.email && row.id !== exceptUserId) as { id: string; email: string; fullName: string }[];
}

const COMPANY_COPY: Record<CompanyEvent, { subject: string; heading: string; line: string }> = {
  new: { subject: "New ticket {ref}: {subject}", heading: "New support ticket", line: "{name} raised a ticket on {site}." },
  customer_reply: { subject: "Customer replied on {ref}: {subject}", heading: "The customer replied", line: "{name} replied on their ticket on {site}." },
  assigned: { subject: "Ticket {ref} assigned to you", heading: "A ticket was assigned to you", line: "Ticket from {name} on {site} is now yours." },
};

/** To the owner and staff (and a bell notification for the owner on new tickets and customer replies). */
export function notifyCompany(event: CompanyEvent, ticket: TicketMailInfo, options: { message?: string; exceptUserId?: string } = {}): void {
  void (async () => {
    const site = await websiteLiveInfo(ticket.websiteId);
    const fill = (text: string) =>
      text
        .replaceAll("{ref}", ticket.reference)
        .replaceAll("{subject}", ticket.subject)
        .replaceAll("{name}", ticket.customerName)
        .replaceAll("{site}", site.name);
    const copy = COMPANY_COPY[event];
    const link = `${env.FRONTEND_URL}/tickets?ticket=${ticket.id}`;
    if (event !== "assigned") {
      await notificationService
        .notifyClient(ticket.clientId, { kind: `support_${event}`, title: fill(copy.heading), body: fill(`{ref} · {subject}`), link: `/tickets?ticket=${ticket.id}` })
        .catch((error: unknown) => logger.warn({ err: error, ticketId: ticket.id }, "Ticket bell notification not saved"));
    }
    const short = options.message && options.message.length > 500 ? `${options.message.slice(0, 500)}…` : options.message;
    for (const person of await companyRecipients(ticket, event, options.exceptUserId)) {
      await emailService
        .sendHostingNotice({
          to: person.email,
          fullName: person.fullName,
          subject: fill(copy.subject),
          heading: fill(copy.heading),
          lines: [fill(copy.line), `${ticket.reference} · ${ticket.subject}`, ...(short ? [short] : [])],
          actionLabel: "Open the ticket",
          actionLink: link,
        })
        .catch((error: unknown) => logger.warn({ err: error, ticketId: ticket.id, to: person.id }, "Ticket email to company not sent"));
    }
  })().catch((error: unknown) => logger.warn({ err: error, ticketId: ticket.id, event }, "Ticket company notice failed"));
}
