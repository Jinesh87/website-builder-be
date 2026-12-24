import { prisma } from "../../../config/prisma.js";
import { productInclude, toPublicProduct } from "../../shop/services/shop.service.js";
import { shopPublicCatalogService } from "../../shop/services/shop-public-catalog.service.js";
import type { PublicShopProduct } from "../../shop/types/shop.types.js";
import { textHash } from "./translatable-text.js";

/**
 * Shop products on translated pages (Languages → "Translate shop products"): each listed product's name,
 * description, category and option values (e.g. Birth star) are translated like page text, with the same
 * SiteTranslation rows, and listed on the Languages page under their own key so they get their own tab.
 * Orders, the cart and invoices keep the names the shop typed.
 */
export { SHOP_PRODUCTS_KEY } from "./translate-scope.js";
export const SHOP_PRODUCTS_NAME = "Shop products";

/** Most products read for the Languages page and a translation run. */
const MAX_PRODUCTS = 1000;

/** The words of these products that get translated, each once. */
export function productTextsOf(products: PublicShopProduct[]): string[] {
  const texts = new Set<string>();
  const add = (value: string | null | undefined) => {
    const text = (value ?? "").trim();
    if (text && /\p{L}/u.test(text)) texts.add(text);
  };
  for (const product of products) {
    add(product.name);
    add(product.description);
    add(product.categoryName);
    for (const variant of product.variants) for (const option of variant.options) add(option.value);
  }
  return [...texts];
}

/** The words of every listed product of the website's shop; [] when the shop is off. */
export async function shopProductTexts(websiteId: string): Promise<string[]> {
  const settings = await shopPublicCatalogService.settings(websiteId);
  if (!settings) return [];
  const rows = await prisma.product.findMany({
    where: { websiteId, listed: true, NOT: { category: { is: { visible: false } } } },
    include: productInclude,
    orderBy: [{ name: "asc" }, { id: "asc" }],
    take: MAX_PRODUCTS,
  });
  return productTextsOf(rows.map((row) => toPublicProduct(row, settings)));
}

/** Product texts of a website, or [] unless its Languages switch for products is on. */
export async function productTextsIfOn(websiteId: string, translateProducts: boolean | undefined): Promise<string[]> {
  return translateProducts ? shopProductTexts(websiteId) : [];
}

/**
 * The products with their words in one language; text without a translation stays as typed. `withOptions` also
 * translates option values: only where the page picks a choice from the same translated data (the shop script),
 * not where option values travel in the address (product pages with ?Size=M).
 */
export function translateProductList(products: PublicShopProduct[], t: (text: string) => string, withOptions: boolean): PublicShopProduct[] {
  const tr = (value: string) => (value.trim() ? t(value.trim()) : value);
  // A product page whose product is gone passes an empty slot through untouched.
  return products.map((product) => (!product ? product : {
    ...product,
    name: tr(product.name),
    description: product.description ? tr(product.description) : product.description,
    categoryName: tr(product.categoryName),
    ...(withOptions
      ? {
          variants: product.variants.map((variant) => ({
            ...variant,
            options: variant.options.map((option) => ({ ...option, value: tr(option.value) })),
          })),
        }
      : {}),
  }));
}

/**
 * A translator for these products in `language`, or null when products aren't translated there: the language isn't
 * one of the site's extra languages, or the owner hasn't turned on translating products.
 */
export async function productTranslator(
  websiteId: string,
  language: string | null | undefined,
  products: PublicShopProduct[],
): Promise<((text: string) => string) | null> {
  if (!language || products.length === 0) return null;
  const config = await prisma.siteLanguageConfig.findUnique({
    where: { websiteId },
    select: { translateProducts: true, languages: true, website: { select: { client: { select: { languagesFeatureEnabled: true } } } } },
  });
  if (!config?.translateProducts || !config.languages.includes(language) || !config.website.client.languagesFeatureEnabled) return null;
  const texts = productTextsOf(products);
  const rows = await prisma.siteTranslation.findMany({
    where: { websiteId, language, sourceHash: { in: texts.map(textHash) } },
    select: { source: true, text: true },
  });
  const map = new Map(rows.map((row) => [row.source, row.text]));
  return (text) => map.get(text) ?? text;
}

/** These products in `language` when the site translates products into it; otherwise unchanged. */
export async function productsInLanguage(
  websiteId: string,
  language: string | null | undefined,
  products: PublicShopProduct[],
  withOptions: boolean,
): Promise<PublicShopProduct[]> {
  const t = await productTranslator(websiteId, language, products);
  return t ? translateProductList(products, t, withOptions) : products;
}
