import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { WorkflowStage } from "../types/projects.types.js";
import { mergeTasks, planStages, type CurrentStage } from "./stage-plan.js";

const ids = Object.fromEntries("abcde".split("").map((key) => [key, `5b8f2a52-4a1e-4c9e-9d2f-0c6b1d7e8a9${key}`]));
const base = { days: 2, ownerUserId: null, ownerTeam: null, approval: "none", waitsForPrevious: true, files: "allowed", billing: "none", billPercent: 0, remindBeforeDays: null, remindOverdue: true } as const;
const now = (key: string, more: Partial<CurrentStage> = {}): CurrentStage => ({ ...base, id: ids[key], name: key.toUpperCase(), tasks: [], status: "WAITING", hasFiles: false, hasStock: false, hasClaims: false, hasBills: false, ...more });
const want = (key: string, more: Partial<WorkflowStage> = {}): WorkflowStage => ({ ...base, id: ids[key] ?? "", name: key.toUpperCase(), enabled: true, tasks: [], ...more });
const nobody = new Set<string>();
const fails = (code: string, current: CurrentStage[], wanted: WorkflowStage[]) => assert.throws(() => planStages(current, wanted, nobody), (error: { code?: string }) => error.code === code);

describe("planStages", () => {
  it("adds, reorders, renames and removes waiting stages", () => {
    const plan = planStages([now("a", { status: "IN_PROGRESS" }), now("b"), now("c")], [want("a"), want("c", { name: "Final check" }), want("new")], nobody);
    assert.deepEqual(plan.stages.map((stage) => [stage.name, stage.isNew]), [["A", false], ["Final check", false], ["NEW", true]]);
    assert.deepEqual(plan.removed, [ids.b]);
  });

  it("keeps ticks of tasks that are still listed", () => {
    const tasks = [{ id: "1", text: "Measure", done: true }, { id: "2", text: "Call", done: false }];
    assert.deepEqual(mergeTasks(["Call", "Draw", "Measure"], tasks).map((task) => [task.text, task.done]), [["Call", false], ["Draw", false], ["Measure", true]]);
  });

  it("keeps finished work as it is, except billing that wasn't used", () => {
    const [done] = planStages([now("a", { status: "DONE" })], [want("a", { name: "Other", days: 9, billing: "milestone", billPercent: 30 })], nobody).stages;
    assert.deepEqual([done.name, done.days, done.billing, done.billPercent], ["A", 2, "milestone", 30]);
  });

  it("doesn't change how a billed stage is billed, or turn off files that are there", () => {
    const [stage] = planStages([now("a", { billing: "wip", billPercent: 40, hasBills: true, hasFiles: true })], [want("a", { files: "off" })], nobody).stages;
    assert.deepEqual([stage.billing, stage.billPercent, stage.files], ["wip", 40, "allowed"]);
  });

  it("won't take out stages that are done or in use", () => {
    for (const more of [{ status: "DONE" }, { hasBills: true }, { hasClaims: true }, { hasStock: true }, { hasFiles: true }] as Partial<CurrentStage>[]) {
      fails("STAGE_IN_USE", [now("a", more), now("b")], [want("b")]);
    }
  });

  it("won't put a stage before ones that have started", () => {
    fails("STARTED_STAGE_MOVED", [now("a", { status: "DONE" }), now("b", { status: "IN_PROGRESS" })], [want("a"), want("new"), want("b")]);
    fails("STARTED_STAGE_MOVED", [now("a", { status: "DONE" }), now("b", { status: "IN_PROGRESS" })], [want("b"), want("a")]);
  });

  it("counts billed stages in the 100% limit", () => {
    fails("BILL_OVER_100", [now("a", { status: "DONE", billing: "milestone", billPercent: 60, hasBills: true }), now("b")], [want("a", { billPercent: 0 }), want("b", { billing: "milestone", billPercent: 50 })]);
  });
});
