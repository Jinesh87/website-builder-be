import type { Request, Response } from "express";
import { giftCardAdminService } from "../services/gift-card-admin.service.js";
import { giftCardSettingsService } from "../services/gift-card-settings.service.js";
import type { GiftCardAdminUpdate, GiftCardIssueInput, GiftCardSettingsInput, GiftCardStatus } from "../types/gift-card.types.js";

type SiteParams = { id: string };
type CardParams = { id: string; giftCardId: string };

const STATUSES: GiftCardStatus[] = ["scheduled", "sent", "issued", "undelivered", "partly_used", "used", "expired", "disabled"];

/** Website owner: Shop → Gift cards. Errors reach the error handler (Express 5). */
export class GiftCardAdminController {
  settings = async (req: Request<SiteParams>, res: Response) => {
    res.json({ settings: await giftCardSettingsService.get(req.params.id, req.user!) });
  };

  updateSettings = async (req: Request<SiteParams>, res: Response) => {
    res.json({ settings: await giftCardSettingsService.update(req.params.id, req.body as GiftCardSettingsInput, req.user!) });
  };

  summary = async (req: Request<SiteParams>, res: Response) => {
    res.json({ summary: await giftCardAdminService.summary(req.params.id, req.user!) });
  };

  list = async (req: Request<SiteParams>, res: Response) => {
    const search = typeof req.query.search === "string" ? req.query.search.slice(0, 100) : undefined;
    const status = STATUSES.find((value) => value === req.query.status);
    const page = Number.parseInt(String(req.query.page ?? "1"), 10);
    res.json(await giftCardAdminService.list(req.params.id, req.user!, { search, status, page: Number.isFinite(page) ? page : 1 }));
  };

  detail = async (req: Request<CardParams>, res: Response) => {
    res.json({ card: await giftCardAdminService.detail(req.params.id, req.params.giftCardId, req.user!) });
  };

  issue = async (req: Request<SiteParams>, res: Response) => {
    res.status(201).json({ card: await giftCardAdminService.issue(req.params.id, req.body as GiftCardIssueInput, req.user!) });
  };

  resend = async (req: Request<CardParams>, res: Response) => {
    res.json({ card: await giftCardAdminService.resend(req.params.id, req.params.giftCardId, req.user!) });
  };

  update = async (req: Request<CardParams>, res: Response) => {
    res.json({ card: await giftCardAdminService.update(req.params.id, req.params.giftCardId, req.body as GiftCardAdminUpdate, req.user!) });
  };
}

export const giftCardAdminController = new GiftCardAdminController();
