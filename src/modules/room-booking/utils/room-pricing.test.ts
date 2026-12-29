import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkGuests, checkStay, freeRooms, priceStay, roomsPerType } from "./room-pricing.js";
import { dayOf } from "./room-dates.js";

const d = (value: string) => dayOf(value)!;
const RULES = { maxNights: 30, advanceDays: 365 };

describe("checkStay", () => {
  it("counts nights between valid dates", () => {
    const stay = checkStay("2027-01-10", "2027-01-13", RULES, "2027-01-01");
    assert.equal(stay.ok && stay.nights, 3);
  });
  it("refuses past check-in, check-out not after check-in, too long or too far ahead", () => {
    assert.equal(checkStay("2026-12-31", "2027-01-02", RULES, "2027-01-01").ok, false);
    assert.equal(checkStay("2027-01-05", "2027-01-05", RULES, "2027-01-01").ok, false);
    assert.equal(checkStay("2027-01-05", "2027-02-10", RULES, "2027-01-01").ok, false);
    assert.equal(checkStay("2028-06-01", "2028-06-02", RULES, "2027-01-01").ok, false);
    assert.equal(checkStay("2027-02-30", "2027-03-02", RULES, "2027-01-01").ok, false);
  });
  it("allows check-in today", () => {
    assert.equal(checkStay("2027-01-01", "2027-01-02", RULES, "2027-01-01").ok, true);
  });
});

describe("checkGuests", () => {
  const room = (occupancy: "SINGLE" | "DOUBLE", rooms: number) => ({ occupancy, rooms, maxChildren: 1 });
  it("needs one adult per room and fits two per double room", () => {
    assert.equal(checkGuests([room("DOUBLE", 2)], 4, 0), null);
    assert.match(checkGuests([room("DOUBLE", 2)], 1, 0)!, /at least one adult/);
    assert.match(checkGuests([room("SINGLE", 1)], 2, 0)!, /fit 1 adult/);
    assert.match(checkGuests([room("DOUBLE", 1)], 2, 2)!, /up to 1 child/);
    assert.match(checkGuests([], 1, 0)!, /at least one room/);
  });
});

describe("priceStay", () => {
  it("rate × rooms × nights, with tax on the room charges", () => {
    const price = priceStay(
      [
        { roomTypeId: "ac", occupancy: "DOUBLE", rooms: 1, roomName: "AC", singlePaise: 150000, doublePaise: 200000 },
        { roomTypeId: "non", occupancy: "SINGLE", rooms: 2, roomName: "Non-AC", singlePaise: 100000, doublePaise: 120000 },
      ],
      3,
      1200,
    );
    assert.deepEqual(price.lines.map((line) => line.amountPaise), [600000, 600000]);
    assert.equal(price.roomsPaise, 1200000);
    assert.equal(price.taxPaise, 144000);
    assert.equal(price.totalPaise, 1344000);
  });
});

describe("freeRooms", () => {
  it("takes the busiest night of the stay", () => {
    const taken = [
      { checkIn: d("2027-01-10"), checkOut: d("2027-01-12"), rooms: 2 },
      { checkIn: d("2027-01-11"), checkOut: d("2027-01-13"), rooms: 1 },
      // Checks out the morning our stay starts: doesn't count.
      { checkIn: d("2027-01-08"), checkOut: d("2027-01-10"), rooms: 4 },
    ];
    assert.equal(freeRooms(5, taken, d("2027-01-10"), d("2027-01-13")), 2);
    assert.equal(freeRooms(5, taken, d("2027-01-12"), d("2027-01-14")), 4);
    assert.equal(freeRooms(2, taken, d("2027-01-10"), d("2027-01-12")), 0);
  });
  it("adds up the same type booked twice in one request", () => {
    const per = roomsPerType([
      { roomTypeId: "ac", occupancy: "SINGLE", rooms: 1 },
      { roomTypeId: "ac", occupancy: "DOUBLE", rooms: 2 },
    ]);
    assert.equal(per.get("ac"), 3);
  });
});
