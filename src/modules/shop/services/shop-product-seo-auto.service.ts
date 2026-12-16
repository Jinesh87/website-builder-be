/**
 * "Write SEO with AI" during a product import: after the import saves, the AI writes the search title,
 * description and keywords of each imported product that has none, one at a time in the background.
 * Progress lives in Redis so the import window can show it; a restart leaves the run "stopped".
 */
import { hidesPrice } from "../utils/shop-price-request.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { redis } from "../../../config/redis.js";
import { clientAiKeyService } from "../../client-ai-key/client-ai-key.service.js";
import { formatInr } from "../../wallet/services/wallet.service.js";
import { readProductDetails } from "../utils/product-details.js";
import { shopProductSeoService } from "./shop-product-seo.service.js";

/** Most products one import writes SEO for, so a big sheet can't spend a lot of connects by mistake. */
export const AUTO_SEO_MAX_PRODUCTS = 500;
/** A run with no progress for this long was cut short (the server restarted). */
const STALE_MS = 3 * 60 * 1000;
const KEEP_SECONDS = 24 * 60 * 60;
/** Errors that will fail every product the same way: stop instead of trying the rest. */
const STOP_CODES = new Set(["INSUFFICIENT_BALANCE", "AI_NOT_CONFIGURED", "AI_AUTH_FAILED", "AI_RATE_LIMITED", "SHOP_OFF", "SHOP_NOT_ALLOWED"]);

export type AutoSeoStatus = {
  state: "running" | "done" | "stopped";
  total: number;
  written: number;
  skipped: number;
  failed: number;
  /** Why it stopped early, e.g. out of connects. */
  error?: string;
  updatedAt: string;
};

const key = (websiteId: string) => `shop:seo-auto:${websiteId}`;

async function readStatus(websiteId: string): Promise<AutoSeoStatus | null> {
  const raw = await redis.get(key(websiteId));
  if (!raw) return null;
  const status = JSON.parse(raw) as AutoSeoStatus;
  if (status.state === "running" && Date.now() - Date.parse(status.updatedAt) > STALE_MS) {
    return { ...status, state: "stopped", error: status.error ?? "The run was interrupted. Use Check whole site to finish the rest." };
  }
  return status;
}

async function writeStatus(websiteId: string, status: Omit<AutoSeoStatus, "updatedAt">): Promise<void> {
  await redis.set(key(websiteId), JSON.stringify({ ...status, updatedAt: new Date().toISOString() }), "EX", KEEP_SECONDS);
}

/** True when the product has neither an SEO title nor an SEO description. */
function blank(product: { seoTitle: string | null; seoDescription: string | null }): boolean {
  return !product.seoTitle?.trim() && !product.seoDescription?.trim();
}

/** Writes and saves SEO for one product. False when it already had some and was left alone. */
async function writeOne(websiteId: string, productId: string, actor: AuthUser): Promise<boolean> {
  const product = await prisma.product.findFirst({
    where: { id: productId, websiteId },
    include: {
      category: { select: { name: true } },
      variants: { orderBy: { sortOrder: "asc" }, take: 1, select: { pricePaise: true } },
      website: { select: { shopPriceRequest: true } },
    },
  });
  if (!product || !blank(product)) return false;
  // A hidden price must not end up in the public Google description.
  const price = hidesPrice(product, product.website) ? undefined : product.variants[0]?.pricePaise;
  const suggestion = await shopProductSeoService.suggest(
    websiteId,
    {
      name: product.name,
      description: product.description ?? "",
      categoryName: product.category?.name ?? "",
      price: price ? formatInr(price) : "",
      details: readProductDetails(product.details).map((detail) => `${detail.label}: ${detail.value}`),
      keywords: product.seoKeywords,
    },
    actor,
  );
  await shopProductSeoService.save(
    websiteId,
    productId,
    { seoTitle: suggestion.seoTitle, seoDescription: suggestion.seoDescription, seoKeywords: suggestion.keywords },
    actor,
  );
  return true;
}

async function run(websiteId: string, productIds: string[], actor: AuthUser): Promise<void> {
  const status: Omit<AutoSeoStatus, "updatedAt"> = { state: "running", total: productIds.length, written: 0, skipped: 0, failed: 0 };
  for (const productId of productIds) {
    try {
      if (await writeOne(websiteId, productId, actor)) status.written += 1;
      else status.skipped += 1;
    } catch (error) {
      if (error instanceof AppError && STOP_CODES.has(error.code ?? "")) {
        await writeStatus(websiteId, { ...status, state: "stopped", error: error.message });
        return;
      }
      status.failed += 1;
      logger.warn({ err: error, websiteId, productId }, "Import SEO: one product failed");
    }
    await writeStatus(websiteId, status);
  }
  await writeStatus(websiteId, { ...status, state: "done" });
}

export const shopProductSeoAutoService = {
  status: readStatus,

  /** Of these products, the ones the run would write for (no SEO yet), capped. */
  async candidates(websiteId: string, productIds: string[]): Promise<string[]> {
    if (productIds.length === 0) return [];
    const rows = await prisma.product.findMany({
      where: { websiteId, id: { in: productIds } },
      select: { id: true, seoTitle: true, seoDescription: true },
    });
    const missing = new Set(rows.filter(blank).map((row) => row.id));
    return productIds.filter((id) => missing.has(id)).slice(0, AUTO_SEO_MAX_PRODUCTS);
  },

  /** Rough connects for one product, from what recent product SEO calls cost. Null = no history yet; 0 = own AI key. */
  async connectsEach(clientId: string): Promise<number | null> {
    if (await clientAiKeyService.usesOwnKey(clientId)) return 0;
    const recent = await prisma.aiUsageLog.findMany({
      where: { scope: { in: ["product_seo", "page_seo"] }, connectsCharged: { gt: 0 } },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { connectsCharged: true },
    });
    if (recent.length === 0) return null;
    const average = recent.reduce((sum, row) => sum + Number(row.connectsCharged ?? 0), 0) / recent.length;
    return Math.ceil(average * 1000) / 1000;
  },

  /** Starts the background run for products without SEO. Null when there was nothing to do. */
  async start(websiteId: string, productIds: string[], actor: AuthUser): Promise<AutoSeoStatus | null> {
    const current = await readStatus(websiteId);
    if (current?.state === "running") {
      throw new AppError(409, "SEO is still being written for the last import. Try again when it finishes.", "AUTO_SEO_BUSY");
    }
    const ids = await this.candidates(websiteId, productIds);
    if (ids.length === 0) return null;
    await writeStatus(websiteId, { state: "running", total: ids.length, written: 0, skipped: 0, failed: 0 });
    void run(websiteId, ids, actor).catch((error: unknown) => {
      logger.error({ err: error, websiteId }, "Import SEO run failed");
      void writeStatus(websiteId, { state: "stopped", total: ids.length, written: 0, skipped: 0, failed: 0, error: "Something went wrong." });
    });
    return readStatus(websiteId);
  },
};
