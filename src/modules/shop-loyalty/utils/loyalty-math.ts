/**
 * Loyalty points arithmetic, shared by checkout (which is the authority) and the views. The live cart repeats
 * redeemQuote() for display in site-kit/shop-loyalty-script.ts; keep the two in step.
 */
import type { LoyaltyRedeemQuote, LoyaltyRule } from "../types/shop-loyalty.types.js";

/** An order must still charge at least ₹1 after points (Razorpay's minimum). */
export const MIN_CHARGE_PAISE = 100;

export const DEFAULT_LOYALTY_RULE: LoyaltyRule = {
  earnPointsPer100: 5,
  pointValuePaise: 100,
  minRedeemPoints: 100,
  maxRedeemPercent: 50,
  expiryMonths: 12,
};

/** Points earned on what was paid for products (after coupon and points), rounded down. */
export function pointsEarned(paidGoodsPaise: number, rule: Pick<LoyaltyRule, "earnPointsPer100">): number {
  if (paidGoodsPaise <= 0 || rule.earnPointsPer100 <= 0) return 0;
  return Math.floor((paidGoodsPaise * rule.earnPointsPer100) / 10_000);
}

/**
 * How many points a shopper with `balance` may use on products worth `goodsPaise` (after any coupon), and what
 * they take off: nothing below the minimum balance, never more than the owner's share of the products, and the
 * order still charges at least ₹1.
 */
export function redeemQuote(balance: number, goodsPaise: number, rule: LoyaltyRule): LoyaltyRedeemQuote {
  const none = { points: 0, discountPaise: 0 };
  if (balance <= 0 || balance < rule.minRedeemPoints || rule.pointValuePaise <= 0) return none;
  const cap = Math.min(Math.floor((goodsPaise * rule.maxRedeemPercent) / 100), goodsPaise - MIN_CHARGE_PAISE);
  if (cap < rule.pointValuePaise) return none;
  const points = Math.min(balance, Math.floor(cap / rule.pointValuePaise));
  return { points, discountPaise: points * rule.pointValuePaise };
}

/** When points earned at `from` expire; null when the shop's points never expire. */
export function expiryFrom(from: Date, months: number | null): Date | null {
  if (!months || months <= 0) return null;
  const at = new Date(from);
  const day = at.getUTCDate();
  at.setUTCDate(1);
  at.setUTCMonth(at.getUTCMonth() + months);
  // 31 Jan + 1 month is the last day of February, not 3 March.
  const lastDay = new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth() + 1, 0)).getUTCDate();
  at.setUTCDate(Math.min(day, lastDay));
  return at;
}
