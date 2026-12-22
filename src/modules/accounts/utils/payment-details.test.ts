import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { paymentDetailLines, paymentDetailsData, readPaymentDetails, upiLink } from "./payment-details.js";

const none = { accountName: null, bankName: null, accountNumber: null, ifsc: null, branch: null, upiId: null };

describe("payment details", () => {
  it("saves only what was sent, trimmed, with IFSC in capitals and empty fields cleared", () => {
    assert.deepEqual(paymentDetailsData({ ifsc: " sbin0001234 ", bankName: "", upiId: undefined }), { payIfsc: "SBIN0001234", payBankName: null });
  });

  it("reads back what was saved", () => {
    const row = { payAccountName: "A", payBankName: "B", payAccountNumber: "1", payIfsc: "I", payBranch: "Br", payUpiId: "u@x" };
    assert.deepEqual(readPaymentDetails(row), { accountName: "A", bankName: "B", accountNumber: "1", ifsc: "I", branch: "Br", upiId: "u@x" });
  });

  it("prints the bank lines in order, skipping empty ones", () => {
    const lines = paymentDetailLines({ ...none, accountName: "Sharma Hardware", accountNumber: "123456789012", ifsc: "SBIN0001234", upiId: "sharma@okaxis" });
    assert.deepEqual(
      lines.map((line) => line.label),
      ["Account name", "Account number", "IFSC", "UPI ID"],
    );
  });

  it("leaves the bank out without an account number, and prints nothing when nothing is set", () => {
    assert.deepEqual(paymentDetailLines({ ...none, bankName: "SBI", upiId: "a@b" }), [{ label: "UPI ID", value: "a@b" }]);
    assert.deepEqual(paymentDetailLines(none), []);
  });
});

describe("upiLink", () => {
  it("fills in the payee, amount in rupees, and the invoice as the note", () => {
    assert.equal(
      upiLink("sharma@okaxis", "Sharma & Sons", 150050, "Invoice INV-A0001"),
      "upi://pay?pa=sharma@okaxis&pn=Sharma%20%26%20Sons&am=1500.50&cu=INR&tn=Invoice%20INV-A0001",
    );
  });
});
