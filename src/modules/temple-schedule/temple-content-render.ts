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
import { festivalAllDays, festivalDaysLine } from "./temple-festival-days.js";
import { indiaToday, upcomingFestivals, type TempleFestival, type TempleProgramme } from "./temple-content.types.js";
import {
  dayLabel,
  FESTIVAL_WORDS,
  monthLabel,
  SPONSOR_LABELS,
  WRITTEN_LANGUAGE,
  type TempleLanguage,
} from "./temple-translation.js";

function parts(date: string) {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return { y, m, d };
}

export function daysBetween(from: string, to: string): number {
  const a = parts(from), b = parts(to);
  return Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86_400_000);
}

/** "days to go · Saturday, 26 December" (or "Today · …"), in the page's language. */
export function whenLine(date: string, today: string, language: TempleLanguage = WRITTEN_LANGUAGE): string {
  const days = daysBetween(today, date);
  const lead = days === 0 ? FESTIVAL_WORDS.today : days === 1 ? FESTIVAL_WORDS.day : FESTIVAL_WORDS.days;
  return `${language.t(lead)} · ${dayLabel(date, language)}`;
}

const unText = (node: ReturnType<cheerio.CheerioAPI>) => node.find("[data-wb-text-id]").addBack("[data-wb-text-id]").removeAttr("data-wb-text-id");

/**
 * The festival's optional photo (above its name) and sponsor line (under its description). Styled inline, so
 * every copy of the design shows them without design changes.
 */
function addPhotoAndSponsors(
  $: cheerio.CheerioAPI,
  card: ReturnType<cheerio.CheerioAPI>,
  f: TempleFestival,
  language: TempleLanguage,
): void {
  card.find("[data-wb-festival-photo], [data-wb-festival-sponsors]").remove();
  const name = card.find("[data-wb-festival-name]").first();
  if (!name.length) return;
  if (f.image) {
    const photo = $("<img>")
      .attr({ "data-wb-festival-photo": "", src: f.image, alt: language.t(f.name), loading: "lazy" })
      .attr("style", "display:block;width:100%;max-width:520px;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin:0 0 12px");
    name.before(photo);
  }
  const sponsors = (f.sponsors ?? []).filter((s) => s.trim());
  if (sponsors.length) {
    const line = $("<p>").attr({ "data-wb-festival-sponsors": "", style: "margin:10px 0 0;font-size:.92em;line-height:1.5" });
    line.append($("<b>").text(`${language.t(sponsors.length === 1 ? SPONSOR_LABELS.one : SPONSOR_LABELS.many)} `)).append($("<span>").text(sponsors.join(" · ")));
    const desc = card.find("[data-wb-festival-desc]").first();
    (desc.length ? desc : name).after(line);
  }
}

export function fillTempleFestivals(
  html: string,
  festivals: TempleFestival[],
  today = indiaToday(),
  language: TempleLanguage = WRITTEN_LANGUAGE,
): string {
  const { t } = language;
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
      // The box shows the festival's earliest day; all its days are listed under the name.
      const days = festivalAllDays(f);
      const p = parts(days[0] ?? f.date);
      card.attr("data-wb-festival-date", f.date);
      // Several days: the page keeps the card until the last day, and Sponsor offers each day.
      if (days.length > 1) card.attr("data-wb-festival-days", days.join(","));
      card.find("[data-wb-festival-day]").text(String(p.d));
      card.find("[data-wb-festival-month]").text(monthLabel(days[0] ?? f.date, language));
      card.find("[data-wb-festival-name]").text(t(f.name));
      card.find("[data-wb-festival-desc]").text(t(f.description));
      const button = card.find("[data-wb-festival-button]").text(t(f.button));
      if (!f.button.trim()) button.attr("hidden", "");
      // A linked product goes straight into the cart (site script); without JS the link opens it in the booking form.
      const product = (f.product ?? "").trim();
      if (product) button.attr("data-wb-festival-product", product);
      const href = button.attr("href");
      if (product && href) button.attr("href", `${href}${href.includes("?") ? "&" : "?"}book=${encodeURIComponent(product)}#bookForm`);
      if (days.length > 1) {
        const line = $("<p>").attr({ "data-wb-festival-days-line": "", style: "margin:4px 0 6px;font-weight:600" }).text(`Days: ${festivalDaysLine(days)}`);
        card.find("[data-wb-festival-name]").first().after(line);
      }
      addPhotoAndSponsors($, card, f, language);
      return card;
    });
    list.children("[data-wb-festival]").remove();
    list.prepend(cards.map((card) => $.html(card)).join(""));
  });
  $("[data-wb-festival-next]").each((_, el) => {
    const box = $(el);
    const next = upcoming[0];
    // The page script recounts from these every visit, so they carry the page language's names and words.
    box.attr("data-wb-festival-upcoming", JSON.stringify(upcoming.map((f) => ({ d: f.date, n: t(f.name), t: t(f.description) }))));
    if (language.locale) {
      box.attr("data-wb-festival-locale", language.locale);
      box.attr("data-wb-festival-words", JSON.stringify({ today: t(FESTIVAL_WORDS.today), day: t(FESTIVAL_WORDS.day), days: t(FESTIVAL_WORDS.days) }));
    }
    if (!next) {
      box.attr("hidden", "");
      return;
    }
    box.removeAttr("hidden");
    box.find("[data-wb-festival-name]").text(t(next.name));
    box.find("[data-wb-festival-desc]").text(t(next.description));
    box.find("[data-wb-festival-days]").text(String(daysBetween(today, next.date)));
    box.find("[data-wb-festival-when]").text(whenLine(next.date, today, language));
  });
  return $.html();
}

/**
 * "3,200 of 4,000 meals this month"; linked programmes counted in rupees read "₹62,500 of ₹1,00,000 raised".
 * In a translated page: "3,200 / 4,000" and the translated unit, so no English word is left in it.
 */
export function programmeFigure(p: TempleProgramme & { money?: boolean }, language: TempleLanguage = WRITTEN_LANGUAGE): string {
  const n = (v: number) => `${p.money ? "₹" : ""}${v.toLocaleString("en-IN")}`;
  const unit = p.unit.trim() ? ` ${language.t(p.unit.trim())}` : "";
  return language.locale ? `${n(p.done)} / ${n(p.target)}${unit}` : `${n(p.done)} of ${n(p.target)}${unit}`;
}

export function fillTempleProgrammes(html: string, programmes: TempleProgramme[], language: TempleLanguage = WRITTEN_LANGUAGE): string {
  if (!html.includes("data-wb-programme")) return html;
  const $ = cheerio.load(html, null, false);
  $("[data-wb-programmes]").each((_, listEl) => {
    const list = $(listEl);
    const design = list.children("[data-wb-programme]").first();
    if (!design.length) return;
    const cards = programmes.map((p) => {
      const card = design.clone();
      unText(card);
      card.find("[data-wb-programme-title]").text(language.t(p.title));
      card.find("[data-wb-programme-desc]").text(language.t(p.description));
      const pct = p.target > 0 ? Math.min(100, Math.round((p.done / p.target) * 100)) : 0;
      card.find("[data-wb-programme-bar]").attr("style", `width:${pct}%`);
      card.find("[data-wb-programme-figure]").text(programmeFigure(p, language));
      return card;
    });
    list.children("[data-wb-programme]").remove();
    list.prepend(cards.map((card) => $.html(card)).join(""));
  });
  return $.html();
}
