import { AccountsQuotationStatus, type AccountsQuotation } from "../../../generated/prisma/client.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { QuotationRow, QuotationStatus } from "../types/accounts-books.types.js";
import { quotationLabel } from "./accounts-math.js";
import { readInvoiceBuyer } from "./invoice-buyer.js";
import { dayText } from "./payment-methods.js";

const STATUS: Record<AccountsQuotationStatus, QuotationStatus> = {
  DRAFT: "draft",
  SENT: "sent",
  ACCEPTED: "accepted",
  DECLINED: "declined",
  INVOICED: "invoiced",
};

/** A sent quotation past its last valid day shows as expired; it can still be accepted or turned into an invoice. */
export function quotationStatus(quotation: Pick<AccountsQuotation, "status" | "validUntil">, today = shopToday()): QuotationStatus {
  if (quotation.status === AccountsQuotationStatus.SENT && quotation.validUntil && dayText(quotation.validUntil) < today) return "expired";
  return STATUS[quotation.status];
}

export function quotationRow(quotation: AccountsQuotation): QuotationRow {
  return {
    id: quotation.id,
    number: quotationLabel(quotation.number, quotation.revision),
    status: quotationStatus(quotation),
    customer: readInvoiceBuyer(quotation.customer),
    totalPaise: quotation.totalPaise,
    createdAt: quotation.createdAt.toISOString(),
    validUntil: quotation.validUntil ? dayText(quotation.validUntil) : null,
    revision: quotation.revision,
    sentAt: quotation.sentAt?.toISOString() ?? null,
    decidedAt: quotation.decidedAt?.toISOString() ?? null,
  };
}
