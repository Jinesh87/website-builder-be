/**
 * Rooms already taken, read inside the booking transaction. A booking takes rooms while CONFIRMED, and holds them
 * while PAYMENT_PENDING until its hold runs out; a block the hotel made takes them for its nights. Callers lock the room types first (lockRoomTypes), so two guests
 * booking the same type at once are checked one after the other and can't both get the last room.
 */
import { Prisma } from "../../../generated/prisma/client.js";
import { STAYING_STATUSES } from "../types/room-booking.types.js";
import type { TakenRooms } from "../utils/room-pricing.js";

type Tx = Prisma.TransactionClient;

/** Row locks on the room types until the transaction ends. Sorted so two transactions never wait on each other. */
export async function lockRoomTypes(tx: Tx, roomTypeIds: string[]): Promise<void> {
  const ids = [...new Set(roomTypeIds)].sort();
  if (ids.length === 0) return;
  await tx.$queryRaw(
    Prisma.sql`SELECT "id" FROM "room_types" WHERE "id" IN (${Prisma.join(ids.map((id) => Prisma.sql`${id}::uuid`))}) ORDER BY "id" FOR UPDATE`,
  );
}

/** Row lock on one booking until the transaction ends: payments for it are saved one at a time. */
export async function lockBooking(tx: Tx, bookingId: string): Promise<void> {
  await tx.$queryRaw(Prisma.sql`SELECT "id" FROM "room_bookings" WHERE "id" = ${bookingId}::uuid FOR UPDATE`);
}

/** Where a booking counts against the rooms: confirmed (or the guest is in, or has been), or held while its guest pays. */
export const holdingRooms = (now: Date): Prisma.RoomBookingWhereInput => ({
  OR: [{ status: { in: [...STAYING_STATUSES] } }, { status: "PAYMENT_PENDING", holdExpiresAt: { gt: now } }],
});

/** Rooms of each type taken by other bookings and by blocks on any night between checkIn and checkOut. */
export async function takenRooms(
  tx: Tx | Prisma.DefaultPrismaClient,
  websiteId: string,
  roomTypeIds: string[],
  checkIn: Date,
  checkOut: Date,
  now: Date,
  exceptBookingId?: string,
): Promise<Map<string, TakenRooms[]>> {
  const lines = await (tx as Tx).roomBookingLine.findMany({
    where: {
      roomTypeId: { in: roomTypeIds },
      booking: {
        websiteId,
        checkIn: { lt: checkOut },
        checkOut: { gt: checkIn },
        ...holdingRooms(now),
        ...(exceptBookingId ? { id: { not: exceptBookingId } } : {}),
      },
    },
    select: { roomTypeId: true, rooms: true, booking: { select: { checkIn: true, checkOut: true } } },
  });
  // Rooms the hotel blocked (maintenance and the like) are taken the same way.
  const blocks = await (tx as Tx).roomBlock.findMany({
    where: { websiteId, roomTypeId: { in: roomTypeIds }, startDate: { lt: checkOut }, endDate: { gt: checkIn } },
    select: { roomTypeId: true, rooms: true, startDate: true, endDate: true },
  });
  const taken = new Map<string, TakenRooms[]>();
  const add = (typeId: string, entry: TakenRooms) => taken.set(typeId, [...(taken.get(typeId) ?? []), entry]);
  for (const line of lines) add(line.roomTypeId, { checkIn: line.booking.checkIn, checkOut: line.booking.checkOut, rooms: line.rooms });
  for (const block of blocks) add(block.roomTypeId, { checkIn: block.startDate, checkOut: block.endDate, rooms: block.rooms });
  return taken;
}
