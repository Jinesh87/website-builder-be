import type { Request, Response } from "express";
import { prisma } from "../../../config/prisma.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { websiteService } from "../../websites/services/website.service.js";
import { roomBookingsAdminService } from "../services/room-bookings-admin.service.js";
import { roomSettingsService } from "../services/room-settings.service.js";
import { roomTypesService } from "../services/room-types.service.js";
import type { BookingListQuery, RoomSettingsInput, RoomTypeInput } from "../types/room-booking.types.js";

type SiteParams = { id: string };
type TypeParams = SiteParams & { roomTypeId: string };
type BookingParams = SiteParams & { bookingId: string };

async function siteFor(req: Request<SiteParams>): Promise<{ id: string; clientId: string }> {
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
  cancel: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    const body = req.body as { reason?: string | null; notifyGuest: boolean };
    res.json({ booking: await roomBookingsAdminService.cancel(site.id, req.params.bookingId, body.reason ?? null, body.notifyGuest) });
  },
};
