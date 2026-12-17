import { AppError } from "../../common/errors/AppError.js";
import { prisma } from "../../config/prisma.js";
import type { OfferInput } from "./offer.service.js";

/** A discount needs the shop on, and the picked categories or products must be this website's own. */
export async function checkDiscount(websiteId: string, input: OfferInput): Promise<void> {
  if (!input.discountPercent) {
    Object.assign(input, { appliesTo: "all", categoryIds: [], productIds: [] });
    return;
  }
  const website = await prisma.website.findUnique({
    where: { id: websiteId },
    select: { shopEnabled: true, client: { select: { shopFeatureEnabled: true } } },
  });
  if (!website?.shopEnabled || !website.client.shopFeatureEnabled) {
    throw new AppError(400, "Discounts need the shop turned on for this website.", "OFFER_NO_SHOP");
  }
  if (input.appliesTo === "categories") {
    input.productIds = [];
    if (input.categoryIds.length === 0) throw new AppError(400, "Pick at least one category.", "OFFER_PICK");
    const found = await prisma.shopCategory.count({ where: { websiteId, id: { in: input.categoryIds } } });
    if (found !== input.categoryIds.length) throw new AppError(400, "Some categories are no longer in this shop.", "OFFER_PICK");
  } else if (input.appliesTo === "products") {
    input.categoryIds = [];
    if (input.productIds.length === 0) throw new AppError(400, "Pick at least one product.", "OFFER_PICK");
    const found = await prisma.product.count({ where: { websiteId, id: { in: input.productIds } } });
    if (found !== input.productIds.length) throw new AppError(400, "Some products are no longer in this shop.", "OFFER_PICK");
  } else {
    input.categoryIds = [];
    input.productIds = [];
  }
}
