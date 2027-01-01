import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import type { Room, RoomAssignment, RoomBooking, RoomBookingExtra, RoomBookingLine, RoomPayment, RoomRefund, RoomType, WhatsAppMessageStatus } from "../../../generated/prisma/client.js";

type WhatsAppRow = { id: string; kind: string; status: WhatsAppMessageStatus; error: string | null; createdAt: Date };
import type { NightRate } from "../types/room-prices.types.js";
import type { AssignedRoom } from "../types/room-numbers.types.js";
import {
  isStaying,
  type BookingLineView,
  type BookingSource,
  type RoomRefundStatus,
  type RoomRefundView,
  type Occupancy,
  type PayPlan,
  type RoomBookingStatus,
  type RoomBookingView,
  type RoomKind,
  type RoomPaymentKind,
  type RoomPaymentMethod,
  type RoomPaymentView,
  type RoomTypeView,
} from "../types/room-booking.types.js";
import { moneyOf } from "./room-money.js";
import { dayString } from "../utils/room-dates.js";

export function roomTypeView(row: RoomType & { rooms: Room[] }): RoomTypeView {
  return {
    id: row.id,
    name: row.name,
    kind: row.kind === "NON_AC" ? "NON_AC" : "AC",
    description: row.description,
    facilities: row.facilities,
    images: row.images,
    roomCount: row.rooms.length,
    rooms: row.rooms.map((room) => ({ id: room.id, number: room.number })),
    singlePaise: row.singlePaise,
    doublePaise: row.doublePaise,
    maxChildren: row.maxChildren,
    active: row.active,
    sortOrder: row.sortOrder,
  };
}

export const kindOf = (value: string): RoomKind => (value === "NON_AC" ? "NON_AC" : "AC");

export function lineView(line: RoomBookingLine): BookingLineView {
  return {
    roomTypeId: line.roomTypeId,
    roomName: line.roomName,
    occupancy: (line.occupancy === "DOUBLE" ? "DOUBLE" : "SINGLE") as Occupancy,
    rooms: line.rooms,
    ratePaise: line.ratePaise,
    amountPaise: line.amountPaise,
    // Bookings made before date prices: one price for every night.
    nightRates: Array.isArray(line.nightRates) ? (line.nightRates as unknown as NightRate[]) : [{ ratePaise: line.ratePaise, nights: line.rooms ? Math.round(line.amountPaise / line.ratePaise / line.rooms) || 0 : 0 }],
  };
}

/** What every booking read loads: its rooms and its payments, oldest first. */
export const BOOKING_INCLUDE = {
  lines: true,
  payments: { orderBy: { paidAt: "asc" } },
  refunds: { orderBy: { createdAt: "asc" } },
  extras: true,
  assignments: { include: { room: { select: { number: true, sortOrder: true } } }, orderBy: { number: "asc" } },
  whatsappMessages: { orderBy: { createdAt: "asc" }, select: { id: true, kind: true, status: true, error: true, createdAt: true } },
} as const;

type AssignmentRow = RoomAssignment & { room: { number: string; sortOrder: number } | null };

/** Today's number of the room (it may have been renamed), else the number it had. */
const assignedView = (row: AssignmentRow): AssignedRoom => ({ roomId: row.roomId, roomTypeId: row.roomTypeId, number: row.room?.number ?? row.number });

export function refundView(row: RoomRefund): RoomRefundView {
  return {
    id: row.id,
    method: row.method === "HOTEL" ? "HOTEL" : "ONLINE",
    amountPaise: row.amountPaise,
    status: row.status as RoomRefundStatus,
    razorpayRefundId: row.razorpayRefundId,
    note: row.note,
    recordedBy: row.recordedBy,
    createdAt: row.createdAt.toISOString(),
    processedAt: row.processedAt?.toISOString() ?? null,
  };
}

function refundStateOf(refunds: RoomRefund[]): RoomBookingView["refundState"] {
  if (refunds.length === 0) return null;
  if (refunds.some((refund) => refund.status === "PENDING")) return "PENDING";
  if (refunds.some((refund) => refund.status === "FAILED")) return "FAILED";
  return "DONE";
}

export function paymentView(row: RoomPayment): RoomPaymentView {
  return {
    id: row.id,
    kind: row.kind as RoomPaymentKind,
    method: row.method as RoomPaymentMethod,
    amountPaise: row.amountPaise,
    razorpayPaymentId: row.razorpayPaymentId,
    note: row.note,
    recordedBy: row.recordedBy,
    paidAt: row.paidAt.toISOString(),
  };
}

/** The guest's "pay balance" page (served by the API, so it works for any site). */
export const payLinkOf = (websiteId: string, token: string) => `${env.API_PUBLIC_URL}/api/shop/${websiteId}/rooms/pay/${token}`;

/** Unpaid attempts that never went through have nothing to give a receipt for. */
export const hasReceipt = (status: string): boolean => status !== "PAYMENT_PENDING" && status !== "EXPIRED";

/** The guest's receipt PDF (the booking's secret pay token is the key). */
export const receiptLinkOf = (websiteId: string, token: string) => `${env.API_PUBLIC_URL}/api/shop/${websiteId}/rooms/receipt/${token}`;

export function bookingView(
  row: RoomBooking & { lines: RoomBookingLine[]; payments?: RoomPayment[]; refunds?: RoomRefund[]; assignments?: AssignmentRow[]; extras?: RoomBookingExtra[]; whatsappMessages?: WhatsAppRow[] },
): RoomBookingView {
  const refunds = row.refunds ?? [];
  const assigned = [...(row.assignments ?? [])]
    .sort((a, b) => (a.room?.sortOrder ?? 0) - (b.room?.sortOrder ?? 0) || assignedView(a).number.localeCompare(assignedView(b).number, undefined, { numeric: true }))
    .map(assignedView);
  const booked = row.lines.reduce((sum, line) => sum + line.rooms, 0);
  const getsRooms = row.status === "CONFIRMED" || row.status === "CHECKED_IN";
  const money = moneyOf({ status: row.status, totalPaise: row.totalPaise, payments: row.payments ?? [], refunds });
  return {
    id: row.id,
    reference: row.reference,
    status: row.status as RoomBookingStatus,
    source: (row.source === "DESK" ? "DESK" : "WEBSITE") as BookingSource,
    checkIn: dayString(row.checkIn),
    checkOut: dayString(row.checkOut),
    originalCheckOut: row.originalCheckOut ? dayString(row.originalCheckOut) : null,
    nights: row.nights,
    adults: row.adults,
    children: row.children,
    guestName: row.guestName,
    guestPhone: row.guestPhone,
    guestEmail: row.guestEmail,
    guestAddress: row.guestAddress,
    requests: row.requests,
    lines: row.lines.map(lineView),
    assignedRooms: assigned,
    roomsToAssign: getsRooms ? Math.max(0, booked - assigned.length) : 0,
    roomsPaise: row.roomsPaise,
    extras: (row.extras ?? []).map((extra) => ({ extraId: extra.extraId, name: extra.name, per: extra.per, pricePaise: extra.pricePaise, units: extra.units, amountPaise: extra.amountPaise })),
    extrasPaise: row.extrasPaise,
    discountPaise: row.discountPaise,
    promotionName: row.promotionName,
    promotionCode: row.promotionCode,
    taxBps: row.taxBps,
    taxPaise: row.taxPaise,
    totalPaise: row.totalPaise,
    payPlan: (row.payPlan === "ADVANCE" ? "ADVANCE" : "FULL") as PayPlan,
    payNowPaise: row.payNowPaise,
    paidPaise: row.paidPaise,
    balancePaise: row.balancePaise,
    payments: (row.payments ?? []).map(paymentView),
    refunds: refunds.map(refundView),
    netPaidPaise: money.netPaidPaise,
    extraPaidPaise: money.extraPaidPaise,
    refundState: refundStateOf(refunds),
    checkedInAt: row.checkedInAt?.toISOString() ?? null,
    checkedOutAt: row.checkedOutAt?.toISOString() ?? null,
    payLink: isStaying(row.status) && row.balancePaise > 0 && row.payToken ? payLinkOf(row.websiteId, row.payToken) : null,
    receiptLink: hasReceipt(row.status) && row.payToken ? receiptLinkOf(row.websiteId, row.payToken) : null,
    razorpayPaymentId: row.razorpayPaymentId,
    paidAt: row.paidAt?.toISOString() ?? null,
    cancelledAt: row.cancelledAt?.toISOString() ?? null,
    cancelReason: row.cancelReason,
    refundPaise: row.refundPaise,
    staffNote: row.staffNote,
    whatsappUpdates: row.whatsappUpdates,
    whatsappMessages: (row.whatsappMessages ?? []).map((message) => ({ id: message.id, kind: message.kind, status: message.status, error: message.error, sentAt: message.createdAt.toISOString() })),
    createdAt: row.createdAt.toISOString(),
  };
}

/** One booking as the dashboard shows it. */
export async function readBooking(bookingId: string): Promise<RoomBookingView> {
  return bookingView(await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE }));
}

/** ₹2,000 or ₹2,000.50. */
export function rupees(paise: number): string {
  const whole = paise % 100 === 0;
  return `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export const occupancyLabel = (occupancy: string) => (occupancy === "DOUBLE" ? "Double" : "Single");
