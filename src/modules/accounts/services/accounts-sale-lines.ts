import { prisma } from "../../../config/prisma.js";
import { priceSaleLines, type OrderableLine } from "../../shop/services/shop-sale-lines.js";
import { priceOrderLine } from "../../shop/utils/shop-order-pricing.js";
import type { ListedLineInput, SaleItemInput, TypedLineInput } from "../types/accounts.types.js";

export const isTypedLine = (line: SaleItemInput): line is TypedLineInput => !("variantId" in line);

/** A priced line of an invoice or quotation. `typed` lines aren't from the item list: no product, no stock. */
export type AccountsLine = OrderableLine & { typed: boolean; unit: string | null };

const cleanUnit = (value: string | null | undefined) => value?.trim() || null;

/**
 * Prices the lines of an invoice or quotation in the order they were entered. Items from the list are priced and
 * stock-checked like a POS sale; typed lines use their own price and GST. A typed line costs nothing, so the
 * reports count all of it as profit instead of warning that it has no cost.
 */
export async function priceAccountsLines(
  websiteId: string,
  items: SaleItemInput[],
  options: { checkStock?: boolean } = {},
): Promise<AccountsLine[]> {
  const listed = items.filter((item): item is ListedLineInput => !isTypedLine(item));
  const priced = listed.length > 0 ? await priceSaleLines(websiteId, listed, { allowServices: true, ...options }) : [];
  const products = await prisma.product.findMany({
    where: { id: { in: priced.flatMap((line) => (line.productId ? [line.productId] : [])) } },
    select: { id: true, unit: true },
  });
  const itemUnit = new Map(products.map((product) => [product.id, product.unit]));
  return items.map((item): AccountsLine => {
    if (isTypedLine(item)) {
      return {
        typed: true,
        productId: null,
        variantId: null,
        productName: item.description.trim(),
        variantName: item.detail?.trim() ?? "",
        quantity: item.quantity,
        unit: cleanUnit(item.unit),
        unitCostPaise: 0,
        pricing: priceOrderLine({ gstPercent: item.gstPercent, priceIncludesGst: item.priceIncludesGst }, {}, item.pricePaise, item.quantity),
      };
    }
    const line = priced.find((row) => row.variantId === item.variantId)!;
    // A unit sent with the line (from a quotation, or kept on an edit) wins over the item's own.
    return { ...line, typed: false, unit: item.unit !== undefined ? cleanUnit(item.unit) : (itemUnit.get(line.productId ?? "") ?? null) };
  });
}
