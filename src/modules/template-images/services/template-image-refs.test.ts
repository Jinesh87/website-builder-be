import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { collectTemplateImages, replaceImageUrls } from "./template-image-refs.js";

const bread = { url: "https://img/bread.jpg", alt: "Bread" };
const template = {
  header: { logo: { url: "https://img/logo.svg", alt: "" }, links: [{ label: "Home", href: "/" }] },
  footer: { logo: { url: "https://img/logo.svg", alt: "Logo" } },
  pages: [
    { name: "Home", sections: [{ type: "hero", data: { image: bread, items: [{ image: { url: "https://img/cake.jpg", alt: "Cake" } }] } }] },
    { name: "Menu", sections: [{ type: "gallery", data: { images: [{ url: "https://img/bread.jpg?w=1400", alt: "" }, { url: "", alt: "empty" }] } }] },
  ],
};

describe("collectTemplateImages", () => {
  it("lists each picture once (any size) with every place it appears, skipping links and empty pictures", () => {
    assert.deepEqual(collectTemplateImages(template), [
      { url: "https://img/logo.svg", sampleUrl: "https://img/logo.svg", alt: "Logo", places: ["Header", "Footer"] },
      { url: "https://img/bread.jpg", sampleUrl: "https://img/bread.jpg", alt: "Bread", places: ["Home", "Menu"] },
      { url: "https://img/cake.jpg", sampleUrl: "https://img/cake.jpg", alt: "Cake", places: ["Home"] },
    ]);
  });
});

describe("replaceImageUrls", () => {
  it("replaces every use and size of a picture and leaves the original untouched", () => {
    const next = replaceImageUrls(template, new Map([["https://img/bread.jpg", "https://cdn/new-bread.webp"]]));
    assert.deepEqual(
      collectTemplateImages(next).map((image) => image.url),
      ["https://img/logo.svg", "https://cdn/new-bread.webp", "https://img/cake.jpg"],
    );
    assert.equal(JSON.stringify(next).includes("img/bread.jpg"), false);
    assert.equal(template.pages[0].sections[0].data.image.url, "https://img/bread.jpg");
  });

  it("never rewrites a link that happens to share the url", () => {
    const value = { link: { label: "x", href: "https://img/bread.jpg" }, text: "https://img/bread.jpg" };
    assert.deepEqual(replaceImageUrls(value, new Map([["https://img/bread.jpg", "https://new"]])), value);
  });
});

describe("imported HTML", () => {
  const block = {
    type: "imported_html",
    data: {
      html: '<img src="https://img/shoe.jpg?w=400&amp;q=80" data-wb-media-key="m0"><img src="/keep.png" data-wb-media-key="m1">',
      mediaSlots: [
        { key: "m0", kind: "image", url: "https://img/shoe.jpg?w=400&q=80" },
        { key: "m1", kind: "image", url: "/keep.png" },
      ],
    },
  };

  it("lists media slots without a description as pictures", () => {
    assert.deepEqual(
      collectTemplateImages({ header: {}, footer: {}, pages: [{ name: "Home", sections: [block] }] }).map((image) => image.url),
      ["https://img/shoe.jpg", "/keep.png"],
    );
  });

  it("writes a replaced slot picture into the published markup too", () => {
    const next = replaceImageUrls(block, new Map([["https://img/shoe.jpg", "https://cdn/new-shoe.webp"]]));
    assert.equal(next.data.mediaSlots[0].url, "https://cdn/new-shoe.webp");
    assert.equal(next.data.html, '<img src="https://cdn/new-shoe.webp" data-wb-media-key="m0"><img src="/keep.png" data-wb-media-key="m1">');
  });
});
