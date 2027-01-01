import assert from "node:assert/strict";
import { test } from "node:test";
import { reportRange, trendBuckets } from "./report-range.js";

const now = new Date("2027-01-01T06:00:00Z");

test("defaults to the last 30 India days", () => {
  const range = reportRange(undefined, undefined, now);
  assert.equal(range.to, "2027-01-01");
  assert.equal(range.from, "2026-12-03");
  assert.equal(range.days, 30);
  assert.equal(range.byMonth, false);
  assert.equal(trendBuckets(range).length, 30);
});

test("turns a backwards range round", () => {
  const range = reportRange("2026-12-31", "2026-12-01", now);
  assert.equal(range.from, "2026-12-01");
  assert.equal(range.to, "2026-12-31");
});

test("long ranges are grouped by month", () => {
  const range = reportRange("2026-01-01", "2026-12-31", now);
  assert.equal(range.byMonth, true);
  assert.deepEqual(trendBuckets(range).slice(0, 2), ["2026-01", "2026-02"]);
  assert.equal(trendBuckets(range).length, 12);
});
