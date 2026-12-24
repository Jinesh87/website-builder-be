/**
 * Website languages for a temple's admin content (schedule, festivals, programmes). That content is not in the
 * published page: it is filled in when a live page is shown, so it is translated there, with the site's own
 * translations, and listed for translating as its own group on the Languages page.
 */
import * as cheerio from "cheerio";
import { upcomingFestivals, indiaToday, type TempleFestival, type TempleProgramme } from "./temple-content.types.js";
import type { TempleSchedule } from "./temple-schedule.types.js";

/** One language of the live page: `t` swaps a text for its translation; `locale` names dates in that language. */
export type TempleLanguage = {
  t: (text: string) => string;
  /** e.g. "ml" when the page is translated; null in the language the site is written in (English dates). */
  locale: string | null;
};

export const WRITTEN_LANGUAGE: TempleLanguage = { t: (text) => text, locale: null };

/** Words the festival countdown is built from; they are translated like the festivals themselves. */
export const FESTIVAL_WORDS = { today: "Today", day: "day to go", days: "days to go" } as const;
export const SPONSOR_LABELS = { one: "Sponsor:", many: "Sponsors:" } as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function utc(date: string): Date {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d));
}

function format(locale: string, date: string, options: Intl.DateTimeFormatOptions): string | null {
  try {
    return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(utc(date));
  } catch {
    return null;
  }
}

/** A festival card's month: "Dec 2026", or the page language's own month name. */
export function monthLabel(date: string, language: TempleLanguage): string {
  const day = utc(date);
  const english = `${MONTHS[day.getUTCMonth()]} ${day.getUTCFullYear()}`;
  return language.locale ? (format(language.locale, date, { month: "short", year: "numeric" }) ?? english) : english;
}

/** "Saturday, 26 December", or the page language's own weekday and month names. */
export function dayLabel(date: string, language: TempleLanguage): string {
  const day = utc(date);
  const english = `${WEEKDAYS[day.getUTCDay()]}, ${day.getUTCDate()} ${MONTHS_LONG[day.getUTCMonth()]}`;
  return language.locale ? (format(language.locale, date, { weekday: "long", day: "numeric", month: "long" }) ?? english) : english;
}

type TempleTexts = {
  schedule: TempleSchedule | null;
  festivals: TempleFestival[] | null;
  programmes: TempleProgramme[] | null;
};

/** The temple's admin wording a visitor reads, by the spot in the design that shows it. */
export type TempleTextKinds = {
  /** Top bar darshan hours (`data-wb-schedule-darshan`). */
  darshan: string[];
  /** Schedule table: title, pooja names, note (`data-wb-schedule`). */
  schedule: string[];
  /** Festival cards: names, descriptions, buttons, sponsor labels (`data-wb-festivals`). */
  festivalCards: string[];
  /** "Next festival" countdown: names, descriptions and the countdown words (`data-wb-festival-next`). */
  festivalNext: string[];
  /** Programme cards: titles, descriptions, units (`data-wb-programmes`). */
  programmes: string[];
};

const clean = (texts: string[]) => [...new Set(texts.map((text) => text.trim()).filter(Boolean))];

/**
 * Every text of the temple's admin content a visitor reads, for translating: schedule wording (not the times),
 * upcoming festivals (not sponsor names, which are people and businesses) and programme wording (not figures).
 */
export function templeTextKinds(content: TempleTexts, today = indiaToday()): TempleTextKinds {
  const { schedule, festivals, programmes } = content;
  const upcoming = festivals ? upcomingFestivals(festivals, today) : [];
  const named = upcoming.flatMap((festival) => [festival.name, festival.description]);
  const sponsorCounts = upcoming.map((festival) => festival.sponsors.length);
  return {
    darshan: clean(schedule ? [schedule.darshan] : []),
    schedule: clean(schedule ? [schedule.title, schedule.note, ...schedule.rows.map((row) => row.name)] : []),
    festivalCards: clean([
      ...named,
      ...upcoming.map((festival) => festival.button),
      ...(sponsorCounts.includes(1) ? [SPONSOR_LABELS.one] : []),
      ...(sponsorCounts.some((count) => count > 1) ? [SPONSOR_LABELS.many] : []),
    ]),
    // The countdown moves on to the next festival by itself, so it needs every upcoming one and all three words.
    festivalNext: clean(upcoming.length ? [...named, ...Object.values(FESTIVAL_WORDS)] : []),
    programmes: clean((programmes ?? []).flatMap((programme) => [programme.title, programme.description, programme.unit])),
  };
}

/** All of `templeTextKinds` in one list. */
export function templeTranslatableTexts(content: TempleTexts, today = indiaToday()): string[] {
  return clean(Object.values(templeTextKinds(content, today)).flat());
}

const SPOTS: [RegExp, keyof TempleTextKinds][] = [
  [/data-wb-schedule-darshan/, "darshan"],
  [/data-wb-schedule(?![-\w])/, "schedule"],
  [/data-wb-festivals(?![-\w])/, "festivalCards"],
  [/data-wb-festival-next/, "festivalNext"],
  [/data-wb-programmes(?![-\w])/, "programmes"],
];

/** The temple wording a part of the site shows: the kinds whose spots are in its markup. */
export function templeTextsShownIn(markup: string, kinds: TempleTextKinds): string[] {
  return clean(SPOTS.filter(([mark]) => mark.test(markup)).flatMap(([, kind]) => kinds[kind]));
}

/** Design spots whose text the live page replaces with the admin's content. */
const FILLED = [
  "[data-wb-schedule-darshan]",
  "[data-wb-schedule-title]",
  "[data-wb-schedule-note]",
  "[data-wb-schedule-time]",
  "[data-wb-schedule-name]",
  "[data-wb-festival-day]",
  "[data-wb-festival-month]",
  "[data-wb-festival-name]",
  "[data-wb-festival-desc]",
  "[data-wb-festival-button]",
  "[data-wb-festival-days]",
  "[data-wb-festival-when]",
  "[data-wb-programme-title]",
  "[data-wb-programme-desc]",
  "[data-wb-programme-figure]",
].join(",");
const TEMPLE_MARKS = /data-wb-(?:schedule|festival|programme)/;

/**
 * Imported markup without the design's sample schedule rows, festival and programme cards: the live page
 * replaces them with the temple's own, so visitors never read the samples and they need no translating.
 */
export function withoutTempleSamples(html: string): string {
  if (!TEMPLE_MARKS.test(html)) return html;
  const $ = cheerio.load(html, null, false);
  // Only the first card or row is the design; the rest are dropped on the live page.
  $("[data-wb-festivals]").each((_, list) => void $(list).children("[data-wb-festival]").slice(1).remove());
  $("[data-wb-programmes]").each((_, list) => void $(list).children("[data-wb-programme]").slice(1).remove());
  $("[data-wb-schedule-rows]").each((_, rows) => void $(rows).children().slice(1).remove());
  $(FILLED).text("");
  return $.html();
}
