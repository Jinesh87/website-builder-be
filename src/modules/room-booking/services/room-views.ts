import type { RoomBooking, RoomBookingLine, RoomType } from "../../../generated/prisma/client.js";
import type { BookingLineView, Occupancy, RoomBookingStatus, RoomBookingView, RoomKind, RoomTypeView } from "../types/room-booking.types.js";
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

export function bookingView(row: RoomBooking & { lines: RoomBookingLine[] }): RoomBookingView {
  return {
    id: row.id,
    reference: row.reference,
    status: row.status as RoomBookingStatus,
    checkIn: dayString(row.checkIn),
    checkOut: dayString(row.checkOut),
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
