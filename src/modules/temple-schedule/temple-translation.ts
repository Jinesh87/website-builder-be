/**
 * Website languages for a temple's admin content (schedule, festivals, programmes). That content is not in the
 * published page: it is filled in when a live page is shown, so it is translated there, with the site's own
 * translations, and listed for translating as its own group on the Languages page.
 */
import {
  cleanTexts as clean,
  dayLabel,
  monthLabel,
  stripSamples,
  textsAtSpots,
  WRITTEN_LANGUAGE,
  type ContentLanguage,
  type FilledContent,
} from "../../common/utils/content-language.js";
import { upcomingFestivals, indiaToday, readTempleFestivals, readTempleProgrammes, type TempleFestival, type TempleProgramme } from "./temple-content.types.js";
import { readTempleSchedule, type TempleSchedule } from "./temple-schedule.types.js";

/** One language of the live page: `t` swaps a text for its translation; `locale` names dates in that language. */
export type TempleLanguage = ContentLanguage;
export { dayLabel, monthLabel, WRITTEN_LANGUAGE };

/** Words the festival countdown is built from; they are translated like the festivals themselves. */
export const FESTIVAL_WORDS = { today: "Today", day: "day to go", days: "days to go" } as const;
export const SPONSOR_LABELS = { one: "Sponsor:", many: "Sponsors:" } as const;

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
  return textsAtSpots(markup, SPOTS.map(([mark, kind]) => [mark, kinds[kind]]));
}

/**
 * Imported markup without the design's sample schedule rows, festival and programme cards: the live page
 * replaces them with the temple's own, so visitors never read the samples and they need no translating.
 */
export function withoutTempleSamples(html: string): string {
  return stripSamples(html, {
    marks: /data-wb-(?:schedule|festival|programme)/,
    lists: [
      ["[data-wb-festivals]", "[data-wb-festival]"],
      ["[data-wb-programmes]", "[data-wb-programme]"],
      ["[data-wb-schedule-rows]", ""],
    ],
    filled: [
      "schedule-darshan", "schedule-title", "schedule-note", "schedule-time", "schedule-name",
      "festival-day", "festival-month", "festival-name", "festival-desc", "festival-button", "festival-days", "festival-when",
      "programme-title", "programme-desc", "programme-figure",
    ].map((mark) => `[data-wb-${mark}]`),
  });
}

/** A temple's schedule, festivals and programmes on the Languages page. */
export function templeFilledContent(stored: { templeSchedule?: unknown; templeFestivals?: unknown; templeProgrammes?: unknown }): FilledContent {
  const kinds = templeTextKinds({
    schedule: readTempleSchedule(stored.templeSchedule),
    festivals: readTempleFestivals(stored.templeFestivals),
    programmes: readTempleProgrammes(stored.templeProgrammes),
  });
  return {
    key: "temple-content",
    name: "Temple schedule, festivals & programmes",
    textsShownIn: (markup) => templeTextsShownIn(markup, kinds),
    withoutSamples: withoutTempleSamples,
  };
}
