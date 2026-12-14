import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fitMessage } from "./voice-message.service.js";

describe("fitMessage", () => {
  it("leaves text that fits alone", () => {
    assert.equal(fitMessage("Do you deliver?", 40), "Do you deliver?");
  });

  it("cuts at the last full sentence", () => {
    assert.equal(
      fitMessage("We need a cake for forty people on Saturday. Can it be chocolate with nuts?", 60),
      "We need a cake for forty people on Saturday.",
    );
  });

  it("falls back to the last whole word", () => {
    assert.equal(fitMessage("one two three four five six seven", 20), "one two three four");
  });
});
