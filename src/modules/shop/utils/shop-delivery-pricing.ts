import { distanceFeePaise, roadKm, type DistancePricing, type GeoPoint } from "./shop-delivery-distance.js";
import { matchDeliveryZone, type DeliveryAddress, type ShopDeliveryZoneRule } from "./shop-delivery-zones.js";

/**
 * Delivery charge for an online order. Pure maths, no database: checkout, the cart preview and the
 * storefront all follow these rules, and the server always works the charge out again at checkout.
 */

/** The shop's delivery rule as checkout needs it. */
export type ShopDeliveryRule = {
  enabled: boolean;
  /** flat: one charge everywhere. zones: by PIN code or state. distance: by distance from the shop. */
  mode: "flat" | "zones" | "distance";
  /** Name of the delivery line, such as "Delivery". */
  label: string;
  /** Charge per order, GST included. In zones mode, the charge for addresses outside every zone. */
  flatFeePaise: number;
  /** Free when the goods total after any coupon reaches this. */
  freeAbovePaise: number | null;
  /** True: free delivery is checked on the total after any coupon. False: on the total before it. */
  freeAfterCoupon: boolean;
  /** GST rate inside the charge (already resolved against the shop default). */
  gstPercent: number;
  /** Zones mode: the active zones, in the admin's order. */
  zones: ShopDeliveryZoneRule[];
  /** Zones mode: addresses outside every zone pay flatFeePaise (true) or can't check out (false). */
  deliverOutsideZones: boolean;
  /** Distance mode: where orders leave from. */
  origin: GeoPoint | null;
  /** Distance mode: shopper located by the PIN code's centre, or by the pin they set on a map. */
  locationMethod: "pincode" | "pin";
  /** Distance mode: straight line × this = road distance. */
  roadFactor: number;
  /** Distance mode: no delivery beyond this many km. Null = only the pricing's own limit. */
  maxDistanceKm: number | null;
  distancePricing: DistancePricing | null;
};

/** Why checkout is refused: outside the zones, too far, or the address can't be placed on the map. */
export type DeliveryBlockReason = "area" | "tooFar" | "noLocation";

/** The address as the quote needs it; `location` is already resolved by the shop's location method. */
export type QuoteAddress = DeliveryAddress & { location?: GeoPoint | null };

export type DeliveryQuote = {
  /** The delivery line's name; in zones mode with the zone, such as "Delivery (Kochi city)". */
  label: string;
  /** Zones mode: the zone the address falls in, or null. */
  zoneName: string | null;
  /** The shop doesn't deliver to this address, so checkout is refused. */
  blocked: boolean;
  blockReason: DeliveryBlockReason | null;
  /** Distance mode: estimated road distance, km. */
  distanceKm: number | null;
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
  zones: [],
  deliverOutsideZones: true,
  origin: null,
  locationMethod: "pincode",
  roadFactor: 1.3,
  maxDistanceKm: null,
  distancePricing: null,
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
 * The delivery charge for goods worth `goodsPaise` after any coupon, sent to `address`. `beforeCouponPaise`
 * is the goods total before the coupon; the rule says which of the two the free-delivery amount is
 * checked on. Zones mode needs the address; without one it prices as if outside every zone.
 */
export function quoteDelivery(
  rule: ShopDeliveryRule,
  goodsPaise: number,
  beforeCouponPaise = goodsPaise,
  address?: QuoteAddress | null,
): DeliveryQuote {
  const goods = wholePaise(rule.freeAfterCoupon ? goodsPaise : Math.max(goodsPaise, beforeCouponPaise));
  const baseLabel = rule.label.trim() || FREE_DELIVERY_RULE.label;
  const none = {
    zoneName: null,
    blocked: false,
    blockReason: null,
    distanceKm: null,
    feePaise: 0,
    gstPaise: 0,
    freeApplied: false,
    addForFreePaise: null,
  };
  if (!rule.enabled) return { ...none, label: baseLabel };
  const refuse = (blockReason: DeliveryBlockReason, distanceKm: number | null = null): DeliveryQuote => ({
    ...none,
    label: baseLabel,
    blocked: true,
    blockReason,
    distanceKm,
  });

  let fee = wholePaise(rule.flatFeePaise);
  let freeAbove = rule.freeAbovePaise != null ? wholePaise(rule.freeAbovePaise) : null;
  let label = baseLabel;
  let zoneName: string | null = null;
  let distanceKm: number | null = null;
  if (rule.mode === "distance" && rule.origin && rule.distancePricing) {
    const location = address?.location;
    if (!location) return refuse("noLocation");
    distanceKm = roadKm(rule.origin, location, rule.roadFactor);
    if (rule.maxDistanceKm != null && distanceKm > rule.maxDistanceKm) return refuse("tooFar", distanceKm);
    const distanceFee = distanceFeePaise(rule.distancePricing, distanceKm);
    if (distanceFee == null) return refuse("tooFar", distanceKm);
    fee = distanceFee;
    label = `${baseLabel} (${distanceKm} km)`;
  } else if (rule.mode === "zones") {
    const zone = matchDeliveryZone(rule.zones, address);
    if (zone) {
      zoneName = zone.name;
      label = `${baseLabel} (${zone.name})`;
      fee = wholePaise(zone.feePaise);
      if (zone.freeAbovePaise != null) freeAbove = wholePaise(zone.freeAbovePaise);
    } else if (!rule.deliverOutsideZones) {
      return refuse("area");
    }
  }

  if (fee <= 0) return { ...none, label, zoneName, distanceKm };
  if (freeAbove != null && goods >= freeAbove) {
    return { ...none, label, zoneName, distanceKm, freeApplied: true };
  }
  return {
    label,
    zoneName,
    distanceKm,
    blocked: false,
    blockReason: null,
    feePaise: fee,
    gstPaise: gstInsidePaise(fee, rule.gstPercent),
    freeApplied: false,
    addForFreePaise: freeAbove != null ? freeAbove - goods : null,
  };
}
