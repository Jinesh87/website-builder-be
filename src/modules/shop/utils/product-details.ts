/** Product details table (label → value rows), e.g. Metal: 18k gold, Purity: 750, Gemstone: Emerald. */
export type ProductDetail = { label: string; value: string };

export const PRODUCT_DETAILS_MAX = 20;
export const PRODUCT_DETAIL_LABEL_MAX = 40;
export const PRODUCT_DETAIL_VALUE_MAX = 200;

/** Stored rows, trimmed; rows without a label or value are dropped. */
export function readProductDetails(value: unknown): ProductDetail[] {
  if (!Array.isArray(value)) return [];
  return value
    .flatMap((row) => {
      if (!row || typeof row !== "object" || Array.isArray(row)) return [];
      const { label, value: text } = row as { label?: unknown; value?: unknown };
      if (typeof label !== "string" || typeof text !== "string") return [];
      const clean = { label: label.trim().slice(0, PRODUCT_DETAIL_LABEL_MAX), value: text.trim().slice(0, PRODUCT_DETAIL_VALUE_MAX) };
      return clean.label && clean.value ? [clean] : [];
    })
    .slice(0, PRODUCT_DETAILS_MAX);
}
