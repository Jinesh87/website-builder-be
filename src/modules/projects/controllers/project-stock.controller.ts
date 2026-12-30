import type { Request, Response } from "express";
import { projectStockService as service, type StockTakeInput } from "../services/project-stock.service.js";

type SiteParams = { id: string };
type ProjectParams = SiteParams & { recordId: string };

/** Website owner: stock taken from the shop for a project, and given back. */
export const projectStockController = {
  choices: async (req: Request<SiteParams>, res: Response) => {
    res.json({ items: await service.choices(req.params.id, (req.query as { search?: string }).search, req.user!) });
  },
  take: async (req: Request<ProjectParams>, res: Response) => {
    res.json({ project: await service.take(req.params.id, req.params.recordId, req.body as StockTakeInput, req.user!) });
  },
  giveBack: async (req: Request<ProjectParams & { itemId: string }>, res: Response) => {
    const { quantity } = req.body as { quantity: number };
    res.json({ project: await service.giveBack(req.params.id, req.params.recordId, req.params.itemId, quantity, req.user!) });
  },
};
