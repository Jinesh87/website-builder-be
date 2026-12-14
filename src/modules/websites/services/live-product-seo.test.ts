import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { productPageSeo } from "./live-product-seo.js";
import type { PublicShopProduct } from "../../shop/types/shop.types.js";

function product(over: Partial<PublicShopProduct> = {}): PublicShopProduct {
  return {
    id: "p1",
    name: "Plum Cake",
    slug: "plum-cake",
    description: "Rich Kerala plum cake.",
    categoryName: "Cakes",
    gstPercent: 5,
    priceIncludesGst: true,
    returnDays: null,
    images: [{ url: "https://img/a.jpg", alt: "" }],
    variants: [
      { id: "v1", name: "500 g", pricePaise: 45000, quantity: 3, images: [], options: [] },
      { id: "v2", name: "1 kg", pricePaise: 85000, quantity: 0, images: [], options: [] },
    ],
    ...over,
  };
}

describe("productPageSeo", () => {
  it("uses the SEO title and description when set", () => {
    const seo = productPageSeo(product({ seoTitle: "Kerala Plum Cake 500g", seoDescription: "Order fresh plum cake." }), "Rock", "https://x/product/plum-cake");
    assert.equal(seo.title, "Kerala Plum Cake 500g");
    assert.equal(seo.description, "Order fresh plum cake.");
  });

  it("falls back to the name and description", () => {
    const seo = productPageSeo(product(), "Rock", "https://x/product/plum-cake");
    assert.equal(seo.title, "Plum Cake | Rock");
    assert.equal(seo.description, "Rich Kerala plum cake.");
  });

  it("gives Google a price range and stock", () => {
    const seo = productPageSeo(product(), "Rock", "https://x/product/plum-cake");
    const offers = seo.schema.offers as Record<string, unknown>;
    assert.equal(seo.schema["@type"], "Product");
    assert.equal(offers["@type"], "AggregateOffer");
    assert.equal(offers.lowPrice, "450.00");
    assert.equal(offers.highPrice, "850.00");
    assert.equal(offers.availability, "https://schema.org/InStock");
  });

  it("marks a sold-out single-price product as out of stock", () => {
    const seo = productPageSeo(
      product({ variants: [{ id: "v1", name: "Standard", pricePaise: 10000, quantity: 0, images: [], options: [] }] }),
      "Rock",
      "https://x/product/plum-cake",
    );
    const offers = seo.schema.offers as Record<string, unknown>;
    assert.equal(offers["@type"], "Offer");
    assert.equal(offers.price, "100.00");
    assert.equal(offers.availability, "https://schema.org/OutOfStock");
  });
});
