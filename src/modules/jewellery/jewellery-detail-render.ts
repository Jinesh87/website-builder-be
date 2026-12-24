/**
 * The jewellery design's shared collection and project pages, filled with one collection / design from admin.
 *
 * Collection page (`data-wb-jw-cp` on its wrapper): `-name`, `-category`, `-desc`, `-image`, `-count` ("3 designs").
 * Project page (`data-wb-jw-pp`): `-title`, `-category`, `-desc`, `-date`, `-materials`, `-inspiration`,
 * `-process` (each with its label: an element marked `data-wb-jw-pp-row="<field>"` is removed when that field is
 * empty), `-collection` (link to the collection holding it), `-main` (first picture), `-thumbs` (row of
 * `data-wb-jw-pp-thumb` pictures, one per photo; removed with one photo), `-similar` (/custom?like=<title>),
 * `-shop` ("View in shop · ₹…", removed when not sold), `-prev` / `-next` (neighbouring designs).
 */
import type * as cheerio from "cheerio";
import { WRITTEN_LANGUAGE, type ContentLanguage } from "../../common/utils/content-language.js";
import { setImage, setText, unText } from "../institute/institute-render.js";
import { JEWELLERY_WORDS } from "./jewellery-translation.js";
import { collectionPath, inr, productPath, projectPath, shortDate, type ShopLink } from "./jewellery-render.js";
import type { JewelleryCollection, JewelleryProject } from "./jewellery.types.js";

type $T = cheerio.CheerioAPI;
type Node = ReturnType<$T>;

const inside = ($: $T, mark: string) => $(`[${mark}]`);

/** `c` is already in the page's language; `language` words the design count. */
export function fillCollectionPage($: $T, c: JewelleryCollection, projects: JewelleryProject[], language: ContentLanguage = WRITTEN_LANGUAGE): void {
  const page = inside($, "data-wb-jw-cp");
  if (!page.length) return;
  unText(page.find("[data-wb-jw-cp-name],[data-wb-jw-cp-category],[data-wb-jw-cp-desc],[data-wb-jw-cp-count]"));
  setText(page, "data-wb-jw-cp-name", c.name);
  setText(page, "data-wb-jw-cp-category", c.category);
  setText(page, "data-wb-jw-cp-desc", c.description);
  const count = c.designs.filter((id) => projects.some((p) => p.id === id && p.visible)).length;
  setText(page, "data-wb-jw-cp-count", `${count} ${language.t(count === 1 ? JEWELLERY_WORDS.design : JEWELLERY_WORDS.designs)}`);
  setImage(page, "data-wb-jw-cp-image", c.cover.url, c.name);
}

/** Filled spots are no longer page text (their text-id edits must not override the design's data). */
const FILLED = ["title", "category", "desc", "date", "materials", "inspiration", "process", "collection", "shop", "prev", "next"]
  .map((name) => `[data-wb-jw-pp-${name}]`)
  .join(",");

function field(page: Node, name: string, value: string): void {
  if (!value) page.find(`[data-wb-jw-pp-row="${name}"]`).remove();
  setText(page, `data-wb-jw-pp-${name}`, value);
}

export function fillProjectPage(
  $: $T,
  p: JewelleryProject,
  ctx: { collection?: JewelleryCollection; shop?: ShopLink; prev?: JewelleryProject; next?: JewelleryProject },
  /** `p` and the others are already in the page's language; this words the date, photos and shop link. */
  language: ContentLanguage = WRITTEN_LANGUAGE,
): void {
  const { t } = language;
  const page = inside($, "data-wb-jw-pp");
  if (!page.length) return;
  unText(page.find(FILLED));
  setText(page, "data-wb-jw-pp-title", p.title);
  field(page, "category", p.category);
  field(page, "desc", p.description);
  field(page, "date", shortDate(p.date, language));
  field(page, "materials", p.materials);
  field(page, "inspiration", p.inspiration);
  field(page, "process", p.process);

  const col = ctx.collection;
  if (!col) page.find('[data-wb-jw-pp-row="collection"]').remove();
  page.find("a[data-wb-jw-pp-collection]").attr("href", col ? collectionPath(col) : "#").text(col?.name ?? "");

  const urls = p.images.map((i) => i.url);
  setImage(page, "data-wb-jw-pp-main", urls[0] ?? "", p.title);
  page.find("[data-wb-jw-pp-thumbs]").each((_, el) => {
    const row = $(el);
    if (urls.length < 2) return void row.remove();
    const thumbs = row.find("[data-wb-jw-pp-thumb]");
    const proto = thumbs.first();
    const made = urls.map((url, i) => {
      const thumb = proto.clone();
      thumb.find("img").addBack("img").attr("src", url).attr("alt", `${p.title}, ${t(JEWELLERY_WORDS.photo)} ${i + 1}`).removeAttr("srcset");
      return $.html(thumb);
    });
    proto.before(made.join(""));
    thumbs.remove();
  });

  page.find("[data-wb-jw-pp-similar]").attr("href", `/custom?like=${encodeURIComponent(p.title)}`);
  const shop = page.find("[data-wb-jw-pp-shop]");
  if (ctx.shop) shop.attr("href", productPath(ctx.shop.slug)).text(ctx.shop.price === null ? t(JEWELLERY_WORDS.viewInShop) : `${t(JEWELLERY_WORDS.viewInShop)} · ${inr(ctx.shop.price)}`);
  else shop.remove();
  for (const [mark, other, arrow] of [["data-wb-jw-pp-prev", ctx.prev, "←"], ["data-wb-jw-pp-next", ctx.next, "→"]] as const) {
    const link = page.find(`[${mark}]`);
    if (!other) link.remove();
    else link.attr("href", projectPath(other)).text(arrow === "←" ? `← ${other.title}` : `${other.title} →`);
  }
}
