/** Which slots still have room, and taking a place in one without two visitors grabbing the last spot. */
import { AppError } from "../../common/errors/AppError.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { istDayRange, shopToday } from "../shop/utils/shop-day.js";
import { ACTIVE_STATUSES, istDateOf, istTimeOf } from "./appointment-site.js";

export type OpenSlotView = {
  id: string;
  startsAt: string;
  endsAt: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM, 24-hour */
  startTime: string;
  endTime: string;
  /** Places left. */
  spotsLeft: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;
/** How far ahead visitors see slots by default, and at most. */
const DEFAULT_DAYS = 60;
const MAX_DAYS = 120;

/** Active bookings per slot. */
export async function bookedCounts(slotIds: string[], db: Prisma.TransactionClient = prisma): Promise<Map<string, number>> {
  if (slotIds.length === 0) return new Map();
  const rows = await db.appointmentBooking.groupBy({
    by: ["slotId"],
    where: { slotId: { in: slotIds }, status: { in: [...ACTIVE_STATUSES] } },
    _count: { _all: true },
  });
  return new Map(rows.map((row) => [row.slotId ?? "", row._count._all]));
}

/** Upcoming slots with places left, from `from` (default today) for up to 60 days, in time order. */
export async function openSlots(websiteId: string, query: { from?: string; to?: string }): Promise<OpenSlotView[]> {
  const now = new Date();
  const start = istDayRange(query.from ?? shopToday()).start;
  const limit = new Date(start.getTime() + MAX_DAYS * DAY_MS);
  const wanted = query.to ? istDayRange(query.to).end : new Date(start.getTime() + DEFAULT_DAYS * DAY_MS);
  const end = wanted < limit ? wanted : limit;
  const slots = await prisma.appointmentSlot.findMany({
    where: { websiteId, startsAt: { gte: start > now ? start : now, lt: end } },
    orderBy: { startsAt: "asc" },
    select: { id: true, startsAt: true, endsAt: true, capacity: true },
  });
  const booked = await bookedCounts(slots.map((slot) => slot.id));
  return slots
    .map((slot) => ({
      id: slot.id,
      startsAt: slot.startsAt.toISOString(),
      endsAt: slot.endsAt.toISOString(),
      date: istDateOf(slot.startsAt),
      startTime: istTimeOf(slot.startsAt),
      endTime: istTimeOf(slot.endsAt),
      spotsLeft: Math.max(0, slot.capacity - (booked.get(slot.id) ?? 0)),
    }))
    .filter((slot) => slot.spotsLeft > 0);
}

/**
 * Inside a transaction: locks the slot row and checks it is upcoming and has a place left. The lock makes a
 * second visitor booking the same slot wait, so the last place can't be taken twice.
 */
export async function claimSlot(tx: Prisma.TransactionClient, websiteId: string, slotId: string) {
  const locked = await tx.$queryRaw<{ id: string }[]>`SELECT id FROM appointment_slots WHERE id = ${slotId}::uuid AND "websiteId" = ${websiteId}::uuid FOR UPDATE`;
  if (locked.length === 0) throw new AppError(404, "That time is no longer available. Please pick another.", "SLOT_NOT_FOUND");
  const slot = await tx.appointmentSlot.findUniqueOrThrow({ where: { id: slotId }, select: { id: true, startsAt: true, endsAt: true, capacity: true } });
  if (slot.startsAt <= new Date()) throw new AppError(409, "That time has already passed. Please pick another.", "SLOT_PAST");
  const taken = (await bookedCounts([slotId], tx)).get(slotId) ?? 0;
  if (taken >= slot.capacity) throw new AppError(409, "Sorry, that time was just booked. Please pick another.", "SLOT_FULL");
  return slot;
}
