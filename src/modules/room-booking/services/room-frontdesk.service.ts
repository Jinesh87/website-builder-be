/**
 * The front desk's day: guests checking in and out, and who arrives, leaves and stays today. Checking out early
 * moves the booking's check-out to the day the guest left, so the nights they didn't use are free for others.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { RoomBookingView, TodayCounts } from "../types/room-booking.types.js";
import { addDays, dayLabel, dayOf, todayInIndia } from "../utils/room-dates.js";
import { lockBooking, lockRoomTypes } from "./room-availability.js";
import { autoAssignRooms } from "./room-numbers.js";
import { BOOKING_INCLUDE, bookingView } from "./room-views.js";

/** Where clauses for the three "today" views. */
export function todayWhere(view: "ARRIVALS" | "DEPARTURES" | "IN_HOUSE", today: Date): Prisma.RoomBookingWhereInput {
  if (view === "ARRIVALS") return { checkIn: today, status: { in: ["CONFIRMED", "CHECKED_IN"] } };
  if (view === "DEPARTURES") return { checkOut: today, status: { in: ["CONFIRMED", "CHECKED_IN", "CHECKED_OUT"] } };
  return { status: "CHECKED_IN" };
}

async function readView(bookingId: string): Promise<RoomBookingView> {
  return bookingView(await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE }));
}

export const roomFrontDeskService = {
  async todayCounts(websiteId: string): Promise<TodayCounts> {
    const date = todayInIndia();
    const today = dayOf(date)!;
    const [arrivals, departures, inHouse] = await Promise.all(
      (["ARRIVALS", "DEPARTURES", "IN_HOUSE"] as const).map((view) => prisma.roomBooking.count({ where: { websiteId, ...todayWhere(view, today) } })),
    );
    return { date, arrivals: arrivals!, departures: departures!, inHouse: inHouse! };
  },

  /** From the check-in day until the stay ends. */
  async checkIn(websiteId: string, bookingId: string): Promise<RoomBookingView> {
    const today = dayOf(todayInIndia())!;
    await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      const booking = await tx.roomBooking.findFirst({ where: { id: bookingId, websiteId } });
      if (!booking) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
      if (booking.status !== "CONFIRMED") throw new AppError(400, "Only confirmed bookings can be checked in.", "ROOM_CHECK_IN_INVALID");
      if (today < booking.checkIn) throw new AppError(400, `Check-in opens on ${dayLabel(booking.checkIn)}. Edit the booking's dates if the guest came early.`, "ROOM_CHECK_IN_EARLY");
      if (today >= booking.checkOut) throw new AppError(400, "This stay has already ended. Edit the dates if the guest is staying on.", "ROOM_CHECK_IN_LATE");
      await tx.roomBooking.update({ where: { id: bookingId }, data: { status: "CHECKED_IN", checkedInAt: new Date() } });
      // A guest walking in gets room numbers for any booked room that has none yet.
      const lines = await tx.roomBookingLine.findMany({ where: { bookingId }, select: { roomTypeId: true } });
      await lockRoomTypes(tx, lines.map((line) => line.roomTypeId));
      await autoAssignRooms(tx, bookingId);
    });
    return readView(bookingId);
  },

  /** For a check-in pressed by mistake. */
  async undoCheckIn(websiteId: string, bookingId: string): Promise<RoomBookingView> {
    const result = await prisma.roomBooking.updateMany({ where: { id: bookingId, websiteId, status: "CHECKED_IN" }, data: { status: "CONFIRMED", checkedInAt: null } });
    if (result.count === 0) throw new AppError(400, "Only a checked-in booking can be undone.", "ROOM_CHECK_IN_INVALID");
    return readView(bookingId);
  },

  /** Leaving before the booked check-out frees the nights from today on (the money isn't changed). */
  async checkOut(websiteId: string, bookingId: string): Promise<RoomBookingView> {
    const today = dayOf(todayInIndia())!;
    await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      const booking = await tx.roomBooking.findFirst({ where: { id: bookingId, websiteId } });
      if (!booking) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
      if (booking.status !== "CHECKED_IN") throw new AppError(400, "Check the guest in first.", "ROOM_CHECK_OUT_INVALID");
      // Leaving on the day they came still used that night.
      const leftOn = today > booking.checkIn ? today : addDays(booking.checkIn, 1);
      const early = leftOn < booking.checkOut;
      await tx.roomBooking.update({
        where: { id: bookingId },
        data: { status: "CHECKED_OUT", checkedOutAt: new Date(), ...(early ? { originalCheckOut: booking.checkOut, checkOut: leftOn } : {}) },
      });
    });
    return readView(bookingId);
  },
};
