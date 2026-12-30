import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { claimLineTotal, splitByGst, wipDue } from "./project-billing.js";

describe("project billing", () => {
  it("splits a bill over the GST rates of the agreed work, to the paisa", () => {
    const parts = splitByGst(100_001, [
      { gstPercent: 18, totalPaise: 300_000 },
      { gstPercent: 5, totalPaise: 100_000 },
      { gstPercent: 18, totalPaise: 100_000 },
    ]);
    assert.deepEqual(parts, [
      { gstPercent: 18, totalPaise: 80_001 },
      { gstPercent: 5, totalPaise: 20_000 },
    ]);
    assert.deepEqual(splitByGst(500, []), []);
  });

  it("bills WIP for work done less what was billed", () => {
    // Stage = 40% of ₹10,00,000 = ₹4,00,000; 50% done = ₹2,00,000; ₹1,50,000 billed before.
    assert.equal(wipDue(100_000_000, 40, 50, 15_000_000), 5_000_000);
    assert.equal(wipDue(100_000_000, 40, 10, 15_000_000), 0);
  });

  it("adds GST to a claim line", () => {
    assert.equal(claimLineTotal({ quantity: 3, ratePaise: 10_000, gstPercent: 18 }), 35_400);
  });
});
