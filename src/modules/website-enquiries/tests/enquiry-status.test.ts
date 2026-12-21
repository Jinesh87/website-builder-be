import assert from "node:assert/strict";
import { test } from "node:test";
import { referenceNumber, samePhone } from "../enquiry-status.controller.js";

test("references are read however they are typed", () => {
  for (const value of ["ENQ-12", "enq 12", " 12 ", "ENQ12"]) assert.equal(referenceNumber(value), 12);
  for (const value of ["", "ENQ-", "ENQ-0", "12; drop", "ABC-12", 12, null]) assert.equal(referenceNumber(value), null);
});

test("the phone number must be the same one, however it is written", () => {
  assert.equal(samePhone("+91 98470 12345", "9847012345"), true);
  assert.equal(samePhone("+91 98470 12345", "09847012345"), true);
  assert.equal(samePhone("+91 98470 12345", "9847012346"), false);
  assert.equal(samePhone("+91 98470 12345", "12345"), false);
  assert.equal(samePhone(null, ""), false);
});
