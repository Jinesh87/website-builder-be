/**
 * "Request a price": the live site hides a product's price and shows a Request a price (or Enquire now)
 * button instead of Add to cart. The shop sets it for everything (Shop settings) and each product can
 * follow that, always show its price, or always ask.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";

export const PRICE_MODES = ["show", "request"] as const;
export type PriceMode = (typeof PRICE_MODES)[number];

export const PRICE_REQUEST_LABELS = ["request", "enquire", "quote"] as const;
export type PriceRequestLabel = (typeof PRICE_REQUEST_LABELS)[number];

/** What shows in place of a hidden price. */
export const PRICE_ON_REQUEST_TEXT = "Price on request";

export type PriceRequestShop = { shopPriceRequest?: boolean; shopPriceRequestLabel?: string | null };

/** The product's own choice wins; null follows the shop. */
export function hidesPrice(product: { priceMode?: string | null }, shop: PriceRequestShop): boolean {
  if (product.priceMode === "request") return true;
  if (product.priceMode === "show") return false;
  return shop.shopPriceRequest === true;
}

/** Words on the button that replaces Add to cart. */
export function priceRequestButton(label: string | null | undefined): string {
  return label === "enquire" ? "Enquire now" : label === "quote" ? "Request a quote" : "Request a price";
}

export function readPriceMode(value: unknown): PriceMode | null {
  return value === "show" || value === "request" ? value : null;
}

export const PRICE_ON_REQUEST = () =>
  new AppError(400, "This product's price is on request. Ask the shop for a price instead.", "PRICE_ON_REQUEST");

export const CART_OFF = () =>
  new AppError(400, "This shop takes enquiries only. Ask the shop about this product instead.", "CART_OFF");

/**
 * Refuses carts and checkouts with products whose price is hidden, so nobody can buy one at a price they never saw,
 * and every cart and checkout while the shop's cart is off (Shop → Settings).
 */
export async function assertPricesShown(websiteId: string, productIds: string[]): Promise<void> {
  const ids = [...new Set(productIds)];
  if (ids.length === 0) return;
  const [website, products] = await Promise.all([
    prisma.website.findUnique({ where: { id: websiteId }, select: { shopPriceRequest: true, shopCartEnabled: true } }),
    prisma.product.findMany({ where: { websiteId, id: { in: ids } }, select: { priceMode: true } }),
  ]);
  if (website?.shopCartEnabled === false) throw CART_OFF();
  const shop = { shopPriceRequest: website?.shopPriceRequest === true };
  if (products.some((product) => hidesPrice(product, shop))) throw PRICE_ON_REQUEST();
}
