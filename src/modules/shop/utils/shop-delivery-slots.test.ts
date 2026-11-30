import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { listDeliverySlots, parseDeliverySlots, resolveDeliverySlot } from "./shop-delivery-slots.js";

const config = parseDeliverySlots({
  enabled: true,
  daysAhead: 2,
  cutoffMinutes: 120,
  slots: [{ time: "19:00" }, { time: "08:00" }, { time: "13:00" }, { time: "13:00" }, { time: "25:00" }],
})!;

// 10:30 AM IST on 30 Nov 2026.
const now = new Date("2026-11-30T10:30:00+05:30");

describe("delivery slots", () => {
  it("reads only valid, unique times in order", () => {
    assert.deepEqual(config.slots.map((slot) => slot.time), ["08:00", "13:00", "19:00"]);
    assert.equal(parseDeliverySlots({ enabled: false, slots: [{ time: "08:00" }] }), null);
    assert.equal(parseDeliverySlots({ enabled: true, slots: [] }), null);
    assert.equal(parseDeliverySlots(null), null);
  });

  it("closes slots that are past their cut-off", () => {
    const slots = listDeliverySlots(config, now);
    assert.equal(slots.length, 6);
    assert.deepEqual(
      slots.slice(0, 3).map((slot) => [slot.label, slot.available]),
      [
        ["Today, 8:00 AM", false],
        ["Today, 1:00 PM", true],
        ["Today, 7:00 PM", true],
      ],
    );
    assert.equal(slots[3]!.label, "Tomorrow, 8:00 AM");
    assert.equal(slots[3]!.date, "2026-12-01");
    assert.equal(slots[3]!.orderLabel, "Tue 1 Dec, 8:00 AM");
    assert.equal(slots[1]!.orderLabel, "Mon 30 Nov, 1:00 PM");
  });

  it("closes a slot inside the cut-off window", () => {
    const late = new Date("2026-11-30T11:30:00+05:30");
    assert.equal(listDeliverySlots(config, late)[1]!.available, false);
  });

  it("checks a shopper's pick", () => {
    assert.equal(resolveDeliverySlot(config, { date: "2026-11-30", time: "13:00" }, now).label, "Today, 1:00 PM");
    assert.throws(() => resolveDeliverySlot(config, { date: "2026-11-30", time: "08:00" }, now), /no longer available/);
    assert.throws(() => resolveDeliverySlot(config, { date: "2026-12-05", time: "13:00" }, now), /no longer available/);
    assert.throws(() => resolveDeliverySlot(config, undefined, now), /Choose a delivery time/);
  });

  it("hides switched-off slots from booking", () => {
    const off = parseDeliverySlots({ enabled: true, slots: [{ time: "13:00", enabled: false }] })!;
    assert.equal(listDeliverySlots(off, now)[0]!.available, false);
  });
});
