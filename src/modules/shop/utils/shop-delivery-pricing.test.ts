import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FREE_DELIVERY_RULE, gstInsidePaise, quoteDelivery, type ShopDeliveryRule } from "./shop-delivery-pricing.js";

const flat = (over: Partial<ShopDeliveryRule> = {}): ShopDeliveryRule => ({
  ...FREE_DELIVERY_RULE,
  enabled: true,
  flatFeePaise: 4900,
  ...over,
});

describe("quoteDelivery", () => {
  it("charges nothing when delivery charges are off", () => {
    assert.deepEqual(quoteDelivery(FREE_DELIVERY_RULE, 50_000), {
      label: "Delivery",
      zoneName: null,
      blocked: false,
      blockReason: null,
      distanceKm: null,
      feePaise: 0,
      gstPaise: 0,
      freeApplied: false,
      addForFreePaise: null,
    });
  });

  it("charges the flat fee and says how much more makes it free", () => {
    const quote = quoteDelivery(flat({ freeAbovePaise: 99_900 }), 60_000);
    assert.equal(quote.feePaise, 4900);
    assert.equal(quote.addForFreePaise, 39_900);
    assert.equal(quote.freeApplied, false);
  });

  it("waives the fee from the free-delivery amount upwards", () => {
    const atThreshold = quoteDelivery(flat({ freeAbovePaise: 99_900 }), 99_900);
    assert.equal(atThreshold.feePaise, 0);
    assert.equal(atThreshold.freeApplied, true);
  });

  it("checks free delivery before or after the coupon, as the shop chooses", () => {
    // ₹1,200 of goods with a ₹300 coupon: ₹900 after the coupon, free delivery from ₹999.
    assert.equal(quoteDelivery(flat({ freeAbovePaise: 99_900 }), 90_000, 120_000).feePaise, 4900);
    const before = quoteDelivery(flat({ freeAbovePaise: 99_900, freeAfterCoupon: false }), 90_000, 120_000);
    assert.equal(before.feePaise, 0);
    assert.equal(before.freeApplied, true);
  });

  it("splits out the GST inside the fee", () => {
    const quote = quoteDelivery(flat({ flatFeePaise: 5900, gstPercent: 18 }), 10_000);
    assert.equal(quote.gstPaise, 900);
    assert.equal(gstInsidePaise(5900, 0), 0);
  });

  it("falls back to the default label", () => {
    const quote = quoteDelivery(flat({ label: "  " }), 10_000);
    assert.equal(quote.label, "Delivery");
  });
});

describe("quoteDelivery by zone", () => {
  const kochi = { name: "Kochi city", pincodes: ["682001"], pincodePrefixes: ["6820"], states: [], feePaise: 2900, freeAbovePaise: 49_900 };
  const kerala = { name: "Kerala", pincodes: [], pincodePrefixes: [], states: ["Kerala"], feePaise: 5900, freeAbovePaise: null };
  const zoned = (over: Partial<ShopDeliveryRule> = {}) =>
    flat({ mode: "zones", flatFeePaise: 9900, freeAbovePaise: 99_900, zones: [kerala, kochi], ...over });

  it("charges the zone the address falls in", () => {
    const city = quoteDelivery(zoned(), 30_000, 30_000, { postalCode: "682 016", state: "kerala" });
    assert.equal(city.feePaise, 2900);
    assert.equal(city.label, "Delivery (Kochi city)");
    assert.equal(city.zoneName, "Kochi city");
    assert.equal(city.addForFreePaise, 19_900);
    const state = quoteDelivery(zoned(), 30_000, 30_000, { postalCode: "695001", state: "KERALA" });
    assert.equal(state.feePaise, 5900);
    assert.equal(state.zoneName, "Kerala");
  });

  it("uses the zone's free amount, else the shop's", () => {
    assert.equal(quoteDelivery(zoned(), 50_000, 50_000, { postalCode: "682016" }).freeApplied, true);
    assert.equal(quoteDelivery(zoned(), 50_000, 50_000, { postalCode: "695001", state: "Kerala" }).feePaise, 5900);
    assert.equal(quoteDelivery(zoned(), 99_900, 99_900, { postalCode: "695001", state: "Kerala" }).freeApplied, true);
  });

  it("charges the outside fee, or refuses, outside every zone", () => {
    const outside = quoteDelivery(zoned(), 30_000, 30_000, { postalCode: "560001", state: "Karnataka" });
    assert.equal(outside.feePaise, 9900);
    assert.equal(outside.label, "Delivery");
    assert.equal(outside.blocked, false);
    const refused = quoteDelivery(zoned({ deliverOutsideZones: false }), 30_000, 30_000, { postalCode: "560001", state: "Karnataka" });
    assert.equal(refused.blocked, true);
    assert.equal(refused.feePaise, 0);
  });

  it("gives a zone with no charge free delivery", () => {
    const free = quoteDelivery(zoned({ zones: [{ ...kochi, feePaise: 0 }] }), 10_000, 10_000, { postalCode: "682001" });
    assert.equal(free.feePaise, 0);
    assert.equal(free.zoneName, "Kochi city");
    assert.equal(free.blocked, false);
  });

  it("ignores zones in flat mode", () => {
    const quote = quoteDelivery(flat({ zones: [kochi] }), 10_000, 10_000, { postalCode: "682001" });
    assert.equal(quote.feePaise, 4900);
    assert.equal(quote.zoneName, null);
  });
});

describe("quoteDelivery by distance", () => {
  // Shop at Kochi MG Road; Edappally is about 7.6 km away in a straight line.
  const shop = { lat: 9.967, lng: 76.2858 };
  const near = { lat: 9.9688, lng: 76.2981 }; // ~1.35 km straight → 1.8 km road
  const far = { lat: 10.0261, lng: 76.3125 }; // ~7.2 km straight → 9.4 km road
  const banded = (over: Partial<ShopDeliveryRule> = {}) =>
    flat({
      mode: "distance",
      origin: shop,
      roadFactor: 1.3,
      maxDistanceKm: null,
      distancePricing: { kind: "bands", bands: [{ uptoKm: 3, feePaise: 2000 }, { uptoKm: 6, feePaise: 4000 }, { uptoKm: 10, feePaise: 7000 }] },
      ...over,
    });

  it("charges the band the road distance falls in", () => {
    const close = quoteDelivery(banded(), 30_000, 30_000, { location: near });
    assert.equal(close.feePaise, 2000);
    assert.equal(close.distanceKm, 1.8);
    assert.equal(close.label, "Delivery (1.8 km)");
    const further = quoteDelivery(banded(), 30_000, 30_000, { location: far });
    assert.equal(further.feePaise, 7000);
    assert.equal(further.distanceKm, 9.4);
  });

  it("refuses beyond the last band, beyond the maximum, and without a location", () => {
    assert.equal(quoteDelivery(banded({ distancePricing: { kind: "bands", bands: [{ uptoKm: 5, feePaise: 2000 }] } }), 30_000, 30_000, { location: far }).blockReason, "tooFar");
    const capped = quoteDelivery(banded({ maxDistanceKm: 8 }), 30_000, 30_000, { location: far });
    assert.equal(capped.blocked, true);
    assert.equal(capped.blockReason, "tooFar");
    assert.equal(capped.distanceKm, 9.4);
    assert.equal(quoteDelivery(banded(), 30_000, 30_000, { postalCode: "682016" }).blockReason, "noLocation");
  });

  it("charges a base plus every started km after it", () => {
    const perKm = banded({ distancePricing: { kind: "perKm", baseKm: 2, basePaise: 2000, perKmPaise: 800 } });
    assert.equal(quoteDelivery(perKm, 30_000, 30_000, { location: near }).feePaise, 2000);
    // 9.4 km: ₹20 for 2 km, then 8 started km × ₹8.
    assert.equal(quoteDelivery(perKm, 30_000, 30_000, { location: far }).feePaise, 2000 + 8 * 800);
  });

  it("still gives free delivery from the free amount", () => {
    const quote = quoteDelivery(banded({ freeAbovePaise: 50_000 }), 60_000, 60_000, { location: far });
    assert.equal(quote.feePaise, 0);
    assert.equal(quote.freeApplied, true);
    assert.equal(quote.distanceKm, 9.4);
  });
});
