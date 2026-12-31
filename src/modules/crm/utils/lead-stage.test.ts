import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { stageForStatus, statusForStage } from "./lead-stage.js";

describe("lead stages and old statuses", () => {
  it("shows every stage as one old status", () => {
    assert.equal(statusForStage("NEW"), "NEW");
    assert.equal(statusForStage("QUALIFIED"), "IN_PROGRESS");
    assert.equal(statusForStage("ON_HOLD"), "IN_PROGRESS");
    assert.equal(statusForStage("LOST"), "RESOLVED");
    assert.equal(statusForStage("SPAM"), "SPAM");
  });

  it("keeps the stage when the old status already matches it", () => {
    assert.equal(stageForStatus("NEGOTIATION", "IN_PROGRESS"), "NEGOTIATION");
    assert.equal(stageForStatus("LOST", "RESOLVED"), "LOST");
  });

  it("moves the stage when the old status changes", () => {
    assert.equal(stageForStatus("NEW", "IN_PROGRESS"), "CONTACTED");
    assert.equal(stageForStatus("QUALIFIED", "RESOLVED"), "WON");
    assert.equal(stageForStatus("WON", "NEW"), "NEW");
    assert.equal(stageForStatus("CONTACTED", "SPAM"), "SPAM");
  });
});
