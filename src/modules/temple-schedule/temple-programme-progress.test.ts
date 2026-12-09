import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { programmeFigure } from "./temple-content-render.js";
import { readTempleProgrammes } from "./temple-content.types.js";
import { periodKey, periodRange } from "./temple-programme-progress.js";

// 1 April 2027, 02:00 in India (still 31 March in UTC).
const firstOfApril = new Date("2027-03-31T20:30:00Z");

describe("programme periods (India time)", () => {
  it("names the month, financial year and all-time keys", () => {
    assert.equal(periodKey("month", firstOfApril), "2027-04");
    assert.equal(periodKey("year", firstOfApril), "FY2027-28");
    assert.equal(periodKey("year", new Date("2027-03-15T06:00:00Z")), "FY2026-27");
    assert.equal(periodKey("all", firstOfApril), "all");
  });

  it("gives the paid-at window starting at India midnight", () => {
    const month = periodRange("month", firstOfApril)!;
    assert.equal(month.from.toISOString(), "2027-03-31T18:30:00.000Z");
    assert.equal(month.to.toISOString(), "2027-04-30T18:30:00.000Z");
    const december = periodRange("month", new Date("2026-12-20T06:00:00Z"))!;
    assert.equal(december.to.toISOString(), "2026-12-31T18:30:00.000Z");
    const year = periodRange("year", firstOfApril)!;
    assert.equal(year.from.toISOString(), "2027-03-31T18:30:00.000Z");
    assert.equal(year.to.toISOString(), "2028-03-31T18:30:00.000Z");
    assert.equal(periodRange("all", firstOfApril), null);
  });
});

describe("linked programmes", () => {
  it("reads older stored programmes as manual monthly ones", () => {
    const [p] = readTempleProgrammes([{ title: "Annadanam", description: "", done: 5, target: 10, unit: "meals" }])!;
    assert.deepEqual({ fundId: p!.fundId, period: p!.period, perUnit: p!.perUnit, offline: p!.offline }, { fundId: "", period: "month", perUnit: 0, offline: {} });
  });

  it("keeps only valid offline period keys", () => {
    const [p] = readTempleProgrammes([{ title: "A", offline: { "2026-12": 5000, "FY2026-27": 100, all: 7, bad: 3, "2026-11": -1 } }])!;
    assert.deepEqual(p!.offline, { "2026-12": 5000, "FY2026-27": 100, all: 7 });
  });

  it("shows rupees with ₹ and units without", () => {
    const base = { title: "A", description: "", fundId: "x", period: "month" as const, perUnit: 0, offline: {} };
    assert.equal(programmeFigure({ ...base, done: 62500, target: 100000, unit: "raised this month", money: true }), 
      "₹62,500 of ₹1,00,000 raised this month",
    );
    assert.equal(programmeFigure({ ...base, done: 1250, target: 2000, unit: "meals this month", money: false }), "1,250 of 2,000 meals this month");
  });
});
