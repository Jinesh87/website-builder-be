/** Dates on the Leads page are picked in India: a day runs from midnight to midnight there. */
const DAY_MS = 86_400_000;
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** Start of a "YYYY-MM-DD" day in India, plus whole days. */
export const indiaDay = (day: string, plusDays = 0) => new Date(new Date(`${day}T00:00:00+05:30`).getTime() + plusDays * DAY_MS);

/** Today's date in India as "YYYY-MM-DD". */
export const indiaToday = (now = new Date()) => new Date(now.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);

/** Start and end of today in India. */
export function indiaTodayRange(now = new Date()): { start: Date; end: Date } {
  const today = indiaToday(now);
  return { start: indiaDay(today), end: indiaDay(today, 1) };
}
