/**
 * Fills the admin's courses and workshops into an institute design's lists before the live page is rendered.
 *
 * Courses — `data-wb-courses` holds `data-wb-course-card` cards (the first is the design, copied per course;
 * `data-wb-courses="featured"` shows the featured ones). Card marks: `-name`, `-summary`, `-duration`,
 * `-eligibility`, `-fee`, `-image` (img), `-link` (href /course-<id>), `-enquire` (href /enquire?course=…).
 * `data-wb-course-links` lists `data-wb-course-link-item` entries (footer); `select[data-wb-course-options]`
 * gets one option per course in place of its `data-wb-course-option` options.
 *
 * Workshops — `data-wb-workshops` holds `data-wb-workshop-card` rows (upcoming only; `data-wb-workshops-limit`
 * caps them): `-day`, `-month`, `-name`, `-meta` ("10:00 am · 3 hours · ₹600"), `-link`. `data-wb-workshops-empty`
 * shows when none is coming up.
 */
import * as cheerio from "cheerio";
import type { InstituteCourse, InstituteWorkshop } from "./institute.types.js";

type $T = cheerio.CheerioAPI;
type Node = ReturnType<$T>;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const inr = (rupees: number) => `₹${Math.round(rupees).toLocaleString("en-IN")}`;
export const coursePath = (c: { id: string }) => `/course-${c.id}`;
export const workshopPath = (w: { id: string }) => `/workshop-${w.id}`;
/** "9 Jan 2027". */
export function longDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
export function workshopMeta(w: InstituteWorkshop): string {
  return [w.time, w.duration, w.fee > 0 ? inr(w.fee) : "Free"].filter(Boolean).join(" · ");
}

/** Copies are filled from admin, not edited as page text. */
export const unText = (node: Node) => node.find("[data-wb-text-id]").addBack("[data-wb-text-id]").removeAttr("data-wb-text-id");

export function setText(root: Node, mark: string, value: string): void {
  root.find(`[${mark}]`).addBack(`[${mark}]`).text(value);
}
export function setImage(root: Node, mark: string, url: string, alt: string): void {
  if (!url) return;
  root.find(`img[${mark}]`).addBack(`img[${mark}]`).attr("src", url).attr("alt", alt).removeAttr("srcset");
}

/** Replaces the marked items of a list with one copy of the first per entry, where the first one stood. */
function repeat<T>($: $T, list: Node, itemMark: string, entries: T[], fill: (card: Node, entry: T) => void): void {
  const items = list.children(`[${itemMark}]`);
  const design = items.first();
  if (!design.length) return;
  const copies = entries.map((entry) => {
    const card = design.clone();
    unText(card);
    fill(card, entry);
    return $.html(card);
  });
  design.before(copies.join(""));
  items.remove();
}

function fillCourseCard(card: Node, c: InstituteCourse): void {
  setText(card, "data-wb-course-name", c.name);
  setText(card, "data-wb-course-summary", c.summary);
  setText(card, "data-wb-course-duration", c.duration);
  setText(card, "data-wb-course-eligibility", c.eligibility);
  setText(card, "data-wb-course-fee", inr(c.fullFee));
  setImage(card, "data-wb-course-image", c.image.url, c.name);
  card.find("[data-wb-course-link]").addBack("[data-wb-course-link]").attr("href", coursePath(c));
  card.find("[data-wb-course-enquire]").attr("href", `/enquire?course=${encodeURIComponent(c.name)}`);
}

export function fillCourseLists($: $T, courses: InstituteCourse[], current?: InstituteCourse): void {
  $("[data-wb-courses]").each((_, el) => {
    const list = $(el);
    const featured = courses.filter((c) => c.featured);
    const shown = list.attr("data-wb-courses") === "featured" ? (featured.length ? featured : courses.slice(0, 4)) : courses;
    repeat($, list, "data-wb-course-card", shown, fillCourseCard);
  });
  $("[data-wb-course-links]").each((_, el) => {
    repeat($, $(el), "data-wb-course-link-item", courses, (item, c) => {
      item.find("a").addBack("a").attr("href", coursePath(c)).text(c.name);
    });
  });
  $("select[data-wb-course-options]").each((_, el) => {
    const select = $(el);
    const old = select.children("option[data-wb-course-option]");
    const options = courses.map((c) => {
      const name = c.name.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);
      return `<option data-wb-course-option=""${current?.id === c.id ? " selected" : ""}>${name}</option>`;
    });
    if (old.length) old.first().before(options.join(""));
    else select.append(options.join(""));
    old.remove();
    if (current) select.children("option:not([data-wb-course-option])").removeAttr("selected");
  });
}

export function fillWorkshopLists($: $T, upcoming: InstituteWorkshop[]): void {
  $("[data-wb-workshops]").each((_, el) => {
    const list = $(el);
    const limit = Number(list.attr("data-wb-workshops-limit")) || upcoming.length;
    repeat($, list, "data-wb-workshop-card", upcoming.slice(0, limit), (card, w) => {
      const [y, m, d] = w.date.split("-").map(Number) as [number, number, number];
      setText(card, "data-wb-workshop-day", String(d));
      setText(card, "data-wb-workshop-month", `${MONTHS[m - 1]} ${y}`);
      setText(card, "data-wb-workshop-name", w.name);
      setText(card, "data-wb-workshop-meta", workshopMeta(w));
      card.find("[data-wb-workshop-link]").addBack("[data-wb-workshop-link]").attr("href", workshopPath(w));
    });
    const empty = list.find("[data-wb-workshops-empty]");
    if (upcoming.length) empty.attr("hidden", "");
    else empty.removeAttr("hidden");
  });
}
