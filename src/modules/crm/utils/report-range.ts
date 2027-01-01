/** The date range of the CRM reports, picked as India days. */
import { indiaDay, indiaToday } from "./india-day.js";

export const MAX_REPORT_DAYS = 366;
/** Up to this many days the trend is drawn per day, after that per month. */
export const DAILY_TREND_DAYS = 92;
const DAY_MS = 86_400_000;

export type ReportRange = { from: string; to: string; start: Date; end: Date; days: number; byMonth: boolean };

/** Missing dates mean the last 30 days; a backwards range is turned round. */
export function reportRange(from?: string, to?: string, now = new Date()): ReportRange {
  const today = indiaToday(now);
  let last = to ?? today;
  let first = from ?? new Date(indiaDay(last, -29).getTime() + 5.5 * 3600_000).toISOString().slice(0, 10);
  if (first > last) [first, last] = [last, first];
  const start = indiaDay(first);
  const end = indiaDay(last, 1);
  const days = Math.round((end.getTime() - start.getTime()) / DAY_MS);
  return { from: first, to: last, start, end, days, byMonth: days > DAILY_TREND_DAYS };
}

/** Every bucket of the range ("YYYY-MM-DD" days or "YYYY-MM" months), so quiet days show as 0. */
export function trendBuckets(range: ReportRange): string[] {
  const keys: string[] = [];
  for (let day = 0; day < range.days; day += 1) {
    const key = new Date(range.start.getTime() + day * DAY_MS + 5.5 * 3600_000).toISOString().slice(0, range.byMonth ? 7 : 10);
    if (keys[keys.length - 1] !== key) keys.push(key);
  }
  return keys;
}
