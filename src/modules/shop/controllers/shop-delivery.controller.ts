import type { NextFunction, Request, Response } from "express";
import { shopDeliveryService, type UpdateShopDeliveryInput } from "../services/shop-delivery.service.js";

type WebsiteParams = { id: string };

export class ShopDeliveryController {
  get = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ delivery: await shopDeliveryService.getSettings(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        delivery: await shopDeliveryService.updateSettings(req.params.id, req.body as UpdateShopDeliveryInput, req.user!),
      });
    } catch (error) {
      next(error);
    }
  };
}

export const shopDeliveryController = new ShopDeliveryController();
