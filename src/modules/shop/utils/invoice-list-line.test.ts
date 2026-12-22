import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { spreadDiscount } from "../../accounts/utils/accounts-math.js";
import { lineBeforeDiscount } from "./invoice-list-line.js";

const line = (unitPricePaise: number, quantity: number, gstPercent: number) => {
  const lineTotalPaise = unitPricePaise * quantity;
  const taxablePaise = Math.round((lineTotalPaise * 100) / (100 + gstPercent));
  return { unitPricePaise, quantity, lineTotalPaise, gstPercent, taxablePaise, gstPaise: lineTotalPaise - taxablePaise };
};

describe("lineBeforeDiscount", () => {
  it("gives a line without a discount back exactly as saved", () => {
    const saved = { ...line(11800, 3, 18), taxablePaise: 30001, gstPaise: 5399 };
    assert.deepEqual(lineBeforeDiscount(saved), { taxablePaise: 30001, gstPaise: 5399, totalPaise: 35400 });
  });

  it("undoes each line's share of a spread discount", () => {
    const lines = [line(11800, 10, 18), line(118000, 2, 18), line(50000, 1, 0)];
    const spread = spreadDiscount(lines, 10000);
    const before = spread.map(lineBeforeDiscount);
    assert.deepEqual(before.map((row) => row.totalPaise), [118000, 236000, 50000]);
    assert.equal(before.reduce((sum, row) => sum + row.totalPaise, 0) - 10000, spread.reduce((sum, row) => sum + row.lineTotalPaise, 0));
    for (const row of before) assert.equal(row.taxablePaise + row.gstPaise, row.totalPaise);
    assert.deepEqual(before[2], { taxablePaise: 50000, gstPaise: 0, totalPaise: 50000 });
  });
});
