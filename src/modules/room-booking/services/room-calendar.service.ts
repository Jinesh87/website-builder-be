/**
 * The hotel's view of their rooms night by night: how many of each type are booked, held while a guest pays,
 * blocked, and free. Plus blocks themselves: taking rooms out of sale for some nights. A block is checked under the
 * same room-type locks as a booking, so it can never take rooms a guest already has.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { RoomBlock } from "../../../generated/prisma/client.js";
import type { CalendarNight, NightDetail, RoomBlockInput, RoomBlockView, RoomCalendar, RoomBookingStatus } from "../types/room-booking.types.js";
import { addDays, dayOf, dayString, todayInIndia } from "../utils/room-dates.js";
import { freeRooms } from "../utils/room-pricing.js";
import { holdingRooms, lockRoomTypes, takenRooms } from "./room-availability.js";
import { busyRoomIds } from "./room-numbers.js";
import { kindOf } from "./room-views.js";

const MAX_BLOCK_NIGHTS = 366;

type BlockRow = RoomBlock & { roomType: { name: string; rooms: { id: string; number: string }[] } };
const BLOCK_INCLUDE = { roomType: { select: { name: true, rooms: { select: { id: true, number: true }, orderBy: { sortOrder: "asc" } } } } } as const;

function blockView(row: BlockRow): RoomBlockView {
  return {
    id: row.id,
    roomTypeId: row.roomTypeId,
    roomName: row.roomType.name,
    from: dayString(row.startDate),
    // Stored up to the morning after the last night; the hotel thinks in nights.
    to: dayString(addDays(row.endDate, -1)),
    rooms: row.rooms,
    numbers: row.roomType.rooms.filter((room) => row.roomIds.includes(room.id)).map((room) => room.number),
    reason: row.reason,
    createdAt: row.createdAt.toISOString(),
  };
}

const dayOrThrow = (value: string) => {
  const day = dayOf(value);
  if (!day) throw new AppError(400, "Pick a valid date.", "ROOM_DATE_INVALID");
  return day;
};

export const roomCalendarService = {
  /** Every room type for `days` nights from `from`. */
  async calendar(websiteId: string, fromValue: string, days: number): Promise<RoomCalendar> {
    const from = dayOrThrow(fromValue);
    const to = addDays(from, days);
    const now = new Date();
    const [types, lines, blocks] = await Promise.all([
      prisma.roomType.findMany({ where: { websiteId }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
      prisma.roomBookingLine.findMany({
        where: { booking: { websiteId, checkIn: { lt: to }, checkOut: { gt: from }, ...holdingRooms(now) } },
        select: { roomTypeId: true, rooms: true, booking: { select: { status: true, checkIn: true, checkOut: true } } },
      }),
      prisma.roomBlock.findMany({ where: { websiteId, startDate: { lt: to }, endDate: { gt: from } } }),
    ]);
    const dayList = Array.from({ length: days }, (_, index) => addDays(from, index));
    return {
      from: dayString(from),
      days: dayList.map(dayString),
      types: types.map((type) => ({
        id: type.id,
        name: type.name,
        kind: kindOf(type.kind),
        roomCount: type.roomCount,
        active: type.active,
        nights: dayList.map((night): CalendarNight => {
          const covers = (start: Date, end: Date) => start <= night && night < end;
          let booked = 0;
          let held = 0;
          for (const line of lines) {
            if (line.roomTypeId !== type.id || !covers(line.booking.checkIn, line.booking.checkOut)) continue;
            if (line.booking.status === "PAYMENT_PENDING") held += line.rooms;
            else booked += line.rooms;
          }
          const blocked = blocks.filter((block) => block.roomTypeId === type.id && covers(block.startDate, block.endDate)).reduce((sum, block) => sum + block.rooms, 0);
          return { booked, held, blocked, free: Math.max(0, type.roomCount - booked - held - blocked) };
        }),
      })),
    };
  },

  /** Who is in on one night. */
  async night(websiteId: string, dateValue: string): Promise<NightDetail> {
    const night = dayOrThrow(dateValue);
    const next = addDays(night, 1);
    const now = new Date();
    const [bookings, blocks] = await Promise.all([
      prisma.roomBooking.findMany({
        where: { websiteId, checkIn: { lte: night }, checkOut: { gt: night }, ...holdingRooms(now) },
        include: { lines: true },
        orderBy: { checkIn: "asc" },
      }),
      prisma.roomBlock.findMany({ where: { websiteId, startDate: { lte: night }, endDate: { gte: next } }, include: BLOCK_INCLUDE }),
    ]);
    return {
      date: dayString(night),
      bookings: bookings.flatMap((booking) =>
        booking.lines.map((line) => ({
          id: booking.id,
          reference: booking.reference,
          status: booking.status as RoomBookingStatus,
          guestName: booking.guestName,
          checkIn: dayString(booking.checkIn),
          checkOut: dayString(booking.checkOut),
          roomTypeId: line.roomTypeId,
          roomName: line.roomName,
          rooms: line.rooms,
          held: booking.status === "PAYMENT_PENDING",
        })),
      ),
      blocks: blocks.map(blockView),
    };
  },

  /** Blocks that haven't ended yet, soonest first. */
  async blocks(websiteId: string): Promise<RoomBlockView[]> {
    const today = dayOf(todayInIndia())!;
    const rows = await prisma.roomBlock.findMany({
      where: { websiteId, endDate: { gt: today } },
      include: BLOCK_INCLUDE,
      orderBy: [{ startDate: "asc" }, { createdAt: "asc" }],
    });
    return rows.map(blockView);
  },

  /** Takes rooms out of sale for the nights from..to (both included), when that many are free on each of them. */
  async block(websiteId: string, input: RoomBlockInput): Promise<RoomBlockView> {
    const start = dayOrThrow(input.from);
    const lastNight = dayOrThrow(input.to);
    if (lastNight < start) throw new AppError(400, "The last night can't be before the first.", "ROOM_DATE_INVALID");
    const end = addDays(lastNight, 1);
    if ((end.getTime() - start.getTime()) / 86_400_000 > MAX_BLOCK_NIGHTS) throw new AppError(400, "A block can be up to a year long.", "ROOM_DATE_INVALID");
    if (end <= dayOf(todayInIndia())!) throw new AppError(400, "These nights are already over.", "ROOM_DATE_INVALID");
    const type = await prisma.roomType.findFirst({ where: { id: input.roomTypeId, websiteId }, include: { rooms: true } });
    if (!type) throw new AppError(404, "Room type not found.", "ROOM_TYPE_NOT_FOUND");
    // By number: those rooms, which must be the type's. Else a count of rooms.
    const roomIds = [...new Set(input.roomIds ?? [])];
    const named = type.rooms.filter((room) => roomIds.includes(room.id));
    if (named.length !== roomIds.length) throw new AppError(400, "Choose rooms of this room type.", "ROOM_BLOCK_INVALID");
    const count = roomIds.length || (input.rooms ?? 0);
    if (count < 1) throw new AppError(400, "Choose the rooms to block.", "ROOM_BLOCK_INVALID");
    if (count > type.roomCount) throw new AppError(400, `${type.name} has only ${type.roomCount} room${type.roomCount === 1 ? "" : "s"}.`, "ROOMS_NOT_FREE");

    const row = await prisma.$transaction(async (tx) => {
      await lockRoomTypes(tx, [type.id]);
      const taken = await takenRooms(tx, websiteId, [type.id], start, end, new Date());
      const free = freeRooms(type.roomCount, taken.get(type.id) ?? [], start, end);
      if (named.length) {
        const busy = await busyRoomIds(tx, websiteId, start, end);
        const clash = named.find((room) => busy.has(room.id));
        if (clash) throw new AppError(409, `Room ${clash.number} isn't free on all these nights (${busy.get(clash.id)}).`, "ROOMS_NOT_FREE");
      }
      if (free < count) {
        throw new AppError(
          409,
          free === 0
            ? `No ${type.name} rooms are free on every one of these nights: guests have booked them.`
            : `Only ${free} ${type.name} room${free === 1 ? " is" : "s are"} free on every one of these nights. Rooms guests have booked can't be blocked.`,
          "ROOMS_NOT_FREE",
        );
      }
      return tx.roomBlock.create({
        data: { websiteId, roomTypeId: type.id, startDate: start, endDate: end, rooms: count, roomIds, reason: input.reason?.trim() || null },
        include: BLOCK_INCLUDE,
      });
    });
    return blockView(row);
  },

  async unblock(websiteId: string, blockId: string): Promise<void> {
    const result = await prisma.roomBlock.deleteMany({ where: { id: blockId, websiteId } });
    if (result.count === 0) throw new AppError(404, "Block not found.", "ROOM_BLOCK_NOT_FOUND");
  },
};
