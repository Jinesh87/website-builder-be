/**
 * The "My tickets" page (Support portal) as a real page of the website, so the owner can design it in the
 * editor (design and the state shown on the canvas). Added when tickets are on and the page is missing;
 * the live site still adds a plain one until the owner publishes.
 */
import { randomUUID } from "node:crypto";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { SUPPORT_PORTAL_PATH } from "../utils/support-live-site.js";

const hasPortal = (sections: unknown) =>
  Array.isArray(sections) && sections.some((section) => (section as { type?: unknown })?.type === "support_portal");

/** Adds the page unless one is already at its address or already holds the portal. Returns true when added. */
export async function ensurePortalDraftPage(websiteId: string, clientId: string): Promise<boolean> {
  const pages = await prisma.page.findMany({ where: { websiteId }, select: { slug: true, sections: true, sortOrder: true } });
  if (pages.some((page) => page.slug === SUPPORT_PORTAL_PATH || hasPortal(page.sections))) return false;
  const sortOrder = pages.reduce((max, page) => Math.max(max, page.sortOrder + 1), 0);
  const section = {
    id: randomUUID(),
    type: "support_portal",
    hidden: false,
    settings: { background: "default", hideOnMobile: false },
    data: { variant: "classic", preview: "list", heading: "My tickets", text: "Follow your support requests and reply to our team." },
  };
  await prisma.$transaction([
    prisma.page.create({
      data: {
        websiteId,
        clientId,
        name: "My tickets",
        slug: SUPPORT_PORTAL_PATH,
        pageType: "CUSTOM",
        showInNav: false,
        sortOrder,
        seoTitle: "My tickets",
        seoDescription: "Follow your support tickets and reply to our team.",
        sections: [section],
      },
    }),
    // An editor open on the old page list can't save over this (it is asked to reload).
    prisma.website.update({ where: { id: websiteId }, data: { draftUpdatedAt: new Date() } }),
  ]);
  logger.info({ websiteId }, "Support portal page added to the website");
  return true;
}
