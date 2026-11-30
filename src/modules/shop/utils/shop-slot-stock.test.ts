import assert from "node:assert/strict";
import { test } from "node:test";
import { dailyUnitsFor, parseSlotStock, slotTimeOf, usesSlotStock } from "./shop-slot-stock.js";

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
