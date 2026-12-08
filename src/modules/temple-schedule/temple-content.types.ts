/**
 * Temple Connect content managed in admin (besides the schedule): the festival calendar and the community
 * (CSR) programmes. Stored on the website as JSON and filled into the design's marked spots on the live page.
 */

/** One festival, e.g. { date: "2026-12-26", name: "Mandala Pooja", description: "…", button: "Sponsor ₹5,001" }. */
export type TempleFestival = {
  /** Calendar date, YYYY-MM-DD. Past festivals leave the site by themselves. */
  date: string;
  name: string;
  description: string;
  /** Button text, e.g. "Sponsor ₹5,001". Empty hides the button. */
  button: string;
};

/** One community programme with its progress, e.g. 3,200 of 4,000 "meals this month". */
export type TempleProgramme = {
  title: string;
  description: string;
  done: number;
  target: number;
  /** Words after the figures, e.g. "meals this month". */
  unit: string;
};

export const TEMPLE_FESTIVALS_MAX = 60;
export const TEMPLE_PROGRAMMES_MAX = 12;

const text = (v: unknown) => (typeof v === "string" ? v : "");
const count = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0);
const objects = (value: unknown[]) =>
  value.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object" && !Array.isArray(item));

/** Stored festivals; null when the website has none set up (any non-temple website). */
export function readTempleFestivals(value: unknown): TempleFestival[] | null {
  if (!Array.isArray(value)) return null;
  return objects(value)
    .map((f) => ({ date: text(f.date), name: text(f.name), description: text(f.description), button: text(f.button) }))
    .filter((f) => /^\d{4}-\d{2}-\d{2}$/.test(f.date))
    .slice(0, TEMPLE_FESTIVALS_MAX);
}

/** Stored programmes; null when the website has none set up (any non-temple website). */
export function readTempleProgrammes(value: unknown): TempleProgramme[] | null {
  if (!Array.isArray(value)) return null;
  return objects(value)
    .map((p) => ({ title: text(p.title), description: text(p.description), done: count(p.done), target: count(p.target), unit: text(p.unit) }))
    .slice(0, TEMPLE_PROGRAMMES_MAX);
}

/** Festivals from today on (India time), earliest first. */
export function upcomingFestivals(festivals: TempleFestival[], today = indiaToday()): TempleFestival[] {
  return festivals.filter((f) => f.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

export function indiaToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}
