import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addPreviewProducts, previewProductKey, previewProductPages } from "./template-preview-products.js";

const pages = () => [
  { name: "Home", sections: [{ type: "hero", data: {} }, { type: "products", data: { title: "Latest", design: "featured-grid" } }] },
  { name: "Catalog", sections: [{ type: "products", data: { title: "All" } }] },
  { name: "Product", sections: [{ type: "product_detail", data: { backLabel: "All" } }] },
  { name: "About", sections: [{ type: "text", data: {} }] },
];

describe("preview products", () => {
  it("finds the pages with a product section, catalog pages first", () => {
    assert.deepEqual(previewProductPages(pages()), ["Catalog", "Home"]);
  });

  it("puts the cards with their pictures on every product section only", () => {
    const value = pages();
    const products = [
      { name: "Banarasi silk saree", category: "Sarees", price: 12499, description: "Zari weave." },
      { name: "Tussar silk saree", category: "Sarees", price: 7999, description: "Earthy." },
    ];
    addPreviewProducts(value, products, new Map([[previewProductKey("Tussar silk saree"), "/api/media/files/x"]]));
    const expected = [
      { name: "Banarasi silk saree", categoryName: "Sarees", description: "Zari weave.", pricePaise: 1249900, imageUrl: "" },
      { name: "Tussar silk saree", categoryName: "Sarees", description: "Earthy.", pricePaise: 799900, imageUrl: "/api/media/files/x" },
    ];
    assert.deepEqual(value[0].sections[1].data, { title: "Latest", design: "featured-grid", previewSamples: expected });
    assert.deepEqual(value[1].sections[0].data, { title: "All", previewSamples: expected });
    assert.deepEqual(value[2].sections[0].data, { backLabel: "All", previewSamples: expected });
    assert.deepEqual(value[0].sections[0].data, {});
  });
});
