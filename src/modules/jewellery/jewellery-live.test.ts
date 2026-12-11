import assert from "node:assert/strict";
import { test } from "node:test";
import * as cheerio from "cheerio";
import { JEWEL_DESIGN } from "../../seeder/design-library/ecommerce/jewellery-brand.design.js";
import { JEWELLERY_SEED } from "../../seeder/design-library/ecommerce/jewellery-brand.seed.js";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { applyJewelleryContent } from "./jewellery-live.js";
import { canSetUpJewellery } from "./jewellery.types.js";

const { blocks } = JEWEL_DESIGN;
const snapshot = {
  header: JEWEL_DESIGN.header,
  footer: JEWEL_DESIGN.footer,
  pages: Object.entries({ "/": "home", "/collections": "collections", "/collection": "collection", "/portfolio": "portfolio", "/project": "project" }).map(
    ([slug, key]) => ({ name: key, slug, sections: blocks[key] }),
  ),
} as unknown as PublishSnapshot;
// No linked products: the shop lookup is skipped.
const portfolio = JEWELLERY_SEED.portfolio.map(({ productName: _, ...p }) => ({ ...p, productId: "" }));
const stored = { collections: JEWELLERY_SEED.collections, portfolio };

async function html(slug: string) {
  const out = await applyJewelleryContent("site", snapshot, slug, stored);
  const page = out.snapshot.pages.find((p) => p.slug === out.slug)!;
  return { slug: out.slug, name: page.name, $: cheerio.load(page.sections.map((s) => (s.data as { html?: string }).html ?? "").join("")) };
}

test("collection address shows the shared collection page filled with that collection", async () => {
  const { slug, name, $ } = await html("/collection-monsoon-drops");
  assert.equal(slug, "/collection");
  assert.equal(name, "Monsoon Drops");
  assert.equal($("[data-wb-jw-cp-name]").text(), "Monsoon Drops");
  assert.equal($("[data-wb-jw-cp-count]").text(), "2 designs");
  const designs = $('[data-wb-jw-projects="collection"] [data-wb-jw-p-title]').map((_, el) => $(el).text()).get();
  assert.deepEqual(designs, ["Monsoon Drop Earrings", "Rain Hoop Study"]);
  assert.equal($('[data-wb-jw-projects="collection"] [data-wb-jw-p-shop]').length, 0);
  const others = $('[data-wb-jw-collections="others"] [data-wb-jw-c-name]').map((_, el) => $(el).text()).get();
  assert.equal(others.length, 4);
  assert.ok(!others.includes("Monsoon Drops"));
});

test("design address fills the design page, its collection and neighbours", async () => {
  const { slug, $ } = await html("/project-varnam-bridal-choker");
  assert.equal(slug, "/project");
  assert.equal($("[data-wb-jw-pp-title]").text(), "Varnam Bridal Choker");
  assert.equal($("a[data-wb-jw-pp-collection]").attr("href"), "/collection-varnam-bridal");
  assert.equal($("[data-wb-jw-pp-thumb]").length, 3);
  assert.equal($("[data-wb-jw-pp-shop]").length, 0);
  assert.equal($("[data-wb-jw-pp-similar]").attr("href"), "/custom?like=Varnam%20Bridal%20Choker");
  assert.match($("[data-wb-jw-pp-next]").text(), /Kundan Pendant Illustration →/);
});

test("lists on the home and filter pages come from admin", async () => {
  const home = (await html("/")).$;
  assert.equal(home('[data-wb-jw-collections="all"] [data-wb-jw-c]').length, 8);
  assert.equal(home('[data-wb-jw-projects="featured"] [data-wb-jw-p]').length, 3);
  assert.equal(home('[data-wb-jw-projects="latest"] [data-wb-jw-p-title]').first().text(), "From Sketch to Setting");
  const pf = (await html("/portfolio")).$;
  assert.equal(pf("[data-wb-filter=portfolio] [data-wb-jw-p]").length, 14);
  assert.equal(pf("[data-wb-filter-chips=portfolio] [data-wb-filter-chip]").first().text(), "All");
  assert.equal(pf("[data-wb-filter-chips=portfolio] [data-wb-filter-chip]").length, 11);
  // An unknown collection stays an unknown address (404).
  assert.equal((await applyJewelleryContent("site", snapshot, "/collection-nope", stored)).slug, "/collection-nope");
});

test("jewellery sites and Template Studio copies are recognised", () => {
  assert.equal(canSetUpJewellery({ jewelleryCollections: null, pages: [{ templateKey: "jewellery-brand" }] }), true);
  assert.equal(canSetUpJewellery({ jewelleryCollections: null, pages: [{ templateKey: "admin-x", sections: blocks.collection }] }), true);
  assert.equal(canSetUpJewellery({ jewelleryCollections: [], pages: [{ templateKey: "jewellery-brand" }] }), false);
  assert.equal(canSetUpJewellery({ jewelleryCollections: null, pages: [{ templateKey: "fashion-institute", sections: blocks.home }] }), false);
});
