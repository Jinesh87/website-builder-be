import { AppError } from "../../../common/errors/AppError.js";
import { emailService } from "../../email/services/email.service.js";
import type { AccountsWebsite } from "./accounts-access.js";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const sellerName = (website: AccountsWebsite) =>
  website.businessName?.trim() || website.client.businessName.trim() || website.name;

/** Emails an invoice or quotation as a PDF, from the business. Returns the address used. */
export async function emailDocument(
  website: AccountsWebsite,
  document: { to: string | null; saved: string | null; subject: string; lines: string[]; pdf: () => Promise<{ content: Buffer; filename: string }> },
): Promise<string> {
  const to = document.to?.trim().toLowerCase() || document.saved;
  if (!to) throw new AppError(400, "Enter the customer's email address.", "EMAIL_REQUIRED");
  const pdf = await document.pdf();
  await emailService.sendRendered({
    to,
    subject: document.subject,
    html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#1a1d23;">${document.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}</div>`,
    text: document.lines.join("\n\n"),
    attachments: [{ filename: pdf.filename, content: pdf.content }],
    fromName: sellerName(website),
    ...(website.contactEmail ? { replyTo: website.contactEmail } : {}),
  });
  return to;
}
