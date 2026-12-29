/**
 * Rooms already taken, read inside the booking transaction. A booking takes rooms while CONFIRMED, and holds them
 * while PAYMENT_PENDING until its hold runs out. Callers lock the room types first (lockRoomTypes), so two guests
 * booking the same type at once are checked one after the other and can't both get the last room.
 */
import { Prisma } from "../../../generated/prisma/client.js";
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

/** Where a booking counts against the rooms: confirmed, or still held while its guest pays. */
export const holdingRooms = (now: Date): Prisma.RoomBookingWhereInput => ({
  OR: [{ status: "CONFIRMED" }, { status: "PAYMENT_PENDING", holdExpiresAt: { gt: now } }],
});

/** Rooms of each type taken by other bookings on any night between checkIn and checkOut. */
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
  const taken = new Map<string, TakenRooms[]>();
  for (const line of lines) {
    const list = taken.get(line.roomTypeId) ?? [];
    list.push({ checkIn: line.booking.checkIn, checkOut: line.booking.checkOut, rooms: line.rooms });
    taken.set(line.roomTypeId, list);
  }
  return taken;
}
