import { roomReceiptService } from "../services/room-receipt.service.js";
import { sendReceipt } from "./room-pay.controller.js";
import type { Request, Response } from "express";
import { prisma } from "../../../config/prisma.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { websiteService } from "../../websites/services/website.service.js";
import { roomBalanceService } from "../services/room-balance.service.js";
import { roomBookingsAdminService } from "../services/room-bookings-admin.service.js";
import { roomCalendarService } from "../services/room-calendar.service.js";
import { roomDeskService } from "../services/room-desk.service.js";
import { roomFrontDeskService } from "../services/room-frontdesk.service.js";
import { roomRefundService } from "../services/room-refund.service.js";
import { roomSettingsService } from "../services/room-settings.service.js";
import { roomTypesService } from "../services/room-types.service.js";
import type {
  BookingEditInput,
  BookingListQuery,
  CancelInput,
  DeskBookingInput,
  HotelPaymentInput,
  RefundInput,
  RoomBlockInput,
  RoomSettingsInput,
  RoomTypeInput,
  StayQuery,
} from "../types/room-booking.types.js";

type SiteParams = { id: string };
type TypeParams = SiteParams & { roomTypeId: string };
type BookingParams = SiteParams & { bookingId: string };
type BlockParams = SiteParams & { blockId: string };
type RefundParams = BookingParams & { refundId: string };

export async function siteFor(req: Request<SiteParams>): Promise<{ id: string; clientId: string }> {
  await websiteService.assertAccessible(req.params.id, req.user!);
  return prisma.website.findUniqueOrThrow({ where: { id: req.params.id }, select: { id: true, clientId: true } });
}

/** Website owner: Rooms → room types, settings and bookings. Errors reach the error handler (Express 5). */
export const roomAdminController = {
  overview: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    const [rooms, settings, keys] = await Promise.all([roomTypesService.list(site.id), roomSettingsService.get(site.id), shopRazorpayAuth(site.id)]);
    res.json({ rooms, settings, paymentsReady: Boolean(keys) });
  },
  createType: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(201).json({ rooms: await roomTypesService.create(site.id, site.clientId, req.body as RoomTypeInput) });
  },
  updateType: async (req: Request<TypeParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ rooms: await roomTypesService.update(site.id, req.params.roomTypeId, req.body as RoomTypeInput) });
  },
  removeType: async (req: Request<TypeParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomTypesService.remove(site.id, req.params.roomTypeId));
  },
  saveSettings: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ settings: await roomSettingsService.save(site.id, site.clientId, req.body as RoomSettingsInput) });
  },
  bookings: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomBookingsAdminService.list(site.id, req.query as BookingListQuery));
  },
  booking: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ booking: await roomBookingsAdminService.detail(site.id, req.params.bookingId) });
  },
  receipt: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    sendReceipt(res, await roomReceiptService.forStaff(site.id, req.params.bookingId));
  },
  cancel: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomBookingsAdminService.cancel(site.id, req.params.bookingId, req.body as CancelInput, req.user?.email ?? null));
  },
  recordPayment: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    const by = req.user?.email ?? null;
    res.json({ booking: await roomBalanceService.recordAtHotel(site.id, req.params.bookingId, req.body as HotelPaymentInput, by) });
  },
  emailPayLink: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ sent: await roomBalanceService.emailLink(site.id, req.params.bookingId) });
  },
  refund: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    const result = await roomRefundService.refund(site.id, req.params.bookingId, req.body as RefundInput, req.user?.email ?? null);
    res.json({ booking: result.booking, warning: result.warning });
  },
  refundDone: async (req: Request<RefundParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ booking: await roomRefundService.markHotelRefundDone(site.id, req.params.bookingId, req.params.refundId) });
  },
  checkIn: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ booking: await roomFrontDeskService.checkIn(site.id, req.params.bookingId) });
  },
  undoCheckIn: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ booking: await roomFrontDeskService.undoCheckIn(site.id, req.params.bookingId) });
  },
  checkOut: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ booking: await roomFrontDeskService.checkOut(site.id, req.params.bookingId) });
  },
  today: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ today: await roomFrontDeskService.todayCounts(site.id) });
  },
  deskAvailability: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ availability: await roomDeskService.availability(site.id, req.query as unknown as StayQuery & { exceptBookingId?: string }) });
  },
  createBooking: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(201).json({ booking: await roomDeskService.create(site.id, site.clientId, req.body as DeskBookingInput, req.user?.email ?? null) });
  },
  editBooking: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ booking: await roomDeskService.edit(site.id, req.params.bookingId, req.body as BookingEditInput & { notifyGuest?: boolean }) });
  },
  calendar: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    const query = req.query as unknown as { from: string; days: number };
    res.json({ calendar: await roomCalendarService.calendar(site.id, query.from, Number(query.days)) });
  },
  night: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ night: await roomCalendarService.night(site.id, String(req.query.date)) });
  },
  blocks: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ blocks: await roomCalendarService.blocks(site.id) });
  },
  block: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(201).json({ block: await roomCalendarService.block(site.id, req.body as RoomBlockInput) });
  },
  unblock: async (req: Request<BlockParams>, res: Response) => {
    const site = await siteFor(req);
    await roomCalendarService.unblock(site.id, req.params.blockId);
    res.json({ ok: true });
  },
};
