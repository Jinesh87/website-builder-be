import type { NextFunction, Request, Response } from "express";
import { shopDeliveryService, type UpdateShopDeliveryInput } from "../services/shop-delivery.service.js";
import { locatePincode } from "../services/shop-pincode-location.js";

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

/** Public: where a PIN code is, so the cart can show the distance charge before checkout. */
export async function locatePincodePublic(req: Request<{ websiteId: string; pincode: string }>, res: Response, next: NextFunction) {
  try {
    const location = await locatePincode(req.params.pincode);
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.json({ location });
  } catch (error) {
    next(error);
  }
}

export const shopDeliveryController = new ShopDeliveryController();
