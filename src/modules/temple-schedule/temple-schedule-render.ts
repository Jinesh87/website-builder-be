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
import type { TempleSchedule } from "./temple-schedule.types.js";

const MARK = "data-wb-schedule";

export function fillTempleSchedule(html: string, schedule: TempleSchedule): string {
  if (!html.includes(MARK)) return html;
  const $ = cheerio.load(html, null, false);
  $("[data-wb-schedule-darshan]").each((_, el) => {
    $(el).text(schedule.darshan);
  });
  $("[data-wb-schedule]").each((_, block) => {
    const root = $(block);
    root.find("[data-wb-schedule-title]").text(schedule.title);
    const note = root.find("[data-wb-schedule-note]");
    note.text(schedule.note);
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
        line.find("[data-wb-schedule-name]").text(row.name);
        return line;
      });
      rows.empty();
      for (const line of copies) rows.append(line);
    });
  });
  return $.html();
}

type ImportedData = { html?: unknown };

function fillImported<T extends { imported?: ImportedData | null }>(part: T, schedule: TempleSchedule): T {
  const html = part.imported?.html;
  if (typeof html !== "string" || !html.includes(MARK)) return part;
  return { ...part, imported: { ...part.imported, html: fillTempleSchedule(html, schedule) } };
}

/** The snapshot with the schedule filled into the header and every imported block that carries the marks. */
export function applyTempleSchedule<S extends PublishSnapshot>(snapshot: S, schedule: TempleSchedule | null): S {
  if (!schedule) return snapshot;
  return {
    ...snapshot,
    header: snapshot.header ? fillImported(snapshot.header as { imported?: ImportedData | null }, schedule) : snapshot.header,
    footer: snapshot.footer ? fillImported(snapshot.footer as { imported?: ImportedData | null }, schedule) : snapshot.footer,
    pages: snapshot.pages.map((page) => ({
      ...page,
      sections: page.sections.map((section) => {
        const data = section.data as ImportedData | undefined;
        if (section.type !== "imported_html" || typeof data?.html !== "string" || !data.html.includes(MARK)) return section;
        return { ...section, data: { ...data, html: fillTempleSchedule(data.html, schedule) } } as typeof section;
      }),
    })),
  } as S;
}
