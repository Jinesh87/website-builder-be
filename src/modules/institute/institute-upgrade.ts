/**
 * Shop → "Set up Courses & Workshops" for Fashion Institute sites made before those sections existed:
 * the old per-course / per-workshop pages give way to the shared course and workshop pages, the existing lists get
 * their marks (owner edits kept), the starting courses and workshops link to the existing fee products, and the old
 * separate "Application fee" product goes (each course has its own now). A published site is republished.
 */
import { randomUUID } from "node:crypto";
import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { FASHION_DESIGN } from "../../seeder/design-library/ecommerce/fashion-institute.design.js";
import { FASHION_COURSES, FASHION_WORKSHOPS } from "../../seeder/design-library/ecommerce/fashion-institute.seed.js";
import { scopeFor, websiteService } from "../websites/services/website.service.js";
import { retireProduct } from "./institute-products.js";
import { feeStepFrom, markFooterHtml, markPageHtml } from "./institute-upgrade-marks.js";
import { instituteService } from "./institute.service.js";
import { INSTITUTE_TEMPLATE_KEY as TEMPLATE_KEY, canSetUpInstitute } from "./institute.types.js";

const OLD_DETAIL_PAGE = /^\/(course|workshop)-/;
type Section = { id?: string; type?: string; data?: { html?: unknown } & Record<string, unknown> } & Record<string, unknown>;
const json = (value: unknown) => value as Prisma.InputJsonValue;


function markSections(sections: unknown, slug: string, feeStep: string): Section[] {
  return (Array.isArray(sections) ? (sections as Section[]) : []).map((section) => {
    const html = section.data?.html;
    if (section.type !== "imported_html" || typeof html !== "string") return section;
    return { ...section, data: { ...section.data, html: markPageHtml(html, slug, feeStep) } };
  });
}

const withIds = (sections: unknown[] | undefined) => (sections ?? []).map((section) => ({ ...(section as object), id: randomUUID() }));

export async function setUpInstitute(websiteId: string, actor: AuthUser): Promise<void> {
  const site = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, clientId: true, footer: true, instituteCourses: true, liveVersionId: true, pages: { orderBy: { sortOrder: "asc" } } },
  });
  if (!site) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!canSetUpInstitute(site)) throw new AppError(409, "This website can't get Courses and Workshops.", "INSTITUTE_SETUP_NOT_AVAILABLE");

  const blocks = FASHION_DESIGN.blocks;
  const feeStep = feeStepFrom(String((blocks.apply ?? []).map((b) => (b.data as { html?: string }).html ?? "").join("")));
  const oldDetail = site.pages.filter((page) => OLD_DETAIL_PAGE.test(page.slug));
  const at = oldDetail[0]?.sortOrder ?? site.pages.length;
  const footer = site.footer as { imported?: { html?: unknown } } | null;
  const footerHtml = footer?.imported?.html;

  await prisma.$transaction(async (tx) => {
    for (const page of site.pages.filter((p) => !OLD_DETAIL_PAGE.test(p.slug))) {
      await tx.page.update({ where: { id: page.id }, data: { sections: json(markSections(page.sections, page.slug, feeStep)) } });
    }
    await tx.page.deleteMany({ where: { id: { in: oldDetail.map((page) => page.id) } } });
    const has = (slug: string) => site.pages.some((page) => page.slug === slug);
    const extra = [
      ...(has("/course") ? [] : [{ name: "Course", slug: "/course", sections: withIds(blocks.course) }]),
      ...(has("/workshop") ? [] : [{ name: "Workshop", slug: "/workshop", sections: withIds(blocks.workshop) }]),
    ];
    for (const [i, page] of extra.entries()) {
      await tx.page.create({
        data: { ...page, sections: json(page.sections), websiteId: site.id, clientId: site.clientId, pageType: "CUSTOM", showInNav: false, templateKey: TEMPLATE_KEY, sortOrder: at + i },
      });
    }
    await tx.website.update({
      where: { id: site.id },
      data: {
        instituteCourses: json(structuredClone(FASHION_COURSES)),
        instituteWorkshops: json(structuredClone(FASHION_WORKSHOPS)),
        ...(footer && typeof footerHtml === "string" ? { footer: json({ ...footer, imported: { ...footer.imported, html: markFooterHtml(footerHtml) } }) } : {}),
        draftUpdatedAt: new Date(),
      },
    });
  });

  await instituteService.linkTemplateProducts(site.id);
  // Each course now has its own application fee: the old shared one goes (kept hidden if it has orders).
  const oldFees = await prisma.product.findMany({ where: { websiteId: site.id, category: { group: "Admissions" } }, select: { id: true } });
  for (const product of oldFees) await retireProduct(site.id, product.id);
  await prisma.shopCategory.deleteMany({ where: { websiteId: site.id, group: "Admissions", products: { none: {} } } });

  if (site.liveVersionId) {
    const { draftUpdatedAt } = await prisma.website.findUniqueOrThrow({ where: { id: site.id }, select: { draftUpdatedAt: true } });
    await websiteService.publish(site.id, { expectedDraftUpdatedAt: draftUpdatedAt.toISOString() }, actor);
  }
}
