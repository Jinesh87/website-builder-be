/** The Rooms report as an Excel file: a sheet per part of the report, plus every booking made in the range. */
import ExcelJS from "exceljs";
import type { RoomReportExport } from "../types/room-reports.types.js";
import { STATUS_LABEL } from "./room-receipt-html.js";

const RUPEES = '"₹"#,##0.00';
const rupees = (paise: number) => paise / 100;

type Column = { header: string; key: string; width: number; money?: boolean };

function sheet(book: ExcelJS.Workbook, name: string, columns: Column[], rows: Record<string, unknown>[]): void {
  const ws = book.addWorksheet(name);
  ws.columns = columns.map(({ header, key, width }) => ({ header, key, width }));
  ws.getRow(1).font = { bold: true };
  ws.views = [{ state: "frozen", ySplit: 1 }];
  for (const row of rows) ws.addRow(row);
  for (const column of columns) if (column.money) ws.getColumn(column.key).numFmt = RUPEES;
}

export async function roomReportWorkbook(report: RoomReportExport): Promise<Buffer> {
  const book = new ExcelJS.Workbook();
  book.creator = report.hotelName;
  const t = report.totals;
  const summary: [string, number | string, boolean?][] = [
    ["Hotel", report.hotelName],
    ["From", report.from],
    ["To", report.to],
    ["Bookings made", t.bookings],
    ["Room-nights booked", t.roomNightsBooked],
    ["Room-nights stayed in these days", t.roomNightsStayed],
    ["Room-nights open for sale", t.roomNightsOpen],
    ["Occupancy %", t.occupancyPct],
    ["Value of bookings made", rupees(t.bookedPaise), true],
    ["Money received", rupees(t.receivedPaise), true],
    ["Refunded", rupees(t.refundedPaise), true],
    ["Balance still due (today)", rupees(t.balanceDuePaise), true],
    ["Cancelled bookings", t.cancelled],
  ];
  const ws = book.addWorksheet("Summary");
  ws.columns = [{ width: 34 }, { width: 22 }];
  summary.forEach(([label, value, money]) => {
    const row = ws.addRow([label, value]);
    row.getCell(1).font = { bold: true };
    if (money) row.getCell(2).numFmt = RUPEES;
  });

  const period = { day: "Day", week: "Week from", month: "Month" }[report.group];
  sheet(book, "Over time", [{ header: period, key: "key", width: 14 }, { header: "Bookings made", key: "bookings", width: 16 }, { header: "Money received", key: "received", width: 18, money: true }],
    report.trend.map((row) => ({ key: row.key, bookings: row.bookings, received: rupees(row.receivedPaise) })));

  sheet(
    book,
    "Room types",
    [
      { header: "Room type", key: "name", width: 26 },
      { header: "Bookings", key: "bookings", width: 11 },
      { header: "Room-nights booked", key: "roomNights", width: 18 },
      { header: "Room amount", key: "amount", width: 16, money: true },
      { header: "Room-nights stayed", key: "stayed", width: 18 },
      { header: "Open for sale", key: "open", width: 14 },
      { header: "Occupancy %", key: "occupancy", width: 13 },
    ],
    report.byType.map((row) => ({ ...row, amount: rupees(row.amountPaise), occupancy: row.occupancyPct })),
  );

  sheet(
    book,
    "Balance due",
    [
      { header: "Booking", key: "reference", width: 14 },
      { header: "Guest", key: "guestName", width: 24 },
      { header: "Check-in", key: "checkIn", width: 12 },
      { header: "Check-out", key: "checkOut", width: 12 },
      { header: "Total", key: "total", width: 14, money: true },
      { header: "Balance due", key: "balance", width: 14, money: true },
    ],
    report.pending.map((row) => ({ ...row, total: rupees(row.totalPaise), balance: rupees(row.balancePaise) })),
  );

  sheet(
    book,
    "Cancelled",
    [
      { header: "Booking", key: "reference", width: 14 },
      { header: "Guest", key: "guestName", width: 24 },
      { header: "Check-in", key: "checkIn", width: 12 },
      { header: "Cancelled on", key: "cancelledOn", width: 14 },
      { header: "Total", key: "total", width: 14, money: true },
      { header: "Refunded", key: "refunded", width: 14, money: true },
    ],
    report.cancelledList.map((row) => ({ ...row, total: rupees(row.totalPaise), refunded: rupees(row.refundedPaise) })),
  );

  sheet(
    book,
    "All bookings",
    [
      { header: "Booking", key: "reference", width: 14 },
      { header: "Status", key: "status", width: 14 },
      { header: "Made from", key: "source", width: 11 },
      { header: "Made on", key: "madeOn", width: 12 },
      { header: "Guest", key: "guestName", width: 24 },
      { header: "Phone", key: "guestPhone", width: 16 },
      { header: "Check-in", key: "checkIn", width: 12 },
      { header: "Check-out", key: "checkOut", width: 12 },
      { header: "Nights", key: "nights", width: 8 },
      { header: "Rooms", key: "rooms", width: 30 },
      { header: "Total", key: "total", width: 14, money: true },
      { header: "Paid", key: "paid", width: 14, money: true },
      { header: "Balance", key: "balance", width: 14, money: true },
      { header: "Refunded", key: "refunded", width: 14, money: true },
    ],
    report.bookings.map((row) => ({
      ...row,
      status: STATUS_LABEL[row.status] ?? row.status,
      source: row.source === "DESK" ? "Desk" : "Website",
      total: rupees(row.totalPaise),
      paid: rupees(row.paidPaise),
      balance: rupees(row.balancePaise),
      refunded: rupees(row.refundedPaise),
    })),
  );

  return Buffer.from(await book.xlsx.writeBuffer());
}

export const roomReportFilename = (report: { from: string; to: string }, extension: "xlsx" | "pdf") => `room-report-${report.from}-to-${report.to}.${extension}`;
