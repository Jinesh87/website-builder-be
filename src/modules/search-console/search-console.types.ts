export type SearchTotals = {
  clicks: number;
  impressions: number;
  /** Click-through rate, 0–1. */
  ctr: number;
  /** Average position in Google results (1 = top). 0 when there were no impressions. */
  position: number;
};

export type SearchRange = { from: string; to: string };

/**
 * not_configured: the server has no Google key yet. not_verified: Google doesn't give us data for this website's
 * address yet (not added to Search Console, or not published).
 */
export type SearchStatus = "ok" | "not_configured" | "not_verified";

export type SearchReport = SearchRange & {
  status: SearchStatus;
  /** The address the numbers are for, e.g. ara.bytezora.site or shop.com. */
  host: string | null;
  totals: SearchTotals;
  /** One row per day in the range (days without data are zeros). */
  daily: (SearchTotals & { date: string })[];
  /** Top search keywords, most clicks first. */
  queries: (SearchTotals & { query: string })[];
  /** Top pages, most clicks first. */
  pages: (SearchTotals & { page: string })[];
  /** The website's own domain, when it has one (its owner connects it in their Search Console). */
  customDomain?: string | null;
  /** Email the owner adds as a user in their Search Console so we can read it. */
  connectEmail?: string | null;
  /** True when these are sample numbers (Settings → "Show sample data"), not Google's. */
  sample?: boolean;
  /** The owner pressed "Clear sample data" for this website (no real data yet either). */
  sampleHidden?: boolean;
};

/** Website-wise overview for the client dashboard. */
export type SearchSummaryRow = {
  websiteId: string;
  name: string;
  host: string | null;
  status: SearchStatus;
  totals: SearchTotals;
  sample?: boolean;
  sampleHidden?: boolean;
};
