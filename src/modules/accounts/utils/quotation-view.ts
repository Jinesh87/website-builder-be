import { AccountsQuotationStatus, type AccountsQuotation } from "../../../generated/prisma/client.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { QuotationRow, QuotationStatus } from "../types/accounts-books.types.js";
import { quotationLabel } from "./accounts-math.js";
import { readInvoiceBuyer } from "./invoice-buyer.js";
import { dayText } from "./payment-methods.js";

/** An open quotation past its last valid day shows as expired; it can still be turned into an invoice. */
export function quotationStatus(quotation: Pick<AccountsQuotation, "status" | "validUntil">, today = shopToday()): QuotationStatus {
  if (quotation.status === AccountsQuotationStatus.INVOICED) return "invoiced";
  if (quotation.status === AccountsQuotationStatus.DECLINED) return "declined";
  return quotation.validUntil && dayText(quotation.validUntil) < today ? "expired" : "open";
}

export function quotationRow(quotation: AccountsQuotation): QuotationRow {
  return {
    id: quotation.id,
    number: quotationLabel(quotation.number),
    status: quotationStatus(quotation),
    customer: readInvoiceBuyer(quotation.customer),
    totalPaise: quotation.totalPaise,
    createdAt: quotation.createdAt.toISOString(),
    validUntil: quotation.validUntil ? dayText(quotation.validUntil) : null,
  };
}
