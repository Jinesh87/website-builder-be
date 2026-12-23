/**
 * Fills the festival calendar and community programmes into a Temple Connect design.
 *
 * Festivals — `data-wb-festivals` holds the list; its first `data-wb-festival` card is the design, copied per
 * upcoming festival with `data-wb-festival-day`, `-month`, `-name`, `-desc` and `-button` filled. Each card gets
 * `data-wb-festival-date` so the page script can drop it once the day has passed (pages are cached).
 * `data-wb-festival-next` is the "Next festival" countdown: `-name`, `-desc`, `-days`, `-when`; it also carries the
 * upcoming list as JSON (`data-wb-festival-upcoming`) so the page script recounts the days every visit.
 *
 * Programmes — `data-wb-programmes` holds the cards; its first `data-wb-programme` is the design, copied per
 * programme with `-title`, `-desc`, `-bar` (width = done / target) and `-figure` ("3,200 of 4,000 meals this month").
 */
import * as cheerio from "cheerio";
import { indiaToday, upcomingFestivals, type TempleFestival, type TempleProgramme } from "./temple-content.types.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parts(date: string) {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return { y, m, d, weekday: WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]! };
}

export function daysBetween(from: string, to: string): number {
  const a = parts(from), b = parts(to);
  return Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86_400_000);
}

/** "days to go · Saturday, 26 December" (or "Today · …"). */
export function whenLine(date: string, today: string): string {
  const days = daysBetween(today, date);
  const p = parts(date);
  const lead = days === 0 ? "Today" : days === 1 ? "day to go" : "days to go";
  return `${lead} · ${p.weekday}, ${p.d} ${MONTHS_LONG[p.m - 1]}`;
}

const unText = (node: ReturnType<cheerio.CheerioAPI>) => node.find("[data-wb-text-id]").addBack("[data-wb-text-id]").removeAttr("data-wb-text-id");

/**
 * The festival's optional photo (above its name) and sponsor line (under its description). Styled inline, so
 * every copy of the design shows them without design changes.
 */
function addPhotoAndSponsors($: cheerio.CheerioAPI, card: ReturnType<cheerio.CheerioAPI>, f: TempleFestival): void {
  card.find("[data-wb-festival-photo], [data-wb-festival-sponsors]").remove();
  const name = card.find("[data-wb-festival-name]").first();
  if (!name.length) return;
  if (f.image) {
    const photo = $("<img>")
      .attr({ "data-wb-festival-photo": "", src: f.image, alt: f.name, loading: "lazy" })
      .attr("style", "display:block;width:100%;max-width:520px;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin:0 0 12px");
    name.before(photo);
  }
  const sponsors = (f.sponsors ?? []).filter((s) => s.trim());
  if (sponsors.length) {
    const line = $("<p>").attr({ "data-wb-festival-sponsors": "", style: "margin:10px 0 0;font-size:.92em;line-height:1.5" });
    line.append($("<b>").text(sponsors.length === 1 ? "Sponsor: " : "Sponsors: ")).append($("<span>").text(sponsors.join(" · ")));
    const desc = card.find("[data-wb-festival-desc]").first();
    (desc.length ? desc : name).after(line);
  }
}

export function fillTempleFestivals(html: string, festivals: TempleFestival[], today = indiaToday()): string {
  if (!html.includes("data-wb-festival")) return html;
  const $ = cheerio.load(html, null, false);
  const upcoming = upcomingFestivals(festivals, today);
  $("[data-wb-festivals]").each((_, listEl) => {
    const list = $(listEl);
    const design = list.children("[data-wb-festival]").first();
    if (!design.length) return;
    const cards = upcoming.map((f) => {
      const card = design.clone();
      unText(card);
      const p = parts(f.date);
      card.attr("data-wb-festival-date", f.date);
      card.find("[data-wb-festival-day]").text(String(p.d));
      card.find("[data-wb-festival-month]").text(`${MONTHS[p.m - 1]} ${p.y}`);
      card.find("[data-wb-festival-name]").text(f.name);
      card.find("[data-wb-festival-desc]").text(f.description);
      const button = card.find("[data-wb-festival-button]").text(f.button);
      if (!f.button.trim()) button.attr("hidden", "");
      addPhotoAndSponsors($, card, f);
      return card;
    });
    list.children("[data-wb-festival]").remove();
    list.prepend(cards.map((card) => $.html(card)).join(""));
  });
  $("[data-wb-festival-next]").each((_, el) => {
    const box = $(el);
    const next = upcoming[0];
    box.attr("data-wb-festival-upcoming", JSON.stringify(upcoming.map((f) => ({ d: f.date, n: f.name, t: f.description }))));
    if (!next) {
      box.attr("hidden", "");
      return;
    }
    box.removeAttr("hidden");
    box.find("[data-wb-festival-name]").text(next.name);
    box.find("[data-wb-festival-desc]").text(next.description);
    box.find("[data-wb-festival-days]").text(String(daysBetween(today, next.date)));
    box.find("[data-wb-festival-when]").text(whenLine(next.date, today));
  });
  return $.html();
}

/** "3,200 of 4,000 meals this month"; linked programmes counted in rupees read "₹62,500 of ₹1,00,000 raised". */
export function programmeFigure(p: TempleProgramme & { money?: boolean }): string {
  const n = (v: number) => `${p.money ? "₹" : ""}${v.toLocaleString("en-IN")}`;
  return `${n(p.done)} of ${n(p.target)}${p.unit.trim() ? ` ${p.unit.trim()}` : ""}`;
}

export function fillTempleProgrammes(html: string, programmes: TempleProgramme[]): string {
  if (!html.includes("data-wb-programme")) return html;
  const $ = cheerio.load(html, null, false);
  $("[data-wb-programmes]").each((_, listEl) => {
    const list = $(listEl);
    const design = list.children("[data-wb-programme]").first();
    if (!design.length) return;
    const cards = programmes.map((p) => {
      const card = design.clone();
      unText(card);
      card.find("[data-wb-programme-title]").text(p.title);
      card.find("[data-wb-programme-desc]").text(p.description);
      const pct = p.target > 0 ? Math.min(100, Math.round((p.done / p.target) * 100)) : 0;
      card.find("[data-wb-programme-bar]").attr("style", `width:${pct}%`);
      card.find("[data-wb-programme-figure]").text(programmeFigure(p));
      return card;
    });
    list.children("[data-wb-programme]").remove();
    list.prepend(cards.map((card) => $.html(card)).join(""));
  });
  return $.html();
}
