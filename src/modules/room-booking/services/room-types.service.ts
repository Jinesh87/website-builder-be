import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import type { RoomTypeInput, RoomTypeView } from "../types/room-booking.types.js";
import type { RoomNumberInput } from "../types/room-numbers.types.js";
import { dayOf, todayInIndia } from "../utils/room-dates.js";
import { roomTypeView } from "./room-views.js";

const MAX_TYPES = 50;
const MAX_ROOMS = 1000;
type Tx = Prisma.TransactionClient;

const tidy = (input: RoomTypeInput, roomCount: number) => ({
  name: input.name.trim(),
  kind: input.kind,
  description: input.description?.trim() || null,
  facilities: [...new Set(input.facilities.map((item) => item.trim()).filter(Boolean))],
  images: input.images.map((url) => url.trim()).filter(Boolean),
  roomCount,
  singlePaise: input.singlePaise,
  doublePaise: input.doublePaise,
  maxChildren: input.maxChildren,
  active: input.active,
});

/** Numbers trimmed, at least one, none twice. */
function cleanRooms(rooms: RoomNumberInput[]): RoomNumberInput[] {
  const list = rooms.map((room) => ({ ...(room.id ? { id: room.id } : {}), number: room.number.trim() })).filter((room) => room.number);
  if (list.length === 0) throw new AppError(400, "Add at least one room number.", "ROOM_NUMBERS_INVALID");
  if (list.length > MAX_ROOMS) throw new AppError(400, `A room type can have up to ${MAX_ROOMS} rooms.`, "ROOM_NUMBERS_INVALID");
  const seen = new Set<string>();
  for (const room of list) {
    const key = room.number.toLowerCase();
    if (seen.has(key)) throw new AppError(400, `Room ${room.number} is listed twice.`, "ROOM_NUMBERS_INVALID");
    seen.add(key);
  }
  return list;
}

/** Numbers used by the website's other room types can't be reused. */
async function assertNumbersFree(tx: Tx, websiteId: string, roomTypeId: string | null, rooms: RoomNumberInput[]): Promise<void> {
  const others = await tx.room.findMany({ where: { websiteId, ...(roomTypeId ? { roomTypeId: { not: roomTypeId } } : {}) }, select: { number: true, roomType: { select: { name: true } } } });
  const taken = new Map(others.map((room) => [room.number.toLowerCase(), room.roomType.name]));
  const clash = rooms.find((room) => taken.has(room.number.toLowerCase()));
  if (clash) throw new AppError(400, `Room ${clash.number} is already in ${taken.get(clash.number.toLowerCase())}.`, "ROOM_NUMBERS_INVALID");
}

/**
 * Saves the type's rooms: renames keep their id (and bookings), new numbers are added, missing ones removed. A room
 * can't be removed while an upcoming or current booking has it, or a block that hasn't ended names it.
 */
async function saveRooms(tx: Tx, websiteId: string, roomTypeId: string, rooms: RoomNumberInput[]): Promise<void> {
  const existing = await tx.room.findMany({ where: { roomTypeId } });
  const keepIds = new Set(rooms.filter((room) => room.id).map((room) => room.id!));
  const unknown = [...keepIds].find((id) => !existing.some((room) => room.id === id));
  if (unknown) throw new AppError(400, "One of these rooms was removed meanwhile. Open the room type again.", "ROOM_NUMBERS_INVALID");
  const removed = existing.filter((room) => !keepIds.has(room.id));
  if (removed.length) {
    const today = dayOf(todayInIndia())!;
    const inUse = await tx.roomAssignment.findFirst({
      where: { roomId: { in: removed.map((room) => room.id) }, booking: { status: { in: ["CONFIRMED", "CHECKED_IN"] }, checkOut: { gt: today } } },
      select: { number: true, booking: { select: { reference: true } } },
    });
    if (inUse) throw new AppError(400, `Room ${inUse.number} is given to booking ${inUse.booking.reference}. Move the guest to another room first.`, "ROOM_IN_USE");
    const blocked = await tx.roomBlock.findFirst({ where: { websiteId, endDate: { gt: today }, roomIds: { hasSome: removed.map((room) => room.id) } } });
    if (blocked) {
      const number = removed.find((room) => blocked.roomIds.includes(room.id))!.number;
      throw new AppError(400, `Room ${number} is blocked. Remove the block first.`, "ROOM_IN_USE");
    }
    await tx.room.deleteMany({ where: { id: { in: removed.map((room) => room.id) } } });
  }
  // Renames go through a temporary number first, so two rooms can swap numbers.
  const renamed = rooms.filter((room) => room.id && existing.find((item) => item.id === room.id)!.number !== room.number);
  for (const room of renamed) await tx.room.update({ where: { id: room.id }, data: { number: `~${room.id!.slice(0, 18)}` } });
  for (const [index, room] of rooms.entries()) {
    if (room.id) await tx.room.update({ where: { id: room.id }, data: { number: room.number, sortOrder: index } });
    else await tx.room.create({ data: { websiteId, roomTypeId, number: room.number, sortOrder: index } });
  }
}

/** The owner's room types. Callers check the website and the module first. */
export const roomTypesService = {
  async list(websiteId: string): Promise<RoomTypeView[]> {
    const rows = await prisma.roomType.findMany({
      where: { websiteId },
      include: { rooms: { orderBy: [{ sortOrder: "asc" }, { number: "asc" }] } },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return rows.map(roomTypeView);
  },

  async create(websiteId: string, clientId: string, input: RoomTypeInput): Promise<RoomTypeView[]> {
    const rooms = cleanRooms(input.rooms).map((room) => ({ number: room.number }));
    await prisma.$transaction(async (tx) => {
      const count = await tx.roomType.count({ where: { websiteId } });
      if (count >= MAX_TYPES) throw new AppError(400, `A website can have up to ${MAX_TYPES} room types.`, "ROOM_TYPES_LIMIT");
      await assertNumbersFree(tx, websiteId, null, rooms);
      const type = await tx.roomType.create({ data: { websiteId, clientId, ...tidy(input, rooms.length), sortOrder: input.sortOrder ?? count } });
      await saveRooms(tx, websiteId, type.id, rooms);
    });
    return this.list(websiteId);
  },

  async update(websiteId: string, roomTypeId: string, input: RoomTypeInput): Promise<RoomTypeView[]> {
    const rooms = cleanRooms(input.rooms);
    await prisma.$transaction(async (tx) => {
      const found = await tx.roomType.findFirst({ where: { id: roomTypeId, websiteId }, select: { id: true } });
      if (!found) throw new AppError(404, "Room type not found.", "ROOM_TYPE_NOT_FOUND");
      // The type's row lock: bookings giving out its rooms wait until the new list is saved.
      await tx.$queryRaw(Prisma.sql`SELECT "id" FROM "room_types" WHERE "id" = ${roomTypeId}::uuid FOR UPDATE`);
      await assertNumbersFree(tx, websiteId, roomTypeId, rooms);
      await saveRooms(tx, websiteId, roomTypeId, rooms);
      await tx.roomType.update({
        where: { id: roomTypeId },
        data: { ...tidy(input, rooms.length), ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}) },
      });
    });
    return this.list(websiteId);
  },

  /** Types with bookings are hidden instead of deleted, so their bookings keep their rooms. */
  async remove(websiteId: string, roomTypeId: string): Promise<{ rooms: RoomTypeView[]; hidden: boolean }> {
    const type = await prisma.roomType.findFirst({ where: { id: roomTypeId, websiteId }, select: { id: true, _count: { select: { lines: true } } } });
    if (!type) throw new AppError(404, "Room type not found.", "ROOM_TYPE_NOT_FOUND");
    const hidden = type._count.lines > 0;
    if (hidden) await prisma.roomType.update({ where: { id: type.id }, data: { active: false } });
    else await prisma.roomType.delete({ where: { id: type.id } });
    return { rooms: await this.list(websiteId), hidden };
  },
};
