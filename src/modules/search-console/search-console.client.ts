/**
 * Thin client for the Google Search Console API (Webmasters v3): the properties the service account can read,
 * and Search Analytics queries (clicks, impressions, CTR, position).
 */
import { accessToken, readServiceAccount, type ServiceAccount } from "./google-token.js";

const API = "https://www.googleapis.com/webmasters/v3";

export type GscRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };

export type GscQuery = {
  startDate: string;
  endDate: string;
  dimensions?: ("date" | "query" | "page")[];
  rowLimit?: number;
  /** Only pages whose URL matches this regex (one property such as sc-domain:bytezoraai.com covers every site). */
  pagePattern?: string;
};

/** Google refused: the service account can't read this property (not added as a user, or not verified). */
export class GscAccessError extends Error {}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** URL regex for every page on one host, with or without www, http or https. */
export function hostPattern(host: string): string {
  return `^https?://(www\\.)?${escapeRegex(host.replace(/^www\./, ""))}(/|$)`;
}

/** URL regex for a site served under a path, e.g. https://api.bytezoraai.com/live/ayush-kameeya/… */
export function livePathPattern(baseHost: string, subdomain: string): string {
  return `^https?://${escapeRegex(baseHost)}/live/${escapeRegex(subdomain)}(/|\\?|#|$)`;
}

/** Google's page filter for a URL regex. */
export function pageFilter(pattern: string) {
  return [{ filters: [{ dimension: "page", operator: "includingRegex", expression: pattern }] }];
}

export class SearchConsoleClient {
  constructor(
    private readonly account: ServiceAccount | null = readServiceAccount(),
    private readonly fetcher: typeof fetch = fetch,
  ) {}

  get configured(): boolean {
    return this.account !== null;
  }

  /** The service account email a domain owner adds as a user in their own Search Console (not a secret). */
  get email(): string | null {
    return this.account?.client_email ?? null;
  }

  private async call<T>(path: string, init: RequestInit = {}): Promise<T> {
    if (!this.account) throw new GscAccessError("Search Console is not set up");
    const token = await accessToken(this.account, this.fetcher);
    const response = await this.fetcher(`${API}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...init.headers },
    });
    if (response.status === 403 || response.status === 404) throw new GscAccessError(`Search Console refused (${response.status})`);
    if (!response.ok) throw new Error(`Search Console error (${response.status})`);
    return (await response.json()) as T;
  }

  /** Property URLs the service account can read, e.g. "sc-domain:bytezora.site" or "https://shop.com/". */
  async listSites(): Promise<string[]> {
    const data = await this.call<{ siteEntry?: { siteUrl: string; permissionLevel: string }[] }>("/sites");
    return (data.siteEntry ?? []).filter((entry) => entry.permissionLevel !== "siteUnverifiedUser").map((entry) => entry.siteUrl);
  }

  async query(property: string, query: GscQuery): Promise<GscRow[]> {
    const body = {
      startDate: query.startDate,
      endDate: query.endDate,
      dimensions: query.dimensions ?? [],
      rowLimit: query.rowLimit ?? 1000,
      dataState: "all",
      ...(query.pagePattern ? { dimensionFilterGroups: pageFilter(query.pagePattern) } : {}),
    };
    const data = await this.call<{ rows?: GscRow[] }>(`/sites/${encodeURIComponent(property)}/searchAnalytics/query`, {
      method: "POST",
      body: JSON.stringify(body),
    });
    return data.rows ?? [];
  }
}
