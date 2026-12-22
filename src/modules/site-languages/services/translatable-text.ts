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
  // An imported block renders from its `html`; `texts` only lists the same words for the editor.
  if (key === "texts" && typeof owner.html === "string") return true;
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

/** Translates the text between the tags of raw markup (imported HTML), leaving tags, scripts and styles alone. */
function mapHtmlText(html: string, visit: (text: string) => string): string {
  const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]*>)/i);
  return parts
    .map((part, index) => {
      // Odd parts are the tags and blocks matched by the split.
      if (index % 2 === 1 || !part.trim()) return part;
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
export function collectTranslatable(snapshot: PublishSnapshot): string[] {
  const found = new Set<string>();
  const visit = (text: string) => {
    if (found.size < MAX_TEXTS) found.add(text);
    return text;
  };
  for (const page of snapshot.pages) mapPage(page, visit);
  mapText(snapshot.header, visit);
  mapText(snapshot.footer, visit);
  return [...found];
}

/** Key of the header and footer in page choices; pages use their ids. */
export const HEADER_FOOTER_KEY = "header-footer";

export type TextGroup = { key: string; name: string; texts: string[] };

/**
 * The same strings as `collectTranslatable`, grouped by where they appear: each page, then the
 * header and footer. A string on two pages is listed under both.
 */
export function collectTranslatableGroups(snapshot: PublishSnapshot): TextGroup[] {
  const allowed = new Set(collectTranslatable(snapshot));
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
      mapText(snapshot.header, visit);
      mapText(snapshot.footer, visit);
    }),
  ];
}

/** The snapshot with every string that has a translation replaced; the rest stays in the main language. */
export function applyTranslations(snapshot: PublishSnapshot, translations: Map<string, string>): PublishSnapshot {
  if (!translations.size) return snapshot;
  const visit = (text: string) => translations.get(text) ?? text;
  return {
    ...snapshot,
    pages: snapshot.pages.map((page) => mapPage(page, visit)),
    header: mapText(snapshot.header, visit) as PublishSnapshot["header"],
    footer: mapText(snapshot.footer, visit) as PublishSnapshot["footer"],
  };
}
