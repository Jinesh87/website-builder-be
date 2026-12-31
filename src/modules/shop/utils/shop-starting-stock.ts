import { isSponsorshipCategory } from "./shop-sponsorships.js";

const PLENTY = 9999;

/**
 * Stock a brand-new product choice starts with. Goods start at 0 until the owner counts them in; a festival
 * sponsorship is not a thing that runs out, so a new one (or a new amount of one) can be sponsored right away.
 */
export function startingStock(categoryName: string | null | undefined): number {
  return isSponsorshipCategory(categoryName) ? PLENTY : 0;
}
