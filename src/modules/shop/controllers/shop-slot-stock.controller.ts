import type { NextFunction, Request, Response } from "express";
import { shopSlotStockAdminService } from "../services/shop-slot-stock-admin.service.js";
import { getSlotAvailability } from "../services/shop-slot-stock.service.js";

type AdminParams = { id: string };
type AdminProductParams = AdminParams & { productId: string };
type PublicParams = { websiteId: string };

const GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const shopSlotStockController = {
  /** Admin: Inventory → Daily slot stock sheet. */
  sheet: async (req: Request<AdminParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ sheet: await shopSlotStockAdminService.sheet(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  },

  /** Admin: save one product's daily units per slot. */
  save: async (req: Request<AdminProductParams>, res: Response, next: NextFunction) => {
    try {
      const body = req.body as { slotStock?: unknown };
      res.json({
        slotStock: await shopSlotStockAdminService.save(req.params.id, req.params.productId, body.slotStock ?? null, req.user!),
      });
    } catch (error) {
      next(error);
    }
  },

  /** Public: what is left per slot for the given products (`?products=id,id`), for cards and checkout. */
  publicAvailability: async (req: Request<PublicParams>, res: Response, next: NextFunction) => {
    try {
      const raw = typeof req.query.products === "string" ? req.query.products : "";
      const ids = raw.split(",").map((id) => id.trim()).filter((id) => GUID.test(id)).slice(0, 200);
      res.setHeader("Cache-Control", "no-store");
      res.json({ slotStock: ids.length > 0 ? await getSlotAvailability(req.params.websiteId, ids) : { enabled: false, showCount: true, products: {} } });
    } catch (error) {
      next(error);
    }
  },
};
