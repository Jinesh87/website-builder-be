/**
 * Emails for website enquiries: the notice to the website's inbox, and the owner's reply to the visitor.
 * Both go through the client's own email account when they have one switched on, otherwise the platform's.
 */
import { AppError } from "../../common/errors/AppError.js";
import { prisma } from "../../config/prisma.js";
import { clientEmailService } from "../email/services/client-email.service.js";
import { emailService } from "../email/services/email.service.js";
import { enquiryReplyEmail } from "../email/templates/email.templates.js";
import type { WebsiteEnquiryField } from "./website-enquiry.types.js";

export type EnquirySite = { id: string; clientId: string; name: string; businessName: string | null; contactEmail: string | null };

export const enquirySiteSelect = { id: true, clientId: true, name: true, businessName: true, contactEmail: true } as const;

export function siteName(site: EnquirySite): string {
  return site.businessName?.trim() || site.name;
}

/** Where the website's enquiries are emailed: its contact email, else the client account's first user. */
export async function websiteInbox(site: EnquirySite): Promise<string | null> {
  const contact = site.contactEmail?.trim();
  if (contact) return contact;
  const user = await prisma.user.findFirst({
    where: { clientId: site.clientId },
    orderBy: { createdAt: "asc" },
    select: { email: true },
  });
  return user?.email ?? null;
}

/** Throws when the email could not be sent; the caller records why. */
export async function emailOwner(
  site: EnquirySite,
  lead: { senderName: string; senderEmail?: string; senderPhone?: string; message: string; fields: WebsiteEnquiryField[] },
): Promise<void> {
  const to = await websiteInbox(site);
  if (!to) {
    throw new AppError(422, "This website has no contact email. Add one in the website settings.", "EMAIL_NOT_CONFIGURED");
  }
  const withSite = { to, siteName: siteName(site), ...lead };
  const sentByClient = await clientEmailService.sendWebsiteLead(site.clientId, withSite);
  if (!sentByClient) await emailService.sendContactFormLead(withSite);
}

/** The owner's reply. The visitor's answer goes to the website's inbox. */
export async function emailReply(
  site: EnquirySite,
  reply: { to: string; subject: string; message: string; customerName: string; originalMessage: string; submittedAt: Date },
): Promise<void> {
  const replyTo = (await websiteInbox(site)) ?? undefined;
  const email = enquiryReplyEmail({ brand: siteName(site), ...reply });
  const sentByClient = await clientEmailService.sendRendered(site.clientId, { to: reply.to, replyTo, email });
  if (!sentByClient) await emailService.sendRendered({ to: reply.to, ...email, replyTo });
}
