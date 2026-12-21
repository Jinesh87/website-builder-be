import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { istDayRange, shopToday } from "../shop/utils/shop-day.js";
import { scopeFor } from "../websites/services/website.service.js";
import { bookedCounts } from "./appointment-availability.js";
import { overlaps, planSlots, SlotPlanError, type SlotPlan } from "./appointment-slot-plan.js";

/** A slot as the dashboard shows it; date and times are in Indian time. */
export type AppointmentSlotView = {
  id: string;
  startsAt: string;
  endsAt: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM, 24-hour */
  startTime: string;
  endTime: string;
  capacity: number;
  /** Active (pending or confirmed) bookings. */
  booked: number;
};

export type CreateSlotsInput = SlotPlan & { capacity: number };

export type CreateSlotsResult = {
  created: number;
  /** Already passed when the plan was saved. */
  skippedPast: number;
  /** Clash with a slot that already exists. */
  skippedOverlap: number;
};

/** Default list span from today when no end date is given. */
const DEFAULT_LIST_DAYS = 60;
const DAY_MS = 24 * 60 * 60 * 1000;

const istDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" });
const istTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

type SlotRow = { id: string; startsAt: Date; endsAt: Date; capacity: number };

function toView(slot: SlotRow, booked = 0): AppointmentSlotView {
  return {
    id: slot.id,
    startsAt: slot.startsAt.toISOString(),
    endsAt: slot.endsAt.toISOString(),
    date: istDate.format(slot.startsAt),
    startTime: istTime.format(slot.startsAt),
    endTime: istTime.format(slot.endsAt),
    capacity: slot.capacity,
    booked,
  };
}

const slotSelect = { id: true, startsAt: true, endsAt: true, capacity: true } as const;

export class AppointmentSlotService {
  /** The website, when this user may manage it and appointments are on for it. */
  async openForAdmin(websiteId: string, actor: AuthUser): Promise<{ id: string; clientId: string }> {
    const website = await prisma.website.findFirst({
      where: { id: websiteId, ...scopeFor(actor) },
      select: { id: true, clientId: true, appointmentsEnabled: true, client: { select: { appointmentsFeatureEnabled: true } } },
    });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    if (!website.client.appointmentsFeatureEnabled) {
      throw new AppError(403, "Appointments isn't installed. You can install it under Apps.", "APPOINTMENTS_NOT_ALLOWED");
    }
    if (!website.appointmentsEnabled) {
      throw new AppError(403, "Turn appointments on before adding slots.", "APPOINTMENTS_OFF");
    }
    return { id: website.id, clientId: website.clientId };
  }

  /** Slots from `from` (default today) through `to` (default 60 days on), in time order. */
  async list(websiteId: string, actor: AuthUser, query: { from?: string; to?: string }): Promise<AppointmentSlotView[]> {
    await this.openForAdmin(websiteId, actor);
    const start = istDayRange(query.from ?? shopToday()).start;
    const end = query.to ? istDayRange(query.to).end : new Date(start.getTime() + DEFAULT_LIST_DAYS * DAY_MS);
    const slots = await prisma.appointmentSlot.findMany({
      where: { websiteId, startsAt: { gte: start, lt: end } },
      orderBy: { startsAt: "asc" },
      select: slotSelect,
    });
    const booked = await bookedCounts(slots.map((slot) => slot.id));
    return slots.map((slot) => toView(slot, booked.get(slot.id) ?? 0));
  }

  /** Adds the planned slots, leaving out ones already past and ones that clash with existing slots. */
  async create(websiteId: string, actor: AuthUser, input: CreateSlotsInput): Promise<CreateSlotsResult> {
    const website = await this.openForAdmin(websiteId, actor);
    let planned;
    try {
      planned = planSlots(input);
    } catch (error) {
      if (error instanceof SlotPlanError) throw new AppError(400, error.message, "VALIDATION_ERROR");
      throw error;
    }
    const now = new Date();
    const upcoming = planned.filter((slot) => slot.startsAt > now);
    const skippedPast = planned.length - upcoming.length;
    if (upcoming.length === 0) return { created: 0, skippedPast, skippedOverlap: 0 };

    const existing = await prisma.appointmentSlot.findMany({
      where: { websiteId, startsAt: { lt: upcoming[upcoming.length - 1].endsAt }, endsAt: { gt: upcoming[0].startsAt } },
      select: { startsAt: true, endsAt: true },
    });
    const fresh = upcoming.filter((slot) => !existing.some((other) => overlaps(slot, other)));
    const result = await prisma.appointmentSlot.createMany({
      data: fresh.map((slot) => ({ websiteId, clientId: website.clientId, ...slot, capacity: input.capacity })),
      skipDuplicates: true,
    });
    logger.info({ websiteId, actorId: actor.id, created: result.count }, "Appointment slots added");
    return { created: result.count, skippedPast, skippedOverlap: upcoming.length - result.count };
  }

  async update(websiteId: string, slotId: string, actor: AuthUser, input: { capacity: number }): Promise<AppointmentSlotView> {
    await this.openForAdmin(websiteId, actor);
    const taken = (await bookedCounts([slotId])).get(slotId) ?? 0;
    if (input.capacity < taken) throw new AppError(409, `${taken} people already booked this slot. Capacity can't go below that.`, "SLOT_CAPACITY");
    const { count } = await prisma.appointmentSlot.updateMany({ where: { id: slotId, websiteId }, data: { capacity: input.capacity } });
    if (count === 0) throw new AppError(404, "Slot not found", "SLOT_NOT_FOUND");
    return toView(await prisma.appointmentSlot.findUniqueOrThrow({ where: { id: slotId }, select: slotSelect }), taken);
  }

  /** Deletes these slots of the website; ids from other websites are ignored. */
  async remove(websiteId: string, actor: AuthUser, ids: string[]): Promise<{ deleted: number; skippedBooked: number }> {
    await this.openForAdmin(websiteId, actor);
    const booked = await bookedCounts(ids);
    const free = ids.filter((id) => !booked.get(id));
    const { count } = await prisma.appointmentSlot.deleteMany({ where: { websiteId, id: { in: free } } });
    return { deleted: count, skippedBooked: ids.length - free.length };
  }
}

export const appointmentSlotService = new AppointmentSlotService();
