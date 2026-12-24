/**
 * Temple Connect content managed in admin (besides the schedule): the festival calendar and the community
 * (CSR) programmes. Stored on the website as JSON and filled into the design's marked spots on the live page.
 */

/** One festival, e.g. { date: "2026-12-26", name: "Mandala Pooja", description: "…", button: "Sponsor ₹5,001" }. */
export type TempleFestival = {
  /** Calendar date, YYYY-MM-DD. Past festivals leave the site by themselves. */
  date: string;
  /** Other days of the festival (YYYY-MM-DD, any order, need not be in a row); empty = one day. Devotees sponsor any of its days. */
  moreDays?: string[];
  name: string;
  description: string;
  /** Button text, e.g. "Sponsor ₹5,001". Empty hides the button. */
  button: string;
  /** Festival sevas product the button opens in the booking form, by name, e.g. "Makaravilakku sponsorship"; "" = just the group. */
  product?: string;
  /** Optional photo of the festival (media library URL); "" = none. */
  image: string;
  /** Who sponsors it, one name per entry, e.g. "Day 1 – Sri Raman & family". Empty = no sponsor line. */
  sponsors: string[];
};

export const FESTIVAL_SPONSORS_MAX = 30;

/** How long a linked programme counts donations before it starts again from zero. */
export type ProgrammePeriod = "month" | "year" | "all";
export const PROGRAMME_PERIODS: ProgrammePeriod[] = ["month", "year", "all"];

/**
 * One community programme with its progress, e.g. 3,200 of 4,000 "meals this month".
 * Manual: the admin types "done". Linked to a donation fund (fundId): "done" is worked out from the paid
 * donations to that fund in the current period (month, financial year or all time) plus the cash the
 * temple collected offline for that period; perUnit turns rupees into units (₹50 = 1 meal).
 */
export type TempleProgramme = {
  title: string;
  description: string;
  done: number;
  target: number;
  /** Words after the figures, e.g. "meals this month". */
  unit: string;
  /** Donation product whose paid orders fill the bar; "" = manual. */
  fundId: string;
  period: ProgrammePeriod;
  /** Rupees per unit (₹50 per meal); 0 = the figures are rupees. */
  perUnit: number;
  /** Rupees collected offline (counter, cheque) per period key: "2026-12", "FY2026-27" or "all". */
  offline: Record<string, number>;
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
    .map((f) => ({
      date: text(f.date),
      moreDays: festivalDays(text(f.date), f.moreDays),
      name: text(f.name),
      description: text(f.description),
      button: text(f.button),
      product: text(f.product),
      image: text(f.image),
      sponsors: Array.isArray(f.sponsors) ? f.sponsors.map(text).filter((s) => s.trim()).slice(0, FESTIVAL_SPONSORS_MAX) : [],
    }))
    .filter((f) => /^\d{4}-\d{2}-\d{2}$/.test(f.date))
    .slice(0, TEMPLE_FESTIVALS_MAX);
}

/** Stored programmes; null when the website has none set up (any non-temple website). */
export function readTempleProgrammes(value: unknown): TempleProgramme[] | null {
  if (!Array.isArray(value)) return null;
  return objects(value)
    .map((p) => ({
      title: text(p.title),
      description: text(p.description),
      done: count(p.done),
      target: count(p.target),
      unit: text(p.unit),
      fundId: text(p.fundId),
      period: PROGRAMME_PERIODS.includes(p.period as ProgrammePeriod) ? (p.period as ProgrammePeriod) : "month",
      perUnit: count(p.perUnit),
      offline: readOffline(p.offline),
    }))
    .slice(0, TEMPLE_PROGRAMMES_MAX);
}

function readOffline(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, amount] of Object.entries(value as Record<string, unknown>)) {
    if (/^(\d{4}-\d{2}|FY\d{4}-\d{2}|all)$/.test(key) && count(amount) > 0) out[key] = count(amount);
  }
  return out;
}

export const FESTIVAL_DAYS_MAX = 30;

/** A festival's other days: real dates, not the first day, no repeats, earliest first, at most 30. */
export function festivalDays(date: string, value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const ok = value.map((v) => (typeof v === "string" ? v.trim() : "")).filter((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && v !== date);
  return [...new Set(ok)].sort().slice(0, FESTIVAL_DAYS_MAX);
}

/** The festival's latest day: it stays on the site until then. */
export function lastFestivalDay(f: { date: string; moreDays?: string[] }): string {
  return [f.date, ...(f.moreDays ?? [])].sort().at(-1) ?? f.date;
}

/** Festivals from today on (India time), earliest first. */
export function upcomingFestivals(festivals: TempleFestival[], today = indiaToday()): TempleFestival[] {
  // A festival of several days stays until its last day has passed.
  return festivals.filter((f) => lastFestivalDay(f) >= today).sort((a, b) => a.date.localeCompare(b.date));
}

export function indiaToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}
