/**
 * Room numbers. Guests book a room type; the booking gets actual rooms (101, 102 …) once it is confirmed, from the
 * rooms of those types free for the whole stay. Staff can change them. A room is busy for a stay when a confirmed
 * booking (or a guest in, or one who stayed) has it on any of those nights, or a block names it.
 *
 * Callers hold the room-type locks (lockRoomTypes) while giving out rooms, so two bookings can't get the same room.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { STAYING_STATUSES } from "../types/room-booking.types.js";
import type { RoomChoices } from "../types/room-numbers.types.js";
import { roomsPerType } from "../utils/room-pricing.js";
import { lockBooking, lockRoomTypes } from "./room-availability.js";

type Tx = Prisma.TransactionClient;
type Db = Tx | typeof prisma;

/** Bookings that get room numbers: confirmed or the guest is in. */
const ASSIGNABLE = ["CONFIRMED", "CHECKED_IN"];

/** Rooms taken on any night between checkIn and checkOut by other bookings, or blocked by number. */
export async function busyRoomIds(db: Db, websiteId: string, checkIn: Date, checkOut: Date, exceptBookingId?: string): Promise<Map<string, string>> {
  const [assigned, blocks] = await Promise.all([
    (db as Tx).roomAssignment.findMany({
      where: {
        roomId: { not: null },
        booking: {
          websiteId,
          status: { in: [...STAYING_STATUSES] },
          checkIn: { lt: checkOut },
          checkOut: { gt: checkIn },
          ...(exceptBookingId ? { id: { not: exceptBookingId } } : {}),
        },
      },
      select: { roomId: true, booking: { select: { reference: true } } },
    }),
    (db as Tx).roomBlock.findMany({ where: { websiteId, startDate: { lt: checkOut }, endDate: { gt: checkIn } }, select: { roomIds: true, reason: true } }),
  ]);
  // Room → what holds it, for messages.
  const busy = new Map<string, string>();
  for (const row of assigned) busy.set(row.roomId!, `booking ${row.booking.reference}`);
  for (const block of blocks) for (const roomId of block.roomIds) busy.set(roomId, block.reason ? `blocked: ${block.reason}` : "blocked");
  return busy;
}

/**
 * Gives a confirmed booking rooms for every booked room that has none, keeping the ones it has while they still fit
 * (right type, still free). Rooms that no longer fit are taken back. Does nothing for other statuses.
 */
export async function autoAssignRooms(tx: Tx, bookingId: string): Promise<void> {
  const booking = await tx.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: { lines: true, assignments: true } });
  if (!ASSIGNABLE.includes(booking.status)) return;
  const need = roomsPerType(booking.lines.map((line) => ({ roomTypeId: line.roomTypeId, occupancy: "SINGLE" as const, rooms: line.rooms })));
  const busy = await busyRoomIds(tx, booking.websiteId, booking.checkIn, booking.checkOut, booking.id);
  const rooms = await tx.room.findMany({ where: { roomTypeId: { in: [...need.keys()] } }, orderBy: [{ sortOrder: "asc" }, { number: "asc" }] });

  const kept = new Map<string, number>();
  const used = new Set<string>();
  const drop: string[] = [];
  for (const assignment of booking.assignments) {
    const room = rooms.find((item) => item.id === assignment.roomId);
    const count = kept.get(assignment.roomTypeId) ?? 0;
    const fits = room && room.roomTypeId === assignment.roomTypeId && !busy.has(room.id) && count < (need.get(room.roomTypeId) ?? 0) && !used.has(room.id);
    if (!fits) {
      drop.push(assignment.id);
      continue;
    }
    kept.set(assignment.roomTypeId, count + 1);
    used.add(room.id);
  }
  if (drop.length) await tx.roomAssignment.deleteMany({ where: { id: { in: drop } } });

  const create: Prisma.RoomAssignmentCreateManyInput[] = [];
  for (const [typeId, wanted] of need) {
    let have = kept.get(typeId) ?? 0;
    for (const room of rooms) {
      if (have >= wanted) break;
      if (room.roomTypeId !== typeId || busy.has(room.id) || used.has(room.id)) continue;
      create.push({ bookingId, roomId: room.id, roomTypeId: typeId, number: room.number });
      used.add(room.id);
      have += 1;
    }
  }
  if (create.length) await tx.roomAssignment.createMany({ data: create });
}

async function bookingFor(websiteId: string, bookingId: string) {
  const booking = await prisma.roomBooking.findFirst({ where: { id: bookingId, websiteId }, include: { lines: true, assignments: true } });
  if (!booking) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
  return booking;
}

export const roomNumbersService = {
  /** Each booked type's rooms, marked free or taken for the booking's stay. */
  async choices(websiteId: string, bookingId: string): Promise<RoomChoices> {
    const booking = await bookingFor(websiteId, bookingId);
    const need = roomsPerType(booking.lines.map((line) => ({ roomTypeId: line.roomTypeId, occupancy: "SINGLE" as const, rooms: line.rooms })));
    const busy = await busyRoomIds(prisma, websiteId, booking.checkIn, booking.checkOut, booking.id);
    const rooms = await prisma.room.findMany({ where: { roomTypeId: { in: [...need.keys()] } }, orderBy: [{ sortOrder: "asc" }, { number: "asc" }] });
    const current = new Set(booking.assignments.map((assignment) => assignment.roomId));
    return {
      types: [...need].map(([roomTypeId, needed]) => ({
        roomTypeId,
        roomName: booking.lines.find((line) => line.roomTypeId === roomTypeId)!.roomName,
        needed,
        rooms: rooms
          .filter((room) => room.roomTypeId === roomTypeId)
          .map((room) => ({ id: room.id, number: room.number, free: !busy.has(room.id), current: current.has(room.id) })),
      })),
    };
  },

  /** Staff pick the rooms: each must be of a booked type, free for the stay, and no more than booked per type. */
  async set(websiteId: string, bookingId: string, roomIds: string[]): Promise<void> {
    const booking = await bookingFor(websiteId, bookingId);
    if (!ASSIGNABLE.includes(booking.status)) throw new AppError(400, "Rooms can be given only to a confirmed booking or a guest who is in.", "ROOM_ASSIGN_INVALID");
    const ids = [...new Set(roomIds)];
    const need = roomsPerType(booking.lines.map((line) => ({ roomTypeId: line.roomTypeId, occupancy: "SINGLE" as const, rooms: line.rooms })));
    await prisma.$transaction(async (tx) => {
      // Booking first, then types: the same order as payments, so the two never wait on each other.
      await lockBooking(tx, bookingId);
      await lockRoomTypes(tx, [...need.keys()]);
      const rooms = await tx.room.findMany({ where: { id: { in: ids }, websiteId } });
      if (rooms.length !== ids.length) throw new AppError(400, "One of these rooms was removed. Open the booking again.", "ROOM_ASSIGN_INVALID");
      const per = new Map<string, number>();
      for (const room of rooms) {
        if (!need.has(room.roomTypeId)) throw new AppError(400, `Room ${room.number} isn't one of the booked room types.`, "ROOM_ASSIGN_INVALID");
        per.set(room.roomTypeId, (per.get(room.roomTypeId) ?? 0) + 1);
      }
      for (const [typeId, count] of per) {
        const booked = need.get(typeId)!;
        if (count > booked) {
          const name = booking.lines.find((line) => line.roomTypeId === typeId)!.roomName;
          throw new AppError(400, `This booking has ${booked} ${name} room${booked === 1 ? "" : "s"}.`, "ROOM_ASSIGN_INVALID");
        }
      }
      const busy = await busyRoomIds(tx, websiteId, booking.checkIn, booking.checkOut, bookingId);
      const clash = rooms.find((room) => busy.has(room.id));
      if (clash) throw new AppError(409, `Room ${clash.number} isn't free for these nights (${busy.get(clash.id)}).`, "ROOM_NOT_FREE");
      await tx.roomAssignment.deleteMany({ where: { bookingId } });
      if (rooms.length) await tx.roomAssignment.createMany({ data: rooms.map((room) => ({ bookingId, roomId: room.id, roomTypeId: room.roomTypeId, number: room.number })) });
    });
  },

  /** Fills the booking's missing rooms with free ones. */
  async auto(websiteId: string, bookingId: string): Promise<void> {
    const booking = await bookingFor(websiteId, bookingId);
    if (!ASSIGNABLE.includes(booking.status)) throw new AppError(400, "Rooms can be given only to a confirmed booking or a guest who is in.", "ROOM_ASSIGN_INVALID");
    await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      await lockRoomTypes(tx, booking.lines.map((line) => line.roomTypeId));
      await autoAssignRooms(tx, bookingId);
    });
  },
};
