/** Turns Search Console rows into the report the dashboard shows. Pure functions, no Google calls. */
import type { GscRow } from "./search-console.client.js";
import type { SearchRange, SearchReport, SearchStatus, SearchTotals } from "./search-console.types.js";

export const ZERO: SearchTotals = { clicks: 0, impressions: 0, ctr: 0, position: 0 };

const round = (value: number, digits: number) => Math.round(value * 10 ** digits) / 10 ** digits;

export function totalsOf(row: GscRow | undefined): SearchTotals {
  if (!row) return { ...ZERO };
  return {
    clicks: row.clicks,
    impressions: row.impressions,
    ctr: round(row.ctr, 4),
    position: round(row.position, 1),
  };
}

/** Every date from..to (YYYY-MM-DD), inclusive. */
export function datesBetween({ from, to }: SearchRange): string[] {
  const dates: string[] = [];
  for (let day = new Date(`${from}T00:00:00Z`); day <= new Date(`${to}T00:00:00Z`); day.setUTCDate(day.getUTCDate() + 1)) {
    dates.push(day.toISOString().slice(0, 10));
  }
  return dates;
}

export function emptyReport(status: SearchStatus, host: string | null, range: SearchRange): SearchReport {
  return { status, host, ...range, totals: { ...ZERO }, daily: [], queries: [], pages: [] };
}

export function buildReport(
  host: string,
  range: SearchRange,
  rows: { totals: GscRow[]; daily: GscRow[]; queries: GscRow[]; pages: GscRow[] },
): SearchReport {
  const byDate = new Map(rows.daily.map((row) => [row.keys?.[0] ?? "", row]));
  const byClicks = <T extends SearchTotals>(list: T[]) => list.sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
  return {
    status: "ok",
    host,
    ...range,
    totals: totalsOf(rows.totals[0]),
    daily: datesBetween(range).map((date) => ({ date, ...totalsOf(byDate.get(date)) })),
    queries: byClicks(rows.queries.map((row) => ({ query: row.keys?.[0] ?? "", ...totalsOf(row) }))),
    pages: byClicks(rows.pages.map((row) => ({ page: row.keys?.[0] ?? "", ...totalsOf(row) }))),
  };
}
