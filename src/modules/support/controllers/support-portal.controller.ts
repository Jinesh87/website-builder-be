import type { Request, Response } from "express";
import { openDesk, supportCustomerService } from "../services/support-customer.service.js";
import { supportPortalAuth } from "../services/support-portal-auth.service.js";
import { endSupportSession } from "../utils/support-portal-session.js";

type SiteParams = { websiteId: string };

/** Support portal sign-in by emailed code; separate from shop / appointment accounts. */
export class SupportPortalController {
  sendCode = async (req: Request<SiteParams>, res: Response) => {
    await openDesk(req.params.websiteId);
    res.json(await supportPortalAuth.sendCode(req.params.websiteId, String(req.body.email)));
  };

  verify = async (req: Request<SiteParams>, res: Response) => {
    await openDesk(req.params.websiteId);
    const visitor = await supportPortalAuth.verifyCode(res, req.params.websiteId, String(req.body.email), String(req.body.code));
    res.json({ visitor: await supportCustomerService.profile(visitor) });
  };

  /** `visitor` is null when nobody is signed in (not an error: the portal then shows the sign-in step). */
  me = async (req: Request<SiteParams>, res: Response) => {
    res.json({ visitor: req.supportVisitor ? await supportCustomerService.profile(req.supportVisitor) : null });
  };

  logout = async (req: Request<SiteParams>, res: Response) => {
    endSupportSession(res, req.params.websiteId);
    res.status(204).end();
  };
}

export const supportPortalController = new SupportPortalController();
