/**
 * Delivery charge for an online order. Pure maths, no database: checkout, the cart preview and the
 * storefront all follow these rules, and the server always works the charge out again at checkout.
 */

/** The shop's delivery rule as checkout needs it. */
export type ShopDeliveryRule = {
  enabled: boolean;
  mode: "flat";
  /** Name of the delivery line, such as "Delivery". */
  label: string;
  /** Charge per order, GST included. */
  flatFeePaise: number;
  /** Free when the goods total after any coupon reaches this. */
  freeAbovePaise: number | null;
  /** True: free delivery is checked on the total after any coupon. False: on the total before it. */
  freeAfterCoupon: boolean;
  /** GST rate inside the charge (already resolved against the shop default). */
  gstPercent: number;
};

export type DeliveryQuote = {
  label: string;
  /** What the shopper pays for delivery, GST included. 0 = free. */
  feePaise: number;
  gstPaise: number;
  /** True when a charge was waived because the order reached the free-delivery amount. */
  freeApplied: boolean;
  /** How much more the goods total needs for free delivery; null when it can't become free. */
  addForFreePaise: number | null;
};

/** No delivery charge: shops that never set one up, and POS sales. */
export const FREE_DELIVERY_RULE: ShopDeliveryRule = {
  enabled: false,
  mode: "flat",
  label: "Delivery",
  flatFeePaise: 0,
  freeAbovePaise: null,
  freeAfterCoupon: true,
  gstPercent: 0,
};

function wholePaise(value: number | null | undefined): number {
  return Math.max(0, Math.round(Number(value) || 0));
}

/** GST part of a GST-inclusive amount. */
export function gstInsidePaise(amountPaise: number, gstPercent: number): number {
  const percent = Math.max(0, Math.min(100, Math.floor(gstPercent || 0)));
  if (percent <= 0 || amountPaise <= 0) return 0;
  return Math.max(0, amountPaise - Math.round(amountPaise / (1 + percent / 100)));
}

/**
 * The delivery charge for goods worth `goodsPaise` after any coupon. `beforeCouponPaise` is the goods
 * total before the coupon; the rule says which of the two the free-delivery amount is checked on.
 */
export function quoteDelivery(rule: ShopDeliveryRule, goodsPaise: number, beforeCouponPaise = goodsPaise): DeliveryQuote {
  const goods = wholePaise(rule.freeAfterCoupon ? goodsPaise : Math.max(goodsPaise, beforeCouponPaise));
  const fee = rule.enabled ? wholePaise(rule.flatFeePaise) : 0;
  const label = rule.label.trim() || FREE_DELIVERY_RULE.label;
  if (fee <= 0) {
    return { label, feePaise: 0, gstPaise: 0, freeApplied: false, addForFreePaise: null };
  }

  const freeAbove = rule.freeAbovePaise != null ? wholePaise(rule.freeAbovePaise) : null;
  if (freeAbove != null && goods >= freeAbove) {
    return { label, feePaise: 0, gstPaise: 0, freeApplied: true, addForFreePaise: null };
  }
  return {
    label,
    feePaise: fee,
    gstPaise: gstInsidePaise(fee, rule.gstPercent),
    freeApplied: false,
    addForFreePaise: freeAbove != null ? freeAbove - goods : null,
  };
}
