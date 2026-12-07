/**
 * Website-wise Google Search Console reports. One Bytezora service account reads Search Console:
 * - platform sites (https://api.bytezoraai.com/live/<subdomain>, or <subdomain>.<PUBLIC_SITE_DOMAIN>) come from the
 *   platform property (e.g. sc-domain:bytezoraai.com), filtered to that site's pages;
 * - a site on its own domain uses that domain's property when the service account has been added to it.
 * Results are cached for an hour (Google's data is 2–3 days behind anyway).
 */
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { DomainStatus, WebsiteStatus } from "../../common/constants/website.js";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { redis } from "../../config/redis.js";
import { scopeFor, websiteService } from "../websites/services/website.service.js";
import { GscAccessError, SearchConsoleClient, hostPattern, livePathPattern } from "./search-console.client.js";
import { currentSetup, type GscSetup } from "./search-console.setup.js";
import { sampleReport } from "./search-console.sample.js";
import { isSampleHidden, setSampleShown } from "./search-console.sample-store.js";
import { buildReport, emptyReport } from "./search-console.report.js";
import type { SearchRange, SearchReport, SearchSummaryRow } from "./search-console.types.js";

const CACHE_SECONDS = 3600;
const SITES_TTL_MS = 10 * 60_000;

type SiteRow = { id: string; name: string; subdomain: string; domains: { hostname: string }[] };
/** host: the address shown to the user; pagePattern: which page URLs belong to this site. */
type Target = { property: string; host: string; pagePattern: string };

const apiHost = () => new URL(env.API_PUBLIC_URL).hostname;
const apexOf = (host: string) => host.split(".").slice(-2).join(".");

/** Properties that may cover every platform site, most specific setting first. */
export function platformCandidates(property: string | null = env.GSC_PLATFORM_PROPERTY): string[] {
  const api = apiHost();
  return [
    property ?? "",
    `sc-domain:${apexOf(api)}`,
    `https://${api}/`,
    `sc-domain:${env.PUBLIC_SITE_DOMAIN}`,
  ].filter(Boolean);
}

/** Where a platform site lives today: https://<api host>/live/<subdomain>; also matches <subdomain>.<PUBLIC_SITE_DOMAIN>. */
function platformTarget(property: string, subdomain: string): Target {
  const api = apiHost();
  return {
    property,
    host: `${api}/live/${subdomain}`,
    pagePattern: `(${livePathPattern(api, subdomain)})|(${hostPattern(`${subdomain}.${env.PUBLIC_SITE_DOMAIN}`)})`,
  };
}

const siteSelect = {
  id: true,
  name: true,
  subdomain: true,
  domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" as const }, select: { hostname: true } },
};

export class SearchConsoleService {
  private sites: { list: string[]; at: number; client: SearchConsoleClient } | null = null;

  /** Tests pass a fixed client; otherwise the key saved in Settings (or .env) is used. */
  constructor(private readonly fixed?: SearchConsoleClient) {}

  private setup(): Promise<GscSetup> {
    return this.fixed ? Promise.resolve({ client: this.fixed, property: null, source: "env", sampleData: false }) : currentSetup();
  }

  private async readableProperties(client: SearchConsoleClient): Promise<string[]> {
    if (this.sites?.client === client && Date.now() - this.sites.at < SITES_TTL_MS) return this.sites.list;
    this.sites = { list: await client.listSites(), at: Date.now(), client };
    return this.sites.list;
  }

  /** Which property and host to read for this website; null when Google gives us nothing for it. */
  async targetFor(site: SiteRow): Promise<Target | null> {
    const { client, property: platformProperty } = await this.setup();
    const properties = new Set(await this.readableProperties(client));
    const custom = site.domains[0]?.hostname;
    if (custom) {
      const bare = custom.replace(/^www\./, "");
      const candidates = [`sc-domain:${bare}`, `https://${custom}/`, `https://www.${bare}/`, `https://${bare}/`];
      const property = candidates.find((candidate) => properties.has(candidate));
      if (property) return { property, host: custom, pagePattern: hostPattern(custom) };
    }
    const platform = platformCandidates(platformProperty ?? undefined).find((candidate) => properties.has(candidate));
    return platform ? platformTarget(platform, site.subdomain) : null;
  }

  private async cached<T>(key: string, load: () => Promise<T>): Promise<T> {
    const ready = redis.status === "ready";
    if (ready) {
      const hit = await redis.get(key).catch(() => null);
      if (hit) return JSON.parse(hit) as T;
    }
    const value = await load();
    if (ready) await redis.set(key, JSON.stringify(value), "EX", CACHE_SECONDS).catch(() => undefined);
    return value;
  }

  /** Google's numbers; or labelled sample numbers when that switch is on and Google has nothing yet. */
  private async reportFor(site: SiteRow, range: SearchRange): Promise<SearchReport> {
    const report = await this.googleReportFor(site, range);
    if (report.totals.impressions > 0 || !(await this.setup()).sampleData) return report;
    if (await isSampleHidden(site.id)) return { ...report, sampleHidden: true };
    return sampleReport(site, report.host, range);
  }

  private async googleReportFor(site: SiteRow, range: SearchRange): Promise<SearchReport> {
    const fallbackHost = site.domains[0]?.hostname ?? `${apiHost()}/live/${site.subdomain}`;
    const { client } = await this.setup();
    if (!client.configured) return emptyReport("not_configured", fallbackHost, range);
    try {
      const target = await this.targetFor(site);
      if (!target) return emptyReport("not_verified", fallbackHost, range);
      return await this.cached(`gsc:v2:report:${target.property}:${target.host}:${range.from}:${range.to}`, async () => {
        const base = { startDate: range.from, endDate: range.to, pagePattern: target.pagePattern };
        const [totals, daily, queries, pages] = await Promise.all([
          client.query(target.property, base),
          client.query(target.property, { ...base, dimensions: ["date"] }),
          client.query(target.property, { ...base, dimensions: ["query"], rowLimit: 50 }),
          client.query(target.property, { ...base, dimensions: ["page"], rowLimit: 50 }),
        ]);
        return buildReport(target.host, range, { totals, daily, queries, pages });
      });
    } catch (error) {
      if (error instanceof GscAccessError) return emptyReport("not_verified", fallbackHost, range);
      throw error;
    }
  }

  /** Full report for one website the user may see. */
  async report(websiteId: string, actor: AuthUser, range: SearchRange): Promise<SearchReport> {
    await websiteService.assertAccessible(websiteId, actor);
    const site = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: siteSelect });
    const report = await this.reportFor(site, range);
    return { ...report, customDomain: site.domains[0]?.hostname ?? null, connectEmail: (await this.setup()).client.email };
  }

  /** "I've connected it": forget the cached property list so the next report asks Google again. */
  async recheck(websiteId: string, actor: AuthUser): Promise<void> {
    await websiteService.assertAccessible(websiteId, actor);
    this.sites = null;
  }

  /** Totals for each published website the user may see (client dashboard). */
  async summary(actor: AuthUser, range: SearchRange): Promise<SearchSummaryRow[]> {
    const sites = await prisma.website.findMany({
      where: { ...scopeFor(actor), status: WebsiteStatus.PUBLISHED },
      orderBy: { updatedAt: "desc" },
      take: 30,
      select: siteSelect,
    });
    const rows: SearchSummaryRow[] = [];
    for (let i = 0; i < sites.length; i += 4) {
      const batch = await Promise.all(
        sites.slice(i, i + 4).map(async (site) => {
          const report = await this.reportFor(site, range).catch((error: unknown) => {
            logger.warn({ err: error, websiteId: site.id }, "Search Console summary failed for a website");
            return emptyReport("not_verified", null, range);
          });
          return { websiteId: site.id, name: site.name, host: report.host, status: report.status, totals: report.totals, sample: report.sample, sampleHidden: report.sampleHidden };
        }),
      );
      rows.push(...batch);
    }
    return rows;
  }
}

/** "Clear sample data" (show=false) or "Show sample data" for one website. */
export async function setWebsiteSample(websiteId: string, actor: AuthUser, show: boolean): Promise<void> {
  await websiteService.assertAccessible(websiteId, actor);
  await setSampleShown([websiteId], show);
}

/** The same for every website this user can see (Analytics → All websites). */
export async function setAllSamples(actor: AuthUser, show: boolean): Promise<void> {
  const sites = await prisma.website.findMany({ where: scopeFor(actor), select: { id: true } });
  await setSampleShown(sites.map((site) => site.id), show);
}

export const searchConsoleService = new SearchConsoleService();
