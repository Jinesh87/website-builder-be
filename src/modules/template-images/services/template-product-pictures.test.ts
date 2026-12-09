import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { collectProductPictures } from "./template-product-pictures.js";

describe("collectProductPictures", () => {
  it("lists each picture file once, named after the products that share it", () => {
    const pictures = collectProductPictures([
      { name: "Pushpanjali", category: "Poojas", price: 50, stock: 9, image: { fileName: "diya.svg", svg: "<svg/>" } },
      { name: "Neyvilakku", category: "Poojas", price: 30, stock: 9, image: { fileName: "diya.svg", svg: "<svg/>" } },
      { name: "Prasadam kit", category: "Prasadam", price: 80, stock: 9, image: { fileName: "pouch.svg", svg: "<svg/>" } },
      { name: "Donation", category: "Donations", price: 100, stock: 9 },
    ]);
    assert.deepEqual(
      pictures.map((picture) => [picture.key, picture.label, picture.productNames.length]),
      [
        ["product:diya.svg", "Pushpanjali and 1 more", 2],
        ["product:pouch.svg", "Prasadam kit", 1],
      ],
    );
    assert.ok(pictures[0].previewUrl.startsWith("data:image/svg+xml"));
  });
});
