import { env } from "../config/env.js";
import { logger } from "../config/logger.js";
import { prisma } from "../config/prisma.js";
import { redis } from "../config/redis.js";
import type { Prisma } from "../generated/prisma/client.js";
import { purgeWebsitePages } from "../modules/websites/services/purge-website-pages.js";
import { upgradeAboutSections } from "./design-library/ecommerce/temple-connect.about.js";

/**
 * Websites made from Temple Connect (or a copy of it) get the requirement sheet's About page once: "Our history",
 * no customs list or timings box, four administrators. Both the editor's page and the live published version change
 * the same way, so the site shows no "unpublished changes" and visitors see it at once. Blocks the owner rebuilt are
 * left alone (see temple-connect.about.ts). Bump the name to run again after a change here.
 */
const UPGRADE_NAME = "temple-websites-upgrade:2026-12-23-about-v6";
const ASSETS = `${env.FRONTEND_URL}/template-assets/temple-connect`;
const TEMPLE_MARK = "data-wb-schedule-darshan";

type Section = { type?: string; data?: unknown };
type SnapshotPage = { slug?: string; sections?: Section[] };

const json = (value: unknown) => value as Prisma.InputJsonValue;
const isTemple = (header: unknown) => JSON.stringify(header ?? null).includes(TEMPLE_MARK);
const sectionsOf = (value: unknown) => (Array.isArray(value) ? (value as Section[]) : []);
/** Older Temple Connect sites have no header mark: their About page still has the template's administration cards. */
const isTempleAbout = (sections: Section[]) =>
  sections.some((s) => { const h = String((s.data as { html?: string } | undefined)?.html ?? ""); return h.includes('class="pill3"') && h.includes(">Thantri<"); });

/** The live snapshot with its About page upgraded, or null when nothing changes. */
export function upgradeSnapshotAbout(snapshot: unknown, assets: string): unknown | null {
  const pages = (snapshot as { pages?: SnapshotPage[] } | null)?.pages;
  if (!Array.isArray(pages)) return null;
  let changed = false;
  const next = pages.map((p) => {
    if (p.slug !== "/about") return p;
    const sections = upgradeAboutSections(sectionsOf(p.sections), assets);
    if (!sections) return p;
    changed = true;
    return { ...p, sections };
  });
  return changed ? { ...(snapshot as object), pages: next } : null;
}

export async function upgradeTempleWebsites(): Promise<void> {
  try {
    const first = await redis.set(UPGRADE_NAME, new Date().toISOString(), "NX");
    if (first !== "OK") return;
    const websites = await prisma.website.findMany({
      select: { id: true, header: true, liveVersion: { select: { id: true, snapshot: true } } },
    });
    let drafts = 0;
    let live = 0;
    for (const website of websites) {
      const about = await prisma.page.findFirst({ where: { websiteId: website.id, slug: "/about" }, select: { id: true, sections: true } });
      if (!isTemple(website.header) && !isTempleAbout(sectionsOf(about?.sections))) continue;
      const sections = about ? upgradeAboutSections(sectionsOf(about.sections), ASSETS) : null;
      if (about && sections) {
        await prisma.page.update({ where: { id: about.id }, data: { sections: json(sections) } });
        drafts += 1;
      }
      const snapshot = website.liveVersion ? upgradeSnapshotAbout(website.liveVersion.snapshot, ASSETS) : null;
      if (website.liveVersion && snapshot) {
        await prisma.websiteVersion.update({ where: { id: website.liveVersion.id }, data: { snapshot: json(snapshot) } });
        live += 1;
        purgeWebsitePages(website.id, "temple about upgrade");
      }
    }
    logger.info({ drafts, live, upgrade: UPGRADE_NAME }, "Temple Connect websites upgraded");
  } catch (error) {
    logger.warn({ err: error }, "Temple Connect websites were not upgraded");
  }
}
