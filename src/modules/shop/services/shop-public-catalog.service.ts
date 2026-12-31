import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { PublicShopList, PublicShopListQuery, PublicShopProduct } from "../types/shop.types.js";
import { parseDeliverySlots, type DeliverySlotsConfig } from "../utils/shop-delivery-slots.js";
import { isSponsorshipCategory, NOT_A_SPONSORSHIP } from "../utils/shop-sponsorships.js";
import { liveSale, type SalePricing } from "../../offers/offer-sale.js";
import { pagePublicCatalog, productInclude, toPublicProduct, type ProductRow } from "./shop.service.js";
import { SITE_PRODUCT_ORDER } from "./shop-product-order.service.js";

/** Shop-wide settings every public product needs (GST defaults, return window). */
export type PublicShopSettings = {
  shopReturnDays: number | null;
  shopGstPercent: number;
  shopPriceIncludesGst: boolean;
  shopShowStockCount: boolean;
  /** Request a price: hide prices shop-wide (products can override) and the button's words. */
  shopPriceRequest: boolean;
  shopPriceRequestLabel: string;
  /** Delivery slots with daily stock; those products refill every day and get no back-in-stock alerts. */
  slotStock: DeliverySlotsConfig | null;
  /** Live offer discounts; products they cover show their sale price. */
  sale?: SalePricing;
};

/** Listed products of one shop; the live site never shows unlisted ones, or ones in a hidden category. */
function listedWhere(websiteId: string): Prisma.ProductWhereInput {
  return { websiteId, listed: true, NOT: { category: { is: { visible: false } } } };
}

/**
 * Loads only the products a live page shows, instead of the whole catalogue:
 * one product for a product page, one page of cards for a shop list, and nothing for other pages.
 */
export class ShopPublicCatalogService {
  /** The shop's settings, or null when the shop is off (then pages show no products). */
  async settings(websiteId: string): Promise<PublicShopSettings | null> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: {
        shopEnabled: true,
        shopReturnDays: true,
        shopGstPercent: true,
        shopPriceIncludesGst: true,
        shopShowStockCount: true,
        shopPriceRequest: true,
        shopPriceRequestLabel: true,
        shopDeliverySlots: true,
        client: { select: { shopFeatureEnabled: true } },
      },
    });
    if (!website?.shopEnabled || !website.client.shopFeatureEnabled) return null;
    return {
      shopReturnDays: website.shopReturnDays,
      shopGstPercent: website.shopGstPercent ?? 0,
      shopPriceIncludesGst: website.shopPriceIncludesGst !== false,
      shopShowStockCount: website.shopShowStockCount !== false,
      shopPriceRequest: website.shopPriceRequest === true,
      shopPriceRequestLabel: website.shopPriceRequestLabel,
      slotStock: parseDeliverySlots(website.shopDeliverySlots),
      sale: await liveSale(websiteId),
    };
  }

  /** The listed product at this address (`/shop/<slug>`), or null. */
  async bySlug(websiteId: string, slug: string, shop: PublicShopSettings): Promise<PublicShopProduct | null> {
    const row = await prisma.product.findFirst({ where: { ...listedWhere(websiteId), slug }, include: productInclude });
    return row ? toPublicProduct(row, shop) : null;
  }

  /** The first listed product A–Z: what a product-detail section shows when no product is in the address. */
  async first(websiteId: string, shop: PublicShopSettings): Promise<PublicShopProduct | null> {
    const row = await prisma.product.findFirst({ where: listedWhere(websiteId), include: productInclude, orderBy: [{ name: "asc" }, { id: "asc" }] });
    return row ? toPublicProduct(row, shop) : null;
  }

  /** Listed products with these ids (hand-picked featured products), A–Z. */
  async byIds(websiteId: string, ids: string[], shop: PublicShopSettings): Promise<PublicShopProduct[]> {
    if (ids.length === 0) return [];
    const rows = await prisma.product.findMany({
      where: { ...listedWhere(websiteId), id: { in: ids } },
      include: productInclude,
      orderBy: [{ name: "asc" }, { id: "asc" }],
    });
    return rows.map((row) => toPublicProduct(row, shop));
  }

  /**
   * Products for one homepage strip limited to a shelf group (or, when the shop has no such group yet,
   * to category names), A–Z, up to `limit` — read on their own so the strip is never cut short by the
   * page's main list.
   */
  async forRow(
    websiteId: string,
    row: { group?: string; categories?: string[]; ids?: string[] },
    limit: number,
    shop: PublicShopSettings,
    /** "name" (default) A–Z; "added": the owner's picks, then by category (SITE_PRODUCT_ORDER). */
    order: "name" | "added" = "name",
  ): Promise<PublicShopProduct[]> {
    const group = row.group?.trim() ?? "";
    // "*": the whole shop (a design whose shop page lists every product, e.g. Jewellery Brand).
    const all = group === "*";
    const names = (row.categories ?? []).map((name) => name.trim()).filter(Boolean);
    const ids = row.ids ?? [];
    const grouped =
      !all &&
      ids.length === 0 &&
      group.length > 0 &&
      (await prisma.shopCategory.count({ where: { websiteId, group: { equals: group, mode: "insensitive" } } })) > 0;
    if (!all && !grouped && names.length === 0 && ids.length === 0) return [];
    // The Festivals page asks for the sponsorships by category (or product); no other list shows them.
    const wantsSponsorships = ids.length > 0 || (!all && !grouped && names.some(isSponsorshipCategory));
    const rows = await prisma.product.findMany({
      where: {
        ...listedWhere(websiteId),
        ...(wantsSponsorships ? {} : { AND: NOT_A_SPONSORSHIP }),
        ...(all
          ? {}
          : ids.length > 0
            ? { id: { in: ids } }
            : {
              category: grouped
                ? { group: { equals: group, mode: "insensitive" } }
                : { OR: names.map((name) => ({ name: { equals: name, mode: "insensitive" as const } })) },
            }),
      },
      include: productInclude,
      orderBy: order === "added" ? SITE_PRODUCT_ORDER : [{ name: "asc" }, { id: "asc" }],
      take: Math.min(Math.max(limit, 1), 60),
    });
    return rows.map((product) => toPublicProduct(product, shop));
  }

  /**
   * One page of the shop list with its search, category and sort. Cards are worked out from a light
   * read of the matching products (no photos or descriptions), and full details are loaded only for
   * the products on the requested page.
   */
  async listPage(
    websiteId: string,
    query: PublicShopListQuery,
    shop: PublicShopSettings,
  ): Promise<{ products: PublicShopProduct[]; list: PublicShopList }> {
    const needle = (query.search ?? "").trim();
    const wanted = (query.category ?? "").trim();
    const category = wanted && wanted.toLowerCase() !== "all" ? wanted : null;
    const group = (query.group ?? "").trim() || null;
    const contains = (value: string) => ({ contains: value, mode: "insensitive" as const });

    // The database narrows by category and search first. Its search is a little wider than a card's
    // (any variant matching keeps the product), and pagePublicCatalog then trims to exact cards.
    const where: Prisma.ProductWhereInput = {
      ...listedWhere(websiteId),
      AND: NOT_A_SPONSORSHIP,
      ...(category || group
        ? {
            category: {
              ...(category ? { name: { equals: category, mode: "insensitive" as const } } : {}),
              ...(group ? { group: { equals: group, mode: "insensitive" as const } } : {}),
            },
          }
        : {}),
      ...(needle
        ? {
            OR: [
              { name: contains(needle) },
              { description: contains(needle) },
              { category: { name: contains(needle) } },
              { variants: { some: { name: contains(needle) } } },
            ],
          }
        : {}),
    };

    const [slim, categoryRows] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: [{ name: "asc" }, { id: "asc" }],
        select: {
          id: true,
          name: true,
          slug: true,
          categoryId: true,
          optionSets: true,
          gstPercent: true,
          priceIncludesGst: true,
          returnsEnabled: true,
          returnDays: true,
          priceMode: true,
          slotStock: true,
          // Only a search reads the description.
          description: Boolean(needle),
          category: { select: { name: true, group: true } },
          diet: true,
          variants: { orderBy: { sortOrder: "asc" }, select: { id: true, name: true, pricePaise: true, quantity: true, sortOrder: true } },
        },
      }),
      prisma.shopCategory.findMany({
        where: { websiteId, visible: true, products: { some: { listed: true, ...NOT_A_SPONSORSHIP } } },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        select: { name: true, group: true, note: true },
      }),
    ]);

    // Photos aren't needed to work out cards, prices or order; they come with the full rows below.
    const light = slim.map((row) =>
      toPublicProduct(
        {
          ...row,
          description: row.description ?? null,
          images: [],
          variants: row.variants.map((variant) => ({ ...variant, images: [] })),
        } as unknown as ProductRow,
        shop,
      ),
    );
    // Before the food-mark filter: the Veg / Non-veg filter only helps when this list (category, group,
    // search) has both kinds, e.g. not on Pork where everything is non-veg.
    const hasDiet = light.some((product) => product.diet === "veg") && light.some((product) => product.diet === "nonveg");
    const paged = pagePublicCatalog(light, query);
    const categories = categoryRows.map((row) => row.name).sort((left, right) => left.localeCompare(right));
    const resolvedCategory =
      paged.list.category === "All"
        ? "All"
        : (categories.find((name) => name.toLowerCase() === paged.list.category.toLowerCase()) ?? paged.list.category);

    const full = new Map(
      (await this.byIds(websiteId, paged.products.map((product) => product.id), shop)).map((product) => [product.id, product]),
    );
    const products = paged.products.flatMap((pageProduct) => {
      const product = full.get(pageProduct.id);
      if (!product) return [];
      // Keep only the variants of the cards on this page, in the order pagePublicCatalog chose.
      const byId = new Map(product.variants.map((variant) => [variant.id, variant]));
      return [{ ...product, variants: pageProduct.variants.flatMap((variant) => byId.get(variant.id) ?? []) }];
    });

    const categoryInfo = categoryRows.map((row) => ({ name: row.name, group: row.group, note: row.note }));
    const resolvedGroup = group
      ? (categoryInfo.find((row) => row.group?.toLowerCase() === group.toLowerCase())?.group ?? group)
      : "";
    return {
      products,
      list: { ...paged.list, category: resolvedCategory, categories, group: resolvedGroup, categoryInfo, diet: query.diet ?? "", hasDiet },
    };
  }
}

export const shopPublicCatalogService = new ShopPublicCatalogService();
