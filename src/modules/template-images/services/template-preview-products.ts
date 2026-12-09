import { WEBSITE_TEMPLATE_SEEDS, type TemplatePreviewProduct } from "../../../seeder/design-library/templates.js";

/** Key of a preview product's picture in template_image_overrides. */
export const PREVIEW_PRODUCT_PREFIX = "preview-product:";

export const previewProductKey = (name: string) => `${PREVIEW_PRODUCT_PREFIX}${name}`;

/** The template's preview product cards (only some templates have them). */
export function previewProductsOf(templateKey: string): TemplatePreviewProduct[] {
  return WEBSITE_TEMPLATE_SEEDS.find((seed) => seed.key === templateKey)?.previewProducts ?? [];
}

type PreviewPage = { name?: string; sections?: { type?: string; data?: Record<string, unknown> }[] };

/**
 * Names of the pages with a product section, where the preview product cards show; catalog pages before
 * pages with only a featured strip, so picking a card shows the page where all the cards are in view.
 */
export function previewProductPages(pages: unknown): string[] {
  if (!Array.isArray(pages)) return [];
  const productSections = (page: PreviewPage) => page.sections?.filter((section) => section.type === "products") ?? [];
  const isCatalog = (page: PreviewPage) => productSections(page).some((section) => section.data?.design !== "featured-grid");
  const withProducts = (pages as PreviewPage[]).filter((page) => productSections(page).length > 0);
  return [...withProducts.filter(isCatalog), ...withProducts.filter((page) => !isCatalog(page))].map((page) => page.name ?? "");
}

/**
 * Puts the cards, with Super Admin's pictures, on every product list and product page of a preview
 * (`previewSamples`; the product page shows the card clicked).
 * Only previews: the section validator doesn't know the field, and websites never get the cards.
 */
export function addPreviewProducts(pages: unknown, products: TemplatePreviewProduct[], pictures: ReadonlyMap<string, string>): void {
  if (!Array.isArray(pages) || products.length === 0) return;
  const samples = products.map((product) => ({
    name: product.name,
    categoryName: product.category,
    description: product.description,
    pricePaise: Math.round(product.price * 100),
    imageUrl: pictures.get(previewProductKey(product.name)) ?? "",
  }));
  for (const page of pages as PreviewPage[]) {
    for (const section of page.sections ?? []) {
      const takesCards = section.type === "products" || section.type === "product_detail";
      if (takesCards && section.data) section.data = { ...section.data, previewSamples: samples };
    }
  }
}
