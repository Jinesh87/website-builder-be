import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { invoiceDate, invoiceSeller } from "../../shop/services/shop-invoice-seller.js";
import type { RenderedInvoice } from "../../shop/services/shop-invoice.service.js";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import { renderShopInvoiceHtml } from "../../shop/utils/shop-invoice-layouts.js";
import { PAYMENT_CURRENCY } from "../../wallet/services/wallet.service.js";
import { invoiceBuyerLines } from "../utils/invoice-buyer.js";
import { discountNote } from "../utils/invoice-notes.js";
import { dayDate, rupees } from "../utils/payment-methods.js";
import { openAccounts } from "./accounts-access.js";
import { accountsQuotationsService } from "./accounts-quotations.service.js";
import { emailDocument, sellerName } from "./document-email.js";

/** A quotation as a page, a PDF, or an email with the PDF, in the same design as the invoices. */
export class QuotationDeliveryService {
  async html(websiteId: string, quotationId: string, actor: AuthUser): Promise<RenderedInvoice> {
    const [quotation, from] = await Promise.all([
      accountsQuotationsService.get(websiteId, quotationId, actor),
      invoiceSeller(websiteId),
    ]);
    if (!from) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    const validUntil = quotation.validUntil ? invoiceDate(dayDate(quotation.validUntil)) : null;
    const html = renderShopInvoiceHtml({
      ...from.seller,
      documentName: "Quotation",
      invoiceNumber: quotation.number,
      orderDate: invoiceDate(new Date(quotation.createdAt)) ?? "",
      paidAt: null,
      statusLabel: quotation.status === "declined" ? "Declined" : validUntil ? `Valid until ${validUntil}` : "Price offer",
      refundLabel: null,
      customerName: quotation.customer.name,
      customerEmail: quotation.customer.email ?? "",
      shippingLines: invoiceBuyerLines(quotation.customer),
      items: quotation.items.map((item) => ({
        productName: item.productName,
        variantName: item.variantName === "Standard" ? "" : item.variantName,
        quantity: item.quantity,
        unitPricePaise: Math.round(item.totalPaise / item.quantity),
        lineTotalPaise: item.totalPaise,
        gstPercent: item.gstPercent,
        taxablePaise: item.taxablePaise,
        gstPaise: item.gstPaise,
      })),
      totalPaise: quotation.totalPaise,
      currency: PAYMENT_CURRENCY,
      notes: [discountNote(quotation.discountPaise), "This is a quotation, not a tax invoice.", quotation.note ?? ""],
    });
    return { html, filename: `quotation-${quotation.number}.pdf` };
  }

  async pdf(websiteId: string, quotationId: string, actor: AuthUser): Promise<{ content: Buffer; filename: string }> {
    const quotation = await this.html(websiteId, quotationId, actor);
    return { content: await htmlToPdf(quotation.html), filename: quotation.filename };
  }

  async email(websiteId: string, quotationId: string, to: string | null, actor: AuthUser): Promise<{ to: string }> {
    const website = await openAccounts(websiteId, actor);
    const quotation = await accountsQuotationsService.get(websiteId, quotationId, actor);
    const from = sellerName(website);
    const recipient = await emailDocument(website, {
      to,
      saved: quotation.customer.email,
      subject: `Quotation ${quotation.number} from ${from}`,
      lines: [
        `Hello ${quotation.customer.name},`,
        `Your quotation ${quotation.number} for ${rupees(quotation.totalPaise)} from ${from} is attached.`,
        quotation.validUntil ? `It is valid until ${invoiceDate(dayDate(quotation.validUntil))}.` : "Reply to this email if you would like to go ahead.",
      ],
      pdf: () => this.pdf(websiteId, quotationId, actor),
    });
    return { to: recipient };
  }
}

export const quotationDeliveryService = new QuotationDeliveryService();
