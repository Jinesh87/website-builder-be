import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { RoomTypeInput, RoomTypeView } from "../types/room-booking.types.js";
import { roomTypeView } from "./room-views.js";

const MAX_TYPES = 50;

const tidy = (input: RoomTypeInput) => ({
  name: input.name.trim(),
  kind: input.kind,
  description: input.description?.trim() || null,
  facilities: [...new Set(input.facilities.map((item) => item.trim()).filter(Boolean))],
  images: input.images.map((url) => url.trim()).filter(Boolean),
  roomCount: input.roomCount,
  singlePaise: input.singlePaise,
  doublePaise: input.doublePaise,
  maxChildren: input.maxChildren,
  active: input.active,
});

/** The owner's room types. Callers check the website and the module first. */
export const roomTypesService = {
  async list(websiteId: string): Promise<RoomTypeView[]> {
    const rows = await prisma.roomType.findMany({ where: { websiteId }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
    return rows.map(roomTypeView);
  },

  async create(websiteId: string, clientId: string, input: RoomTypeInput): Promise<RoomTypeView[]> {
    const count = await prisma.roomType.count({ where: { websiteId } });
    if (count >= MAX_TYPES) throw new AppError(400, `A website can have up to ${MAX_TYPES} room types.`, "ROOM_TYPES_LIMIT");
    await prisma.roomType.create({ data: { websiteId, clientId, ...tidy(input), sortOrder: input.sortOrder ?? count } });
    return this.list(websiteId);
  },

  async update(websiteId: string, roomTypeId: string, input: RoomTypeInput): Promise<RoomTypeView[]> {
    const found = await prisma.roomType.updateMany({
      where: { id: roomTypeId, websiteId },
      data: { ...tidy(input), ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}) },
    });
    if (found.count === 0) throw new AppError(404, "Room type not found.", "ROOM_TYPE_NOT_FOUND");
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
