import assert from "node:assert/strict";
import { test } from "node:test";
import { monthlyDates, starOfDay, STARS, yearlyDates } from "./nakshatra.js";
import { repeatBookings } from "./pooja-note.js";

test("Thiruvonam falls on the Onam days", () => {
  assert.equal(STARS[starOfDay("2024-09-15")], "Thiruvonam");
  assert.equal(STARS[starOfDay("2025-09-05")], "Thiruvonam");
});

test("monthly dates follow the star, about every 27 days", () => {
  const dates = monthlyDates("Thiruvonam", "2025-09-05", 4);
  assert.equal(dates.length, 4);
  for (const iso of dates.slice(1)) assert.equal(STARS[starOfDay(iso)], "Thiruvonam");
  const gap = (Date.parse(dates[1]) - Date.parse(dates[0])) / 86_400_000;
  assert.ok(gap >= 26 && gap <= 29, `gap ${gap}`);
});

test("a choice that is not a star repeats on the same date", () => {
  assert.deepEqual(monthlyDates("Family", "2026-01-31", 2), ["2026-01-31", "2026-03-03"]);
});

test("reads monthly and yearly bookings from a note", () => {
  const note = "Devotee: Ravi · Date: 2 Jan 2027 | Every month: 6 months × 2, pay each month · Devotee: Anu · Date: 25 Dec 2026";
  const [booking] = repeatBookings(note);
  assert.deepEqual(booking, { segment: 1, every: "MONTH", times: 6, perTime: 2, payEach: true, details: "Devotee: Anu · Date: 25 Dec 2026", firstIso: "2026-12-25", star: null });
  const [yearly] = repeatBookings("Every year: 3 years × 1, paid now · In the name of: Anu · Birth star: Rohini");
  assert.equal(yearly.every, "YEAR");
  assert.equal(yearly.times, 3);
  assert.equal(yearly.payEach, false);
  assert.equal(yearly.star, "Rohini");
  assert.equal(repeatBookings("Devotee: Ravi").length, 0);
});

test("yearly dates land on the star near the same date each year", () => {
  const dates = yearlyDates("Thiruvonam", "2024-09-15", 2);
  assert.equal(dates[1], "2025-09-05");
  assert.deepEqual(yearlyDates("General fund", "2026-12-24", 2), ["2026-12-24", "2027-12-24"]);
});
