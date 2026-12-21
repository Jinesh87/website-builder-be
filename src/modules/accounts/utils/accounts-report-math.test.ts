import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addSale, keptPurchase, noSales, sumSales, type ReportOrder } from "./accounts-report-math.js";

const line = { quantity: 2, lineTotalPaise: 23_600, taxablePaise: 20_000, gstPaise: 3_600, unitCostPaise: 7_000, isService: false };
const order = (patch: Partial<ReportOrder> = {}): ReportOrder => ({
  totalPaise: 23_600,
  giftCardPaise: 0,
  deliveryPaise: 0,
  deliveryGstPaise: 0,
  items: [line],
  ...patch,
});
const sales = (value: ReportOrder) => {
  const totals = noSales();
  addSale(totals, value);
  return totals;
};

describe("sales in the report", () => {
  it("leaves GST out of sales", () => {
    assert.deepEqual(sales(order()), { count: 1, salesPaise: 20_000, gstPaise: 3_600, costPaise: 14_000, uncostedUnits: 0 });
  });

  it("shares a coupon between sales and GST", () => {
    const half = sales(order({ totalPaise: 11_800 }));
    assert.deepEqual([half.salesPaise, half.gstPaise], [10_000, 1_800]);
  });

  it("counts what a gift card paid as part of the sale", () => {
    const paidByCard = sales(order({ totalPaise: 0, giftCardPaise: 23_600 }));
    assert.deepEqual([paidByCard.salesPaise, paidByCard.gstPaise], [20_000, 3_600]);
  });

  it("adds delivery without its GST", () => {
    const delivered = sales(order({ totalPaise: 29_500, deliveryPaise: 5_900, deliveryGstPaise: 900 }));
    assert.deepEqual([delivered.salesPaise, delivered.gstPaise], [25_000, 4_500]);
  });

  it("points out products without a cost, but not services", () => {
    const mixed = sales(order({ items: [{ ...line, unitCostPaise: null }, { ...line, unitCostPaise: null, isService: true }], totalPaise: 47_200 }));
    assert.deepEqual([mixed.uncostedUnits, mixed.costPaise], [2, 0]);
  });

  it("adds the channels up", () => {
    assert.deepEqual(sumSales([sales(order()), sales(order()), noSales()]).salesPaise, 40_000);
  });
});

describe("purchases in the report", () => {
  it("takes returned goods and their GST off", () => {
    assert.deepEqual(keptPurchase({ totalPaise: 11_800, gstPaise: 1_800, returnedPaise: 5_900 }), { costPaise: 5_000, gstPaise: 900 });
    assert.deepEqual(keptPurchase({ totalPaise: 0, gstPaise: 0, returnedPaise: 0 }), { costPaise: 0, gstPaise: 0 });
  });
});
