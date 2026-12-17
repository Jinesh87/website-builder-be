import type { Request, Response } from "express";
import { loyaltyAdminService } from "../services/loyalty-admin.service.js";
import { loyaltySettingsService } from "../services/loyalty-settings.service.js";
import type { LoyaltyAdjustInput, LoyaltySettingsInput } from "../types/shop-loyalty.types.js";

type SiteParams = { id: string };
type MemberParams = { id: string; customerId: string };

/** Website owner: Shop → Loyalty points. Errors reach the error handler (Express 5). */
export class LoyaltyAdminController {
  settings = async (req: Request<SiteParams>, res: Response) => {
    res.json({ settings: await loyaltySettingsService.get(req.params.id, req.user!) });
  };

  updateSettings = async (req: Request<SiteParams>, res: Response) => {
    res.json({ settings: await loyaltySettingsService.update(req.params.id, req.body as LoyaltySettingsInput, req.user!) });
  };

  summary = async (req: Request<SiteParams>, res: Response) => {
    res.json({ summary: await loyaltyAdminService.summary(req.params.id, req.user!) });
  };

  members = async (req: Request<SiteParams>, res: Response) => {
    const search = typeof req.query.search === "string" ? req.query.search.slice(0, 100) : undefined;
    const page = Number.parseInt(String(req.query.page ?? "1"), 10);
    res.json(await loyaltyAdminService.members(req.params.id, req.user!, { search, page: Number.isFinite(page) ? page : 1 }));
  };

  history = async (req: Request<MemberParams>, res: Response) => {
    res.json(await loyaltyAdminService.history(req.params.id, req.params.customerId, req.user!));
  };

  adjust = async (req: Request<MemberParams>, res: Response) => {
    res.json(await loyaltyAdminService.adjust(req.params.id, req.params.customerId, req.body as LoyaltyAdjustInput, req.user!));
  };
}

export const loyaltyAdminController = new LoyaltyAdminController();
