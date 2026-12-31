import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { mediaUrl } from "../../media/services/media.service.js";
import { CATEGORY_SITE_ORDER } from "../utils/shop-category-display.js";
import { NOT_A_SPONSORSHIP } from "../utils/shop-sponsorships.js";

export type PublicShopCategory = {
  name: string;
  slug: string;
  group: string | null;
  note: string | null;
  /** Tile photo: the category's own, else the first listed product's photo; null when neither exists. */
  imageUrl: string | null;
  productCount: number;
};

function firstImageUrl(images: unknown): string | null {
  if (!Array.isArray(images)) return null;
  for (const image of images) {
    const mediaId = (image as { mediaId?: unknown } | null)?.mediaId;
    if (typeof mediaId === "string") return mediaUrl(mediaId);
  }
  return null;
}

/** Public: the shop's categories in site order, for category tiles and menus. */
export async function listPublicCategories(websiteId: string): Promise<PublicShopCategory[]> {
  const website = await prisma.website.findUnique({
    where: { id: websiteId },
    select: { shopEnabled: true, client: { select: { shopFeatureEnabled: true } } },
  });
  if (!website?.shopEnabled || !website.client.shopFeatureEnabled) {
    throw new AppError(404, "Shop is not available on this website.", "SHOP_DISABLED");
  }
  const categories = await prisma.shopCategory.findMany({
    where: { websiteId, visible: true },
    orderBy: CATEGORY_SITE_ORDER,
    select: {
      name: true,
      slug: true,
      group: true,
      note: true,
      imageMediaId: true,
      products: {
        where: { listed: true, ...NOT_A_SPONSORSHIP },
        orderBy: { createdAt: "asc" },
        select: { images: true },
        take: 5,
      },
      _count: { select: { products: { where: { listed: true, ...NOT_A_SPONSORSHIP } } } },
    },
  });
  return categories.map((category) => ({
    name: category.name,
    slug: category.slug,
    group: category.group,
    note: category.note,
    imageUrl: category.imageMediaId
      ? mediaUrl(category.imageMediaId)
      : (category.products.map((product) => firstImageUrl(product.images)).find(Boolean) ?? null),
    productCount: category._count.products,
  }));
}
