import type { Request, Response } from "express";
import { roomDeskService } from "../services/room-desk.service.js";
import { roomPricesService } from "../services/room-prices.service.js";
import type { BookingLineInput, PriceChoices, StayQuery } from "../types/room-booking.types.js";
import type { PromotionInput, RoomExtraInput, RoomRateInput } from "../types/room-prices.types.js";
import { siteFor } from "./room-admin.controller.js";

type SiteParams = { id: string };
type ItemParams = SiteParams & { itemId: string };

/** Rooms → Prices tab: date prices, offers and extra charges. */
export const roomPricesController = {
  list: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomPricesService.list(site.id));
  },
  quote: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    const body = req.body as StayQuery & PriceChoices & { lines: BookingLineInput[]; exceptBookingId?: string };
    res.json({ quote: await roomDeskService.quote(site.id, body) });
  },
  saveRate: async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(req.params.itemId ? 200 : 201).json(await roomPricesService.saveRate(site.id, site.clientId, req.params.itemId ?? null, req.body as RoomRateInput));
  },
  savePromotion: async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(req.params.itemId ? 200 : 201).json(await roomPricesService.savePromotion(site.id, site.clientId, req.params.itemId ?? null, req.body as PromotionInput));
  },
  saveExtra: async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(req.params.itemId ? 200 : 201).json(await roomPricesService.saveExtra(site.id, site.clientId, req.params.itemId ?? null, req.body as RoomExtraInput));
  },
  removeRate: async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomPricesService.remove(site.id, "rate", req.params.itemId));
  },
  removePromotion: async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomPricesService.remove(site.id, "promotion", req.params.itemId));
  },
  removeExtra: async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    res.json(await roomPricesService.remove(site.id, "extra", req.params.itemId));
  },
};
