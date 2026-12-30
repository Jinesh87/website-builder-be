import type { Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { roomBalanceService } from "../services/room-balance.service.js";
import { PAY_PAGE_CSP, renderPayPage } from "../utils/room-pay-page.js";

type PayParams = { websiteId: string; token: string };
type Proof = { razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string };

/** The guest's "pay balance" link. The token in the link is the only key, so nothing here needs an account. */
export const roomPayController = {
  page: async (req: Request<PayParams>, res: Response) => {
    res.setHeader("Content-Security-Policy", PAY_PAGE_CSP);
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.setHeader("Referrer-Policy", "no-referrer");
    try {
      res.type("html").send(renderPayPage(await roomBalanceService.view(req.params.websiteId, req.params.token)));
    } catch (error) {
      if (!(error instanceof AppError)) throw error;
      res.status(error.statusCode).type("html").send(renderPayPage(null, error.message));
    }
  },
  state: async (req: Request<PayParams>, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({ balance: await roomBalanceService.view(req.params.websiteId, req.params.token) });
  },
  start: async (req: Request<PayParams>, res: Response) => {
    res.json({ checkout: await roomBalanceService.start(req.params.websiteId, req.params.token) });
  },
  confirm: async (req: Request<PayParams>, res: Response) => {
    res.json({ balance: await roomBalanceService.confirm(req.params.websiteId, req.params.token, req.body as Proof) });
  },
};
