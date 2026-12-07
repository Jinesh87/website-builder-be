/**
 * Public product list for a website's own (imported) design: a product grid or booking form on the live page asks
 * for the products of one shelf group or a few categories and fills the design's cards and selects with them.
 */
import type { NextFunction, Request, Response } from "express";
import { shopPublicCatalogService } from "../services/shop-public-catalog.service.js";

type Query = { group?: string; categories?: string; limit?: string; order?: string };

export async function listPublicProducts(req: Request<{ websiteId: string }, unknown, unknown, Query>, res: Response, next: NextFunction) {
  try {
    const settings = await shopPublicCatalogService.settings(req.params.websiteId);
    const group = String(req.query.group ?? "").slice(0, 80);
    const categories = String(req.query.categories ?? "")
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean)
      .slice(0, 20);
    const limit = Math.min(Math.max(Number(req.query.limit) || 24, 1), 60);
    const products = settings ? await shopPublicCatalogService.forRow(
          req.params.websiteId,
          { group, categories },
          limit,
          settings,
          req.query.order === "added" ? "added" : "name",
        ) : [];
    res.setHeader("Cache-Control", "public, max-age=30");
    res.json({ products });
  } catch (error) {
    next(error);
  }
}
