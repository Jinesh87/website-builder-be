import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addDays, allDone, expectedEnds, progressPercent, stagesToStart, type FlowStage } from "./project-flow.js";

const s = (id: string, more: Partial<FlowStage> = {}): FlowStage => ({ id, status: "WAITING", waitsForPrevious: true, days: 2, dueOn: null, doneOn: null, ...more });

describe("project flow", () => {
  it("starts the first group, including stages that run alongside", () => {
    assert.deepEqual(stagesToStart([s("a"), s("b", { waitsForPrevious: false }), s("c")]), ["a", "b"]);
  });

  it("starts the next group only when the whole group before is done", () => {
    const stages = [s("a", { status: "DONE" }), s("b", { status: "IN_PROGRESS", waitsForPrevious: false }), s("c")];
    assert.deepEqual(stagesToStart(stages), []);
    stages[1].status = "DONE";
    assert.deepEqual(stagesToStart(stages), ["c"]);
    stages[2].status = "DONE";
    assert.equal(allDone(stages), true);
    assert.equal(progressPercent(stages), 100);
  });

  it("works out expected ends from due days, today and planned days", () => {
    const today = "2026-12-22";
    const stages = [
      s("a", { status: "DONE", doneOn: "2026-12-20" }),
      s("b", { status: "IN_PROGRESS", dueOn: "2026-12-20" }), // overdue: still running, so today
      s("c", { days: 5 }),
      s("d", { days: 3, waitsForPrevious: false }),
    ];
    const { ends, finish } = expectedEnds(stages, today);
    assert.equal(ends.get("b"), today);
    assert.equal(ends.get("c"), addDays(today, 5));
    assert.equal(ends.get("d"), addDays(today, 3));
    assert.equal(finish, "2026-12-27");
  });
});
