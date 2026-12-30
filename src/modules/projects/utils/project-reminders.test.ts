import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { reminderFor, reminderText } from "./project-reminders.js";

const stage = { status: "IN_PROGRESS", dueOn: "2026-12-25", remindBeforeDays: 2, remindOverdue: true, remindedOn: null };

describe("project reminders", () => {
  it("reminds when the due day is near, once a day", () => {
    assert.equal(reminderFor(stage, "2026-12-22"), null);
    assert.equal(reminderFor(stage, "2026-12-23"), "soon");
    assert.equal(reminderFor(stage, "2026-12-25"), "soon");
    assert.equal(reminderFor({ ...stage, remindedOn: "2026-12-23" }, "2026-12-23"), null);
    assert.equal(reminderFor({ ...stage, remindBeforeDays: null }, "2026-12-24"), null);
  });

  it("reminds every day it is late, if the stage says so", () => {
    assert.equal(reminderFor(stage, "2026-12-27"), "overdue");
    assert.equal(reminderFor({ ...stage, remindOverdue: false }, "2026-12-27"), null);
    assert.equal(reminderFor({ ...stage, status: "AWAITING_APPROVAL" }, "2026-12-24"), null);
    assert.equal(reminderFor({ ...stage, status: "AWAITING_APPROVAL" }, "2026-12-26"), "overdue");
    assert.equal(reminderFor({ ...stage, status: "DONE" }, "2026-12-27"), null);
  });

  it("says how late", () => {
    const text = reminderText("overdue", { name: "Paint", dueOn: "2026-12-25" }, { code: "P-3", name: "Villa" }, "2026-12-27");
    assert.equal(text.title, 'P-3 Villa: "Paint" is 2 days late');
  });
});
