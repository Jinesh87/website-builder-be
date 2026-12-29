import { prisma } from "../../../config/prisma.js";
import type { RoomSettings } from "../../../generated/prisma/client.js";
import type { RoomSettingsInput, RoomSettingsView } from "../types/room-booking.types.js";

export const DEFAULT_ROOM_SETTINGS: RoomSettingsView = {
  taxBps: 0,
  checkInTime: "12:00",
  checkOutTime: "11:00",
  maxNights: 30,
  advanceDays: 365,
  policy: null,
  notifyEmail: null,
};

const view = (row: RoomSettings | null): RoomSettingsView =>
  row
    ? {
        taxBps: row.taxBps,
        checkInTime: row.checkInTime,
        checkOutTime: row.checkOutTime,
        maxNights: row.maxNights,
        advanceDays: row.advanceDays,
        policy: row.policy,
        notifyEmail: row.notifyEmail,
      }
    : { ...DEFAULT_ROOM_SETTINGS };

const clean = (value: string | null | undefined) => (value === undefined ? undefined : value?.trim() || null);

/** One website's room booking rules; defaults until the owner saves them. */
export const roomSettingsService = {
  async get(websiteId: string): Promise<RoomSettingsView> {
    return view(await prisma.roomSettings.findUnique({ where: { websiteId } }));
  },

  async save(websiteId: string, clientId: string, input: RoomSettingsInput): Promise<RoomSettingsView> {
    const data = {
      ...(input.taxBps !== undefined ? { taxBps: input.taxBps } : {}),
      ...(input.checkInTime !== undefined ? { checkInTime: input.checkInTime } : {}),
      ...(input.checkOutTime !== undefined ? { checkOutTime: input.checkOutTime } : {}),
      ...(input.maxNights !== undefined ? { maxNights: input.maxNights } : {}),
      ...(input.advanceDays !== undefined ? { advanceDays: input.advanceDays } : {}),
      ...(input.policy !== undefined ? { policy: clean(input.policy) } : {}),
      ...(input.notifyEmail !== undefined ? { notifyEmail: clean(input.notifyEmail)?.toLowerCase() ?? null } : {}),
    };
    const row = await prisma.roomSettings.upsert({ where: { websiteId }, create: { websiteId, clientId, ...data }, update: data });
    return view(row);
  },
};
