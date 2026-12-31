import type { ShopProductView } from "../types/shop.types.js";

/** A product without its base (cost) prices: for staff who edit the website but don't work in the shop. */
export function withoutCosts(product: ShopProductView): ShopProductView {
  return {
    ...product,
    variants: product.variants.map((variant) => ({ ...variant, costPaise: null })),
    optionSets: product.optionSets.map(({ costOverrides: _hidden, ...set }) => ({ ...set, costPaise: null })),
  };
}
