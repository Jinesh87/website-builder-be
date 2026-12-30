import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PricingRules } from "../types/room-prices.types.js";
import { dayOf } from "./room-dates.js";
import { nightRatesOf, quoteStay, rateOn, unitsOf } from "./room-quote.js";

const d = (value: string) => dayOf(value)!;
const AC = "11111111-1111-4111-8111-111111111111";
const NON_AC = "22222222-2222-4222-8222-222222222222";

const rate = (over: Partial<PricingRules["rates"][number]>): PricingRules["rates"][number] => ({
  id: "r",
  roomTypeIds: [],
  startDate: d("2027-12-01"),
  endDate: d("2028-01-01"),
  weekdays: [],
  singlePaise: 250_000,
  doublePaise: 300_000,
  createdAt: new Date("2026-01-01"),
  ...over,
});

const promo = (over: Partial<PricingRules["promotions"][number]>): PricingRules["promotions"][number] => ({
  id: "p",
  name: "Offer",
  code: null,
  kind: "PERCENT",
  value: 1000,
  minNights: 1,
  roomTypeIds: [],
  stayFrom: null,
  stayTo: null,
  maxUses: null,
  used: 0,
  ...over,
});

const acLine = { roomTypeId: AC, occupancy: "DOUBLE" as const, rooms: 1, roomName: "AC", singlePaise: 200_000, doublePaise: 250_000 };
const base = { checkIn: d("2027-12-30"), nights: 3, adults: 2, children: 1, lines: [acLine], extraIds: [], code: null, taxBps: 1200 };
const none: PricingRules = { rates: [], promotions: [], extras: [] };

describe("date prices", () => {
  it("uses the shortest range covering the night, newest on a tie", () => {
    const december = rate({ id: "dec" });
    const christmas = rate({ id: "xmas", startDate: d("2027-12-24"), endDate: d("2027-12-27") });
    assert.equal(rateOn([december, christmas], AC, d("2027-12-25"))?.id, "xmas");
    assert.equal(rateOn([december, christmas], AC, d("2027-12-28"))?.id, "dec");
    const newer = rate({ id: "new", createdAt: new Date("2026-06-01") });
    assert.equal(rateOn([december, newer], AC, d("2027-12-10"))?.id, "new");
  });

  it("keeps to its room types and weekdays", () => {
    assert.equal(rateOn([rate({ roomTypeIds: [NON_AC] })], AC, d("2027-12-10")), null);
    const weekend = rate({ weekdays: [5, 6] }); // Fri, Sat
    assert.ok(rateOn([weekend], AC, d("2027-12-10"))); // Friday
    assert.equal(rateOn([weekend], AC, d("2027-12-12")), null); // Sunday
  });

  it("groups the nights by price", () => {
    // 30, 31 Dec at the December price, 1 Jan at the room's own.
    assert.deepEqual(nightRatesOf([rate({})], acLine, d("2027-12-30"), 3), [
      { ratePaise: 300_000, nights: 2 },
      { ratePaise: 250_000, nights: 1 },
    ]);
  });
});

describe("quoteStay", () => {
  it("adds date prices, extras, the best offer and tax", () => {
    const rules: PricingRules = {
      rates: [rate({})],
      promotions: [promo({ id: "auto", name: "Stay 3", minNights: 3, value: 1000 }), promo({ id: "code", name: "Flat", code: "WELCOME", kind: "FLAT", value: 50_000 })],
      extras: [
        { id: "bf", name: "Breakfast", pricePaise: 20_000, per: "GUEST_NIGHT", optional: true },
        { id: "clean", name: "Cleaning", pricePaise: 30_000, per: "BOOKING", optional: false },
      ],
    };
    const quote = quoteStay(rules, { ...base, extraIds: ["bf"] });
    assert.equal(quote.roomsPaise, 850_000); // 3000 + 3000 + 2500
    assert.equal(quote.extrasPaise, 30_000 + 20_000 * 3 * 3); // cleaning + breakfast × 3 guests × 3 nights
    assert.equal(quote.promotion?.id, "auto");
    assert.equal(quote.discountPaise, 85_000);
    assert.equal(quote.taxPaise, Math.round((850_000 + 210_000 - 85_000) * 0.12));
    assert.equal(quote.totalPaise, 850_000 + 210_000 - 85_000 + quote.taxPaise);
    assert.equal(quote.lines[0]!.ratePaise, Math.round(850_000 / 3));
  });

  it("takes the typed code when it is better, and says why a code didn't apply", () => {
    const rules: PricingRules = { ...none, promotions: [promo({ id: "auto", value: 500 }), promo({ id: "big", code: "BIG", value: 2000 }), promo({ id: "long", code: "LONG", minNights: 7 })] };
    assert.equal(quoteStay(rules, { ...base, code: "big" }).promotion?.id, "big");
    const long = quoteStay(rules, { ...base, code: "LONG" });
    assert.equal(long.promotion?.id, "auto");
    assert.match(long.codeMessage!, /at least 7 nights/);
    assert.equal(quoteStay(rules, { ...base, code: "NOPE" }).codeMessage, "This code isn't valid.");
    const usedUp = quoteStay({ ...none, promotions: [promo({ code: "ONE", maxUses: 1, used: 1 })] }, { ...base, code: "ONE" });
    assert.equal(usedUp.promotion, null);
    assert.match(usedUp.codeMessage!, /fully used/);
  });

  it("limits an offer to its room types and never below zero", () => {
    const lines = [acLine, { ...acLine, roomTypeId: NON_AC, roomName: "Non-AC", doublePaise: 100_000 }];
    const quote = quoteStay({ ...none, promotions: [promo({ kind: "FLAT", value: 10_000_000, roomTypeIds: [NON_AC] })] }, { ...base, lines, taxBps: 0 });
    assert.equal(quote.discountPaise, 300_000); // all of the Non-AC charges, nothing of the AC
  });

  it("counts extra units", () => {
    const stay = { nights: 2, rooms: 3, adults: 4, children: 1 };
    assert.deepEqual(
      ["BOOKING", "NIGHT", "ROOM_NIGHT", "GUEST_NIGHT", "CHILD_NIGHT"].map((per) => unitsOf(per, stay)),
      [1, 2, 6, 10, 2],
    );
    // A per-child charge on a stay without children is left out.
    const quote = quoteStay({ ...none, extras: [{ id: "c", name: "Kid", pricePaise: 100, per: "CHILD_NIGHT", optional: false }] }, { ...base, children: 0 });
    assert.equal(quote.extras.length, 0);
  });
});
