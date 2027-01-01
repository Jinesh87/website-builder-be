import type { ReportGroup } from "../utils/room-report-range.js";
import type { RoomBookingStatus } from "./room-booking.types.js";

export type RoomReportQuery = { from?: string; to?: string };

export type RoomReportBooking = {
  id: string;
  reference: string;
  status: RoomBookingStatus;
  source: string;
  guestName: string;
  guestPhone: string;
  madeOn: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  rooms: string;
  totalPaise: number;
  paidPaise: number;
  balancePaise: number;
  refundedPaise: number;
};

export type RoomReport = {
  from: string;
  to: string;
  group: ReportGroup;
  totals: {
    /** Bookings made in the range that are still on (confirmed, staying or stayed). */
    bookings: number;
    /** Room-nights of those bookings, whenever the stay is. */
    roomNightsBooked: number;
    /** Room-nights stayed inside the range, from any booking. */
    roomNightsStayed: number;
    /** Room-nights the hotel could sell inside the range: every room every night, less blocked ones. */
    roomNightsOpen: number;
    occupancyPct: number;
    bookedPaise: number;
    receivedPaise: number;
    refundedPaise: number;
    /** Every balance still due right now, whatever the range. */
    balanceDuePaise: number;
    cancelled: number;
  };
  trend: { key: string; bookings: number; receivedPaise: number }[];
  byType: { roomTypeId: string; name: string; bookings: number; roomNights: number; amountPaise: number; stayed: number; open: number; occupancyPct: number }[];
  pending: { id: string; reference: string; guestName: string; checkIn: string; checkOut: string; totalPaise: number; balancePaise: number }[];
  cancelledList: { id: string; reference: string; guestName: string; checkIn: string; cancelledOn: string; totalPaise: number; refundedPaise: number }[];
};

/** The downloads: the report plus every booking made in the range. */
export type RoomReportExport = RoomReport & { bookings: RoomReportBooking[]; hotelName: string };
