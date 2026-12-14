import type { Request, Response } from "express";
import { shopProductSeoService, type ProductSeoSuggestInput } from "../services/shop-product-seo.service.js";
import type { ProductSeoInput } from "../utils/product-seo.js";

type WebsiteParams = { id: string };
type ProductParams = { id: string; productId: string };

class ShopProductSeoController {
  suggest = async (req: Request<WebsiteParams>, res: Response) => {
    res.json(await shopProductSeoService.suggest(req.params.id, req.body as ProductSeoSuggestInput, req.user!));
  };

  save = async (req: Request<ProductParams>, res: Response) => {
    res.json({ seo: await shopProductSeoService.save(req.params.id, req.params.productId, req.body as ProductSeoInput, req.user!) });
  };
}

export const shopProductSeoController = new ShopProductSeoController();
