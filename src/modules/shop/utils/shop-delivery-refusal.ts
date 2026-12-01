import type { DeliveryQuote, ShopDeliveryRule } from "./shop-delivery-pricing.js";

/** What the shopper is told when checkout is refused because the shop can't deliver to the address. */
export function deliveryRefusal(quote: DeliveryQuote, rule: ShopDeliveryRule, postalCode: string | null | undefined): string {
  const pin = String(postalCode ?? "").trim();
  if (quote.blockReason === "tooFar") {
    const limit = rule.maxDistanceKm ?? lastBandKm(rule);
    return `Sorry, this address is about ${quote.distanceKm} km away${limit ? ` and we deliver up to ${limit} km` : ""}. Choose a closer address.`;
  }
  if (quote.blockReason === "noLocation") {
    return rule.locationMethod === "pin"
      ? "Set this address's location on the map so we can work out delivery, then try again."
      : pin
        ? `We couldn't find PIN code ${pin}. Check the PIN code on your address.`
        : "Add a PIN code to your address so we can work out delivery.";
  }
  return pin
    ? `Sorry, we don't deliver to PIN code ${pin} yet. Choose another address.`
    : "Sorry, we don't deliver to this address yet. Choose another address.";
}

function lastBandKm(rule: ShopDeliveryRule): number | null {
  const pricing = rule.distancePricing;
  if (pricing?.kind !== "bands" || !pricing.bands.length) return null;
  return Math.max(...pricing.bands.map((band) => band.uptoKm));
}
