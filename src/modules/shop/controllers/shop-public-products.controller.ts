/**
 * Public product list for a website's own (imported) design: a product grid or booking form on the live page asks
 * for the products of one shelf group, a few categories or a list of ids and fills the design's cards and selects with them;
 * `slug` returns the one product a design's product page shows (site-export product-page-runtime.js).
 */
import type { NextFunction, Request, Response } from "express";
import { shopPublicCatalogService } from "../services/shop-public-catalog.service.js";

type Query = { group?: string; categories?: string; ids?: string; slug?: string; limit?: string; order?: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function listPublicProducts(req: Request<{ websiteId: string }, unknown, unknown, Query>, res: Response, next: NextFunction) {
  try {
    const settings = await shopPublicCatalogService.settings(req.params.websiteId);
    const slug = String(req.query.slug ?? "").trim().slice(0, 200);
    if (slug) {
      const product = settings ? await shopPublicCatalogService.bySlug(req.params.websiteId, slug, settings) : null;
      res.setHeader("Cache-Control", "public, max-age=30");
      res.json({ products: product ? [product] : [] });
      return;
    }
    const group = String(req.query.group ?? "").slice(0, 80);
    const categories = String(req.query.categories ?? "")
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean)
      .slice(0, 20);
    // ids: particular products (a quote basket), at most 50.
    const ids = String(req.query.ids ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter((id) => UUID.test(id))
      .slice(0, 50);
    const limit = Math.min(Math.max(Number(req.query.limit) || 24, 1), 60);
    const products = settings ? await shopPublicCatalogService.forRow(
          req.params.websiteId,
          { group, categories, ids },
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
