import type { NextFunction, Request, Response } from "express";
import { shopProductImportService } from "../services/shop-product-import.service.js";
import { UserRole } from "../../../common/constants/roles.js";
import { shopProductSeoAutoService, type AutoSeoStatus } from "../services/shop-product-seo-auto.service.js";

type WebsiteParams = { id: string };

/** Bulk product import from a CSV or Excel sheet. Mounted under /api/websites/:id/shop/products/import. */
export class ShopProductImportController {
  /** What the file would create and update, and any problems, without saving. */
  preview = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ import: await shopProductImportService.preview(req.params.id, req.file, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  /** Saves the file's products when it has no problems; with aiSeo, then writes missing SEO in the background. */
  apply = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      const { productIds, ...result } = await shopProductImportService.apply(req.params.id, req.file, req.user!);
      // AI spends the owner's connects, so staff imports never start it.
      const wantsSeo = req.user!.role !== UserRole.STAFF && String((req.body as { aiSeo?: unknown } | undefined)?.aiSeo ?? "") === "true";
      let seo: AutoSeoStatus | null = null;
      let seoError: string | null = null;
      if (wantsSeo && result.applied) {
        try {
          seo = await shopProductSeoAutoService.start(req.params.id, productIds, req.user!);
        } catch (error) {
          // The products are saved either way; only the SEO step didn't start.
          seoError = error instanceof Error ? error.message : "SEO couldn't be started.";
        }
      }
      res.json({ import: result, seo, seoError });
    } catch (error) {
      next(error);
    }
  };

  /** Progress of the last "Write SEO with AI" run for this website. */
  seoStatus = async (req: Request<WebsiteParams>, res: Response) => {
    res.json({ seo: await shopProductSeoAutoService.status(req.params.id) });
  };
}

export const shopProductImportController = new ShopProductImportController();
