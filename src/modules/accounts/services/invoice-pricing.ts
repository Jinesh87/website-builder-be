import { AppError } from "../../../common/errors/AppError.js";
import { saleDiscount, saleOrderItems } from "../../shop/services/shop-sale-lines.js";
import type { InvoiceCreateInput } from "../types/accounts.types.js";
import { MAX_TOTAL_PAISE, spreadDiscount } from "../utils/accounts-math.js";
import { priceAccountsLines } from "./accounts-sale-lines.js";

/**
 * An invoice's lines priced, the discount spread over them and the total, as they are saved. Making, changing and
 * previewing an invoice all price it here, so the preview shows the same amounts.
 */
export async function priceInvoice(websiteId: string, input: Pick<InvoiceCreateInput, "items" | "discount">, checkStock: boolean) {
  const lines = await priceAccountsLines(websiteId, input.items, { checkStock });
  const listAmountPaise = lines.reduce((sum, line) => sum + line.pricing.lineTotal, 0);
  if (listAmountPaise > MAX_TOTAL_PAISE) {
    throw new AppError(400, "One invoice can be up to ₹2 crore. Split it into smaller ones.", "TOTAL_TOO_HIGH");
  }
  const discountPaise = saleDiscount(input.discount, listAmountPaise);
  return {
    lines,
    listAmountPaise,
    discountPaise,
    totalPaise: listAmountPaise - discountPaise,
    items: spreadDiscount(saleOrderItems(lines), discountPaise).map((item, sortOrder) => ({ ...item, sortOrder, unit: lines[sortOrder]!.unit })),
  };
}
