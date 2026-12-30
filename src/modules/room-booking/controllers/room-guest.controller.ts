import type { Request, Response } from "express";
import { roomGuestService } from "../services/room-guest.service.js";
import type { PaymentProof, QuoteRequest, StartBookingInput, StayQuery } from "../types/room-booking.types.js";

type GuestParams = { websiteId: string };

/** Live site: the Room booking section. Nothing here needs a visitor account. */
export const roomGuestController = {
  catalog: async (req: Request<GuestParams>, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    res.json(await roomGuestService.catalog(req.params.websiteId));
  },
  availability: async (req: Request<GuestParams>, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    res.json(await roomGuestService.availability(req.params.websiteId, req.query as unknown as StayQuery));
  },
  quote: async (req: Request<GuestParams>, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({ quote: await roomGuestService.quote(req.params.websiteId, req.body as QuoteRequest) });
  },
  start: async (req: Request<GuestParams>, res: Response) => {
    res.json({ checkout: await roomGuestService.start(req.params.websiteId, req.body as StartBookingInput) });
  },
  confirm: async (req: Request<GuestParams>, res: Response) => {
    res.json({ booking: await roomGuestService.confirm(req.params.websiteId, req.body as PaymentProof) });
  },
  release: async (req: Request<GuestParams>, res: Response) => {
    const body = req.body as { bookingId: string; razorpayOrderId: string };
    await roomGuestService.release(req.params.websiteId, body.bookingId, body.razorpayOrderId);
    res.json({ ok: true });
  },
};
