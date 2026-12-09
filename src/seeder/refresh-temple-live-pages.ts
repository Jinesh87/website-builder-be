import { logger } from "../config/logger.js";
import { prisma } from "../config/prisma.js";
import { redis } from "../config/redis.js";
import { purgeWebsitePages } from "../modules/websites/services/purge-website-pages.js";

/**
 * Data migrations can change a published site (e.g. 20261208150000_temple_phone_header fixed the
 * Temple Connect header on phones), but live pages stay cached for up to 24 hours. Bump this name
 * with such a migration: the first start after the deploy clears the cached pages of every
 * Temple Connect site once, so visitors see the fix straight away. Also bump it when the frontend's
 * live-page script changes for temple sites (deploy the frontend first, then the backend).
 */
const REFRESH_NAME = "temple-live-refresh:2026-12-09-multi-offering-booking";

export async function refreshTempleLivePages(): Promise<void> {
  try {
    // Only the first backend start after the deploy does the refresh.
    const first = await redis.set(REFRESH_NAME, new Date().toISOString(), "NX");
    if (first !== "OK") return;
    const sites = await prisma.website.findMany({
      where: { templeSchedule: { not: null as never } },
      select: { id: true },
    });
    for (const site of sites) purgeWebsitePages(site.id, "temple live refresh");
    logger.info({ sites: sites.length, refresh: REFRESH_NAME }, "Temple Connect live pages refreshed");
  } catch (error) {
    logger.warn({ err: error }, "Temple Connect live pages were not refreshed");
  }
}
