import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  giftCardCover,
  giftCardStatus,
  isUsable,
  newGiftCardCode,
  normalizeGiftCardCode,
  sendAtFor,
  todayInIndia,
} from "./gift-card-rules.js";

describe("gift card codes", () => {
  it("makes GIFT-XXXX-XXXX-XXXX codes without look-alike characters", () => {
    for (let i = 0; i < 50; i += 1) {
      const code = newGiftCardCode();
      assert.match(code, /^GIFT-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
      assert.doesNotMatch(code.slice(5), /[01OIL]/);
    }
  });

  it("reads a code however it was typed", () => {
    assert.equal(normalizeGiftCardCode("gift 7k3m q9xa 2pld"), "GIFT-7K3M-Q9XA-2PLD");
    assert.equal(normalizeGiftCardCode("7K3MQ9XA2PLD"), "GIFT-7K3M-Q9XA-2PLD");
    assert.equal(normalizeGiftCardCode(" GIFT-7K3M-Q9XA-2PLD "), "GIFT-7K3M-Q9XA-2PLD");
    assert.equal(normalizeGiftCardCode("GIFT-7K3M"), null);
    assert.equal(normalizeGiftCardCode(""), null);
  });
});

describe("send dates", () => {
  const now = new Date("2026-12-18T06:00:00Z"); // 11:30 am in India

  it("sends now for no date or today", () => {
    assert.equal(sendAtFor(undefined, now), now);
    assert.equal(sendAtFor(todayInIndia(now), now), now);
  });

  it("sends at 9 am India time on a later day", () => {
    assert.equal(sendAtFor("2027-01-05", now)?.toISOString(), "2027-01-05T03:30:00.000Z");
  });

  it("refuses past dates and dates over a year ahead", () => {
    assert.equal(sendAtFor("2026-12-17", now), null);
    assert.equal(sendAtFor("2028-01-05", now), null);
    assert.equal(sendAtFor("5 Jan", now), null);
  });

  it("uses the India date near midnight UTC", () => {
    assert.equal(todayInIndia(new Date("2026-12-17T20:00:00Z")), "2026-12-18");
  });
});

describe("status", () => {
  const now = new Date("2026-12-18T06:00:00Z");
  const base = { state: "SENT" as const, initialPaise: 100000, balancePaise: 100000, expiresAt: null, recipientEmail: "a@b.c" };

  it("follows state, balance and expiry", () => {
    assert.equal(giftCardStatus({ ...base, state: "SCHEDULED" }, now), "scheduled");
    assert.equal(giftCardStatus(base, now), "sent");
    assert.equal(giftCardStatus({ ...base, recipientEmail: null }, now), "issued");
    assert.equal(giftCardStatus({ ...base, balancePaise: 40000 }, now), "partly_used");
    assert.equal(giftCardStatus({ ...base, balancePaise: 0 }, now), "used");
    assert.equal(giftCardStatus({ ...base, state: "UNDELIVERED" }, now), "undelivered");
    assert.equal(giftCardStatus({ ...base, expiresAt: new Date("2026-12-01") }, now), "expired");
    assert.equal(giftCardStatus({ ...base, state: "DISABLED" }, now), "disabled");
  });

  it("is usable only once sent, with money left, before expiry", () => {
    const activatedAt = new Date("2026-12-01");
    assert.equal(isUsable({ ...base, activatedAt }, now), true);
    assert.equal(isUsable({ ...base, state: "UNDELIVERED", activatedAt }, now), true);
    assert.equal(isUsable({ ...base, state: "SCHEDULED", activatedAt: null }, now), false);
    assert.equal(isUsable({ ...base, balancePaise: 0, activatedAt }, now), false);
    assert.equal(isUsable({ ...base, expiresAt: new Date("2026-12-10"), activatedAt }, now), false);
    assert.equal(isUsable({ ...base, state: "DISABLED", activatedAt }, now), false);
  });
});

describe("giftCardCover", () => {
  it("pays up to the balance", () => {
    assert.equal(giftCardCover(50000, 156000, false), 50000);
    assert.equal(giftCardCover(200000, 156000, false), 156000);
    assert.equal(giftCardCover(0, 156000, false), 0);
  });

  it("leaves at least ₹1 to pay online, or nothing", () => {
    assert.equal(giftCardCover(155950, 156000, false), 155900);
    assert.equal(giftCardCover(155950, 156000, true), 155950);
    assert.equal(giftCardCover(50, 120, false), 20);
  });
});
