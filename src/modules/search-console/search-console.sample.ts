/**
 * Sample numbers for Analytics, shown (clearly labelled) until a website has real Google data, when the Super Admin
 * turns "Show sample data" on. Seeded by the website id, so the same site always shows the same believable numbers.
 */
import { datesBetween } from "./search-console.report.js";
import type { SearchRange, SearchReport, SearchTotals } from "./search-console.types.js";

/** Small deterministic random generator (mulberry32) seeded from a string. */
function seeded(seed: string): () => number {
  let state = 0;
  for (const char of seed) state = (Math.imul(state, 31) + char.charCodeAt(0)) | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value: number, digits: number) => Math.round(value * 10 ** digits) / 10 ** digits;

function totalsFrom(clicks: number, impressions: number, position: number): SearchTotals {
  return { clicks, impressions, ctr: impressions ? round(clicks / impressions, 4) : 0, position: impressions ? round(position, 1) : 0 };
}

/** Split a total into weighted parts (largest first). */
function spread(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((weight) => Math.round((total * weight) / sum));
}

export function sampleReport(site: { id: string; name: string }, host: string | null, range: SearchRange): SearchReport {
  const random = seeded(site.id);
  const dates = datesBetween(range);
  const base = 25 + random() * 60;
  const daily = dates.map((date, index) => {
    const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
    const weekend = weekday === 0 || weekday === 6 ? 0.75 : 1;
    const growth = 1 + (index / Math.max(dates.length, 1)) * 0.4;
    const impressions = Math.round(base * weekend * growth * (0.8 + random() * 0.4));
    const clicks = Math.round(impressions * (0.03 + random() * 0.04));
    return { date, ...totalsFrom(clicks, impressions, 6 + random() * 8) };
  });

  const clicks = daily.reduce((sum, day) => sum + day.clicks, 0);
  const impressions = daily.reduce((sum, day) => sum + day.impressions, 0);
  const position = 7 + random() * 5;

  const name = site.name.trim().toLowerCase() || "your business";
  const keywords = [name, `${name} near me`, `${name} contact`, `${name} reviews`, `${name} price`, `best ${name}`];
  const keywordWeights = [10, 6, 4, 3, 2, 2];
  const keywordClicks = spread(clicks, keywordWeights);
  const keywordImpressions = spread(impressions, keywordWeights.map((weight, i) => weight + i * 2));
  const queries = keywords.map((query, i) => ({ query, ...totalsFrom(keywordClicks[i]!, keywordImpressions[i]!, 1.5 + i * 2 + random() * 2) }));

  const origin = `https://${host ?? "your-site.com"}`;
  const paths = ["/", "/about", "/services", "/contact", "/gallery"];
  const pageWeights = [12, 5, 4, 3, 2];
  const pageClicks = spread(clicks, pageWeights);
  const pageImpressions = spread(impressions, pageWeights);
  const pages = paths.map((path, i) => ({ page: `${origin}${path === "/" ? "" : path}`, ...totalsFrom(pageClicks[i]!, pageImpressions[i]!, position + i) }));

  return { status: "ok", host, ...range, sample: true, totals: totalsFrom(clicks, impressions, position), daily, queries, pages };
}
