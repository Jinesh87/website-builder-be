import type { ShopLoyaltyEntryKind } from "../../../generated/prisma/client.js";

/** The owner's loyalty points rules for one shop (Shop → Loyalty points). */
export type LoyaltyRule = {
  /** Points earned for every ₹100 paid for products. */
  earnPointsPer100: number;
  /** What one point takes off at checkout, in paise. */
  pointValuePaise: number;
  /** A shopper needs at least this many points before they can use them. */
  minRedeemPoints: number;
  /** Points pay for at most this share of an order's products, in percent. */
  maxRedeemPercent: number;
  /** Points expire this many months after they are earned; null = never. */
  expiryMonths: number | null;
};

/** Shop → Loyalty points settings, as the dashboard reads and saves them. */
export type LoyaltySettingsView = LoyaltyRule & {
  enabled: boolean;
};

export type LoyaltySettingsInput = Partial<LoyaltySettingsView>;

/** What a shopper's points would take off an order. */
export type LoyaltyRedeemQuote = {
  points: number;
  discountPaise: number;
};

/** One line of a shopper's points history. */
export type LoyaltyEntryView = {
  id: string;
  kind: ShopLoyaltyEntryKind;
  points: number;
  note: string | null;
  orderNumber: number | null;
  createdAt: string;
  /** Lots only: what is left and when it expires. */
  remaining: number;
  expiresAt: string | null;
};

/** The live site's points block: balance, what it is worth, what expires next, and the rules for the cart. */
export type LoyaltyCustomerView = {
  enabled: true;
  balance: number;
  /** What the balance takes off at checkout, in paise. */
  valuePaise: number;
  /** Points on the way from orders not yet delivered. */
  pendingPoints: number;
  /** The next points to expire, if any. */
  nextExpiry: { points: number; on: string } | null;
  rule: LoyaltyRule;
  history: LoyaltyEntryView[];
};

/** What the live site needs to say "Earn 45 points" (product pages, guest carts). */
export type LoyaltyPublicRule = { enabled: false } | { enabled: true; earnPointsPer100: number; pointValuePaise: number };

/** Shop → Loyalty points: totals across all shoppers. */
export type LoyaltySummaryView = {
  given: number;
  used: number;
  expired: number;
  /** Points shoppers hold now, and what they are worth at checkout. */
  outstanding: number;
  outstandingValuePaise: number;
  members: number;
};

/** Shop → Loyalty points: one shopper and their balance. */
export type LoyaltyMemberView = {
  customerId: string;
  fullName: string;
  email: string;
  balance: number;
  earned: number;
  used: number;
  lastActivityAt: string | null;
};

export type LoyaltyAdjustInput = {
  /** Positive adds points, negative removes them. */
  points: number;
  note: string;
};
