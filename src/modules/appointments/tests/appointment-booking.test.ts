import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { canChange, toBookingView } from "../appointment-booking.view.js";
import { whenLabel } from "../appointment-site.js";

const now = new Date("2026-12-08T04:30:00Z"); // 10:00 IST
const inHours = (h: number) => new Date(now.getTime() + h * 3_600_000);

describe("canChange", () => {
  it("allows changes before the cut-off", () => {
    assert.equal(canChange({ status: "PENDING", startsAt: inHours(3) }, 2, now), true);
    assert.equal(canChange({ status: "CONFIRMED", startsAt: inHours(3) }, 2, now), true);
  });

  it("refuses changes inside the cut-off or after the start", () => {
    assert.equal(canChange({ status: "CONFIRMED", startsAt: inHours(1) }, 2, now), false);
    assert.equal(canChange({ status: "CONFIRMED", startsAt: inHours(-1) }, 0, now), false);
  });

  it("refuses changes to cancelled or completed bookings", () => {
    assert.equal(canChange({ status: "CANCELLED", startsAt: inHours(48) }, 2, now), false);
    assert.equal(canChange({ status: "COMPLETED", startsAt: inHours(48) }, 2, now), false);
  });
});

describe("toBookingView", () => {
  it("shows the date and times in Indian time with a lower-case status", () => {
    const view = toBookingView({
      id: "b1",
      status: "CONFIRMED",
      startsAt: new Date("2026-12-08T18:45:00Z"), // 00:15 IST next day
      endsAt: new Date("2026-12-08T19:15:00Z"),
      fullName: "Asha",
      email: "asha@example.com",
      phone: null,
      note: null,
      cancelledBy: "someone-else",
      cancelReason: null,
      createdAt: now,
    });
    assert.equal(view.status, "confirmed");
    assert.equal(view.date, "2026-12-09");
    assert.equal(view.startTime, "00:15");
    assert.equal(view.endTime, "00:45");
    assert.equal(view.cancelledBy, null);
  });
});

describe("whenLabel", () => {
  it("labels the appointment in Indian time", () => {
    const label = whenLabel(new Date("2026-12-08T05:00:00Z"), new Date("2026-12-08T05:30:00Z"));
    assert.match(label, /8 Dec/);
    assert.match(label, /10:30/);
    assert.match(label, /11:00/);
  });
});
