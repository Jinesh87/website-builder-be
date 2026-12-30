import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { STAYING_STATUSES, type BookingListQuery, type CancelInput, type RoomBookingView } from "../types/room-booking.types.js";
import { dayOf, todayInIndia } from "../utils/room-dates.js";
import { lockBooking } from "./room-availability.js";
import { todayWhere } from "./room-frontdesk.service.js";
import { recomputeMoney } from "./room-money.js";
import { refundNote, roomRefundService } from "./room-refund.service.js";
import { sendGuestEmail } from "./room-emails.js";
import { roomSettingsService } from "./room-settings.service.js";
import { openRoomSite } from "./room-site.js";
import { BOOKING_INCLUDE, bookingView } from "./room-views.js";

const PAGE_SIZE = 30;

/** The hotel's bookings. Callers check the website and the module first. */
export const roomBookingsAdminService = {
  async list(websiteId: string, query: BookingListQuery): Promise<{ bookings: RoomBookingView[]; total: number; page: number; pageSize: number }> {
    const search = query.search?.trim();
    const from = query.from ? dayOf(query.from) : null;
    const to = query.to ? dayOf(query.to) : null;
    const where: Prisma.RoomBookingWhereInput = {
      websiteId,
      // Unpaid attempts that ran out are noise; they show only when asked for.
      ...(query.today
        ? todayWhere(query.today, dayOf(todayInIndia())!)
        : query.status === "ACTIVE" || !query.status
          ? { status: { in: [...STAYING_STATUSES, "PAYMENT_PENDING", "CANCELLED"] } }
          : query.status === "BALANCE_DUE"
            ? { status: { in: [...STAYING_STATUSES] }, balancePaise: { gt: 0 } }
            : query.status === "REFUND_PENDING"
              ? { refunds: { some: { status: "PENDING" } } }
              : { status: query.status }),
      ...(search
        ? {
            OR: [
              { reference: { contains: search, mode: "insensitive" } },
              { guestName: { contains: search, mode: "insensitive" } },
              { guestPhone: { contains: search.replace(/\s+/g, "") } },
              { guestPhone: { contains: search } },
              { guestEmail: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
      ...(query.roomTypeId ? { lines: { some: { roomTypeId: query.roomTypeId } } } : {}),
      ...(query.roomId ? { assignments: { some: { roomId: query.roomId } } } : {}),
      // Stays that overlap the chosen dates.
      ...(from && !query.today ? { checkOut: { gt: from } } : {}),
      ...(to && !query.today ? { checkIn: { lte: to } } : {}),
    };
    const page = Math.max(1, query.page ?? 1);
    const [rows, total] = await Promise.all([
      prisma.roomBooking.findMany({ where, include: BOOKING_INCLUDE, orderBy: [{ checkIn: "desc" }, { createdAt: "desc" }], skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
      prisma.roomBooking.count({ where }),
    ]);
    return { bookings: rows.map(bookingView), total, page, pageSize: PAGE_SIZE };
  },

  async detail(websiteId: string, bookingId: string): Promise<RoomBookingView> {
    const row = await prisma.roomBooking.findFirst({ where: { id: bookingId, websiteId }, include: BOOKING_INCLUDE });
    if (!row) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
    return bookingView(row);
  },

  /** Frees the rooms, refunds what staff chose, and tells the guest in one email. Guests already in check out instead. */
  async cancel(websiteId: string, bookingId: string, input: CancelInput, recordedBy: string | null): Promise<{ booking: RoomBookingView; warning: string | null }> {
    const now = new Date();
    await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      const result = await tx.roomBooking.updateMany({
        where: { id: bookingId, websiteId, status: { in: ["CONFIRMED", "PAYMENT_PENDING"] } },
        data: { status: "CANCELLED", cancelledAt: now, cancelReason: input.reason?.trim() || null },
      });
      if (result.count === 0) throw new AppError(400, "Only confirmed or unpaid bookings can be cancelled. A guest who is in checks out instead.", "ROOM_BOOKING_NOT_CANCELLABLE");
      await recomputeMoney(tx, bookingId);
    });
    let warning: string | null = null;
    let note = "";
    if (input.refundPaise && input.refundPaise > 0) {
      try {
        const refund = await roomRefundService.refund(websiteId, bookingId, { amountPaise: input.refundPaise, note: input.reason ?? null }, recordedBy, { email: false });
        warning = refund.warning;
        note = refundNote(refund.onlinePaise, refund.hotelPaise);
      } catch (error) {
        // The booking stays cancelled; the refund can be tried again from the booking.
        warning = error instanceof AppError ? `Cancelled, but the refund didn't go through: ${error.message}` : "Cancelled, but the refund didn't go through. Try it again from the booking.";
      }
    }
    const view = await this.detail(websiteId, bookingId);
    if (input.notifyGuest && view.paidAt !== null && view.guestEmail) {
      const site = await openRoomSite(websiteId);
      await sendGuestEmail("cancelled", site, view, await roomSettingsService.get(websiteId), note || undefined);
    }
    return { booking: view, warning };
  },
};
