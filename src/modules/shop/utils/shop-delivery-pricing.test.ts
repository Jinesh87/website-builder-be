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
