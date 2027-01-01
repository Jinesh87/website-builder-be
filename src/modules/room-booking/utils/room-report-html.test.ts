import assert from "node:assert/strict";
import { test } from "node:test";
import type { RoomReportExport } from "../types/room-reports.types.js";
import { renderRoomReportHtml } from "./room-report-html.js";

const report: RoomReportExport = {
  from: "2027-01-01",
  to: "2027-01-31",
  group: "week",
  hotelName: "JK <Business> Center",
  totals: { bookings: 2, roomNightsBooked: 5, roomNightsStayed: 4, roomNightsOpen: 40, occupancyPct: 10, bookedPaise: 500000, receivedPaise: 250050, refundedPaise: 0, balanceDuePaise: 100000, cancelled: 0 },
  trend: [{ key: "2026-12-28", bookings: 2, receivedPaise: 250050 }, { key: "2027-01-04", bookings: 0, receivedPaise: 0 }],
  byType: [{ roomTypeId: "t", name: "Deluxe", bookings: 2, roomNights: 5, amountPaise: 500000, stayed: 4, open: 40, occupancyPct: 10 }],
  pending: [],
  cancelledList: [],
  bookings: [],
};

test("the report page escapes names and shows the figures", () => {
  const html = renderRoomReportHtml(report);
  assert.ok(html.includes("JK &lt;Business&gt; Center"));
  assert.ok(html.includes("₹2,500.50"));
  assert.ok(html.includes("Week of"));
  assert.ok(html.includes("Nothing is due."));
  assert.ok(html.includes("No bookings were cancelled"));
  assert.equal((html.match(/<span style="width/g) ?? []).length, 1);
});
