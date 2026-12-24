/**
 * Website languages for a jeweller's collections and portfolio designs: they are filled in when a live page is
 * shown, so they are translated there with the site's own translations, and listed on the Languages page under
 * the pages that show them.
 */
import * as cheerio from "cheerio";
import { cleanTexts, stripSamples, textsAtSpots, type FilledContent, type Spot } from "../../common/utils/content-language.js";
import { readJewelleryCollections, readJewelleryProjects, type JewelleryCollection, type JewelleryProject } from "./jewellery.types.js";

/** Words the collection and design wording is built from; translated like the collections themselves. */
export const JEWELLERY_WORDS = {
  all: "All",
  collection: "collection",
  design: "design",
  designs: "designs",
  inShop: "In the shop",
  viewInShop: "View in shop",
  photo: "photo",
} as const;

export function translateCollection(c: JewelleryCollection, t: (text: string) => string): JewelleryCollection {
  return { ...c, name: t(c.name), category: t(c.category), description: t(c.description) };
}

export function translateProject(p: JewelleryProject, t: (text: string) => string): JewelleryProject {
  return {
    ...p,
    title: t(p.title),
    category: t(p.category),
    description: t(p.description),
    materials: t(p.materials),
    inspiration: t(p.inspiration),
    process: t(p.process),
  };
}

/** The sample chips of filtered collection / design lists: the live page makes them from the categories. */
function withoutSampleChips(html: string): string {
  if (!/data-wb-jw-(?:collections|projects)/.test(html) || !html.includes("data-wb-filter=")) return html;
  const $ = cheerio.load(html, null, false);
  $("[data-wb-jw-collections][data-wb-filter],[data-wb-jw-projects][data-wb-filter]").each((_, list) => {
    const name = $(list).attr("data-wb-filter") ?? "";
    $(`[data-wb-filter-chips="${name}"]`).each((_, row) => {
      const chips = $(row).children("[data-wb-filter-chip]");
      chips.slice(1).remove();
      chips.first().text("");
    });
  });
  return $.html();
}

/** A jeweller's collections and designs on the Languages page; null for other websites. */
export function jewelleryFilledContent(storedCollections: unknown, storedPortfolio: unknown): FilledContent | null {
  const all = readJewelleryCollections(storedCollections);
  if (!all) return null;
  const collections = all.filter((c) => c.visible);
  const projects = readJewelleryProjects(storedPortfolio).filter((p) => p.visible);
  const sold = projects.some((p) => p.productId);
  const W = JEWELLERY_WORDS;
  // Chips are filled only for a collection or design list with a filter; a gallery's own chips are page text.
  const filteredList = { test: (markup: string) => /data-wb-jw-(?:collections|projects)[^>]*data-wb-filter=|data-wb-filter=[^>]*data-wb-jw-(?:collections|projects)/.test(markup.replace(/\\"/g, '"')) };
  const spots: Spot[] = [
    [/data-wb-jw-collections/, [...collections.flatMap((c) => [c.name, c.category, c.description, `${c.name} ${W.collection}`]), ...(collections.length ? [W.collection] : [])]],
    [/data-wb-jw-projects/, [...projects.flatMap((p) => [p.title, p.category, p.materials]), ...(sold ? [W.inShop] : [])]],
    [filteredList, [W.all, ...collections.map((c) => c.category), ...projects.map((p) => p.category)]],
    [/data-wb-jw-cp/, [...collections.flatMap((c) => [c.name, c.category, c.description]), W.design, W.designs]],
    [
      /data-wb-jw-pp/,
      [
        ...projects.flatMap((p) => [p.title, p.category, p.description, p.materials, p.inspiration, p.process]),
        ...collections.map((c) => c.name),
        ...(sold ? [W.viewInShop] : []),
        ...(projects.some((p) => p.images.length > 1) ? [W.photo] : []),
      ],
    ],
  ];
  return {
    key: "jewellery-content",
    name: "Collections & designs",
    textsShownIn: (markup) => cleanTexts(textsAtSpots(markup, spots)),
    withoutSamples: (html) =>
      withoutSampleChips(stripSamples(html, {
        marks: /data-wb-jw-/,
        lists: [
          ["[data-wb-jw-collections]", "[data-wb-jw-c]"],
          ["[data-wb-jw-projects]", "[data-wb-jw-p]"],
        ],
        filled: [
          ...["name", "category", "desc"].map((m) => `[data-wb-jw-c-${m}]`),
          ...["title", "category", "catdate", "materials", "caption", "shop"].map((m) => `[data-wb-jw-p-${m}]`),
          ...["name", "category", "desc", "count"].map((m) => `[data-wb-jw-cp-${m}]`),
          ...["title", "category", "desc", "date", "materials", "inspiration", "process", "collection", "shop", "prev", "next"].map((m) => `[data-wb-jw-pp-${m}]`),
        ],
      })),
  };
}
