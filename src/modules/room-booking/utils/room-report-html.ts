/** The Rooms report as one printable HTML page, turned into a PDF. Pure, so it can be tested without a browser. */
import { escapeHtml as e } from "../../email/templates/email.templates.js";
import type { RoomReportExport } from "../types/room-reports.types.js";
import { dayLabel } from "./room-dates.js";
import { receiptRupees as rupees } from "./room-receipt-html.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function bucketLabel(key: string, group: RoomReportExport["group"]): string {
  if (group === "month") return `${MONTHS[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`;
  const label = dayLabel(key);
  return group === "week" ? `Week of ${label}` : label;
}

/** Columns from `numbersFrom` on are figures and line up on the right. */
function table(headers: string[], rows: string[][], empty: string, numbersFrom: number): string {
  if (!rows.length) return `<p class="empty">${e(empty)}</p>`;
  const cls = (index: number) => (index >= numbersFrom ? ' class="n"' : "");
  const head = headers.map((header, index) => `<th${cls(index)}>${e(header)}</th>`).join("");
  const body = rows.map((row) => `<tr>${row.map((cell, index) => `<td${cls(index)}>${e(cell)}</td>`).join("")}</tr>`).join("");
  return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

export function renderRoomReportHtml(report: RoomReportExport): string {
  const t = report.totals;
  const tiles: [string, string, string][] = [
    ["Bookings made", String(t.bookings), `${t.roomNightsBooked} room-nights · ${rupees(t.bookedPaise)}`],
    ["Occupancy", `${t.occupancyPct}%`, `${t.roomNightsStayed} of ${t.roomNightsOpen} room-nights`],
    ["Money received", rupees(t.receivedPaise), t.refundedPaise ? `${rupees(t.refundedPaise)} refunded` : "No refunds"],
    ["Balance still due", rupees(t.balanceDuePaise), "As of today"],
    ["Cancelled", String(t.cancelled), "In these days"],
  ];
  const peak = Math.max(1, ...report.trend.map((row) => row.bookings));
  const trendRows = report.trend
    .map(
      (row) =>
        `<tr><td>${e(bucketLabel(row.key, report.group))}</td><td class="bar">${row.bookings ? `<span style="width:${Math.round((row.bookings / peak) * 100)}%"></span>` : ""}</td><td class="n">${row.bookings}</td><td class="n">${e(rupees(row.receivedPaise))}</td></tr>`,
    )
    .join("");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Room report</title><style>
body{font-family:Inter,"Segoe UI",Arial,sans-serif;color:#111827;margin:0;font-size:12px}
h1{font-size:20px;margin:0}h2{font-size:14px;margin:22px 0 8px}
.sub{color:#6b7280;margin-top:4px}
.tiles{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:16px}
.tile{border:1px solid #e5e7eb;border-radius:8px;padding:10px}.tile b{display:block;font-size:18px;margin:4px 0 2px}
.tile small,.tile span{color:#6b7280;font-size:10px}
table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:5px 6px;border-bottom:1px solid #f1f5f9}
th{font-size:10px;text-transform:uppercase;color:#6b7280;letter-spacing:.03em}.n{text-align:right}
td.bar{width:40%}td.bar span{display:block;height:8px;border-radius:4px;background:#2563eb;min-width:3px}
.empty{color:#6b7280}tr{page-break-inside:avoid}
</style></head><body>
<h1>${e(report.hotelName)}: room report</h1>
<div class="sub">${e(dayLabel(report.from))} to ${e(dayLabel(report.to))}</div>
<div class="tiles">${tiles.map(([label, value, note]) => `<div class="tile"><small>${e(label)}</small><b>${e(value)}</b><span>${e(note)}</span></div>`).join("")}</div>
<h2>Bookings over time</h2>
<table><thead><tr><th>${report.group === "month" ? "Month" : report.group === "week" ? "Week" : "Day"}</th><th></th><th class="n">Bookings</th><th class="n">Received</th></tr></thead><tbody>${trendRows}</tbody></table>
<h2>By room type</h2>
${table(["Room type", "Bookings", "Room-nights", "Room amount", "Occupancy"], report.byType.map((row) => [row.name, String(row.bookings), String(row.roomNights), rupees(row.amountPaise), `${row.occupancyPct}%`]), "No room types yet.", 1)}
<h2>Balance still due</h2>
${table(["Booking", "Guest", "Check-in", "Total", "Due"], report.pending.map((row) => [row.reference, row.guestName, dayLabel(row.checkIn), rupees(row.totalPaise), rupees(row.balancePaise)]), "Nothing is due.", 3)}
<h2>Cancelled</h2>
${table(["Booking", "Guest", "Cancelled on", "Total", "Refunded"], report.cancelledList.map((row) => [row.reference, row.guestName, dayLabel(row.cancelledOn), rupees(row.totalPaise), rupees(row.refundedPaise)]), "No bookings were cancelled in these days.", 3)}
</body></html>`;
}
