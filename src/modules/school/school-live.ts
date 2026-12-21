/** Live pages of a school website: seats, fees, downloads and news come from admin into the design's marked spots. */
import * as cheerio from "cheerio";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { seatsTaken } from "./school-records.js";
import { payable, readSchoolContent, type SchoolContent } from "./school.types.js";

const MARKS = /data-wb-school-(?:classes|fees|downloads|news|prospectus|portal)|data-wb-booking-pick/;
type $ = cheerio.CheerioAPI;

function newsDate(date: string): string {
  const at = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(at.getTime()) ? "" : at.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function fillClasses($: $, content: SchoolContent, taken: Map<string, number>) {
  $("[data-wb-school-classes] tbody tr").each((_, el) => {
    const row = $(el);
    const item = content.classes.find((c) => c.name === row.find("td").first().text().trim());
    if (!item) return;
    const left = Math.max(0, item.seats - (taken.get(item.name) ?? 0));
    const [word, colour] = left === 0 ? ["Full", "#b91c1c"] : left <= 3 ? ["Few seats left", "#b45309"] : ["Open", "#1e8449"];
    row.find('[data-wb-school-seats="offered"]').text(String(item.seats));
    row.find('[data-wb-school-seats="left"]').text(left ? `${left} available` : "Full");
    row.find('[data-wb-school-seats="status"] .pill').text(word).attr("style", `background: color-mix(in srgb, ${colour} 14%, transparent); color: ${colour}`);
  });
}

const rupees = (amount: number) => (amount ? `₹${amount.toLocaleString("en-IN")}` : "–");

function fillFees($: $, content: SchoolContent) {
  // Nothing to pay when applying: no payment form after the application.
  if (!content.classes.some((c) => payable(c).application)) $('[data-wb-booking-pick="application-fee"]').remove();
  $("[data-wb-school-fee]").each((_, el) => {
    const cell = $(el);
    const item = content.classes.find((c) => c.name === cell.closest("tr").find("td").first().text().trim());
    if (!item) return;
    const amounts: Record<string, number> = { application: item.applicationFee, registration: item.registrationFee, admission: item.admissionFee, total: payable(item).admission };
    cell.text(rupees(amounts[cell.attr("data-wb-school-fee")!] ?? 0));
  });
}

function fillDownloads($: $, content: SchoolContent) {
  $("[data-wb-school-downloads]").each((_, el) => {
    const list = $(el);
    const sample = list.children().first().clone();
    if (!sample.length) return;
    list.empty();
    for (const doc of content.downloads) {
      const row = sample.clone();
      row.find('[data-wb-school-doc="title"]').text(doc.title);
      row.find('[data-wb-school-doc="category"]').text(doc.category);
      row.find('[data-wb-school-doc="size"]').text(doc.url ? doc.size : "");
      if (doc.url) row.find('[data-wb-school-doc="link"]').text("Download").attr({ href: doc.url, target: "_blank", rel: "noopener" });
      list.append(row);
    }
  });
  const prospectus = content.downloads.find((doc) => doc.url && /prospectus/i.test(doc.title));
  if (prospectus) $("[data-wb-school-prospectus]").text("Download prospectus (PDF)").attr({ href: prospectus.url, target: "_blank", rel: "noopener" });
}

/** data-wb-school-news="3" shows the three newest with a link; data-wb-school-news="" the whole text of every item. */
function fillNews($: $, content: SchoolContent) {
  $("[data-wb-school-news]").each((_, el) => {
    const list = $(el);
    const max = Number(list.attr("data-wb-school-news")) || 0;
    const sample = list.children().first().clone();
    if (!sample.length) return;
    list.empty();
    content.news.slice(0, max || undefined).forEach((item, index) => {
      const card = sample.clone();
      if (item.image.url) card.find("img").first().attr({ src: item.image.url, alt: item.title });
      else card.find("img").first().remove();
      card.find('[data-wb-school-item="category"]').text(item.category);
      card.find('[data-wb-school-item="date"]').text(newsDate(item.date));
      card.find('[data-wb-school-item="title"]').text(item.title);
      const words = card.find('[data-wb-school-item="text"]');
      const more = card.find("a.more");
      if (max) {
        words.text(item.text.length > 160 ? `${item.text.slice(0, 157).trimEnd()}…` : item.text);
        more.attr("href", `${(more.attr("href") ?? "/news-events").split("#")[0]}#news-${index + 1}`);
      } else {
        words.text(item.text).attr("style", "white-space: pre-line");
        more.remove();
        card.attr("id", `news-${index + 1}`);
      }
      list.append(card);
    });
  });
}

export function fillSchoolHtml(html: string, content: SchoolContent, taken: Map<string, number>): string {
  const $ = cheerio.load(html, null, false);
  fillClasses($, content, taken);
  fillFees($, content);
  fillDownloads($, content);
  fillNews($, content);
  // The design's sample family is for the editor only.
  $("[data-wb-school-portal]").text("Loading your portal…");
  return $.html();
}

/** The snapshot with this page's school content filled in; every other website gets it back unchanged. */
export async function applySchoolContent<S extends PublishSnapshot>(websiteId: string, snapshot: S, slug: string, stored: unknown): Promise<S> {
  const content = readSchoolContent(stored);
  const page = content && snapshot.pages.find((p) => p.slug === slug);
  if (!page || !MARKS.test(JSON.stringify(page.sections))) return snapshot;
  const taken = await seatsTaken(websiteId);
  const sections = page.sections.map((section) => {
    const data = section.data as { html?: unknown };
    if (section.type !== "imported_html" || typeof data?.html !== "string" || !MARKS.test(data.html)) return section;
    return { ...section, data: { ...data, html: fillSchoolHtml(data.html, content, taken) } } as typeof section;
  });
  return { ...snapshot, pages: snapshot.pages.map((p) => (p === page ? { ...p, sections } : p)) } as S;
}
