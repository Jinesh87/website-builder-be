import type { Prisma } from "../../../generated/prisma/client.js";

const stockVariantSelect = {
  id: true,
  name: true,
  quantity: true,
  product: { select: { id: true, name: true, isService: true, optionSets: true } },
} as const;

export type StockVariant = Prisma.ProductVariantGetPayload<{ select: typeof stockVariantSelect }>;

/**
 * The variant a saved invoice or purchase line means now. Editing a product in the shop makes its variants anew
 * with the same names, so a line that lost its variant finds it again by product and name. Null once deleted.
 */
export async function currentVariant(
  tx: Prisma.TransactionClient,
  websiteId: string,
  line: { variantId: string | null; productId: string | null; variantName: string },
): Promise<StockVariant | null> {
  if (line.variantId) {
    return tx.productVariant.findFirst({ where: { id: line.variantId, product: { websiteId } }, select: stockVariantSelect });
  }
  if (!line.productId) return null;
  return tx.productVariant.findFirst({
    where: { productId: line.productId, name: { equals: line.variantName, mode: "insensitive" }, product: { websiteId } },
    select: stockVariantSelect,
  });
}

/** Writes a stock change already made to a variant into the stock history. */
export function logStockChange(
  tx: Prisma.TransactionClient,
  website: { id: string; clientId: string },
  variant: Pick<StockVariant, "id" | "name"> & { product: { id: string; name: string } },
  change: { delta: number; quantityAfter: number; note: string; userId: string },
) {
  return tx.inventoryMovement.create({
    data: {
      websiteId: website.id,
      clientId: website.clientId,
      productId: variant.product.id,
      variantId: variant.id,
      productName: variant.product.name,
      variantName: variant.name,
      delta: change.delta,
      quantityAfter: change.quantityAfter,
      note: change.note.slice(0, 300),
      userId: change.userId,
    },
  });
}
