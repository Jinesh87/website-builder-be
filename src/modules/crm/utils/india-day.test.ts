import assert from "node:assert/strict";
import { test } from "node:test";
import { indiaDay, indiaToday, indiaTodayRange } from "./india-day.js";

test("India's day starts at 18:30 UTC the evening before", () => {
  assert.equal(indiaDay("2026-12-31").toISOString(), "2026-12-30T18:30:00.000Z");
  assert.equal(indiaDay("2026-12-31", 1).toISOString(), "2026-12-31T18:30:00.000Z");
});

test("late evening UTC is already the next day in India", () => {
  assert.equal(indiaToday(new Date("2026-12-31T19:00:00Z")), "2027-01-01");
  assert.equal(indiaToday(new Date("2026-12-31T18:00:00Z")), "2026-12-31");
  const { start, end } = indiaTodayRange(new Date("2026-12-31T19:00:00Z"));
  assert.equal(start.toISOString(), "2026-12-31T18:30:00.000Z");
  assert.equal(end.toISOString(), "2027-01-01T18:30:00.000Z");
});
