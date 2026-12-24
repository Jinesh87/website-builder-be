/**
 * Reads the repeating part of a booking note. The temple booking forms write, per booking,
 * "Every month: 6 months × 1, paid now · Devotee: Anu · Date: 25 Dec 2026 · …" (or "Every year: 3 years × 1,
 * pay each year"); a cart line with several bookings joins them with " | ".
 */
export type RepeatBooking = {
  segment: number;
  every: "MONTH" | "YEAR";
  /** How many times in all (months or years). */
  times: number;
  perTime: number;
  /** Pays each time by a link (false: all paid with the order). */
  payEach: boolean;
  /** The booking without the repeating part. */
  details: string;
  /** The first day (YYYY-MM-DD) from the note's date, or null. */
  firstIso: string | null;
  /** A birth star typed in the details ("Birth star: Rohini"), e.g. on a donation. */
  star: string | null;
};

const MARKER = /Every (month|year): (\d{1,2}) (?:months|years) × (\d{1,2}), (paid now|pay each (?:month|year)|pay monthly)\s*(?:·\s*)?/;
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DATE = /\b(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})\b/;
const STAR = /Birth star[^:·]*: ([A-Za-z]+)/;

function firstDate(text: string): string | null {
  const match = DATE.exec(text);
  if (!match) return null;
  const month = MONTHS.indexOf(match[2].toLowerCase());
  if (month < 0) return null;
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}

export function repeatBookings(note: string | null | undefined): RepeatBooking[] {
  if (!note) return [];
  return note.split(" | ").flatMap((text, segment) => {
    const match = MARKER.exec(text);
    if (!match) return [];
    const every = match[1] === "year" ? "YEAR" : "MONTH";
    const times = Math.min(every === "YEAR" ? 10 : 24, Math.max(1, Number(match[2])));
    if (times < 2) return [];
    const details = text.replace(MARKER, "").trim();
    return [{
      segment, every, times, perTime: Math.max(1, Number(match[3])), payEach: match[4] !== "paid now",
      details, firstIso: firstDate(details), star: STAR.exec(details)?.[1] ?? null,
    }];
  });
}
