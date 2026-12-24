/**
 * Temple Connect About page, as the Kokkarani requirement sheet asks (section 4):
 * - 4.5 "Our history" (pictures beside slowly upward-moving text) right after the page title.
 * - 4.7 no "Temple customs" list and no daily pooja timings box on the site: they move to their own section, saved
 *   hidden, so the owner can show them again from the editor (temple-connect.customs.ts).
 * - 4.6 four people in Temple administration, each card with a square photo above the name (temple-connect.admin-photos.ts).
 * Used by the template seed and, once, by the upgrade of copies and of websites made from the template, so it only
 * touches blocks that still have the template's own structure and leaves text the owner wrote alone.
 */
import { randomUUID } from "node:crypto";
import type { TemplateSection } from "../../../modules/websites/types/template.types.js";
import { CUSTOMS_TITLE, withHiddenCustoms } from "./temple-connect.customs.js";
import { withAdminPhotos, withSquarePhotos } from "./temple-connect.admin-photos.js";
import { hasHistoryBlock, historyBlock, isOldHistoryBlock } from "./temple-connect.history.js";

type Section = { id?: string; type?: string; data?: unknown };
type Text = { id: string; label?: string; value: string };
type Html = { html?: string; texts?: Text[] };

const htmlOf = (s: Section) => ((s.data ?? {}) as Html).html ?? "";

/** Plain text of each data-wb-text-id element, keyed by id (elements holding markup are skipped). */
function plainTexts(html: string): Map<string, { tag: string; value: string }> {
  const found = new Map<string, { tag: string; value: string }>();
  for (const m of html.matchAll(/<(\w+)[^>]*data-wb-text-id="(t\d+)"[^>]*>([^<]*)</g)) {
    found.set(m[2]!, { tag: m[1]!, value: m[3]!.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">") });
  }
  return found;
}

/**
 * New HTML plus the editor's text list kept in step: the editor writes that list back into the HTML on every edit,
 * so texts of removed elements go, and texts this upgrade added or changed take the new words.
 */
function withHtml<T extends Section>(s: T, html: string): T {
  const data = (s.data ?? {}) as Html;
  const before = plainTexts(data.html ?? "");
  const after = plainTexts(html);
  const ids = new Set([...html.matchAll(/data-wb-text-id="(t\d+)"/g)].map((m) => m[1]!));
  const texts = (data.texts ?? []).filter((t) => ids.has(t.id));
  for (const [id, { tag, value }] of after) {
    if (before.get(id)?.value === value) continue;
    const at = texts.findIndex((t) => t.id === id);
    if (at >= 0) texts[at] = { ...texts[at]!, value };
    else texts.push({ id, label: /^h\d$/.test(tag) ? "Subheading" : "Paragraph", value });
  }
  return { ...s, data: { ...data, html, texts } };
}

const CUSTOMS = /\s*<h3[^>]*data-wb-text-id="t6"[^>]*>[\s\S]*?<\/h3>\s*<ul>[\s\S]*?<\/ul>/;
const TIMINGS = /\s*<aside>\s*<div class="card"[^>]*data-wb-schedule=""[\s\S]*?<\/aside>/;
const TWO_COLUMNS = /<div class="wrap two">(\s*)<div>/;

/** Heritage block: drop the customs list and the timings box; the text then reads in one comfortable column. */
export function trimHeritage(html: string): string {
  if (!html.includes('class="wrap two"') || !(CUSTOMS.test(html) || TIMINGS.test(html))) return html;
  return html.replace(CUSTOMS, "").replace(TIMINGS, "").replace(TWO_COLUMNS, '<div class="wrap">$1<div style="max-width:860px">');
}

const CARD = (n: number, title: string) =>
  `\n  <div class="card"><h3 data-wb-text-id="t${n}">${title}</h3><p class="note" style="margin:0" data-wb-text-id="t${n + 1}">Name — to be added</p></div>`;
const OLD_TRUST =
  /<h3 data-wb-text-id="t5">Temple trust \/ committee<\/h3><p class="note" style="margin:0" data-wb-text-id="t6">President, secretary and treasurer — to be added<\/p>/;

/** Administration block: four cards. The untouched sample "trust" card becomes President + a new Secretary card. */
export function fourAdministrators(html: string): string {
  if (!html.includes('class="pill3"') || (html.match(/<div class="card">/g) ?? []).length !== 3) return html;
  const renamed = OLD_TRUST.test(html);
  const next = html
    .replace(OLD_TRUST, '<h3 data-wb-text-id="t5">President</h3><p class="note" style="margin:0" data-wb-text-id="t6">Name — to be added</p>')
    .replace('<div class="pill3" style="margin-top:20px">', '<div class="pill3" style="margin-top:20px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">');
  const lastCard = next.lastIndexOf("</div>\n </div>");
  if (lastCard < 0) return html;
  const cut = lastCard + "</div>".length;
  return next.slice(0, cut) + CARD(7, renamed ? "Secretary" : "Committee member") + next.slice(cut);
}

/** The About sections with every change above, or null when there is nothing to change. */
export function upgradeAboutSections<T extends Section>(sections: T[], assets: string): T[] | null {
  if (sections.length === 0) return null;
  let changed = false;
  const next = sections.map((s) => {
    // The first history design (text box scrolling by itself) becomes the picture-beside-text rows.
    if (isOldHistoryBlock(s)) {
      changed = true;
      return { ...historyBlock(assets), ...(s.id ? { id: s.id } : {}) } as unknown as T;
    }
    // The hidden customs section keeps its list and timings box (they are only off the site).
    if ((s.data as { title?: string } | undefined)?.title === CUSTOMS_TITLE) return s;
    const html = htmlOf(s);
    const updated = fourAdministrators(trimHeritage(html));
    const text = updated === html ? s : withHtml(s, updated);
    const photos = withAdminPhotos(text, assets) ?? withSquarePhotos(text);
    if (text === s && !photos) return s;
    changed = true;
    return photos ?? text;
  });
  if (!hasHistoryBlock(next)) {
    // Saved pages need an id on every section (the template seed numbers its own).
    const block = sections.some((s) => s.id) ? { ...historyBlock(assets), id: randomUUID() } : historyBlock(assets);
    next.splice(1, 0, block as unknown as T);
    changed = true;
  }
  const customs = withHiddenCustoms(next);
  if (customs) return customs;
  return changed ? next : null;
}

/** The template's own About page. */
export const templeAbout = (blocks: TemplateSection[], assets: string): TemplateSection[] =>
  upgradeAboutSections(blocks, assets) ?? blocks;
