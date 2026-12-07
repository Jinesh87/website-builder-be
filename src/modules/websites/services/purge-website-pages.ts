import { DomainStatus } from "../../../common/constants/website.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";

/**
 * Drops a website's cached live pages (free subdomain and every active custom domain) in the background.
 * For settings that are baked into the page HTML outside a publish: shop catalogue, chatbot widget.
 */
export function purgeWebsitePages(websiteId: string, reason: string): void {
  void (async () => {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: {
        subdomain: true,
        domains: { where: { status: DomainStatus.ACTIVE }, select: { hostname: true } },
      },
    });
    if (!website) return;
    // Loaded on demand so modules the live-site engine imports can call this without a startup cycle.
    const { liveSiteEngineService } = await import("./live-site-engine.service.js");
    await liveSiteEngineService.purgeWebsiteCache(
      website.subdomain,
      website.domains.map((domain) => domain.hostname),
    );
  })().catch((error: unknown) => {
    logger.warn({ err: error, websiteId, reason }, "Live page cache was not cleared");
  });
}
