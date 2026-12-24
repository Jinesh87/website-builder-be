/**
 * The language a live page is shown in, for content filled in when the page is shown (a temple's festivals, an
 * institute's courses, a jeweller's collections, a school's news). That content is not in the published page,
 * so the site's own translations are applied to it there, and dates are named in the page's language.
 */
import * as cheerio from "cheerio";

export type ContentLanguage = {
  /** Swaps a text for its translation; unknown texts come back as they are. */
  t: (text: string) => string;
  /** e.g. "ml" when the page is translated; null in the language the site is written in (English dates). */
  locale: string | null;
};

export const WRITTEN_LANGUAGE: ContentLanguage = { t: (text) => text, locale: null };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function utc(date: string): Date {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d));
}

function local(language: ContentLanguage, date: string, options: Intl.DateTimeFormatOptions, english: string): string {
  if (!language.locale) return english;
  try {
    return new Intl.DateTimeFormat(language.locale, { ...options, timeZone: "UTC" }).format(utc(date));
  } catch {
    return english;
  }
}

/** "Dec 2026", or the page language's own month name. */
export function monthLabel(date: string, language: ContentLanguage = WRITTEN_LANGUAGE): string {
  const day = utc(date);
  return local(language, date, { month: "short", year: "numeric" }, `${MONTHS[day.getUTCMonth()]} ${day.getUTCFullYear()}`);
}

/** "9 Jan 2027", or the page language's own. */
export function dateLabel(date: string, language: ContentLanguage = WRITTEN_LANGUAGE): string {
  const day = utc(date);
  return local(language, date, { day: "numeric", month: "short", year: "numeric" }, `${day.getUTCDate()} ${MONTHS[day.getUTCMonth()]} ${day.getUTCFullYear()}`);
}

/** "Saturday, 26 December", or the page language's own weekday and month names. */
export function dayLabel(date: string, language: ContentLanguage = WRITTEN_LANGUAGE): string {
  const day = utc(date);
  return local(language, date, { weekday: "long", day: "numeric", month: "long" }, `${WEEKDAYS[day.getUTCDay()]}, ${day.getUTCDate()} ${MONTHS_LONG[day.getUTCMonth()]}`);
}

/** Trimmed, without blanks or repeats. */
export const cleanTexts = (texts: string[]): string[] => [...new Set(texts.map((text) => text.trim()).filter(Boolean))];

/**
 * Content a website fills into its design when a page is shown, as the Languages page sees it: the wording a part
 * of the site shows (by the design's marks in its markup) and that markup without the design's samples.
 */
export type FilledContent = {
  /** Its own row on the Languages page. */
  key: string;
  name: string;
  /** The content's wording a page, header or footer shows, from its markup. */
  textsShownIn: (markup: string) => string[];
  /** Imported markup without the design's sample cards and filled-in text, which visitors never read. */
  withoutSamples: (html: string) => string;
};

/** Which wording a mark in the markup shows (a RegExp, or any test of the markup). */
export type Spot = [mark: { test: (markup: string) => boolean }, texts: string[]];

export function textsAtSpots(markup: string, spots: Spot[]): string[] {
  return cleanTexts(spots.filter(([mark]) => mark.test(markup)).flatMap(([, texts]) => texts));
}

export type SampleMarks = {
  /** Any of the content's marks: markup without one is left alone. */
  marks: RegExp;
  /** Lists whose first item is the design, copied per entry: [list selector, item selector or "" for any child]. */
  lists: [list: string, item: string][];
  /** Spots whose text the live page replaces. */
  filled: string[];
  /** Elements the live page replaces whole (sample options, chips). */
  dropped?: string[];
};

/** Markup without the design's samples: lists keep only their design item, filled spots lose their text. */
export function stripSamples(html: string, sample: SampleMarks): string {
  if (!sample.marks.test(html)) return html;
  const $ = cheerio.load(html, null, false);
  for (const [list, item] of sample.lists) {
    $(list).each((_, el) => {
      // Items may sit in wrappers (a masonry column), but not inside another item.
      const items = item ? $(el).find(item).filter((_, x) => $(x).parent().closest(item).length === 0) : $(el).children();
      items.slice(1).remove();
    });
  }
  if (sample.dropped?.length) $(sample.dropped.join(",")).remove();
  if (sample.filled.length) $(sample.filled.join(",")).text("");
  return $.html();
}
