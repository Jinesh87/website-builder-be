/**
 * Rooms → Reports: bookings made, how full the hotel was, money in and out, balances still due and cancellations,
 * for a range of days. The owner's only (staff rules leave these routes out). Bookings that never got paid
 * (PAYMENT_PENDING, EXPIRED) are abandoned attempts and are left out everywhere.
 */
import { prisma } from "../../../config/prisma.js";
import { invoiceSeller } from "../../shop/services/shop-invoice-seller.js";
import type { RoomBookingStatus } from "../types/room-booking.types.js";
import { STAYING_STATUSES } from "../types/room-booking.types.js";
import type { RoomReport, RoomReportBooking, RoomReportExport, RoomReportQuery } from "../types/room-reports.types.js";
import { dayString, todayInIndia } from "../utils/room-dates.js";
import { bucketOf, nightsInRange, reportBuckets, roomReportRange, type RoomReportRange } from "../utils/room-report-range.js";

const MADE_STATUSES = [...STAYING_STATUSES, "CANCELLED"];
const LIST_LIMIT = 200;
const EXPORT_LIMIT = 5000;

/** Start of a "YYYY-MM-DD" day in India, for times (createdAt, paidAt) rather than stay dates. */
const indiaStart = (day: Date) => new Date(`${dayString(day)}T00:00:00+05:30`);
const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 1000) / 10 : 0);
const refundedOf = (refunds: { amountPaise: number; status: string }[]) => refunds.filter((refund) => refund.status !== "FAILED").reduce((sum, refund) => sum + refund.amountPaise, 0);

async function build(websiteId: string, range: RoomReportRange) {
  const madeIn = { gte: indiaStart(range.start), lt: indiaStart(range.end) };
  const overlaps = { checkIn: { lt: range.end }, checkOut: { gt: range.start } };
  const [types, made, stays, blocks, payments, refunds, cancelled, pending, balance] = await Promise.all([
    prisma.roomType.findMany({ where: { websiteId }, select: { id: true, name: true, roomCount: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
    prisma.roomBooking.findMany({
      where: { websiteId, createdAt: madeIn, status: { in: MADE_STATUSES } },
      select: {
        id: true, reference: true, status: true, source: true, guestName: true, guestPhone: true, createdAt: true, checkIn: true, checkOut: true, nights: true,
        totalPaise: true, paidPaise: true, balancePaise: true,
        lines: { select: { roomTypeId: true, roomName: true, rooms: true, amountPaise: true } },
        refunds: { select: { amountPaise: true, status: true } },
      },
      orderBy: { createdAt: "asc" },
      take: EXPORT_LIMIT,
    }),
    prisma.roomBookingLine.findMany({
      where: { booking: { websiteId, status: { in: [...STAYING_STATUSES] }, ...overlaps } },
      select: { roomTypeId: true, rooms: true, booking: { select: { checkIn: true, checkOut: true } } },
    }),
    prisma.roomBlock.findMany({ where: { websiteId, startDate: { lt: range.end }, endDate: { gt: range.start } }, select: { roomTypeId: true, rooms: true, startDate: true, endDate: true } }),
    prisma.roomPayment.findMany({ where: { booking: { websiteId }, paidAt: madeIn }, select: { amountPaise: true, paidAt: true } }),
    prisma.roomRefund.aggregate({ where: { booking: { websiteId }, status: "PROCESSED", processedAt: madeIn }, _sum: { amountPaise: true } }),
    prisma.roomBooking.findMany({
      where: { websiteId, status: "CANCELLED", cancelledAt: madeIn },
      select: { id: true, reference: true, guestName: true, checkIn: true, cancelledAt: true, totalPaise: true, refunds: { select: { amountPaise: true, status: true } } },
      orderBy: { cancelledAt: "desc" },
    }),
    prisma.roomBooking.findMany({
      where: { websiteId, status: { in: [...STAYING_STATUSES] }, balancePaise: { gt: 0 } },
      select: { id: true, reference: true, guestName: true, checkIn: true, checkOut: true, totalPaise: true, balancePaise: true },
      orderBy: { checkIn: "asc" },
      take: LIST_LIMIT,
    }),
    prisma.roomBooking.aggregate({ where: { websiteId, status: { in: [...STAYING_STATUSES] }, balancePaise: { gt: 0 } }, _sum: { balancePaise: true } }),
  ]);

  const on = made.filter((booking) => booking.status !== "CANCELLED");
  const trend = new Map(reportBuckets(range).map((key) => [key, { key, bookings: 0, receivedPaise: 0 }]));
  for (const booking of on) {
    const bucket = trend.get(bucketOf(todayInIndia(booking.createdAt), range.group));
    if (bucket) bucket.bookings += 1;
  }
  for (const payment of payments) {
    const bucket = trend.get(bucketOf(todayInIndia(payment.paidAt), range.group));
    if (bucket) bucket.receivedPaise += payment.amountPaise;
  }

  const byType = types.map((type) => {
    const lines = on.flatMap((booking) => booking.lines.filter((line) => line.roomTypeId === type.id).map((line) => ({ ...line, nights: booking.nights })));
    const stayed = stays.filter((line) => line.roomTypeId === type.id).reduce((sum, line) => sum + line.rooms * nightsInRange(line.booking.checkIn, line.booking.checkOut, range), 0);
    const blocked = blocks
      .filter((block) => block.roomTypeId === type.id)
      .reduce((sum, block) => sum + block.rooms * nightsInRange(block.startDate, block.endDate, range), 0);
    const open = Math.max(0, type.roomCount * range.days - blocked);
    return {
      roomTypeId: type.id,
      name: type.name,
      bookings: new Set(on.filter((booking) => booking.lines.some((line) => line.roomTypeId === type.id)).map((booking) => booking.id)).size,
      roomNights: lines.reduce((sum, line) => sum + line.rooms * line.nights, 0),
      amountPaise: lines.reduce((sum, line) => sum + line.amountPaise, 0),
      stayed,
      open,
      occupancyPct: pct(stayed, open),
    };
  });

  const stayedAll = byType.reduce((sum, type) => sum + type.stayed, 0);
  const openAll = byType.reduce((sum, type) => sum + type.open, 0);
  const report: RoomReport = {
    from: range.from,
    to: range.to,
    group: range.group,
    totals: {
      bookings: on.length,
      roomNightsBooked: on.reduce((sum, booking) => sum + booking.nights * booking.lines.reduce((rooms, line) => rooms + line.rooms, 0), 0),
      roomNightsStayed: stayedAll,
      roomNightsOpen: openAll,
      occupancyPct: pct(stayedAll, openAll),
      bookedPaise: on.reduce((sum, booking) => sum + booking.totalPaise, 0),
      receivedPaise: payments.reduce((sum, payment) => sum + payment.amountPaise, 0),
      refundedPaise: refunds._sum.amountPaise ?? 0,
      balanceDuePaise: balance._sum.balancePaise ?? 0,
      cancelled: cancelled.length,
    },
    trend: [...trend.values()],
    byType,
    pending: pending.map((booking) => ({
      id: booking.id,
      reference: booking.reference,
      guestName: booking.guestName,
      checkIn: dayString(booking.checkIn),
      checkOut: dayString(booking.checkOut),
      totalPaise: booking.totalPaise,
      balancePaise: booking.balancePaise,
    })),
    cancelledList: cancelled.slice(0, LIST_LIMIT).map((booking) => ({
      id: booking.id,
      reference: booking.reference,
      guestName: booking.guestName,
      checkIn: dayString(booking.checkIn),
      cancelledOn: todayInIndia(booking.cancelledAt!),
      totalPaise: booking.totalPaise,
      refundedPaise: refundedOf(booking.refunds),
    })),
  };
  const bookings: RoomReportBooking[] = made.map((booking) => ({
    id: booking.id,
    reference: booking.reference,
    status: booking.status as RoomBookingStatus,
    source: booking.source,
    guestName: booking.guestName,
    guestPhone: booking.guestPhone,
    madeOn: todayInIndia(booking.createdAt),
    checkIn: dayString(booking.checkIn),
    checkOut: dayString(booking.checkOut),
    nights: booking.nights,
    rooms: booking.lines.map((line) => `${line.rooms} × ${line.roomName}`).join(", "),
    totalPaise: booking.totalPaise,
    paidPaise: booking.paidPaise,
    balancePaise: booking.balancePaise,
    refundedPaise: refundedOf(booking.refunds),
  }));
  return { report, bookings };
}

export const roomReportsService = {
  async report(websiteId: string, query: RoomReportQuery): Promise<RoomReport> {
    return (await build(websiteId, roomReportRange(query.from, query.to))).report;
  },

  /** For the Excel and PDF downloads. */
  async forExport(websiteId: string, query: RoomReportQuery): Promise<RoomReportExport> {
    const [{ report, bookings }, seller, website] = await Promise.all([
      build(websiteId, roomReportRange(query.from, query.to)),
      invoiceSeller(websiteId),
      prisma.website.findUnique({ where: { id: websiteId }, select: { name: true } }),
    ]);
    return { ...report, bookings, hotelName: seller?.seller?.companyName || website?.name || "Hotel" };
  },
};
