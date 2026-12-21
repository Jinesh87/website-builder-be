import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { invoiceLabel, prefixClashesWithShop, purchaseLabel, purchaseLine, returnValue, spreadDiscount } from "./accounts-math.js";

const line = (lineTotalPaise: number, gstPercent: number) => {
  const taxablePaise = Math.round((lineTotalPaise * 100) / (100 + gstPercent));
  return { lineTotalPaise, gstPercent, taxablePaise, gstPaise: lineTotalPaise - taxablePaise };
};

describe("numbering", () => {
  it("pads to four digits and keeps going after that", () => {
    assert.equal(invoiceLabel("INV-A", 1), "INV-A0001");
    assert.equal(invoiceLabel("INV-A", 12345), "INV-A12345");
    assert.equal(purchaseLabel(7), "PUR-0007");
  });

  it("refuses prefixes that could repeat a shop invoice number", () => {
    for (const prefix of ["INV-", "inv-", "INV-1"]) assert.equal(prefixClashesWithShop(prefix), true, prefix);
    for (const prefix of ["INV-A", "INV", "26-27/", "RH-"]) assert.equal(prefixClashesWithShop(prefix), false, prefix);
  });
});

describe("spreadDiscount", () => {
  it("takes off exactly the discount and keeps taxable + GST equal to each line", () => {
    const lines = [line(9_999, 18), line(3_333, 5), line(1, 0)];
    const after = spreadDiscount(lines, 1_000);
    assert.equal(after.reduce((sum, row) => sum + row.lineTotalPaise, 0), 13_333 - 1_000);
    for (const row of after) assert.equal(row.taxablePaise + row.gstPaise, row.lineTotalPaise);
  });

  it("can discount everything, and changes nothing without a discount", () => {
    const lines = [line(500, 18), line(700, 12)];
    assert.deepEqual(spreadDiscount(lines, 0), lines);
    assert.ok(spreadDiscount(lines, 1_200).every((row) => row.lineTotalPaise === 0 && row.gstPaise === 0));
  });

  it("lowers GST with the price", () => {
    const [row] = spreadDiscount([line(11_800, 18)], 1_180);
    assert.deepEqual([row!.taxablePaise, row!.gstPaise], [9_000, 1_620]);
  });
});

describe("purchases", () => {
  it("adds GST on top of the cost", () => {
    assert.deepEqual(purchaseLine(3, 10_050, 18), { taxablePaise: 30_150, gstPaise: 5_427, totalPaise: 35_577 });
  });

  it("returning bit by bit adds up to the whole line", () => {
    const bought = { quantity: 3, totalPaise: 1_000 };
    const parts = [0, 1, 2].map((alreadyReturned) => returnValue({ ...bought, alreadyReturned }, 1));
    assert.equal(parts.reduce((sum, value) => sum + value, 0), 1_000);
    assert.equal(returnValue({ ...bought, alreadyReturned: 0 }, 3), 1_000);
  });
});
