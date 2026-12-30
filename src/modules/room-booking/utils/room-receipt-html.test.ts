import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { RoomBookingView } from "../types/room-booking.types.js";
import { receiptFilename, renderReceiptHtml } from "./room-receipt-html.js";

const hotel = { name: "JK <Business> Center", address: "MG Road, Kochi", phone: "+91 98470 12345", email: null, gstin: "32ABCDE1234F1Z5", logoUrl: null };
const settings = { checkInTime: "12:00", checkOutTime: "11:00", policy: "ID needed at check-in." };

const booking = {
  id: "b1",
  reference: "RB-ABC123",
  status: "CHECKED_IN",
  checkIn: "2027-01-10",
  checkOut: "2027-01-13",
  nights: 3,
  adults: 2,
  children: 1,
  guestName: "Ravi Kumar",
  guestPhone: "9847012345",
  guestEmail: "ravi@example.com",
  guestAddress: null,
  lines: [{ roomTypeId: "t", roomName: "Deluxe AC", occupancy: "DOUBLE", rooms: 1, ratePaise: 333333, amountPaise: 1000000, nightRates: [{ ratePaise: 300000, nights: 2 }, { ratePaise: 400000, nights: 1 }] }],
  assignedRooms: [{ roomId: "r", roomTypeId: "t", number: "101" }],
  extras: [{ extraId: "x", name: "Breakfast", per: "GUEST_NIGHT", pricePaise: 25000, units: 9, amountPaise: 225000 }],
  discountPaise: 100000,
  promotionName: "Stay 3 nights",
  promotionCode: null,
  taxBps: 1200,
  taxPaise: 135000,
  totalPaise: 1260000,
  paidPaise: 500000,
  balancePaise: 760000,
  payments: [{ id: "p", kind: "ADVANCE", method: "ONLINE", amountPaise: 500000, razorpayPaymentId: "pay_1", note: null, recordedBy: null, paidAt: "2027-01-01T05:30:00.000Z" }],
  refunds: [],
  createdAt: "2027-01-01T05:30:00.000Z",
} as unknown as RoomBookingView;

describe("room receipt", () => {
  it("shows the stay, charges, payments and balance, escaping the hotel's text", () => {
    const html = renderReceiptHtml(hotel, booking, settings);
    assert.match(html, /JK &lt;Business&gt; Center/);
    assert.match(html, /GSTIN 32ABCDE1234F1Z5/);
    assert.match(html, /2 nights × ₹3,000 \+ 1 night × ₹4,000/);
    assert.match(html, /Breakfast/);
    assert.match(html, /Offer: Stay 3 nights/);
    assert.match(html, /Tax \(12%\)/);
    assert.match(html, /₹12,600/);
    assert.match(html, /Balance due<\/td><td class="num">₹7,600/);
    assert.match(html, /101/);
    assert.match(html, /Guest in/);
    assert.match(html, /ID needed at check-in\./);
  });

  it("marks a fully paid booking and lists refunds", () => {
    const paid = { ...booking, paidPaise: 1260000, balancePaise: 0, refunds: [{ id: "f", method: "HOTEL", amountPaise: 10000, status: "PROCESSED", razorpayRefundId: null, note: null, recordedBy: null, createdAt: "2027-01-02T05:30:00.000Z", processedAt: null }] } as RoomBookingView;
    const html = renderReceiptHtml(hotel, paid, settings);
    assert.match(html, /Paid in full/);
    assert.match(html, /Refunded<\/td><td class="num">− ₹100/);
    assert.doesNotMatch(html, /Balance due/);
  });

  it("names the file after the booking", () => {
    assert.equal(receiptFilename("RB-ABC123"), "Receipt-RB-ABC123.pdf");
  });
});
