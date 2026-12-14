/** Search engine fields on a product: title, description and target keywords. */

export const PRODUCT_SEO_TITLE_MAX = 160;
export const PRODUCT_SEO_DESCRIPTION_MAX = 320;
export const PRODUCT_SEO_KEYWORDS_MAX = 8;
export const PRODUCT_SEO_KEYWORD_LENGTH_MAX = 60;

export type ProductSeoInput = {
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string[];
};

export type ProductSeoFields = {
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string[];
};

/** Lower-cased, trimmed, de-duplicated and capped, like page keywords. */
export function cleanSeoKeywords(keywords: readonly string[]): string[] {
  const seen = new Set<string>();
  for (const raw of keywords) {
    const keyword = String(raw).trim().toLowerCase().slice(0, PRODUCT_SEO_KEYWORD_LENGTH_MAX);
    if (keyword) seen.add(keyword);
    if (seen.size >= PRODUCT_SEO_KEYWORDS_MAX) break;
  }
  return [...seen];
}

function blankToNull(value: string | null | undefined): string | null {
  const text = value?.trim();
  return text ? text : null;
}

/** Only the fields the request carries, so a save that leaves SEO out (e.g. a sheet import) keeps it. */
export function productSeoData(input: ProductSeoInput): Partial<ProductSeoFields> {
  return {
    ...(input.seoTitle !== undefined ? { seoTitle: blankToNull(input.seoTitle) } : {}),
    ...(input.seoDescription !== undefined ? { seoDescription: blankToNull(input.seoDescription) } : {}),
    ...(input.seoKeywords !== undefined ? { seoKeywords: cleanSeoKeywords(input.seoKeywords) } : {}),
  };
}

export function toProductSeoView(product: { seoTitle: string | null; seoDescription: string | null; seoKeywords: string[] }): ProductSeoFields {
  return {
    seoTitle: product.seoTitle,
    seoDescription: product.seoDescription,
    seoKeywords: product.seoKeywords ?? [],
  };
}
