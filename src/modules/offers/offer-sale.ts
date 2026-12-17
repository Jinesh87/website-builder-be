/**
 * Sale prices from offers. While an offer with a discount is live (started, not ended, not paused), the products
 * it covers cost `discountPercent` less in the online shop: product pages, cart, wishlist and checkout all price
 * through here, so the amount charged always matches the time of checkout. The in-store POS keeps list prices.
 * When two live offers cover the same product, the bigger discount wins (offers don't stack).
 */
import { prisma } from "../../config/prisma.js";

export type SaleRule = {
  offerId: string;
  title: string;
  percent: number;
  appliesTo: "all" | "categories" | "products";
  ids: Set<string>;
  endsAt: Date;
};

/** The live discount rules of one website (empty when none). */
export type SalePricing = { rules: SaleRule[] };

export type SaleProduct = { id: string; categoryId: string | null };

/** What a visitor sees on a discounted product. */
export type ProductSale = { offerId: string; label: string; percent: number; endsAt: string };

export const NO_SALE: SalePricing = { rules: [] };

/** Discounted offers that are live right now on this website. */
export async function liveSale(websiteId: string, now = new Date()): Promise<SalePricing> {
  const offers = await prisma.websiteOffer.findMany({
    where: { websiteId, paused: false, discountPercent: { gt: 0 }, startsAt: { lte: now }, endsAt: { gt: now } },
    select: { id: true, title: true, discountPercent: true, appliesTo: true, categoryIds: true, productIds: true, endsAt: true },
  });
  return {
    rules: offers.map((offer) => {
      const appliesTo = offer.appliesTo === "categories" || offer.appliesTo === "products" ? offer.appliesTo : "all";
      return {
        offerId: offer.id,
        title: offer.title,
        percent: Math.min(90, Math.max(1, offer.discountPercent ?? 0)),
        appliesTo,
        ids: new Set(appliesTo === "categories" ? offer.categoryIds : appliesTo === "products" ? offer.productIds : []),
        endsAt: offer.endsAt,
      };
    }),
  };
}

/** The best live rule covering this product, or null. */
export function saleRuleFor(sale: SalePricing, product: SaleProduct): SaleRule | null {
  let best: SaleRule | null = null;
  for (const rule of sale.rules) {
    const covers =
      rule.appliesTo === "all" ||
      (rule.appliesTo === "products" && rule.ids.has(product.id)) ||
      (rule.appliesTo === "categories" && product.categoryId !== null && rule.ids.has(product.categoryId));
    if (covers && (!best || rule.percent > best.percent)) best = rule;
  }
  return best;
}

/** A price (in paise, before GST) after the product's sale discount; unchanged when it isn't on sale. */
export function salePricePaise(sale: SalePricing, product: SaleProduct, pricePaise: number): number {
  const rule = saleRuleFor(sale, product);
  if (!rule) return pricePaise;
  return Math.max(0, Math.round((pricePaise * (100 - rule.percent)) / 100));
}

/** The sale badge for a product page or card, or null. */
export function productSale(sale: SalePricing, product: SaleProduct): ProductSale | null {
  const rule = saleRuleFor(sale, product);
  return rule ? { offerId: rule.offerId, label: rule.title, percent: rule.percent, endsAt: rule.endsAt.toISOString() } : null;
}

/** A cart or wishlist line's unit price (GST included) with the list price alongside while it's on sale. */
export function saleUnit(
  sale: SalePricing,
  product: SaleProduct,
  pricePaise: number,
  payable: (pricePaise: number) => number,
): { pricePaise: number; listPricePaise?: number } {
  const unit = payable(salePricePaise(sale, product, pricePaise));
  const list = payable(pricePaise);
  return unit < list ? { pricePaise: unit, listPricePaise: list } : { pricePaise: unit };
}

/**
 * When the next discount on this website starts or ends (within a day), so cached live pages expire then and
 * never show a price that has changed. Null when no discount starts or ends in the next day.
 */
export async function nextSaleChange(websiteId: string, now = new Date()): Promise<number | null> {
  const dayAhead = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const offers = await prisma.websiteOffer.findMany({
    where: {
      websiteId,
      paused: false,
      discountPercent: { gt: 0 },
      OR: [{ startsAt: { gt: now, lte: dayAhead } }, { endsAt: { gt: now, lte: dayAhead } }],
    },
    select: { startsAt: true, endsAt: true },
  });
  const times = offers.flatMap((offer) => [offer.startsAt.getTime(), offer.endsAt.getTime()]).filter((time) => time > now.getTime());
  return times.length ? Math.min(...times) : null;
}
