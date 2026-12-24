import assert from "node:assert/strict";
import { test } from "node:test";
import * as cheerio from "cheerio";
import { JEWEL_DESIGN } from "../../seeder/design-library/ecommerce/jewellery-brand.design.js";
import { JEWELLERY_SEED } from "../../seeder/design-library/ecommerce/jewellery-brand.seed.js";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { applyJewelleryContent } from "./jewellery-live.js";
import { jewelleryFilledContent } from "./jewellery-translation.js";

const { blocks } = JEWEL_DESIGN;
const snapshot = {
  header: JEWEL_DESIGN.header,
  footer: JEWEL_DESIGN.footer,
  pages: Object.entries({ "/collections": "collections", "/collection": "collection", "/project": "project" }).map(([slug, key]) => ({ name: key, slug, sections: blocks[key] })),
} as unknown as PublishSnapshot;
const portfolio = JEWELLERY_SEED.portfolio.map(({ productName: _, ...p }) => ({ ...p, productId: "" }));
const stored = { collections: JEWELLERY_SEED.collections, portfolio };
const ml = { t: (text: string) => (text ? `ML:${text}` : text), locale: "ml" };

async function html(slug: string) {
  const out = await applyJewelleryContent("site", snapshot, slug, stored, true, ml);
  const page = out.snapshot.pages.find((p) => p.slug === out.slug)!;
  return { name: page.name, $: cheerio.load(page.sections.map((s) => (s.data as { html?: string }).html ?? "").join("")) };
}

test("collections and designs are shown in the page's language", async () => {
  const { name, $ } = await html("/collection-monsoon-drops");
  assert.equal(name, "ML:Monsoon Drops");
  assert.equal($("[data-wb-jw-cp-name]").text(), "ML:Monsoon Drops");
  assert.equal($("[data-wb-jw-cp-count]").text(), "2 ML:designs");
  const list = await html("/collections");
  const chips = list.$("[data-wb-filter-chip]").map((_, el) => list.$(el).text()).get();
  assert.equal(chips[0], "ML:All");
  // The filter still matches: cards and chips carry the same (translated) category.
  const cats = new Set(list.$("[data-wb-filter-item]").map((_, el) => list.$(el).attr("data-wb-filter-item")).get());
  assert.ok(list.$("[data-wb-filter-chip]").slice(1).get().every((el) => cats.has(list.$(el).attr("data-wb-filter-chip")!)));
});

test("the Languages page lists each page's collection wording, without the design's samples", () => {
  const content = jewelleryFilledContent(stored.collections, portfolio)!;
  const first = JEWELLERY_SEED.collections[0]!;
  const collections = content.textsShownIn(JSON.stringify(blocks.collections));
  assert.ok(collections.includes(first.name) && collections.includes("All"));
  assert.ok(!content.textsShownIn(JSON.stringify(blocks.gallery)).includes("All"), "a gallery's own chips are page text");
  const stripped = cheerio.load(content.withoutSamples(blocks.collections.map((s) => (s.data as { html?: string }).html ?? "").join("")), null, false);
  assert.ok(stripped("[data-wb-jw-c]").length <= 1);
  assert.equal(stripped("[data-wb-jw-c-name]").text(), "");
  assert.ok(stripped("[data-wb-filter-chip]").length <= 1);
});
