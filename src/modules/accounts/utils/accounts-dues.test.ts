import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addDays, invoiceDue, invoiceStatus, isOverdue, paymentProblem, phoneKey, purchaseDue, purchaseStatus } from "./accounts-dues.js";

const invoice = (accountsPaidPaise: number, status = "DELIVERED", totalPaise = 100_000) => ({ totalPaise, accountsPaidPaise, status });
const purchase = (paidPaise: number, returnedPaise = 0, paymentsKnown = true) => ({ totalPaise: 100_000, returnedPaise, paidPaise, paymentsKnown });

describe("invoice dues", () => {
  it("follows part payments until nothing is due", () => {
    assert.deepEqual([invoiceDue(invoice(0)), invoiceStatus(invoice(0))], [100_000, "unpaid"]);
    assert.deepEqual([invoiceDue(invoice(40_000)), invoiceStatus(invoice(40_000))], [60_000, "partial"]);
    assert.deepEqual([invoiceDue(invoice(100_000)), invoiceStatus(invoice(100_000))], [0, "paid"]);
  });

  it("counts a free invoice as paid", () => assert.equal(invoiceStatus(invoice(0, "DELIVERED", 0)), "paid"));

  it("owes the customer what they paid on a cancelled invoice", () => {
    assert.equal(invoiceDue(invoice(40_000, "CANCELLED")), -40_000);
    assert.equal(invoiceStatus(invoice(40_000, "CANCELLED")), "cancelled");
  });
});

describe("purchase dues", () => {
  it("takes returned goods off", () => {
    assert.deepEqual([purchaseDue(purchase(20_000, 30_000)), purchaseStatus(purchase(20_000, 30_000))], [50_000, "partial"]);
    assert.equal(purchaseStatus(purchase(0, 100_000)), "paid");
  });

  it("expects money back once more was paid than kept", () => {
    assert.deepEqual([purchaseDue(purchase(100_000, 30_000)), purchaseStatus(purchase(100_000, 30_000))], [-30_000, "refund"]);
  });

  it("owes nothing on purchases from before payments were recorded", () => {
    assert.deepEqual([purchaseDue(purchase(0, 0, false)), purchaseStatus(purchase(0, 0, false))], [0, "unknown"]);
  });
});

describe("recording a payment", () => {
  it("never takes more than is due, either way", () => {
    assert.equal(paymentProblem(60_000, 60_000, false), null);
    assert.equal(paymentProblem(60_000, 60_001, false), "too-much");
    assert.equal(paymentProblem(0, 1, false), "nothing-due");
    assert.equal(paymentProblem(60_000, 1, true), "nothing-due");
    assert.equal(paymentProblem(-40_000, 40_000, true), null);
    assert.equal(paymentProblem(-40_000, 40_001, true), "too-much");
  });
});

describe("matching phones", () => {
  it("ignores spaces, the country code and a leading zero", () => {
    for (const phone of ["9876543210", "+91 98765 43210", "098765-43210"]) assert.equal(phoneKey(phone), "9876543210");
    assert.equal(phoneKey("12345"), null);
    assert.equal(phoneKey(null), null);
  });
});

describe("due dates", () => {
  const due = (dueOn: string | null, paid = 0, status = "DELIVERED") => ({ ...invoice(paid, status), dueOn });

  it("is overdue only after the due day, while something is still due", () => {
    assert.equal(isOverdue(due("2026-12-21"), "2026-12-22"), true);
    assert.equal(isOverdue(due("2026-12-22"), "2026-12-22"), false);
    assert.equal(isOverdue(due("2026-12-21", 40_000), "2026-12-22"), true);
    assert.equal(isOverdue(due("2026-12-21", 100_000), "2026-12-22"), false);
  });

  it("never is for a cancelled invoice or one without a due date", () => {
    assert.equal(isOverdue(due("2026-12-01", 0, "CANCELLED"), "2026-12-22"), false);
    assert.equal(isOverdue(due(null), "2026-12-22"), false);
  });

  it("counts days across months and years", () => {
    assert.equal(addDays("2026-12-22", 0), "2026-12-22");
    assert.equal(addDays("2026-12-22", 15), "2027-01-06");
    assert.equal(addDays("2027-02-20", 30), "2027-03-22");
  });
});
