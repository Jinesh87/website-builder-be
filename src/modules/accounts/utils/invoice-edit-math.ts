/** How an invoice's discount and prices are kept, and read back for editing. Pure, so it can be tested without a database. */

import { AppError } from "../../../common/errors/AppError.js";
import { payableUnitPaise } from "../../shop/utils/shop-gst.js";
import type { InvoiceCreateInput, InvoiceDetail } from "../types/accounts.types.js";

type Discount = InvoiceCreateInput["discount"];

/** The discount columns of an invoice, all cleared when there is none, so an edit can take a discount away. */
export function discountFields(discount: Discount, listAmountPaise: number, discountPaise: number) {
  if (discountPaise <= 0) return { listAmountPaise: null, discountPaise: null, accountsDiscountPercent: null };
  return { listAmountPaise, discountPaise, accountsDiscountPercent: discount?.type === "percent" ? discount.value : null };
}

/** The discount as it was given. Invoices made before the percent was kept show it in rupees. */
export function givenDiscount(order: { discountPaise: number | null; accountsDiscountPercent: number | null }): InvoiceDetail["discount"] {
  if (!order.discountPaise) return null;
  if (order.accountsDiscountPercent !== null) return { type: "percent", value: order.accountsDiscountPercent };
  return { type: "amount", value: order.discountPaise };
}

/**
 * The unit price as it was typed: the line keeps the price with GST, so a price "GST extra" is worked back from it.
 * Rounding can leave two prices that give the same amount; the one that matches exactly is used.
 */
export function typedUnitPrice(line: { unitPricePaise: number; gstPercent: number; priceIncludesGst: boolean }): number {
  if (line.priceIncludesGst || line.gstPercent <= 0) return line.unitPricePaise;
  const gst = { gstPercent: line.gstPercent, priceIncludesGst: false };
  const guess = Math.round((line.unitPricePaise * 100) / (100 + line.gstPercent));
  return [guess, guess - 1, guess + 1].find((price) => payableUnitPaise(price, gst) === line.unitPricePaise) ?? guess;
}

/**
 * The due date to save, YYYY-MM-DD: the one chosen, or `fallback` when none was sent. Null: no due date.
 * It can't be before the invoice's own day.
 */
export function chosenDueOn(dueOn: string | null | undefined, fallback: string | null, invoiceDay: string): string | null {
  const chosen = dueOn === undefined ? fallback : dueOn;
  if (chosen !== null && chosen < invoiceDay) {
    throw new AppError(400, "The due date can't be before the invoice date.", "DUE_BEFORE_INVOICE");
  }
  return chosen;
}

/** The terms to save: those sent, trimmed, or `fallback` when none were sent. */
export const chosenTerms = (terms: string | null | undefined, fallback: string | null) =>
  terms === undefined ? fallback : terms?.trim() || null;
