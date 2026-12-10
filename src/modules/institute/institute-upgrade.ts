/**
 * Fashion Institute sites made before Courses / Workshops existed get them: the old per-course / per-workshop pages
 * give way to the shared course and workshop pages, the existing lists get their marks (owner edits kept), the
 * starting courses and workshops link to the existing fee products (sold seats kept), and the separate "Application
 * fee" product goes (each course has its own now). Both the draft and the live copy change, so the live site shows
 * it straight away without publishing the owner's unpublished edits. Runs by itself at startup (upgradeInstituteSites),
 * when a website is made from a Template Studio copy of the template (website.service create), and from Shop →
 * "Set up now" (setUpInstitute).
 */
import { randomUUID } from "node:crypto";
import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import { FASHION_DESIGN } from "../../seeder/design-library/ecommerce/fashion-institute.design.js";
import { FASHION_COURSES, FASHION_WORKSHOPS } from "../../seeder/design-library/ecommerce/fashion-institute.seed.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { scopeFor } from "../websites/services/website.service.js";
import { retireProduct } from "./institute-products.js";
import { feeStepFrom, markFooterHtml, markPageHtml } from "./institute-upgrade-marks.js";
import { instituteService } from "./institute.service.js";
import { INSTITUTE_TEMPLATE_KEY, canSetUpInstitute } from "./institute.types.js";

const OLD_DETAIL_PAGE = /^\/(course|workshop)-/;
type Section = { type?: string; data?: { html?: unknown } & Record<string, unknown> } & Record<string, unknown>;
type Footer = { imported?: { html?: unknown } & Record<string, unknown> } & Record<string, unknown>;
type SnapshotPage = { slug: string; sections: unknown } & Record<string, unknown>;
const json = (value: unknown) => value as Prisma.InputJsonValue;

function feeStep(): string {
  return feeStepFrom((FASHION_DESIGN.blocks.apply ?? []).map((b) => String((b.data as { html?: string }).html ?? "")).join(""));
}

function markSections(sections: unknown, slug: string, step: string): Section[] {
  return (Array.isArray(sections) ? (sections as Section[]) : []).map((section) => {
    const html = section.data?.html;
    if (section.type !== "imported_html" || typeof html !== "string") return section;
    return { ...section, data: { ...section.data, html: markPageHtml(html, slug, step) } };
  });
}

function markFooter<T extends Footer | null>(footer: T): T {
  const html = footer?.imported?.html;
  if (!footer || typeof html !== "string") return footer;
  return { ...footer, imported: { ...footer.imported, html: markFooterHtml(html) } };
}

/** The shared course / workshop pages a site is missing, from the template's current design. */
function newPages(slugs: string[]): { name: string; slug: string; sections: Record<string, unknown>[] }[] {
  const withIds = (list: unknown[] | undefined) => (list ?? []).map((section) => ({ ...(section as object), id: randomUUID() }));
  return [
    ...(slugs.includes("/course") ? [] : [{ name: "Course", slug: "/course", sections: withIds(FASHION_DESIGN.blocks.course) }]),
    ...(slugs.includes("/workshop") ? [] : [{ name: "Workshop", slug: "/workshop", sections: withIds(FASHION_DESIGN.blocks.workshop) }]),
  ];
}

/** The published copy visitors see, changed the same way as the draft. */
async function upgradeLive(versionId: string, step: string): Promise<void> {
  const version = await prisma.websiteVersion.findUnique({ where: { id: versionId }, select: { snapshot: true } });
  const snapshot = version?.snapshot as ({ pages?: SnapshotPage[]; footer?: Footer | null } & Record<string, unknown>) | undefined;
  if (!snapshot || !Array.isArray(snapshot.pages)) return;
  const kept = snapshot.pages.filter((page) => !OLD_DETAIL_PAGE.test(page.slug));
  const pages = [
    ...kept.map((page) => ({ ...page, sections: markSections(page.sections, page.slug, step) })),
    ...newPages(kept.map((page) => page.slug)).map((page) => ({
      ...page,
      id: randomUUID(),
      pageType: "CUSTOM",
      showInNav: false,
      seoTitle: null,
      seoDescription: null,
    })),
  ];
  await prisma.websiteVersion.update({ where: { id: versionId }, data: { snapshot: json({ ...snapshot, pages, footer: markFooter(snapshot.footer ?? null) }) } });
}

export async function upgradeSite(siteId: string): Promise<void> {
  const site = await prisma.website.findUnique({
    where: { id: siteId },
    select: { id: true, clientId: true, footer: true, instituteCourses: true, liveVersionId: true, pages: { orderBy: { sortOrder: "asc" } } },
  });
  if (!site || !canSetUpInstitute(site)) return;
  const step = feeStep();
  const oldDetail = site.pages.filter((page) => OLD_DETAIL_PAGE.test(page.slug));
  const at = oldDetail[0]?.sortOrder ?? site.pages.length;

  await prisma.$transaction(async (tx) => {
    for (const page of site.pages.filter((p) => !OLD_DETAIL_PAGE.test(p.slug))) {
      await tx.page.update({ where: { id: page.id }, data: { sections: json(markSections(page.sections, page.slug, step)) } });
    }
    await tx.page.deleteMany({ where: { id: { in: oldDetail.map((page) => page.id) } } });
    for (const [i, page] of newPages(site.pages.map((p) => p.slug)).entries()) {
      await tx.page.create({
        data: { ...page, sections: json(page.sections), websiteId: site.id, clientId: site.clientId, pageType: "CUSTOM", showInNav: false, templateKey: INSTITUTE_TEMPLATE_KEY, sortOrder: at + i },
      });
    }
    await tx.website.update({
      where: { id: site.id },
      data: {
        instituteCourses: json(structuredClone(FASHION_COURSES)),
        instituteWorkshops: json(structuredClone(FASHION_WORKSHOPS)),
        footer: json(markFooter(site.footer as Footer | null)),
        // An editor open on the old pages can't save over this (it is asked to reload).
        draftUpdatedAt: new Date(),
      },
    });
  });
  if (site.liveVersionId) await upgradeLive(site.liveVersionId, step);

  await instituteService.linkTemplateProducts(site.id);
  // Each course now has its own application fee: the shared one goes (kept hidden if it has orders).
  const oldFees = await prisma.product.findMany({ where: { websiteId: site.id, category: { group: "Admissions" } }, select: { id: true } });
  for (const product of oldFees) await retireProduct(site.id, product.id);
  await prisma.shopCategory.deleteMany({ where: { websiteId: site.id, group: "Admissions", products: { none: {} } } });
  purgeWebsitePages(site.id, "institute setup");
}

/** Shop → "Set up now" (in case the startup upgrade missed a site). */
export async function setUpInstitute(websiteId: string, actor: AuthUser): Promise<void> {
  const site = await prisma.website.findFirst({ where: { id: websiteId, ...scopeFor(actor) }, select: { instituteCourses: true, pages: { select: { templateKey: true, slug: true, sections: true } } } });
  if (!site) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!canSetUpInstitute(site)) throw new AppError(409, "This website can't get Courses and Workshops.", "INSTITUTE_SETUP_NOT_AVAILABLE");
  await upgradeSite(websiteId);
}

/** Every start: Fashion Institute sites still without Courses / Workshops get them (each once). */
export async function upgradeInstituteSites(): Promise<void> {
  try {
    const sites = await prisma.website.findMany({
      where: { instituteCourses: { equals: Prisma.DbNull }, pages: { some: { OR: [{ templateKey: INSTITUTE_TEMPLATE_KEY }, { slug: { in: ["/apply", "/course"] } }] } } },
      select: { id: true, instituteCourses: true, pages: { select: { templateKey: true, slug: true, sections: true } } },
    }).then((list) => list.filter(canSetUpInstitute));
    for (const site of sites) {
      await upgradeSite(site.id).catch((err: unknown) => logger.warn({ err, websiteId: site.id }, "Institute site not upgraded"));
    }
    if (sites.length) logger.info({ sites: sites.length }, "Fashion Institute sites got Courses & Workshops");
  } catch (error) {
    logger.warn({ err: error }, "Fashion Institute sites were not upgraded");
  }
}
