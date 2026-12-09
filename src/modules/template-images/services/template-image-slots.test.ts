import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { collectEmptySpots, fillEmptySpots } from "./template-image-slots.js";

const pages = () => [
  {
    name: "Home",
    slug: "/",
    sections: [
      { type: "hero", data: { variant: "arch-collage", collagePhotos: 2, image: { url: "https://img/a.jpg", alt: "" } } },
      { type: "services", data: { variant: "collection-cards", items: [{ title: "Sarees" }, { title: "Jewellery", image: { url: "", alt: "" } }] } },
      { type: "cta", data: { variant: "inline-bar" } },
      { type: "auth", data: { variant: "illustration-frame" } },
    ],
  },
];

describe("collectEmptySpots", () => {
  it("lists only the empty pictures each design shows", () => {
    assert.deepEqual(
      collectEmptySpots(pages()).map((spot) => [spot.key, spot.label, spot.place]),
      [
        ["slot:/|0|secondaryImage", "Hero photo 2", "Home"],
        ["slot:/|1|items.0.image", "Sarees picture", "Home"],
        ["slot:/|1|items.1.image", "Jewellery picture", "Home"],
        ["slot:/|3|panel.image", "Login picture", "Home"],
      ],
    );
  });
});

describe("fillEmptySpots", () => {
  it("puts chosen pictures into empty spots, creating missing objects, and never over a real picture", () => {
    const value = pages();
    fillEmptySpots(
      value,
      new Map([
        ["slot:/|0|secondaryImage", "https/new-1"],
        ["slot:/|0|image", "https/ignored"],
        ["slot:/|3|panel.image", "https/new-2"],
        ["https://img/a.jpg", "not a spot"],
      ]),
    );
    const [hero, , , auth] = value[0].sections as { data: Record<string, unknown> }[];
    assert.deepEqual(hero.data.secondaryImage, { url: "https/new-1", alt: "" });
    assert.deepEqual(hero.data.image, { url: "https://img/a.jpg", alt: "" });
    assert.deepEqual((auth.data.panel as Record<string, unknown>).image, { url: "https/new-2", alt: "" });
  });
});
