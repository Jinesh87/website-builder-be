/**
 * Fills the admin's collections and portfolio designs into a jewellery design's lists before the live page is
 * rendered.
 *
 * Collections — `data-wb-jw-collections="all|others"` holds `data-wb-jw-c` cards (others = every collection but the
 * one on this page). Card marks: `-name`, `-category`, `-desc`, `-image` (img), `-link` (href /collection-<id>).
 * Designs — `data-wb-jw-projects="all|featured|latest|collection"` holds `data-wb-jw-p` cards: `-title`,
 * `-category`, `-catdate` ("Category · 18 Nov 2025"), `-materials`, `-caption` ("Title · Category"), `-image`,
 * `-link` (/project-<id>), `-shop` ("In the shop · ₹48,500", removed when the design isn't sold).
 * `data-wb-jw-limit` caps a list. The design cards are used in turn, so a masonry keeps its rhythm.
 * A list with `data-wb-filter="x"` gets `data-wb-filter-item` per card, and the chip row `data-wb-filter-chips="x"`
 * gets "All" plus one chip per category in use (imported-ui runtime does the filtering).
 */
import * as cheerio from "cheerio";
import { dateLabel, monthLabel, WRITTEN_LANGUAGE, type ContentLanguage } from "../../common/utils/content-language.js";
import { setImage, setText, unText } from "../institute/institute-render.js";
import { JEWELLERY_WORDS } from "./jewellery-translation.js";
import type { JewelleryCollection, JewelleryProject } from "./jewellery.types.js";

type $T = cheerio.CheerioAPI;
type Node = ReturnType<$T>;
/** Shop product of a design: its page and starting price (₹). */
/** price: lowest price in rupees, or null when the shop asks for price requests. */
export type ShopLink = { slug: string; price: number | null };

export const inr = (rupees: number) => `₹${Math.round(rupees).toLocaleString("en-IN")}`;
export const collectionPath = (c: { id: string }) => `/collection-${c.id}`;
export const projectPath = (p: { id: string }) => `/project-${p.id}`;
export const productPath = (slug: string) => `/product/${encodeURIComponent(slug)}`;
/** "18 Nov 2025" in the page's language; "" without a date. */
export const shortDate = (date: string, language: ContentLanguage = WRITTEN_LANGUAGE) => (date ? dateLabel(date, language) : "");
export const monthYear = (date: string, language: ContentLanguage = WRITTEN_LANGUAGE) => (date ? monthLabel(date, language) : "");

const setHref = (root: Node, mark: string, href: string) => root.find(`[${mark}]`).addBack(`[${mark}]`).attr("href", href);

/** Replaces the marked cards of a list with one card per entry, using the design cards in turn. */
function repeat<T>($: $T, list: Node, itemMark: string, entries: T[], fill: (card: Node, entry: T) => void): void {
  const designs = list.find(`[${itemMark}]`).filter((_, el) => $(el).parent().closest(`[${itemMark}]`).length === 0);
  if (!designs.length) return;
  const protos = designs.toArray().map((el) => $(el).clone());
  const copies = entries.map((entry, i) => {
    const card = protos[i % protos.length]!.clone();
    unText(card);
    fill(card, entry);
    return $.html(card);
  });
  designs.first().before(copies.join(""));
  designs.remove();
}

/** Category chips for a filtered list: the first chip is the design, "All" first. */
function fillChips($: $T, list: Node, categories: string[], language: ContentLanguage): void {
  const name = list.attr("data-wb-filter");
  if (!name) return;
  $(`[data-wb-filter-chips="${name}"]`).each((_, el) => {
    const row = $(el);
    const chips = row.children("[data-wb-filter-chip]");
    const proto = chips.first();
    if (!proto.length) return;
    const made = ["", ...categories].map((cat, i) => {
      const chip = proto.clone();
      unText(chip);
      chip.attr("data-wb-filter-chip", cat).attr("aria-pressed", i === 0 ? "true" : "false").text(cat || language.t(JEWELLERY_WORDS.all));
      chip.toggleClass("on", i === 0);
      return $.html(chip);
    });
    proto.before(made.join(""));
    chips.remove();
  });
}

const unique = (values: string[]) => [...new Set(values.filter(Boolean))];
const limitOf = (list: Node) => Number(list.attr("data-wb-jw-limit")) || Infinity;

function fillCollectionCard(card: Node, c: JewelleryCollection, filtered: boolean, language: ContentLanguage): void {
  setText(card, "data-wb-jw-c-name", c.name);
  setText(card, "data-wb-jw-c-category", c.category);
  setText(card, "data-wb-jw-c-desc", c.description);
  setImage(card, "data-wb-jw-c-image", c.cover.url, `${c.name} ${language.t(JEWELLERY_WORDS.collection)}`);
  setHref(card, "data-wb-jw-c-link", collectionPath(c));
  if (filtered) card.attr("data-wb-filter-item", c.category);
}

/** Collections and designs are already in the page's language (translateCollection / translateProject). */
export function fillCollectionLists(
  $: $T,
  collections: JewelleryCollection[],
  current?: JewelleryCollection,
  language: ContentLanguage = WRITTEN_LANGUAGE,
): void {
  const shown = collections.filter((c) => c.visible);
  $("[data-wb-jw-collections]").each((_, el) => {
    const list = $(el);
    const entries = (list.attr("data-wb-jw-collections") === "others" ? shown.filter((c) => c.id !== current?.id) : shown).slice(0, limitOf(list));
    const filtered = Boolean(list.attr("data-wb-filter"));
    repeat($, list, "data-wb-jw-c", entries, (card, c) => fillCollectionCard(card, c, filtered, language));
    fillChips($, list, unique(entries.map((c) => c.category)), language);
  });
}

function fillProjectCard(card: Node, p: JewelleryProject, shop: ShopLink | undefined, filtered: boolean, language: ContentLanguage): void {
  setText(card, "data-wb-jw-p-title", p.title);
  setText(card, "data-wb-jw-p-category", p.category);
  setText(card, "data-wb-jw-p-catdate", [p.category, shortDate(p.date, language)].filter(Boolean).join(" · "));
  setText(card, "data-wb-jw-p-materials", p.materials);
  setText(card, "data-wb-jw-p-caption", [p.title, p.category].filter(Boolean).join(" · "));
  setImage(card, "data-wb-jw-p-image", p.images[0]?.url ?? "", p.title);
  setHref(card, "data-wb-jw-p-link", projectPath(p));
  const pill = card.find("[data-wb-jw-p-shop]");
  const inShop = language.t(JEWELLERY_WORDS.inShop);
  if (shop) pill.text(shop.price === null ? inShop : `${inShop} · ${inr(shop.price)}`);
  else pill.remove();
  if (filtered) card.attr("data-wb-filter-item", p.category);
}

/** Designs a list shows, in its order. */
function projectsFor(mode: string, shown: JewelleryProject[], current?: JewelleryCollection): JewelleryProject[] {
  if (mode === "featured") return shown.filter((p) => p.featured);
  if (mode === "latest") return [...shown].sort((a, b) => b.date.localeCompare(a.date));
  if (mode === "collection") return (current?.designs ?? []).map((id) => shown.find((p) => p.id === id)).filter((p): p is JewelleryProject => Boolean(p));
  return shown;
}

export function fillProjectLists(
  $: $T,
  projects: JewelleryProject[],
  shop: Map<string, ShopLink>,
  current?: JewelleryCollection,
  language: ContentLanguage = WRITTEN_LANGUAGE,
): void {
  const shown = projects.filter((p) => p.visible);
  $("[data-wb-jw-projects]").each((_, el) => {
    const list = $(el);
    const entries = projectsFor(list.attr("data-wb-jw-projects") ?? "all", shown, current).slice(0, limitOf(list));
    const filtered = Boolean(list.attr("data-wb-filter"));
    repeat($, list, "data-wb-jw-p", entries, (card, p) => fillProjectCard(card, p, shop.get(p.productId), filtered, language));
    fillChips($, list, unique(entries.map((p) => p.category)), language);
    list.find("[data-wb-jw-empty]").each((_, e) => {
      if (entries.length) $(e).attr("hidden", "");
      else $(e).removeAttr("hidden");
    });
  });
}
