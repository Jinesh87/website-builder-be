/**
 * Sample product photos of a built-in template (Shop → Products of a new website). Each distinct picture
 * file is one entry, keyed `product:<file name>`; products sharing a file share the replacement.
 */
import type { TemplateSampleProduct } from "../../../seeder/design-library/templates.js";

export const PRODUCT_PREFIX = "product:";

export type ProductPicture = { key: string; label: string; previewUrl: string; productNames: string[] };

export function productPictureKey(fileName: string): string {
  return `${PRODUCT_PREFIX}${fileName}`;
}

/** Distinct sample product pictures, in product order. */
export function collectProductPictures(products: readonly TemplateSampleProduct[] | undefined): ProductPicture[] {
  const byFile = new Map<string, ProductPicture>();
  for (const product of products ?? []) {
    if (!product.image) continue;
    const key = productPictureKey(product.image.fileName);
    const entry = byFile.get(key) ?? {
      key,
      label: "",
      previewUrl: "svg" in product.image ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(product.image.svg)}` : product.image.url,
      productNames: [],
    };
    entry.productNames.push(product.name);
    byFile.set(key, entry);
  }
  return [...byFile.values()].map((entry) => {
    const [first, ...rest] = entry.productNames;
    return { ...entry, label: rest.length ? `${first} and ${rest.length} more` : first };
  });
}
