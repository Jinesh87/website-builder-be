import type { Request, Response } from "express";
import { websiteService } from "../../websites/services/website.service.js";
import { stockAlertService } from "../services/stock-alert.service.js";

type SiteParams = { id: string };
type ItemParams = { id: string; itemId: string };

/** Website owner: Shop → Stock alerts. Errors reach the error handler (Express 5). */
export class StockAlertController {
  overview = async (req: Request<SiteParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    res.json(await stockAlertService.overview(req.params.id));
  };

  waitingCounts = async (req: Request<SiteParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    res.json({ waiting: await stockAlertService.waitingCounts(req.params.id) });
  };

  remove = async (req: Request<ItemParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    await stockAlertService.remove(req.params.id, req.params.itemId);
    res.status(204).end();
  };
}

export const stockAlertController = new StockAlertController();
