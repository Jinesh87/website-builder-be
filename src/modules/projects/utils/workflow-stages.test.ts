import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { WorkflowStage } from "../types/projects.types.js";
import { billPercent, cleanStages, totalDays } from "./workflow-stages.js";

const stage = (name: string, more: Partial<WorkflowStage> = {}): WorkflowStage => ({
  id: "",
  name,
  enabled: true,
  days: null,
  ownerUserId: null,
  ownerTeam: null,
  tasks: [],
  approval: "none",
  waitsForPrevious: true,
  files: "allowed",
  billing: "none",
  billPercent: 0,
  remindBeforeDays: null,
  remindOverdue: true,
  ...more,
});
const nobody = new Set<string>();
const kept = "5b8f2a52-4a1e-4c9e-9d2f-0c6b1d7e8a90";

describe("cleanStages", () => {
  it("gives new stages ids, keeps good ones and tidies text", () => {
    const [first, second] = cleanStages([stage(" Site visit ", { id: kept, ownerTeam: " ", tasks: [" Measure ", ""] }), stage("Design")], nobody);
    assert.deepEqual([first.id, first.name, first.ownerTeam, first.tasks], [kept, "Site visit", null, ["Measure"]]);
    assert.match(second.id, /^[0-9a-f-]{36}$/);
  });

  it("makes the first running stage wait, skipping turned-off ones", () => {
    const stages = cleanStages([stage("A", { enabled: false }), stage("B", { waitsForPrevious: false }), stage("C", { waitsForPrevious: false })], nobody);
    assert.deepEqual(stages.map((s) => s.waitsForPrevious), [true, true, false]);
  });

  it("refuses the same name twice, no stage on, an unknown person and bills over 100%", () => {
    assert.throws(() => cleanStages([stage("Design"), stage("design")], nobody), /Two stages/);
    assert.throws(() => cleanStages([stage("A", { enabled: false })], nobody), /at least one/);
    assert.throws(() => cleanStages([stage("A", { ownerUserId: kept })], nobody), /isn't in your team/);
    assert.doesNotThrow(() => cleanStages([stage("A", { ownerUserId: kept })], new Set([kept])));
    const over = [stage("A", { billing: "milestone", billPercent: 60 }), stage("B", { billing: "milestone", billPercent: 50 })];
    assert.throws(() => cleanStages(over, nobody), /110%/);
  });

  it("counts a bill % only for milestone and WIP billing on stages that are on", () => {
    const stages = cleanStages(
      [stage("A", { billing: "claim", billPercent: 40 }), stage("B", { billing: "milestone", billPercent: 30 }), stage("W", { billing: "wip", billPercent: 20 }), stage("C", { enabled: false, billing: "milestone", billPercent: 90 })],
      nobody,
    );
    assert.equal(stages[0].billPercent, 0);
    assert.equal(stages[2].billPercent, 20);
    assert.equal(billPercent(stages), 50);
  });
});

describe("totalDays", () => {
  it("counts parallel stages once and skips turned-off ones", () => {
    const stages = [stage("A", { days: 2 }), stage("B", { days: 10 }), stage("C", { days: 4, waitsForPrevious: false }), stage("D", { days: 50, enabled: false })];
    assert.equal(totalDays(stages), 12);
  });
});
