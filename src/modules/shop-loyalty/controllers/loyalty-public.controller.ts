import type { Request, Response } from "express";
import { loyaltySettingsService } from "../services/loyalty-settings.service.js";

/** Live site: the earning rate, for "Earn 45 points" on product pages. Short cache: it only changes in settings. */
export async function publicLoyaltyRule(req: Request<{ websiteId: string }>, res: Response): Promise<void> {
  res.set("Cache-Control", "public, max-age=60");
  res.json({ loyalty: await loyaltySettingsService.publicRule(req.params.websiteId) });
}
