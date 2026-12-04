import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { overlaps, planSlots, SlotPlanError, type SlotPlan } from "./appointment-slot-plan.js";

const base: SlotPlan = {
  from: "2026-12-07", // Monday
  to: "2026-12-07",
  weekdays: [0, 1, 2, 3, 4, 5, 6],
  startTime: "10:00",
  endTime: "12:00",
  lengthMinutes: 30,
  gapMinutes: 0,
};
const ist = (iso: string) => new Date(`${iso}+05:30`).toISOString();

describe("planSlots", () => {
  it("fills the window with back-to-back slots in Indian time", () => {
    const slots = planSlots(base);
    assert.deepEqual(
      slots.map((s) => [s.startsAt.toISOString(), s.endsAt.toISOString()]),
      [
        [ist("2026-12-07T10:00:00"), ist("2026-12-07T10:30:00")],
        [ist("2026-12-07T10:30:00"), ist("2026-12-07T11:00:00")],
        [ist("2026-12-07T11:00:00"), ist("2026-12-07T11:30:00")],
        [ist("2026-12-07T11:30:00"), ist("2026-12-07T12:00:00")],
      ],
    );
  });

  it("leaves the gap after each slot and drops a slot that would run past the end", () => {
    const slots = planSlots({ ...base, lengthMinutes: 45, gapMinutes: 15 });
    assert.deepEqual(slots.map((s) => s.startsAt.toISOString()), [ist("2026-12-07T10:00:00"), ist("2026-12-07T11:00:00")]);
    assert.equal(slots[1].endsAt.toISOString(), ist("2026-12-07T11:45:00"));
  });

  it("only uses the chosen weekdays", () => {
    // Mon 7 Dec to Sun 13 Dec, weekends only.
    const slots = planSlots({ ...base, to: "2026-12-13", weekdays: [0, 6], lengthMinutes: 120 });
    assert.deepEqual(slots.map((s) => s.startsAt.toISOString()), [ist("2026-12-12T10:00:00"), ist("2026-12-13T10:00:00")]);
  });

  it("refuses plans that can't work", () => {
    assert.throws(() => planSlots({ ...base, endTime: "09:00" }), SlotPlanError);
    assert.throws(() => planSlots({ ...base, lengthMinutes: 180 }), SlotPlanError);
    assert.throws(() => planSlots({ ...base, from: "2026-12-08" }), SlotPlanError);
    assert.throws(() => planSlots({ ...base, to: "2027-06-01" }), /92 days/);
    assert.throws(() => planSlots({ ...base, to: "2027-02-28", startTime: "00:00", endTime: "23:59", lengthMinutes: 5 }), /more than 1000/);
  });
});

describe("overlaps", () => {
  const at = (from: string, to: string) => ({ startsAt: new Date(ist(from)), endsAt: new Date(ist(to)) });
  it("touching slots don't overlap, crossing ones do", () => {
    assert.equal(overlaps(at("2026-12-07T10:00:00", "2026-12-07T10:30:00"), at("2026-12-07T10:30:00", "2026-12-07T11:00:00")), false);
    assert.equal(overlaps(at("2026-12-07T10:00:00", "2026-12-07T10:30:00"), at("2026-12-07T10:15:00", "2026-12-07T10:45:00")), true);
  });
});
