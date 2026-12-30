/**
 * The room chart: every room by number down the side, nights across, and who is in each room. Bookings without
 * room numbers yet are listed apart so staff can give them rooms.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { RoomChart } from "../types/room-numbers.types.js";
import { addDays, dayOf, dayString } from "../utils/room-dates.js";

export const roomChartService = {
  async chart(websiteId: string, fromValue: string, days: number): Promise<RoomChart> {
    const from = dayOf(fromValue);
    if (!from) throw new AppError(400, "Pick a valid date.", "ROOM_DATE_INVALID");
    const to = addDays(from, days);
    const overlaps = { checkIn: { lt: to }, checkOut: { gt: from } };
    const [types, bookings, blocks] = await Promise.all([
      prisma.roomType.findMany({
        where: { websiteId },
        include: { rooms: { orderBy: [{ sortOrder: "asc" }, { number: "asc" }] } },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
      prisma.roomBooking.findMany({
        where: { websiteId, status: { in: ["CONFIRMED", "CHECKED_IN", "CHECKED_OUT"] }, ...overlaps },
        include: { lines: { select: { rooms: true } }, assignments: { select: { roomId: true } } },
        orderBy: { checkIn: "asc" },
      }),
      prisma.roomBlock.findMany({ where: { websiteId, startDate: { lt: to }, endDate: { gt: from }, NOT: { roomIds: { isEmpty: true } } } }),
    ]);
    return {
      from: dayString(from),
      days: Array.from({ length: days }, (_, index) => dayString(addDays(from, index))),
      // Hidden types stay on the chart while they still have guests.
      types: types
        .filter((type) => type.active || bookings.some((booking) => booking.assignments.some((a) => type.rooms.some((room) => room.id === a.roomId))))
        .map((type) => ({ id: type.id, name: type.name, active: type.active, rooms: type.rooms.map((room) => ({ id: room.id, number: room.number })) })),
      stays: bookings.flatMap((booking) =>
        booking.assignments
          .filter((assignment) => assignment.roomId)
          .map((assignment) => ({
            roomId: assignment.roomId!,
            bookingId: booking.id,
            reference: booking.reference,
            guestName: booking.guestName,
            status: booking.status,
            checkIn: dayString(booking.checkIn),
            checkOut: dayString(booking.checkOut),
          })),
      ),
      blocks: blocks.flatMap((block) =>
        block.roomIds.map((roomId) => ({ roomId, blockId: block.id, from: dayString(block.startDate), to: dayString(addDays(block.endDate, -1)), reason: block.reason })),
      ),
      unassigned: bookings
        .filter((booking) => booking.status !== "CHECKED_OUT")
        .map((booking) => ({ booking, missing: booking.lines.reduce((sum, line) => sum + line.rooms, 0) - booking.assignments.filter((a) => a.roomId).length }))
        .filter((item) => item.missing > 0)
        .map(({ booking, missing }) => ({
          bookingId: booking.id,
          reference: booking.reference,
          guestName: booking.guestName,
          checkIn: dayString(booking.checkIn),
          checkOut: dayString(booking.checkOut),
          missing,
        })),
    };
  },
};
