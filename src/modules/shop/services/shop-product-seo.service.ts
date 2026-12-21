import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { aiSettingsService } from "../../admin-settings/services/ai-settings.service.js";
import { createOpenAiJsonCompletion } from "../../websites/services/openai-json.client.js";
import { scopeFor } from "../../websites/services/website.service.js";
import { purgeShopPages } from "./shop-cache.js";
import {
  cleanSeoKeywords,
  productSeoData,
  toProductSeoView,
  type ProductSeoFields,
  type ProductSeoInput,
} from "../utils/product-seo.js";

/** Google shows about this much of a title and a description. */
const TITLE_LIMIT = 60;
const DESCRIPTION_LIMIT = 160;

export type ProductSeoSuggestInput = {
  name: string;
  description?: string;
  categoryName?: string;
  price?: string;
  details?: string[];
  currentTitle?: string | null;
  currentDescription?: string | null;
  keywords?: string[];
};

export type ProductSeoSuggestion = { seoTitle: string; seoDescription: string; keywords: string[] };

const SYSTEM_PROMPT = `You are an e-commerce SEO copywriter for small Indian businesses.
Write Google search metadata for ONE product page.

RULES:
1. "seoTitle": 40-60 characters, never more than 60. Lead with what the product is (name plus its most searched attribute, e.g. material, size, flavour), then " | " and the shop name if it fits.
2. "seoDescription": 120-155 characters, never more than 160. Say what it is, who it is for or why to buy it, and end with a short call to action (e.g. "Order online today."). Use only facts given; never invent prices, discounts, ratings or delivery promises.
3. "keywords": 4 to 6 search phrases of 2-4 words that a shopper would type, lower case.
4. Write in the same language as the product name and description.

Respond ONLY with JSON: { "seoTitle": string, "seoDescription": string, "keywords": string[] }`;

function cut(text: string, max: number): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const space = head.lastIndexOf(" ");
  return (space > max * 0.6 ? head.slice(0, space) : head).replace(/[,;:.!?|-]+$/, "").trim();
}

/** The website, when this person may manage its shop (same rules as editing products). */
async function openShop(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: {
      id: true,
      clientId: true,
      name: true,
      businessName: true,
      description: true,
      address: true,
      shopEnabled: true,
      client: { select: { shopFeatureEnabled: true } },
    },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!website.client.shopFeatureEnabled) throw new AppError(403, "The shop isn't installed. You can install it under Apps.", "SHOP_NOT_ALLOWED");
  if (!website.shopEnabled) throw new AppError(403, "Turn the shop on before editing products.", "SHOP_OFF");
  return website;
}

export const shopProductSeoService = {
  /** AI suggestion for a product's search title, description and keywords. Nothing is saved. */
  async suggest(websiteId: string, input: ProductSeoSuggestInput, actor: AuthUser): Promise<ProductSeoSuggestion> {
    const website = await openShop(websiteId, actor);
    const { apiKey, model } = await aiSettingsService.getCredentials(website.clientId, actor.id);
    if (!apiKey) {
      throw new AppError(503, "The AI assistant isn't available yet. Ask the administrator to configure AI settings.", "AI_NOT_CONFIGURED");
    }
    const shopName = website.businessName || website.name;
    const others = await prisma.product.findMany({
      where: { websiteId, NOT: { seoTitle: null } },
      select: { seoTitle: true },
      take: 15,
      orderBy: { updatedAt: "desc" },
    });

    const prompt = `SHOP: "${shopName}"${website.address ? `, located at "${website.address}"` : ""}
About the shop: "${website.description ?? ""}"

PRODUCT:
- Name: "${input.name}"
- Category: "${input.categoryName || "None"}"
- Price: "${input.price || "Not given"}"
- Description: "${(input.description ?? "").slice(0, 1500)}"
- Details: ${input.details?.length ? input.details.map((line) => `"${line}"`).join(", ") : "None"}
- Current SEO title: "${input.currentTitle || "None"}"
- Current SEO description: "${input.currentDescription || "None"}"
- Owner's target keywords: ${input.keywords?.length ? input.keywords.map((k) => `"${k}"`).join(", ") : "None"}

OTHER PRODUCT TITLES ALREADY USED (do not repeat):
${others.map((row) => `- ${row.seoTitle}`).join("\n") || "None"}`;

    const run = createOpenAiJsonCompletion({ apiKey, model, clientId: website.clientId, websiteId, userId: actor.id ?? null });
    const raw = (await run({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      maxTokens: 400,
      temperature: 0.3,
      scope: "product_seo",
    })) as Record<string, unknown>;

    const title = typeof raw.seoTitle === "string" ? raw.seoTitle.trim() : "";
    const description = typeof raw.seoDescription === "string" ? raw.seoDescription.trim() : "";
    return {
      seoTitle: cut(title || `${input.name} | ${shopName}`, TITLE_LIMIT),
      seoDescription: cut(description || `${input.name} from ${shopName}. Order online today.`, DESCRIPTION_LIMIT),
      keywords: cleanSeoKeywords(Array.isArray(raw.keywords) ? raw.keywords.map(String) : []),
    };
  },

  /** Saves only the search engine fields, so the site SEO check can fix a product without its prices and options. */
  async save(websiteId: string, productId: string, input: ProductSeoInput, actor: AuthUser): Promise<ProductSeoFields> {
    await openShop(websiteId, actor);
    const found = await prisma.product.findFirst({ where: { id: productId, websiteId }, select: { id: true } });
    if (!found) throw new AppError(404, "Product not found", "PRODUCT_NOT_FOUND");
    const product = await prisma.product.update({
      where: { id: productId },
      data: productSeoData(input),
      select: { seoTitle: true, seoDescription: true, seoKeywords: true },
    });
    purgeShopPages(websiteId);
    return toProductSeoView(product);
  },
};
