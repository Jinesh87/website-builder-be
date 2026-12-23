import { env } from "../config/env.js";
import { logger } from "../config/logger.js";
import { prisma } from "../config/prisma.js";
import { redis } from "../config/redis.js";
import type { Prisma } from "../generated/prisma/client.js";
import { withHeroSlides } from "./design-library/ecommerce/temple-connect.hero-slides.js";
import { upgradeAboutSections } from "./design-library/ecommerce/temple-connect.about.js";

/**
 * Copies of Temple Connect (Super Admin / client templates made from it, and the Template Studio websites they are
 * designed in) get the template's newer features once: the home banner slider and the About page of the requirement sheet ("Our history", no customs or timings, four administrators).
 * Websites already made from a template are left to their owners. Bump the name to run again after a change here.
 */
const UPGRADE_NAME = "temple-copies-upgrade:2026-12-23-about-v6";
const ASSETS = `${env.FRONTEND_URL}/template-assets/temple-connect`;
const TEMPLE_MARK = "data-wb-schedule-darshan";

type Section = { type?: string; data?: unknown };

const isTemple = (header: unknown) => JSON.stringify(header ?? null).includes(TEMPLE_MARK);

/** Home: the first block becomes the slider. About: "Our history" after the first block. Null = nothing to change. */
export function upgradeTempleSections(slug: string, sections: Section[]): Section[] | null {
  if (slug === "/" && sections[0]) {
    const first = withHeroSlides(sections[0] as Section & { data: unknown }, ASSETS);
    return first === sections[0] ? null : [first, ...sections.slice(1)];
  }
  if (slug === "/about") return upgradeAboutSections(sections, ASSETS);
  return null;
}

const json = (value: unknown) => value as Prisma.InputJsonValue;

export async function upgradeTempleCopies(): Promise<void> {
  try {
    const first = await redis.set(UPGRADE_NAME, new Date().toISOString(), "NX");
    if (first !== "OK") return;
    const templates = await prisma.websiteTemplate.findMany({
      where: { key: { not: "temple-connect" } },
      select: { id: true, header: true, pages: true, sourceWebsiteId: true },
    });
    let changedTemplates = 0;
    let changedPages = 0;
    for (const template of templates.filter((t) => isTemple(t.header))) {
      const pages = Array.isArray(template.pages) ? (template.pages as { slug?: string; sections?: Section[] }[]) : [];
      let changed = false;
      const next = pages.map((p) => {
        const sections = upgradeTempleSections(p.slug ?? "", Array.isArray(p.sections) ? p.sections : []);
        if (!sections) return p;
        changed = true;
        return { ...p, sections };
      });
      if (changed) {
        await prisma.websiteTemplate.update({ where: { id: template.id }, data: { pages: json(next) } });
        changedTemplates += 1;
      }
      if (!template.sourceWebsiteId) continue;
      const studioPages = await prisma.page.findMany({
        where: { websiteId: template.sourceWebsiteId, slug: { in: ["/", "/about"] } },
        select: { id: true, slug: true, sections: true },
      });
      for (const page of studioPages) {
        const sections = upgradeTempleSections(page.slug, Array.isArray(page.sections) ? (page.sections as Section[]) : []);
        if (!sections) continue;
        await prisma.page.update({ where: { id: page.id }, data: { sections: json(sections) } });
        changedPages += 1;
      }
    }
    logger.info({ templates: changedTemplates, studioPages: changedPages, upgrade: UPGRADE_NAME }, "Temple Connect copies upgraded");
  } catch (error) {
    logger.warn({ err: error }, "Temple Connect copies were not upgraded");
  }
}
