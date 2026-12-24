import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { mediaUrl } from "../media/services/media.service.js";
import { translationSyncService } from "../site-languages/services/translation-sync.service.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { scopeFor } from "../websites/services/website.service.js";
import { productFacts, retireProduct, syncCourseProduct, syncWorkshopProduct } from "./institute-products.js";
import {
  readInstituteCourses,
  readInstituteWorkshops,
  uniqueId,
  type InstituteCourse,
  type InstituteImage,
  type InstituteWorkshop,
} from "./institute.types.js";

const json = (value: unknown) => value as Prisma.InputJsonValue;
const select = { id: true, clientId: true, instituteCourses: true, instituteWorkshops: true } as const;

/** The institute website the actor may manage; 404 for any other website. */
async function load(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({ where: { id: websiteId, ...scopeFor(actor) }, select });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (website.instituteCourses == null) throw new AppError(404, "This website has no courses section", "INSTITUTE_SITE_NOT_FOUND");
  return website;
}

/** Live seats and photo from the linked products. */
async function withFacts<T extends { productId: string; seats: number; image: InstituteImage }>(websiteId: string, list: T[]): Promise<T[]> {
  const facts = await productFacts(websiteId, list.map((item) => item.productId));
  return list.map((item) => {
    const fact = facts.get(item.productId);
    return fact ? { ...item, seats: fact.seats, image: item.image.url ? item.image : { ...item.image, url: fact.imageUrl } } : item;
  });
}

/** Keeps saved ids; new items get one from their name. */
function withIds<T extends { id: string; name: string }>(items: T[], previous: { id: string }[]): T[] {
  const known = new Set(previous.map((p) => p.id));
  const taken = new Set(items.filter((i) => i.id && known.has(i.id)).map((i) => i.id));
  return items.map((item) => (item.id && known.has(item.id) ? item : { ...item, id: uniqueId(item.name, taken) }));
}

const image = (img: InstituteImage): InstituteImage => ({ mediaId: img.mediaId, url: img.mediaId ? mediaUrl(img.mediaId) : img.url });

/** Courses and workshops (institute templates). Saving updates their shop products and the live pages straight away. */
export const instituteService = {
  async courses(websiteId: string, actor: AuthUser): Promise<InstituteCourse[]> {
    return withFacts(websiteId, readInstituteCourses((await load(websiteId, actor)).instituteCourses) ?? []);
  },

  async saveCourses(websiteId: string, actor: AuthUser, input: InstituteCourse[]): Promise<InstituteCourse[]> {
    const site = await load(websiteId, actor);
    const previous = readInstituteCourses(site.instituteCourses) ?? [];
    const courses: InstituteCourse[] = [];
    for (const course of withIds(input, previous)) {
      const clean = { ...course, image: image(course.image) };
      const known = previous.find((p) => p.id === course.id);
      const productId = await syncCourseProduct(site, { ...clean, productId: known?.productId ?? "" });
      courses.push({ ...clean, productId });
    }
    for (const gone of previous.filter((p) => !courses.some((c) => c.productId === p.productId))) await retireProduct(websiteId, gone.productId);
    await prisma.website.update({ where: { id: websiteId }, data: { instituteCourses: json(courses) } });
    purgeWebsitePages(websiteId, "institute courses");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return withFacts(websiteId, courses);
  },

  async workshops(websiteId: string, actor: AuthUser): Promise<InstituteWorkshop[]> {
    return withFacts(websiteId, readInstituteWorkshops((await load(websiteId, actor)).instituteWorkshops) ?? []);
  },

  async saveWorkshops(websiteId: string, actor: AuthUser, input: InstituteWorkshop[]): Promise<InstituteWorkshop[]> {
    const site = await load(websiteId, actor);
    const previous = readInstituteWorkshops(site.instituteWorkshops) ?? [];
    const workshops: InstituteWorkshop[] = [];
    for (const workshop of withIds(input, previous)) {
      const clean = { ...workshop, image: image(workshop.image) };
      const known = previous.find((p) => p.id === workshop.id);
      const productId = await syncWorkshopProduct(site, { ...clean, productId: known?.productId ?? "" });
      workshops.push({ ...clean, productId });
    }
    workshops.sort((a, b) => a.date.localeCompare(b.date));
    for (const gone of previous.filter((p) => !workshops.some((w) => w.productId === p.productId))) await retireProduct(websiteId, gone.productId);
    await prisma.website.update({ where: { id: websiteId }, data: { instituteWorkshops: json(workshops) } });
    purgeWebsitePages(websiteId, "institute workshops");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return withFacts(websiteId, workshops);
  },

  /**
   * New website from an institute template: links each starting course / workshop to the sample product of the
   * same name (made with its photo), or makes the product when there is none.
   */
  async linkTemplateProducts(websiteId: string): Promise<void> {
    const site = await prisma.website.findUnique({ where: { id: websiteId }, select });
    if (!site || site.instituteCourses == null) return;
    const products = await prisma.product.findMany({
      where: { websiteId },
      select: { id: true, name: true, images: true, variants: { select: { name: true, quantity: true } } },
    });
    const link = async <T extends { name: string; image: InstituteImage; productId: string; seats: number }>(item: T, sync: (i: T) => Promise<string>) => {
      // Older sites named course products "<course> course".
      const names = [item.name.toLowerCase(), `${item.name.toLowerCase()} course`];
      const found = products.find((p) => names.includes(p.name.toLowerCase()));
      const first = found && Array.isArray(found.images) ? (found.images[0] as { mediaId?: string } | undefined) : undefined;
      const img = first?.mediaId ? { mediaId: first.mediaId, url: mediaUrl(first.mediaId) } : item.image;
      // Seats already sold on an existing product stay sold.
      const seatRow = found?.variants.find((v) => v.name === "Seat reservation") ?? (found?.variants.length === 1 ? found.variants[0] : undefined);
      const linked = { ...item, image: img, productId: found?.id ?? "", seats: seatRow ? seatRow.quantity : item.seats };
      return { ...linked, productId: await sync(linked) };
    };
    const courses = [];
    for (const c of readInstituteCourses(site.instituteCourses) ?? []) courses.push(await link(c, (i) => syncCourseProduct(site, i)));
    const workshops = [];
    for (const w of readInstituteWorkshops(site.instituteWorkshops) ?? []) workshops.push(await link(w, (i) => syncWorkshopProduct(site, i)));
    await prisma.website.update({ where: { id: websiteId }, data: { instituteCourses: json(courses), instituteWorkshops: json(workshops) } });
  },
};
