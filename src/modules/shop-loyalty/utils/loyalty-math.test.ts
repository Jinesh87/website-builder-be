import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEFAULT_LOYALTY_RULE, expiryFrom, pointsEarned, redeemQuote } from "./loyalty-math.js";

const rule = DEFAULT_LOYALTY_RULE; // 5 per ₹100, 1 point = ₹1, min 100, max 50%

describe("pointsEarned", () => {
  it("gives the rate per ₹100, rounded down", () => {
    assert.equal(pointsEarned(100_000, rule), 50); // ₹1,000
    assert.equal(pointsEarned(119_900, rule), 59); // ₹1,199 → 59.95
    assert.equal(pointsEarned(1_900, rule), 0); // ₹19
  });

  it("gives nothing for nothing paid or a zero rate", () => {
    assert.equal(pointsEarned(0, rule), 0);
    assert.equal(pointsEarned(50_000, { earnPointsPer100: 0 }), 0);
  });
});

describe("redeemQuote", () => {
  it("uses the whole balance when it fits under the cap", () => {
    assert.deepEqual(redeemQuote(200, 100_000, rule), { points: 200, discountPaise: 20_000 });
  });

  it("stops at the owner's share of the products", () => {
    // ₹1,000 of products, 50% → ₹500 → 500 points.
    assert.deepEqual(redeemQuote(1_200, 100_000, rule), { points: 500, discountPaise: 50_000 });
  });

  it("needs the minimum balance", () => {
    assert.deepEqual(redeemQuote(99, 100_000, rule), { points: 0, discountPaise: 0 });
  });

  it("always leaves at least ₹1 to charge", () => {
    const all = { ...rule, maxRedeemPercent: 100, minRedeemPoints: 1 };
    assert.deepEqual(redeemQuote(5_000, 50_000, all), { points: 499, discountPaise: 49_900 });
  });

  it("works with points worth less than a rupee", () => {
    const quarter = { ...rule, pointValuePaise: 25 }; // 4 points = ₹1
    assert.deepEqual(redeemQuote(1_000, 100_000, quarter), { points: 1_000, discountPaise: 25_000 });
    assert.deepEqual(redeemQuote(10_000, 100_000, quarter), { points: 2_000, discountPaise: 50_000 });
  });

  it("gives nothing when the cap is below one point", () => {
    assert.deepEqual(redeemQuote(500, 150, rule), { points: 0, discountPaise: 0 });
  });
});

describe("expiryFrom", () => {
  it("adds whole months", () => {
    assert.equal(expiryFrom(new Date("2026-03-10T05:00:00Z"), 12)?.toISOString(), "2027-03-10T05:00:00.000Z");
  });

  it("keeps to the end of a shorter month", () => {
    assert.equal(expiryFrom(new Date("2026-01-31T00:00:00Z"), 1)?.toISOString(), "2026-02-28T00:00:00.000Z");
  });

  it("never expires without months", () => {
    assert.equal(expiryFrom(new Date(), null), null);
    assert.equal(expiryFrom(new Date(), 0), null);
  });
});
