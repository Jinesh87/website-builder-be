import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { purgeShopPages } from "./shop-cache.js";

/** Deletes a product, logging the stock that goes with it. The caller checks access. */
export async function removeProduct(websiteId: string, productId: string, userId: string): Promise<void> {
  const product = await prisma.product.findFirst({
    where: { id: productId, websiteId },
    select: { id: true, name: true, clientId: true, variants: { select: { id: true, name: true, quantity: true } } },
  });
  if (!product) throw new AppError(404, "Product not found", "PRODUCT_NOT_FOUND");
  const stocked = product.variants.filter((variant) => variant.quantity > 0);
  await prisma.$transaction(async (tx) => {
    if (stocked.length > 0) {
      await tx.inventoryMovement.createMany({
        data: stocked.map((variant) => ({
          websiteId,
          clientId: product.clientId,
          productId,
          variantId: variant.id,
          productName: product.name,
          variantName: variant.name,
          delta: -variant.quantity,
          quantityAfter: 0,
          note: "Product deleted",
          userId,
        })),
      });
    }
    await tx.product.delete({ where: { id: productId } });
  });
  purgeShopPages(websiteId);
}
