/**
 * Fashion Institute sites made before Courses / Workshops existed: adds the course and workshop marks to their
 * existing page HTML (same design, so the same spots), keeping whatever the owner edited on those pages.
 */
import * as cheerio from "cheerio";

type $T = cheerio.CheerioAPI;
const COURSE_NAMES = ["Fashion Designing", "Tailoring", "Bridal Wear Designing", "Blouse & Churidar Stitching"];

function courseCards($: $T, featured: boolean): void {
  if ($("[data-wb-courses]").length) return;
  const grid = $("article.card").has("a[href^='/course-']").first().parent();
  if (!grid.length) return;
  grid.attr("data-wb-courses", featured ? "featured" : "");
  grid.children("article.card").each((_, el) => {
    const card = $(el).attr("data-wb-course-card", "");
    card.find("a[href^='/course-']").attr("data-wb-course-link", "");
    card.find("a[href='/enquire']").attr("data-wb-course-enquire", "");
    card.find(".media img").attr("data-wb-course-image", "");
    card.find("h3").attr("data-wb-course-name", "");
    card.find(".body > p").first().attr("data-wb-course-summary", "");
    const [dur, elig] = card.find(".meta > span").toArray();
    for (const [span, mark] of [[dur, "duration"], [elig, "eligibility"]] as const) {
      if (!span) continue;
      const text = $(span).contents().filter((_, n) => n.type === "text").last();
      const label = text.text().match(/^\s*(Duration:\s*)?/)![0];
      text.replaceWith(`${label}<span data-wb-course-${mark}="">${text.text().slice(label.length).trim()}</span>`);
    }
  });
}

function workshopRows($: $T, limit: number): void {
  if ($("[data-wb-workshops]").length) return;
  const rows = $(".ev");
  if (!rows.length) return;
  rows.each((_, el) => {
    const row = $(el).attr("data-wb-workshop-card", "");
    const day = row.find(".d").contents().filter((_, n) => n.type === "text").first();
    day.replaceWith(`<span data-wb-workshop-day="">${day.text().trim()}</span>`);
    row.find(".d small").attr("data-wb-workshop-month", "");
    row.find("h3").attr("data-wb-workshop-name", "");
    row.find("span.muted").attr("data-wb-workshop-meta", "");
    row.find("a.btn").attr("data-wb-workshop-link", "");
  });
  rows.wrapAll(`<div data-wb-workshops=""${limit ? ` data-wb-workshops-limit="${limit}"` : ""}></div>`);
  $("[data-wb-workshops]").append('<p class="muted" data-wb-workshops-empty="" hidden="">New workshops are announced here soon. Follow us on Instagram for dates.</p>');
}

function courseSelects($: $T): void {
  $("select[name=course]").each((_, el) => {
    $(el).attr("data-wb-course-options", "");
    $(el).children("option").each((_, o) => {
      if (COURSE_NAMES.includes($(o).text().trim())) $(o).attr("data-wb-course-option", "").removeAttr("selected");
    });
  });
}

/** One imported page block of the page at `slug`; `feeStep` = the new template's Apply "Step 2" block. */
export function markPageHtml(html: string, slug: string, feeStep: string): string {
  const $ = cheerio.load(html, null, false);
  courseSelects($);
  if (slug === "/") {
    courseCards($, true);
    workshopRows($, 3);
  }
  if (slug === "/courses") courseCards($, false);
  if (slug === "/workshops") workshopRows($, 0);
  // Apply: the fee step charges the chosen course's own application fee.
  if (slug === "/apply" && feeStep) $("[data-wb-form-step='fee']").has("[data-wb-booking-group='Admissions']").replaceWith(feeStep);
  return $.html();
}

export function markFooterHtml(html: string): string {
  const $ = cheerio.load(html, null, false);
  const list = $("footer h4").filter((_, h) => $(h).text().trim() === "Courses").next("ul");
  if (!list.is("[data-wb-course-links]")) list.attr("data-wb-course-links", "").children("li").attr("data-wb-course-link-item", "");
  return $.html();
}

/** The `[data-wb-form-step=fee]` block of the template's current Apply page. */
export function feeStepFrom(applyHtml: string): string {
  const $ = cheerio.load(applyHtml, null, false);
  const step = $("[data-wb-form-step='fee']").first();
  return step.length ? $.html(step) : "";
}
