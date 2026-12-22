import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { invoiceDate, invoiceSeller } from "../../shop/services/shop-invoice-seller.js";
import type { RenderedInvoice } from "../../shop/services/shop-invoice.service.js";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import { dayDate, rupees } from "../utils/payment-methods.js";
import { openAccounts } from "./accounts-access.js";
import { accountsQuotationsService } from "./accounts-quotations.service.js";
import { markEmailed, quotationStatusService } from "./quotation-status.service.js";
import type { QuotationStatus } from "../types/accounts-books.types.js";
import { quotationHtml } from "./quotation-render.js";
import { emailDocument, sellerName } from "./document-email.js";

/** What the printed quotation says it is. A draft says so, so it isn't taken for the final offer. */
function quotationStatusLabel(status: QuotationStatus, validUntil: string | null): string {
  if (status === "draft") return "Draft";
  if (status === "accepted") return "Accepted";
  if (status === "declined") return "Declined";
  if (status === "invoiced") return "Invoiced";
  if (status === "expired") return `Expired ${validUntil}`;
  return validUntil ? `Valid until ${validUntil}` : "Price offer";
}

/** A quotation as a page, a PDF, or an email with the PDF, in the same design as the invoices. */
export class QuotationDeliveryService {
  /** The quotation as it is now, or with `revision` an earlier version as the customer saw it. */
  async html(websiteId: string, quotationId: string, actor: AuthUser, revision?: number): Promise<RenderedInvoice> {
    const [live, from] = await Promise.all([
      accountsQuotationsService.get(websiteId, quotationId, actor),
      invoiceSeller(websiteId),
    ]);
    if (!from) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    const earlier = revision !== undefined && revision !== live.revision;
    const quotation = earlier ? await quotationStatusService.version(websiteId, quotationId, revision, actor) : live;
    const validUntil = quotation.validUntil ? invoiceDate(dayDate(quotation.validUntil)) : null;
    const statusLabel = earlier ? `Earlier version, replaced by ${live.number}` : quotationStatusLabel(quotation.status, validUntil);
    const html = quotationHtml(from.seller, { ...quotation, createdAt: new Date(quotation.createdAt), items: quotation.items.map((item) => ({ ...item, lineTotalPaise: item.totalPaise })) }, statusLabel);
    return { html, filename: `quotation-${quotation.number}.pdf` };
  }

  async pdf(websiteId: string, quotationId: string, actor: AuthUser, revision?: number): Promise<{ content: Buffer; filename: string }> {
    const quotation = await this.html(websiteId, quotationId, actor, revision);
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
    await markEmailed(websiteId, quotationId);
    return { to: recipient };
  }
}

export const quotationDeliveryService = new QuotationDeliveryService();
