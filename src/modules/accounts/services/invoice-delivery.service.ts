import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { emailService } from "../../email/services/email.service.js";
import { shopInvoiceService, type RenderedInvoice } from "../../shop/services/shop-invoice.service.js";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import { openAccounts } from "./accounts-access.js";
import { accountsInvoicesService } from "./accounts-invoices.service.js";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** An Accounts invoice as a page, a PDF, or an email with the PDF. The design is the shop's invoice template. */
export class InvoiceDeliveryService {
  async html(websiteId: string, invoiceId: string, actor: AuthUser): Promise<RenderedInvoice> {
    await openAccounts(websiteId, actor);
    return shopInvoiceService.renderAccountsInvoice(websiteId, invoiceId);
  }

  async pdf(websiteId: string, invoiceId: string, actor: AuthUser): Promise<{ content: Buffer; filename: string }> {
    const invoice = await this.html(websiteId, invoiceId, actor);
    return { content: await htmlToPdf(invoice.html), filename: invoice.filename };
  }

  async email(websiteId: string, invoiceId: string, to: string | null, actor: AuthUser): Promise<{ to: string }> {
    const website = await openAccounts(websiteId, actor);
    const invoice = await accountsInvoicesService.get(websiteId, invoiceId, actor);
    const recipient = to?.trim().toLowerCase() || invoice.customer.email;
    if (!recipient) throw new AppError(400, "Enter the customer's email address.", "EMAIL_REQUIRED");
    const pdf = await this.pdf(websiteId, invoiceId, actor);

    const from = website.businessName?.trim() || website.client.businessName.trim() || website.name;
    const total = `₹${(invoice.totalPaise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
    const state = invoice.status === "paid" ? "It is paid. Thank you." : invoice.status === "cancelled" ? "This invoice is cancelled." : `Amount to pay: ${total}.`;
    const lines = [`Hello ${invoice.customer.name},`, `Your invoice ${invoice.number} for ${total} from ${from} is attached.`, state];
    await emailService.sendRendered({
      to: recipient,
      subject: `Invoice ${invoice.number} from ${from}`,
      html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#1a1d23;">${lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}</div>`,
      text: lines.join("\n\n"),
      attachments: [{ filename: pdf.filename, content: pdf.content }],
      fromName: from,
      ...(website.contactEmail ? { replyTo: website.contactEmail } : {}),
    });

    // An address typed now is kept on an invoice that had none.
    if (!invoice.customer.email) {
      await prisma.shopOrder.update({ where: { id: invoice.id }, data: { posCustomer: { ...invoice.customer, email: recipient } } });
    }
    return { to: recipient };
  }
}

export const invoiceDeliveryService = new InvoiceDeliveryService();
