import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { addProfit, orderValuePaise } from "./shop-sales-profit.js";

const item = { quantity: 1, lineTotalPaise: 100_000, taxablePaise: 100_000, unitCostPaise: 60_000, variant: null };

function profitOf(totalPaise: number, giftCardPaise: number, deliveryPaise = 0) {
  const totals = { netSalesPaise: 0, costPaise: 0, profitPaise: 0, uncostedItems: 0 };
  addProfit(totals, { totalPaise, giftCardPaise, deliveryPaise, items: [item] });
  return totals;
}

describe("shop sales profit", () => {
  const full = { netSalesPaise: 100_000, costPaise: 60_000, profitPaise: 40_000, uncostedItems: 0 };

  it("is the same however much a gift card paid", () => {
    assert.deepEqual(profitOf(100_000, 0), full);
    assert.deepEqual(profitOf(60_000, 40_000), full);
    assert.deepEqual(profitOf(0, 100_000), full);
    assert.deepEqual(profitOf(0, 105_000, 5_000), full);
  });

  it("still goes down with a discount", () => {
    assert.equal(profitOf(50_000, 40_000).profitPaise, 30_000);
  });

  it("values an order with its gift card part", () => {
    assert.equal(orderValuePaise({ totalPaise: 60_000, giftCardPaise: 40_000 }), 100_000);
  });
});
