import type { Prisma } from "../../../generated/prisma/client.js";
import { variantKey } from "../services/shop.service.js";
import type { ShopOptionSetInput } from "../types/shop.types.js";

/** Combinations of a stored option set, as `{ key, label }` the way the product form names variants. */
export function setCombos(set: ShopOptionSetInput): { key: string; label: string }[] {
  const lists = set.options.map((option) => option.values);
  const combos = lists.reduce<string[][]>((acc, list) => acc.flatMap((prefix) => list.map((value) => [...prefix, value])), [[]]);
  return combos.map((values) => ({ key: variantKey(values), label: values.length > 0 ? values.join(" / ") : "Standard" }));
}

export function setEntry<T extends { key: string }>(list: T[] | undefined, key: string, entry: T | null): T[] {
  const rest = (list ?? []).filter((item) => item.key !== key);
  return entry ? [...rest, entry] : rest;
}

export type VariantFields = { pricePaise?: number; costPaise?: number | null; sku?: string | null; barcode?: string | null };

/**
 * Writes one variant's price, cost, SKU or barcode into the product's saved option sets, so the shop's product
 * form (which rebuilds variants from them) keeps the change. Only the given fields change. The input isn't modified.
 */
export function withVariantFields(optionSets: Prisma.JsonValue, variantName: string, fields: VariantFields): Prisma.InputJsonValue {
  const sets = structuredClone(Array.isArray(optionSets) ? optionSets : []) as unknown as ShopOptionSetInput[];
  for (const set of sets) {
    const combos = setCombos(set);
    const combo = combos.find((item) => item.label.toLowerCase() === variantName.toLowerCase());
    if (!combo) continue;
    const { key } = combo;
    // A set with a single variant keeps its price and cost on the set itself, where the form shows them.
    const single = combos.length === 1;
    if (fields.pricePaise !== undefined) {
      const { pricePaise } = fields;
      if (single) set.pricePaise = pricePaise;
      set.overrides = setEntry(set.overrides, key, pricePaise === set.pricePaise ? null : { key, pricePaise });
    }
    if (typeof fields.costPaise === "number") {
      const { costPaise } = fields;
      if (single) set.costPaise = costPaise;
      set.costOverrides = setEntry(set.costOverrides, key, costPaise === set.costPaise ? null : { key, costPaise });
    }
    if (fields.sku !== undefined) set.skus = setEntry(set.skus, key, fields.sku ? { key, sku: fields.sku } : null);
    if (fields.barcode !== undefined) set.barcodes = setEntry(set.barcodes, key, fields.barcode ? { key, barcode: fields.barcode } : null);
    break;
  }
  return sets as unknown as Prisma.InputJsonValue;
}
