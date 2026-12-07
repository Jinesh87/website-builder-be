/** Website owner side: see all bookings, approve, complete or cancel them, and set the booking rules. */
import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { AppointmentStatus, Prisma } from "../../generated/prisma/client.js";
import { istDayRange } from "../shop/utils/shop-day.js";
import { appointmentSlotService } from "./appointment-slot.service.js";
import { bookingSelect, STATUS_FROM_LABEL, toBookingView, type AppointmentBookingView, type BookingStatusLabel } from "./appointment-booking.view.js";
import { sendBookingEmail } from "./appointment-emails.js";
import { bookingRules, openBookingSite, type BookingRules } from "./appointment-site.js";

export type BookingListQuery = { status?: BookingStatusLabel | "upcoming"; from?: string; to?: string; q?: string; page?: number };
export type BookingListResult = { items: AppointmentBookingView[]; total: number; page: number; pageSize: number; counts: Record<BookingStatusLabel, number> };

const PAGE_SIZE = 50;

/** Which status changes the owner may make. */
const NEXT: Record<AppointmentStatus, AppointmentStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
};

export class AppointmentAdminService {
  async list(websiteId: string, actor: AuthUser, query: BookingListQuery): Promise<BookingListResult> {
    await appointmentSlotService.openForAdmin(websiteId, actor);
    const where: Prisma.AppointmentBookingWhereInput = { websiteId };
    const startsAt: Prisma.DateTimeFilter = {};
    if (query.from) startsAt.gte = istDayRange(query.from).start;
    if (query.to) startsAt.lt = istDayRange(query.to).end;
    if (query.status === "upcoming") {
      where.status = { in: ["PENDING", "CONFIRMED"] };
      startsAt.gte = startsAt.gte && startsAt.gte > new Date() ? startsAt.gte : new Date();
    } else if (query.status) where.status = STATUS_FROM_LABEL[query.status];
    if (Object.keys(startsAt).length) where.startsAt = startsAt;
    const q = query.q?.trim();
    if (q) where.OR = [{ fullName: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { phone: { contains: q } }];

    const page = Math.max(1, query.page ?? 1);
    const upcomingFirst = query.status === "upcoming" || query.status === "pending" || query.status === "confirmed";
    const [rows, total, grouped] = await Promise.all([
      prisma.appointmentBooking.findMany({ where, orderBy: { startsAt: upcomingFirst ? "asc" : "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, select: bookingSelect }),
      prisma.appointmentBooking.count({ where }),
      prisma.appointmentBooking.groupBy({ by: ["status"], where: { websiteId }, _count: { _all: true } }),
    ]);
    const counts: Record<BookingStatusLabel, number> = { pending: 0, confirmed: 0, completed: 0, cancelled: 0 };
    for (const row of grouped) counts[row.status.toLowerCase() as BookingStatusLabel] = row._count._all;
    return { items: rows.map(toBookingView), total, page, pageSize: PAGE_SIZE, counts };
  }

  async setStatus(websiteId: string, bookingId: string, actor: AuthUser, label: BookingStatusLabel, reason?: string): Promise<AppointmentBookingView> {
    await appointmentSlotService.openForAdmin(websiteId, actor);
    const current = await prisma.appointmentBooking.findFirst({ where: { id: bookingId, websiteId }, select: bookingSelect });
    if (!current) throw new AppError(404, "Appointment not found.", "APPOINTMENT_NOT_FOUND");
    const next = STATUS_FROM_LABEL[label];
    if (current.status === next) return toBookingView(current);
    if (!NEXT[current.status].includes(next)) {
      throw new AppError(409, `A ${current.status.toLowerCase()} appointment can't be marked ${label}.`, "APPOINTMENT_STATUS");
    }
    if (next === "COMPLETED" && current.startsAt > new Date()) {
      throw new AppError(409, "An appointment can be marked completed once its time has started.", "APPOINTMENT_STATUS");
    }
    const now = new Date();
    const booking = await prisma.appointmentBooking.update({
      where: { id: bookingId },
      data: {
        status: next,
        ...(next === "CONFIRMED" ? { confirmedAt: now } : {}),
        ...(next === "COMPLETED" ? { completedAt: now } : {}),
        ...(next === "CANCELLED" ? { cancelledAt: now, cancelledBy: "admin", cancelReason: reason?.trim() || null } : {}),
      },
      select: bookingSelect,
    });
    const site = await openBookingSite(websiteId).catch(() => null);
    if (site) await sendBookingEmail(label === "pending" ? "requested" : (label as "confirmed" | "completed" | "cancelled"), site, booking);
    return toBookingView(booking);
  }

  async getRules(websiteId: string, actor: AuthUser): Promise<BookingRules> {
    await appointmentSlotService.openForAdmin(websiteId, actor);
    return bookingRules(websiteId);
  }

  async saveRules(websiteId: string, actor: AuthUser, input: Partial<BookingRules>): Promise<BookingRules> {
    await appointmentSlotService.openForAdmin(websiteId, actor);
    await prisma.appointmentSettings.upsert({ where: { websiteId }, create: { websiteId, ...input }, update: input });
    return bookingRules(websiteId);
  }
}

export const appointmentAdminService = new AppointmentAdminService();
