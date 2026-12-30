import type { Request, Response } from "express";
import { roomChartService } from "../services/room-chart.service.js";
import { roomNumbersService } from "../services/room-numbers.js";
import { readBooking } from "../services/room-views.js";
import { siteFor } from "./room-admin.controller.js";

type SiteParams = { id: string };
type BookingParams = SiteParams & { bookingId: string };

/** Rooms → room numbers on bookings, and the room chart. */
export const roomNumbersController = {
  choices: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomNumbersService.choices(site.id, req.params.bookingId));
  },
  set: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    await roomNumbersService.set(site.id, req.params.bookingId, (req.body as { roomIds: string[] }).roomIds);
    res.json({ booking: await readBooking(req.params.bookingId) });
  },
  auto: async (req: Request<BookingParams>, res: Response) => {
    const site = await siteFor(req);
    await roomNumbersService.auto(site.id, req.params.bookingId);
    res.json({ booking: await readBooking(req.params.bookingId) });
  },
  chart: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    const query = req.query as unknown as { from: string; days: number };
    res.json(await roomChartService.chart(site.id, query.from, query.days));
  },
};
