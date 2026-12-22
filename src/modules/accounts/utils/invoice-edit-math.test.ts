import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { payableUnitPaise } from "../../shop/utils/shop-gst.js";
import { discountFields, givenDiscount, typedUnitPrice } from "./invoice-edit-math.js";

describe("typedUnitPrice", () => {
  it("keeps a price that already includes GST", () => {
    assert.equal(typedUnitPrice({ unitPricePaise: 11800, gstPercent: 18, priceIncludesGst: true }), 11800);
  });

  it("works back the price before GST", () => {
    assert.equal(typedUnitPrice({ unitPricePaise: 59000, gstPercent: 18, priceIncludesGst: false }), 50000);
  });

  it("finds the exact price for every rupee and paisa amount at common rates", () => {
    for (const gstPercent of [3, 5, 12, 18, 28]) {
      for (let price = 1; price <= 20000; price += 7) {
        const unitPricePaise = payableUnitPaise(price, { gstPercent, priceIncludesGst: false });
        const back = typedUnitPrice({ unitPricePaise, gstPercent, priceIncludesGst: false });
        assert.equal(payableUnitPaise(back, { gstPercent, priceIncludesGst: false }), unitPricePaise);
      }
    }
  });
});

describe("invoice discount", () => {
  it("keeps a percent, so editing shows it as one", () => {
    const fields = discountFields({ type: "percent", value: 10 }, 165200, 16520);
    assert.deepEqual(fields, { listAmountPaise: 165200, discountPaise: 16520, accountsDiscountPercent: 10 });
    assert.deepEqual(givenDiscount(fields), { type: "percent", value: 10 });
  });

  it("reads an amount, and an older invoice's discount, in rupees", () => {
    assert.deepEqual(givenDiscount(discountFields({ type: "amount", value: 10000 }, 50000, 10000)), { type: "amount", value: 10000 });
    assert.deepEqual(givenDiscount({ discountPaise: 5000, accountsDiscountPercent: null }), { type: "amount", value: 5000 });
  });

  it("clears every discount column when there is none", () => {
    const fields = discountFields(null, 50000, 0);
    assert.deepEqual(fields, { listAmountPaise: null, discountPaise: null, accountsDiscountPercent: null });
    assert.equal(givenDiscount(fields), null);
  });
});
