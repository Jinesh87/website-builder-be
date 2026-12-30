import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { BookingListQuery, RoomBookingView } from "../types/room-booking.types.js";
import { dayOf } from "../utils/room-dates.js";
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
      ...(query.status === "ACTIVE" || !query.status
        ? { status: { in: ["CONFIRMED", "PAYMENT_PENDING", "CANCELLED"] } }
        : query.status === "BALANCE_DUE"
          ? { status: "CONFIRMED", balancePaise: { gt: 0 } }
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
      // Stays that overlap the chosen dates.
      ...(from ? { checkOut: { gt: from } } : {}),
      ...(to ? { checkIn: { lte: to } } : {}),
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

  /** Frees the rooms and tells the guest. Refunds come later; until then the hotel refunds from Razorpay. */
  async cancel(websiteId: string, bookingId: string, reason: string | null, notifyGuest: boolean): Promise<RoomBookingView> {
    const now = new Date();
    const result = await prisma.roomBooking.updateMany({
      where: { id: bookingId, websiteId, status: { in: ["CONFIRMED", "PAYMENT_PENDING"] } },
      data: { status: "CANCELLED", cancelledAt: now, cancelReason: reason?.trim() || null },
    });
    if (result.count === 0) throw new AppError(400, "Only confirmed or unpaid bookings can be cancelled.", "ROOM_BOOKING_NOT_CANCELLABLE");
    const view = await this.detail(websiteId, bookingId);
    if (notifyGuest && view.paidAt) {
      const site = await openRoomSite(websiteId);
      await sendGuestEmail("cancelled", site, view, await roomSettingsService.get(websiteId));
    }
    return view;
  },
};
