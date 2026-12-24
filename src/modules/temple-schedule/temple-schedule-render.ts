/**
 * Fills a website's temple schedule into its own (imported) design before the live page is rendered.
 *
 * Marks in the design: `data-wb-schedule-darshan` (its text becomes the darshan hours), and a
 * `data-wb-schedule` block holding `data-wb-schedule-title`, `data-wb-schedule-note` and `data-wb-schedule-rows`
 * (the table body). The first row inside the rows element is the row design: it is copied once per schedule line,
 * with `data-wb-schedule-time` and `data-wb-schedule-name` filled. Blocks without the marks are left untouched.
 */
import * as cheerio from "cheerio";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { fillTempleFestivals, fillTempleProgrammes } from "./temple-content-render.js";
import type { TempleFestival, TempleProgramme } from "./temple-content.types.js";
import type { TempleSchedule } from "./temple-schedule.types.js";
import { WRITTEN_LANGUAGE, type TempleLanguage } from "./temple-translation.js";

const MARK = "data-wb-schedule";

export function fillTempleSchedule(html: string, schedule: TempleSchedule, language: TempleLanguage = WRITTEN_LANGUAGE): string {
  if (!html.includes(MARK)) return html;
  const { t } = language;
  const $ = cheerio.load(html, null, false);
  $("[data-wb-schedule-darshan]").each((_, el) => {
    $(el).text(t(schedule.darshan));
  });
  $("[data-wb-schedule]").each((_, block) => {
    const root = $(block);
    root.find("[data-wb-schedule-title]").text(t(schedule.title));
    const note = root.find("[data-wb-schedule-note]");
    note.text(t(schedule.note));
    if (schedule.note.trim()) note.removeAttr("hidden");
    else note.attr("hidden", "");
    root.find("[data-wb-schedule-rows]").each((_, rowsEl) => {
      const rows = $(rowsEl);
      const design = rows.children().first();
      if (!design.length) return;
      const copies = schedule.rows.map((row) => {
        const line = design.clone();
        // Copies are filled from admin, not edited as page text.
        line.find("[data-wb-text-id]").addBack("[data-wb-text-id]").removeAttr("data-wb-text-id");
        line.find("[data-wb-schedule-time]").text(row.time);
        line.find("[data-wb-schedule-name]").text(t(row.name));
        return line;
      });
      rows.empty();
      for (const line of copies) rows.append(line);
    });
  });
  return $.html();
}

type ImportedData = { html?: unknown };

/** Everything a temple website manages in admin; null parts are left as the design has them. */
export type TempleContent = {
  schedule: TempleSchedule | null;
  festivals: TempleFestival[] | null;
  programmes: TempleProgramme[] | null;
};

const MARKS = /data-wb-(?:schedule|festival|programme)/;

function fillAll(html: string, content: TempleContent, language: TempleLanguage): string {
  let out = html;
  if (content.schedule) out = fillTempleSchedule(out, content.schedule, language);
  if (content.festivals) out = fillTempleFestivals(out, content.festivals, undefined, language);
  if (content.programmes) out = fillTempleProgrammes(out, content.programmes, language);
  return out;
}

function fillImported<T extends { imported?: ImportedData | null }>(part: T, content: TempleContent, language: TempleLanguage): T {
  const html = part.imported?.html;
  if (typeof html !== "string" || !MARKS.test(html)) return part;
  return { ...part, imported: { ...part.imported, html: fillAll(html, content, language) } };
}

/**
 * The snapshot with the temple's schedule, festivals and programmes filled into every block that carries the marks,
 * in the page's language (`language.t` gives the site's translations; see temple-translation.ts).
 */
export function applyTempleContent<S extends PublishSnapshot>(
  snapshot: S,
  content: TempleContent,
  language: TempleLanguage = WRITTEN_LANGUAGE,
): S {
  if (!content.schedule && !content.festivals && !content.programmes) return snapshot;
  return {
    ...snapshot,
    header: snapshot.header ? fillImported(snapshot.header as { imported?: ImportedData | null }, content, language) : snapshot.header,
    footer: snapshot.footer ? fillImported(snapshot.footer as { imported?: ImportedData | null }, content, language) : snapshot.footer,
    pages: snapshot.pages.map((page) => ({
      ...page,
      sections: page.sections.map((section) => {
        const data = section.data as ImportedData | undefined;
        if (section.type !== "imported_html" || typeof data?.html !== "string" || !MARKS.test(data.html)) return section;
        return { ...section, data: { ...data, html: fillAll(data.html, content, language) } } as typeof section;
      }),
    })),
  } as S;
}
