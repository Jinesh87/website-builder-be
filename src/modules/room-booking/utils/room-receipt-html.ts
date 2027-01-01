/**
 * The booking receipt as one HTML page, printed to PDF: who the hotel is, the stay, every charge and every payment.
 * Pure, so it can be tested without a browser.
 */
import { escapeHtml } from "../../email/templates/email.templates.js";
import type { RoomBookingView } from "../types/room-booking.types.js";
import { clockLabel, dayLabel } from "./room-dates.js";
import { extraUnitLabel } from "./room-quote.js";

export type ReceiptHotel = {
  name: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  gstin: string | null;
  logoUrl: string | null;
};

export type ReceiptSettings = { checkInTime: string; checkOutTime: string; policy: string | null };

export const STATUS_LABEL: Record<string, string> = {
  PAYMENT_PENDING: "Waiting for payment",
  CONFIRMED: "Confirmed",
  CHECKED_IN: "Guest in",
  CHECKED_OUT: "Checked out",
  CANCELLED: "Cancelled",
  EXPIRED: "Expired",
};

const METHOD_LABEL: Record<string, string> = { ONLINE: "Online", CASH: "Cash", UPI: "UPI", CARD: "Card", OTHER: "Other" };
const KIND_LABEL: Record<string, string> = { FULL: "Full payment", ADVANCE: "Advance", BALANCE: "Balance" };

/** ₹2,000 or ₹2,000.50. */
export function receiptRupees(paise: number): string {
  const whole = paise % 100 === 0;
  return `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

const e = (value: string | number | null | undefined) => escapeHtml(String(value ?? ""));

const plural = (count: number, word: string, many = `${word}s`) => `${count} ${count === 1 ? word : many}`;

function nightsText(rates: { ratePaise: number; nights: number }[]): string {
  return rates.map((rate) => `${plural(rate.nights, "night")} × ${receiptRupees(rate.ratePaise)}`).join(" + ");
}

export function receiptFilename(reference: string): string {
  return `Receipt-${reference.replace(/[^A-Za-z0-9-]/g, "")}.pdf`;
}

export function renderReceiptHtml(hotel: ReceiptHotel, booking: RoomBookingView, settings: ReceiptSettings, printedAt = new Date()): string {
  const guests = [plural(booking.adults, "adult"), booking.children ? plural(booking.children, "child", "children") : ""].filter(Boolean).join(", ");
  const charge = (label: string, detail: string, amount: string, cls = "") =>
    `<tr class="${cls}"><td>${label}${detail ? `<div class="sub">${detail}</div>` : ""}</td><td class="num">${amount}</td></tr>`;

  const charges = [
    ...booking.lines.map((line) =>
      charge(
        `${line.rooms} × ${e(line.roomName)} (${line.occupancy === "DOUBLE" ? "Double" : "Single"})`,
        e(`${line.rooms > 1 ? "Each room: " : ""}${nightsText(line.nightRates)}`),
        e(receiptRupees(line.amountPaise)),
      ),
    ),
    ...booking.extras.map((extra) =>
      charge(e(extra.name), e(`${receiptRupees(extra.pricePaise)} ${extraUnitLabel(extra.per)}${extra.units > 1 ? ` × ${extra.units}` : ""}`), e(receiptRupees(extra.amountPaise))),
    ),
    booking.discountPaise
      ? charge(e(booking.promotionName ? `Offer: ${booking.promotionName}` : "Offer"), booking.promotionCode ? `Code ${e(booking.promotionCode)}` : "", `− ${e(receiptRupees(booking.discountPaise))}`, "good")
      : "",
    booking.taxPaise ? charge(e(`Tax (${booking.taxBps / 100}%)`), "", e(receiptRupees(booking.taxPaise))) : "",
    `<tr class="total"><td>Total</td><td class="num">${e(receiptRupees(booking.totalPaise))}</td></tr>`,
  ].join("");

  const payments = booking.payments.map(
    (payment) =>
      `<tr><td>${e(dateTime(payment.paidAt))}</td><td>${e(KIND_LABEL[payment.kind] ?? payment.kind)}</td><td>${e(METHOD_LABEL[payment.method] ?? payment.method)}${payment.razorpayPaymentId ? `<div class="sub">${e(payment.razorpayPaymentId)}</div>` : ""}</td><td class="num">${e(receiptRupees(payment.amountPaise))}</td></tr>`,
  );
  const refunds = booking.refunds
    .filter((refund) => refund.status !== "FAILED")
    .map(
      (refund) =>
        `<tr class="bad"><td>${e(dateTime(refund.processedAt ?? refund.createdAt))}</td><td>Refund${refund.status === "PENDING" ? " (in progress)" : ""}</td><td>${refund.method === "HOTEL" ? "At the hotel" : "Online"}</td><td class="num">− ${e(receiptRupees(refund.amountPaise))}</td></tr>`,
    );
  const refunded = booking.refunds.filter((refund) => refund.status !== "FAILED").reduce((sum, refund) => sum + refund.amountPaise, 0);
  const moneyRows = [
    ["Paid", receiptRupees(booking.paidPaise)],
    ...(refunded ? [["Refunded", `− ${receiptRupees(refunded)}`]] : []),
    ...(booking.balancePaise > 0 ? [["Balance due", receiptRupees(booking.balancePaise)]] : []),
  ];
  const paidInFull = booking.balancePaise === 0 && booking.paidPaise > 0 && booking.status !== "CANCELLED";

  const hotelLines = [hotel.address, [hotel.phone, hotel.email].filter(Boolean).join(" · "), hotel.gstin ? `GSTIN ${hotel.gstin}` : ""].filter((line) => line && line !== "—");

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${e(`Receipt ${booking.reference}`)}</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#1f2430;font-size:13px;line-height:1.45;background:#fff}
.page{max-width:780px;margin:0 auto;padding:8px}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding-bottom:18px;border-bottom:2px solid #1f2430}
.hotel{display:flex;gap:14px;align-items:flex-start}
.hotel img{max-height:56px;max-width:140px;object-fit:contain}
.hotel h1{margin:0 0 4px;font-size:20px}
.muted,.sub{color:#6b7280}
.sub{font-size:11.5px;margin-top:2px}
.title{text-align:right}
.title h2{margin:0 0 6px;font-size:18px;letter-spacing:.04em;text-transform:uppercase}
.badge{display:inline-block;margin-top:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:bold;background:#e8eefc;color:#1f4fbf}
.badge.paid{background:#e3f5ea;color:#17703c}.badge.bad{background:#fde8e8;color:#a61b1b}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0}
.box{border:1px solid #e3e6ec;border-radius:8px;padding:12px 14px}
.box h3{margin:0 0 8px;font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:#6b7280}
.facts{width:100%;border-collapse:collapse}.facts td{padding:2px 0;vertical-align:top}.facts td:first-child{color:#6b7280;width:42%}
h4{margin:22px 0 8px;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
table.lines{width:100%;border-collapse:collapse}
table.lines th{text-align:left;font-size:11.5px;color:#6b7280;font-weight:normal;border-bottom:1px solid #d6dae2;padding:6px 8px}
table.lines td{padding:8px;border-bottom:1px solid #eef0f4;vertical-align:top}
.num,table.lines th.num{text-align:right;white-space:nowrap}
tr.total td{font-weight:bold;font-size:15px;border-top:2px solid #1f2430;border-bottom:none}
tr.good td.num{color:#17703c}tr.bad td.num{color:#a61b1b}
.sum{margin-left:auto;width:300px;margin-top:10px;border-collapse:collapse}.sum td{padding:4px 8px}.sum tr:last-child td{font-weight:bold}
.foot{margin-top:28px;padding-top:14px;border-top:1px solid #e3e6ec;font-size:12px;color:#4b5563}
.thanks{font-size:14px;font-weight:bold;color:#1f2430;margin:0 0 6px}
</style></head><body><div class="page">
<div class="head">
  <div class="hotel">${hotel.logoUrl ? `<img src="${e(hotel.logoUrl)}" alt="">` : ""}<div><h1>${e(hotel.name)}</h1>${hotelLines.map((line) => `<div class="muted">${e(line)}</div>`).join("")}</div></div>
  <div class="title"><h2>Receipt</h2><div><b>${e(booking.reference)}</b></div><div class="muted">Booked ${e(dateTime(booking.createdAt))}</div>
  <span class="badge${paidInFull ? " paid" : booking.status === "CANCELLED" ? " bad" : ""}">${paidInFull ? "Paid in full" : e(STATUS_LABEL[booking.status] ?? booking.status)}</span></div>
</div>
<div class="grid">
  <div class="box"><h3>Guest</h3><table class="facts">
    <tr><td>Name</td><td>${e(booking.guestName)}</td></tr>
    ${booking.guestPhone ? `<tr><td>Mobile</td><td>${e(booking.guestPhone)}</td></tr>` : ""}
    ${booking.guestEmail ? `<tr><td>Email</td><td>${e(booking.guestEmail)}</td></tr>` : ""}
    ${booking.guestAddress ? `<tr><td>Address</td><td>${e(booking.guestAddress)}</td></tr>` : ""}
  </table></div>
  <div class="box"><h3>Stay</h3><table class="facts">
    <tr><td>Check-in</td><td>${e(dayLabel(booking.checkIn))}, ${e(clockLabel(settings.checkInTime))}</td></tr>
    <tr><td>Check-out</td><td>${e(dayLabel(booking.checkOut))}, ${e(clockLabel(settings.checkOutTime))}</td></tr>
    <tr><td>Nights</td><td>${booking.nights}</td></tr>
    <tr><td>Guests</td><td>${e(guests)}</td></tr>
    ${booking.assignedRooms.length ? `<tr><td>Room numbers</td><td>${e(booking.assignedRooms.map((room) => room.number).join(", "))}</td></tr>` : ""}
  </table></div>
</div>
<h4>Charges</h4>
<table class="lines"><thead><tr><th>Item</th><th class="num">Amount</th></tr></thead><tbody>${charges}</tbody></table>
<h4>Payments</h4>
${
  payments.length || refunds.length
    ? `<table class="lines"><thead><tr><th>Date</th><th>For</th><th>Method</th><th class="num">Amount</th></tr></thead><tbody>${[...payments, ...refunds].join("")}</tbody></table>`
    : `<p class="muted">No payments yet.</p>`
}
<table class="sum">${moneyRows.map(([label, value]) => `<tr><td>${e(label)}</td><td class="num">${e(value)}</td></tr>`).join("")}</table>
<div class="foot">
  <p class="thanks">Thank you for staying with ${e(hotel.name)}.</p>
  ${settings.policy ? `<p><b>Booking policy:</b> ${e(settings.policy)}</p>` : ""}
  <p class="muted">Please quote booking ID ${e(booking.reference)} when you contact us. Printed ${e(dateTime(printedAt.toISOString()))}.</p>
</div>
</div></body></html>`;
}
