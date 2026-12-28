import { createHash } from "node:crypto";
import { isVisibleText, NON_TEXT_KEY } from "../../../common/utils/site-text.js";
import type { PublishSnapshot } from "../../websites/types/website.types.js";

/** Styles, code and editor-only values are never translated. */
const SKIP_KEY = /^(css|code|script|scope|chrome|seoKeywords)$/;
/** Longer strings are left as they are: they are code or pasted documents, not page copy. */
const MAX_TEXT_CHARS = 5000;
/** Strings per website at most, which keeps a translation run's cost bounded. */
export const MAX_TEXTS = 3000;

export function textHash(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

function skipKey(key: string, owner: Record<string, unknown>): boolean {
  if (SKIP_KEY.test(key) || NON_TEXT_KEY.test(key)) return true;
  // An imported block renders from its `html`; `texts`, `mediaSlots` and its `title` (the block's name) are for the editor.
  if ((key === "texts" || key === "mediaSlots" || key === "title") && typeof owner.html === "string") return true;
  // An editable text entry is `{ id, label, value }`: the label only names it in the editor.
  return key === "label" && typeof owner.value === "string" && typeof owner.id === "string";
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: "\u00a0" };

function decodeEntities(text: string): string {
  return text.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+\d*);/gi, (match, name: string) => {
    if (name[0] === "#") {
      const code = name[1] === "x" || name[1] === "X" ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return ENTITIES[name.toLowerCase()] ?? match;
  });
}

function encodeText(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\u00a0/g, "&nbsp;");
}

/**
 * Translates the text between the tags of raw markup (imported HTML), leaving tags, scripts and styles alone.
 * `keepMenu` leaves an imported header's menu as written: the text inside its `<nav>`, or inside its `<ul>`
 * lists when it has no `<nav>`.
 */
function mapHtmlText(html: string, visit: (text: string) => string, keepMenu = false): string {
  const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]*>)/i);
  const menuTag = !keepMenu ? null : /<nav\b/i.test(html) ? "nav" : "ul";
  const opens = menuTag && new RegExp(`^<${menuTag}\\b`, "i");
  const closes = menuTag && new RegExp(`^</${menuTag}\\s*>`, "i");
  let inMenu = 0;
  return parts
    .map((part, index) => {
      // Odd parts are the tags and blocks matched by the split.
      if (index % 2 === 1) {
        if (opens && opens.test(part)) inMenu += 1;
        else if (closes && closes.test(part)) inMenu = Math.max(0, inMenu - 1);
        return part;
      }
      if (inMenu > 0 || !part.trim()) return part;
      const text = decodeEntities(part).replace(/\s+/g, " ").trim();
      if (!translatable(text)) return part;
      const translated = visit(text);
      if (translated === text) return part;
      const lead = part.match(/^\s*/)?.[0] ?? "";
      const trail = part.match(/\s*$/)?.[0] ?? "";
      return `${lead}${encodeText(translated)}${trail}`;
    })
    .join("");
}

function translatable(value: string): boolean {
  return value.length <= MAX_TEXT_CHARS && isVisibleText(value);
}

/** Calls `visit` for every translatable string and puts back what it returns. */
function mapText(value: unknown, visit: (text: string) => string): unknown {
  if (typeof value === "string") return translatable(value) ? visit(value) : value;
  if (Array.isArray(value)) return value.map((item) => mapText(item, visit));
  if (value && typeof value === "object") {
    const owner = value as Record<string, unknown>;
    const next: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(owner)) {
      if (key === "html" && typeof child === "string") next[key] = mapHtmlText(child, visit);
      else next[key] = skipKey(key, owner) ? child : mapText(child, visit);
    }
    return next;
  }
  return value;
}

/** What a translation leaves out. */
export type TextOptions = {
  /** Translate the header's menu links; off keeps them in the written-in language. */
  translateMenu: boolean;
  /** Translate the site footer (default on); off keeps it in the written-in language (builder and imported). */
  translateFooter?: boolean;
};

const ALL_TEXT: TextOptions = { translateMenu: true, translateFooter: true };

/** The site footer's text, or the footer as written when `translateFooter` is off. */
function mapFooter(footer: PublishSnapshot["footer"], visit: (text: string) => string, options: TextOptions) {
  return (options.translateFooter !== false ? mapText(footer, visit) : footer) as PublishSnapshot["footer"];
}

/** Imported header markup with its menu left as written. */
function mapImportedHeader(value: unknown, visit: (text: string) => string): unknown {
  const imported = value as Record<string, unknown> | undefined;
  if (!imported || typeof imported.html !== "string") return mapText(value, visit);
  // The empty html keeps `texts` skipped (see skipKey); the real markup is mapped on its own.
  const rest = mapText({ ...imported, html: "" }, visit) as Record<string, unknown>;
  return { ...rest, html: mapHtmlText(imported.html, visit, true) };
}

/** The site header's text; with `translateMenu` off its menu links stay as written (builder and imported). */
function mapHeader(header: PublishSnapshot["header"], visit: (text: string) => string, options: TextOptions) {
  if (options.translateMenu || !header || typeof header !== "object") return mapText(header, visit) as PublishSnapshot["header"];
  const { menu, imported, importedHidden, ...rest } = header;
  return {
    ...(mapText(rest, visit) as object),
    menu,
    ...(imported !== undefined ? { imported: mapImportedHeader(imported, visit) } : {}),
    ...(importedHidden !== undefined ? { importedHidden: mapImportedHeader(importedHidden, visit) } : {}),
  } as PublishSnapshot["header"];
}

type SnapshotPage = PublishSnapshot["pages"][number];

function mapPage(page: SnapshotPage, visit: (text: string) => string): SnapshotPage {
  const text = (value: string | null | undefined) => (value && translatable(value) ? visit(value) : value);
  return {
    ...page,
    name: text(page.name) ?? page.name,
    seoTitle: text(page.seoTitle) ?? page.seoTitle,
    seoDescription: text(page.seoDescription) ?? page.seoDescription,
    sections: mapText(page.sections, visit) as SnapshotPage["sections"],
  };
}

/** Every distinct visitor-facing string of a published site, in page order: pages, then header and footer. */
export function collectTranslatable(snapshot: PublishSnapshot, options: TextOptions = ALL_TEXT): string[] {
  const found = new Set<string>();
  const visit = (text: string) => {
    if (found.size < MAX_TEXTS) found.add(text);
    return text;
  };
  for (const page of snapshot.pages) mapPage(page, visit);
  mapHeader(snapshot.header, visit, options);
  mapFooter(snapshot.footer, visit, options);
  return [...found];
}

/** Key of the header and footer in page choices; pages use their ids. */
export const HEADER_FOOTER_KEY = "header-footer";

export type TextGroup = { key: string; name: string; texts: string[] };

/**
 * The same strings as `collectTranslatable`, grouped by where they appear: each page, then the
 * header and footer. A string on two pages is listed under both.
 */
export function collectTranslatableGroups(snapshot: PublishSnapshot, options: TextOptions = ALL_TEXT): TextGroup[] {
  const allowed = new Set(collectTranslatable(snapshot, options));
  const group = (key: string, name: string, collect: (visit: (text: string) => string) => void): TextGroup => {
    const found = new Set<string>();
    collect((text) => {
      if (allowed.has(text)) found.add(text);
      return text;
    });
    return { key, name, texts: [...found] };
  };
  return [
    ...snapshot.pages.map((page) => group(page.id, page.name, (visit) => mapPage(page, visit))),
    group(HEADER_FOOTER_KEY, "Header & footer", (visit) => {
      mapHeader(snapshot.header, visit, options);
      mapFooter(snapshot.footer, visit, options);
    }),
  ];
}

/** A group of texts from outside the published page (e.g. a temple's festivals), keeping only translatable ones. */
export function textGroup(key: string, name: string, texts: string[]): TextGroup {
  return { key, name, texts: [...new Set(texts.filter(translatable))] };
}

/** The snapshot with every string that has a translation replaced; the rest stays in the main language. */
export function applyTranslations(
  snapshot: PublishSnapshot,
  translations: Map<string, string>,
  options: TextOptions = ALL_TEXT,
): PublishSnapshot {
  if (!translations.size) return snapshot;
  const visit = (text: string) => translations.get(text) ?? text;
  return {
    ...snapshot,
    pages: snapshot.pages.map((page) => mapPage(page, visit)),
    header: mapHeader(snapshot.header, visit, options),
    footer: mapFooter(snapshot.footer, visit, options),
  };
}
