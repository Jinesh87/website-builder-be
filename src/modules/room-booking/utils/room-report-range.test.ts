import assert from "node:assert/strict";
import { test } from "node:test";
import { dayOf } from "./room-dates.js";
import { bucketOf, nightsInRange, reportBuckets, roomReportRange } from "./room-report-range.js";

const NOW = new Date("2027-01-15T06:00:00Z");

test("missing dates mean the last 30 days, per day", () => {
  const range = roomReportRange(undefined, undefined, NOW);
  assert.equal(range.from, "2026-12-17");
  assert.equal(range.to, "2027-01-15");
  assert.equal(range.days, 30);
  assert.equal(range.group, "day");
  assert.equal(reportBuckets(range).length, 30);
});

test("backwards ranges turn round; long ones go weekly, then monthly, and stop at a year", () => {
  assert.equal(roomReportRange("2027-01-10", "2027-01-01", NOW).from, "2027-01-01");
  const weekly = roomReportRange("2026-10-01", "2026-12-31", NOW);
  assert.equal(weekly.group, "week");
  assert.equal(reportBuckets(weekly)[0], "2026-09-28");
  const long = roomReportRange("2020-01-01", "2026-12-31", NOW);
  assert.equal(long.days, 366);
  assert.equal(long.group, "month");
  assert.equal(reportBuckets(long).length, 13);
});

test("weeks start on Monday and nights are cut to the range", () => {
  assert.equal(bucketOf("2027-01-17", "week"), "2027-01-11");
  assert.equal(bucketOf("2027-01-11", "week"), "2027-01-11");
  const range = roomReportRange("2027-01-10", "2027-01-12", NOW);
  assert.equal(nightsInRange(dayOf("2027-01-08")!, dayOf("2027-01-11")!, range), 1);
  assert.equal(nightsInRange(dayOf("2027-01-12")!, dayOf("2027-01-20")!, range), 1);
  assert.equal(nightsInRange(dayOf("2027-01-13")!, dayOf("2027-01-20")!, range), 0);
});
