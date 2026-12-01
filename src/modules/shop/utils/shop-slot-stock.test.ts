import assert from "node:assert/strict";
import { test } from "node:test";
import { dailyUnitsFor, istDateOf, parseSlotStock, slotTimeOf, usesSlotStock, wholeDayUnits } from "./shop-slot-stock.js";

const config = { enabled: true, daysAhead: 2, cutoffMinutes: 120, dailyStock: true, slots: [{ time: "13:00" }] };

test("parseSlotStock keeps valid times and whole units", () => {
  assert.deepEqual(parseSlotStock({ "13:00": 20.7, "19:00": -3, bad: 5, "08:00": "x" }), { "13:00": 20, "19:00": 0 });
  assert.equal(parseSlotStock({}), null);
  assert.equal(parseSlotStock(null), null);
});

test("usesSlotStock needs the shop switch and numbers on the product", () => {
  assert.equal(usesSlotStock(config, { "13:00": 5 }), true);
  assert.equal(usesSlotStock({ ...config, dailyStock: false }, { "13:00": 5 }), false);
  assert.equal(usesSlotStock(config, null), false);
});

test("a blank slot sells none and slot times read in Indian time", () => {
  assert.equal(dailyUnitsFor({ "13:00": 5 }, "19:00"), 0);
  assert.equal(slotTimeOf(new Date("2026-12-01T13:00:00+05:30")), "13:00");
});

test("whole-day stock: one number for every slot, per-slot numbers ignored", () => {
  assert.deepEqual(parseSlotStock({ day: 8.4, "13:00": 5 }), { day: 8 });
  assert.equal(wholeDayUnits({ day: 8 }), 8);
  assert.equal(wholeDayUnits({ "13:00": 5 }), null);
  assert.equal(dailyUnitsFor({ day: 8 }, "19:00"), 8);
  assert.equal(usesSlotStock(config, { day: 0 }), true);
});

test("istDateOf uses Indian time", () => {
  assert.equal(istDateOf(new Date("2026-12-01T20:00:00Z")), "2026-12-02");
  assert.equal(istDateOf(new Date("2026-12-01T08:00:00+05:30")), "2026-12-01");
});
