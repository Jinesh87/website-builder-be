import { env } from "../../../config/env.js";
import type { RoomBooking, RoomBookingLine, RoomPayment, RoomRefund, RoomType } from "../../../generated/prisma/client.js";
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

export function roomTypeView(row: RoomType): RoomTypeView {
  return {
    id: row.id,
    name: row.name,
    kind: row.kind === "NON_AC" ? "NON_AC" : "AC",
    description: row.description,
    facilities: row.facilities,
    images: row.images,
    roomCount: row.roomCount,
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
  };
}

/** What every booking read loads: its rooms and its payments, oldest first. */
export const BOOKING_INCLUDE = { lines: true, payments: { orderBy: { paidAt: "asc" } }, refunds: { orderBy: { createdAt: "asc" } } } as const;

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

export function bookingView(row: RoomBooking & { lines: RoomBookingLine[]; payments?: RoomPayment[]; refunds?: RoomRefund[] }): RoomBookingView {
  const refunds = row.refunds ?? [];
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
    roomsPaise: row.roomsPaise,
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
    razorpayPaymentId: row.razorpayPaymentId,
    paidAt: row.paidAt?.toISOString() ?? null,
    cancelledAt: row.cancelledAt?.toISOString() ?? null,
    cancelReason: row.cancelReason,
    refundPaise: row.refundPaise,
    staffNote: row.staffNote,
    createdAt: row.createdAt.toISOString(),
  };
}

/** ₹2,000 or ₹2,000.50. */
export function rupees(paise: number): string {
  const whole = paise % 100 === 0;
  return `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export const occupancyLabel = (occupancy: string) => (occupancy === "DOUBLE" ? "Double" : "Single");
