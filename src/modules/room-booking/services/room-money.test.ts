import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dueNowOf, moneyOf } from "./room-money.js";

const pay = (...amounts: number[]) => amounts.map((amountPaise) => ({ amountPaise }));

describe("booking money", () => {
  it("counts payments, refunds and what is still due", () => {
    const money = moneyOf({ status: "CONFIRMED", totalPaise: 672_000, payments: pay(201_600, 100_000), refunds: [] });
    assert.deepEqual(money, { paidPaise: 301_600, refundPaise: 0, netPaidPaise: 301_600, balancePaise: 370_400, extraPaidPaise: 0 });
  });
  it("ignores failed refunds and owes nothing once cancelled", () => {
    const money = moneyOf({
      status: "CANCELLED",
      totalPaise: 672_000,
      payments: pay(201_600),
      refunds: [
        { amountPaise: 100_000, status: "PROCESSED" },
        { amountPaise: 50_000, status: "FAILED" },
      ],
    });
    assert.equal(money.netPaidPaise, 101_600);
    assert.equal(money.balancePaise, 0);
    assert.equal(money.extraPaidPaise, 101_600);
  });
  it("shows money paid over a cheaper total as extra", () => {
    const money = moneyOf({ status: "CHECKED_IN", totalPaise: 300_000, payments: pay(672_000), refunds: [] });
    assert.equal(money.balancePaise, 0);
    assert.equal(money.extraPaidPaise, 372_000);
  });
  it("asks for the advance first, then the rest", () => {
    assert.equal(dueNowOf({ status: "CONFIRMED", payNowPaise: 201_600, balancePaise: 672_000, paidPaise: 0, refundPaise: null }), 201_600);
    assert.equal(dueNowOf({ status: "CONFIRMED", payNowPaise: 201_600, balancePaise: 470_400, paidPaise: 201_600, refundPaise: null }), 470_400);
    assert.equal(dueNowOf({ status: "CONFIRMED", payNowPaise: 672_000, balancePaise: 672_000, paidPaise: 0, refundPaise: null }), 672_000);
    assert.equal(dueNowOf({ status: "CANCELLED", payNowPaise: 672_000, balancePaise: 672_000, paidPaise: 0, refundPaise: null }), 0);
  });
});
