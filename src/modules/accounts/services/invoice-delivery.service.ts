import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { shopInvoiceService, type RenderedInvoice } from "../../shop/services/shop-invoice.service.js";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import { invoiceDate } from "../../shop/services/shop-invoice-seller.js";
import { dayDate, rupees } from "../utils/payment-methods.js";
import { paymentDetailLines, readPaymentDetails } from "../utils/payment-details.js";
import { openAccounts } from "./accounts-access.js";
import { accountsInvoicesService } from "./accounts-invoices.service.js";
import { emailDocument, sellerName } from "./document-email.js";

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
    const from = sellerName(website);
    const total = rupees(invoice.totalPaise);
    const state =
      invoice.status === "cancelled"
        ? "This invoice is cancelled."
        : invoice.duePaise > 0
          ? `Amount to pay: ${rupees(invoice.duePaise)}${invoice.dueOn ? `, due by ${invoiceDate(dayDate(invoice.dueOn))}` : ""}.`
          : "It is paid. Thank you.";
    const settings = await prisma.accountsSettings.findUnique({ where: { websiteId } });
    const howToPay = settings && invoice.status !== "cancelled" && invoice.duePaise > 0 ? paymentDetailLines(readPaymentDetails(settings)) : [];
    const payLine = howToPay.length > 0 ? `How to pay, ${howToPay.some((line) => line.label === "UPI ID") ? "with a UPI QR code, " : ""}is on the invoice.` : "";
    const recipient = await emailDocument(website, {
      to,
      saved: invoice.customer.email,
      subject: `Invoice ${invoice.number} from ${from}`,
      lines: [`Hello ${invoice.customer.name},`, `Your invoice ${invoice.number} for ${total} from ${from} is attached.`, state, payLine].filter(Boolean),
      pdf: () => this.pdf(websiteId, invoiceId, actor),
    });

    // An address typed now is kept on an invoice that had none.
    if (!invoice.customer.email) {
      await prisma.shopOrder.update({ where: { id: invoice.id }, data: { posCustomer: { ...invoice.customer, email: recipient } } });
    }
    return { to: recipient };
  }
}

export const invoiceDeliveryService = new InvoiceDeliveryService();
