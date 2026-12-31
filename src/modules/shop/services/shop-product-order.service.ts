import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { NOT_A_SPONSORSHIP } from "../utils/shop-sponsorships.js";
import { openShopForAdmin } from "./shop-admin-access.js";
import { purgeShopPages } from "./shop-cache.js";

/** The temple template's Home section lists this group and shows this many. */
const HOME_GROUP = "Poojas & Seva";
export const HOME_PRODUCTS_MAX = 4;

export type HomeProduct = { id: string; name: string; categoryName: string; picked: boolean };

/** Order of the products in a site's lists: the owner's picks, then by category, oldest first. */
export const SITE_PRODUCT_ORDER = [
  { sortOrder: { sort: "asc", nulls: "last" } },
  { category: { sortOrder: "asc" } },
  { createdAt: "asc" },
  { id: "asc" },
] satisfies Prisma.ProductOrderByWithRelationInput[];

/** Every pooja on the site, from all categories, in site order; `picked` = chosen for the Home page. */
export async function listHomeProducts(websiteId: string, actor: AuthUser): Promise<HomeProduct[]> {
  await openShopForAdmin(websiteId, actor);
  return onSite(websiteId);
}

/** Saves the poojas picked for the Home page, first to last. Fewer than 4: the site fills the rest by itself. */
export async function saveHomeProducts(websiteId: string, productIds: string[], actor: AuthUser): Promise<HomeProduct[]> {
  await openShopForAdmin(websiteId, actor);
  const known = new Set((await onSite(websiteId)).map((product) => product.id));
  if (productIds.some((id) => !known.has(id))) {
    throw new AppError(409, "One of these poojas is no longer on the website. Open the list again.", "HOME_PRODUCTS_CHANGED");
  }
  await prisma.$transaction([
    prisma.product.updateMany({ where: { websiteId, sortOrder: { not: null } }, data: { sortOrder: null } }),
    ...productIds.map((id, index) => prisma.product.updateMany({ where: { id, websiteId }, data: { sortOrder: index + 1 } })),
  ]);
  purgeShopPages(websiteId);
  return onSite(websiteId);
}

async function onSite(websiteId: string): Promise<HomeProduct[]> {
  const rows = await prisma.product.findMany({
    where: { websiteId, isService: false, listed: true, ...NOT_A_SPONSORSHIP, category: { visible: true, group: { equals: HOME_GROUP, mode: "insensitive" } } },
    orderBy: SITE_PRODUCT_ORDER,
    select: { id: true, name: true, sortOrder: true, category: { select: { name: true } } },
  });
  return rows.map((row) => ({ id: row.id, name: row.name, categoryName: row.category?.name ?? "", picked: row.sortOrder !== null }));
}
