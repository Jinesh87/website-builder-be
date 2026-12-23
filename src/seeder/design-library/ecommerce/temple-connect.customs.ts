/**
 * Temple Connect About page: "Temple customs" and the "Daily pooja schedule" box (sheet 4.7 "remove both sections").
 * They are kept as their own section, saved hidden, so they are off the website but the owner can bring them back
 * with Show in the editor. Built from the template's own heritage design (temple-connect.design.ts), same scope
 * and styles, so it looks as it used to; the schedule box still fills from the temple's pooja timings.
 */
import { randomUUID } from "node:crypto";
import { TEMPLE_DESIGN } from "./temple-connect.design.js";

type Section = { id?: string; hidden?: boolean; data?: unknown };
type Data = { title?: string; html?: string; css?: string; scope?: string };

export const CUSTOMS_TITLE = "Temple customs & pooja timings";
const ORIGINAL = TEMPLE_DESIGN.blocks.about.find((s) => String((s.data as Data).html).includes('class="wrap two"'))!;
const SOURCE = (ORIGINAL.data as Data).html!;

const piece = (re: RegExp) => SOURCE.match(re)?.[0].trim() ?? "";
const CUSTOMS = piece(/<h3[^>]*data-wb-text-id="t6"[^>]*>[\s\S]*?<\/h3>\s*<ul>[\s\S]*?<\/ul>/);
const TIMINGS = piece(/<aside>\s*<div class="card"[^>]*data-wb-schedule=""[\s\S]*?<\/aside>/);

/** Text ids t6–t9 of the old heritage block become t0–t3 of this block. */
const CUSTOMS_HTML = CUSTOMS.replace(/data-wb-text-id="t(\d+)"/g, (_m, n: string) => `data-wb-text-id="t${Number(n) - 6}"`).replace(
  /^<h3 style="margin-top:28px"/,
  "<h3",
);
const WRAP_OPEN = '<main style="margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto" data-wb-import-ancestor=""><section style="margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto" data-wb-import-ancestor=""><div class="band"><div class="wrap two">';

function texts(html: string) {
  return [...html.matchAll(/<(\w+)[^>]*data-wb-text-id="(t\d+)"[^>]*>([^<]*)</g)].map((m) => ({
    id: m[2]!,
    label: /^h\d$/.test(m[1]!) ? "Subheading" : "List item",
    value: m[3]!.replace(/&amp;/g, "&"),
  }));
}

/** The heritage block (each site has its own scope name): the band with the text column, trimmed or not yet. */
const isHeritage = (s: Section) => {
  const html = (s.data as Data | undefined)?.html ?? "";
  return !isCustoms(s) && html.includes('<div class="band">') && (html.includes('<div style="max-width:860px">') || html.includes('class="wrap two"'));
};
const isCustoms = (s: Section) => (s.data as Data | undefined)?.title === CUSTOMS_TITLE;

/** The hidden customs + timings section, styled like the heritage block `heritage` (its CSS is reused). */
export function customsBlock(heritage: Section, withId: boolean): Section & { type: string } {
  const css = (heritage.data as Data).css ?? (ORIGINAL.data as Data).css ?? "";
  const html = `${WRAP_OPEN}\n <div>\n  ${CUSTOMS_HTML}\n </div>\n ${TIMINGS}\n</div></div></section></main>`;
  return {
    ...(withId ? { id: randomUUID() } : {}),
    type: "imported_html",
    hidden: true,
    settings: { background: "default", hideOnMobile: false },
    data: { title: CUSTOMS_TITLE, html, css, scope: (heritage.data as Data).scope ?? (ORIGINAL.data as Data).scope, texts: texts(html), mediaSlots: [] },
  } as Section & { type: string };
}

/** The sections with the hidden customs section right after the heritage block; null when it is there already. */
export function withHiddenCustoms<T extends Section>(sections: T[]): T[] | null {
  if (!CUSTOMS || !TIMINGS || sections.some(isCustoms)) return null;
  const at = sections.findIndex(isHeritage);
  if (at < 0) return null;
  const next = [...sections];
  next.splice(at + 1, 0, customsBlock(sections[at]!, sections.some((s) => s.id)) as unknown as T);
  return next;
}
