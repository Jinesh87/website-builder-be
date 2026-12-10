/**
 * The shop product behind each course and workshop: it takes the fees through the normal cart and orders.
 * A course product has one "Fee" choice with three prices (Application fee, Seat reservation, Full course fee);
 * a workshop product has one price. Variants are updated in place, so carts and order history keep pointing at them.
 */
import { randomUUID } from "node:crypto";
import type { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../../config/prisma.js";
import { mediaUrl } from "../media/services/media.service.js";
import { variantKey } from "../shop/services/shop.service.js";
import {
  APPLICATION_FEE,
  COURSE_GROUP,
  FEE_OPTION,
  FULL_COURSE_FEE,
  SEAT_RESERVATION,
  WORKSHOP_GROUP,
  slugify,
  type InstituteCourse,
  type InstituteImage,
  type InstituteWorkshop,
} from "./institute.types.js";

/** Application fees are not limited by seats. */
const OPEN_STOCK = 9999;
const paise = (rupees: number) => Math.round(rupees * 100);
type Site = { id: string; clientId: string };
type VariantPlan = { name: string; pricePaise: number; quantity: number };
type ProductPlan = {
  name: string;
  description: string;
  image: InstituteImage;
  optionSets: Prisma.InputJsonValue;
  variants: VariantPlan[];
};

/** The category of a group ("Course fees" in Courses), made when missing. */
async function categoryFor(site: Site, group: string, name: string): Promise<string> {
  const found = await prisma.shopCategory.findFirst({ where: { websiteId: site.id, group }, select: { id: true } });
  if (found) return found.id;
  const taken = await prisma.shopCategory.count({ where: { websiteId: site.id, slug: slugify(name) } });
  const created = await prisma.shopCategory.create({
    data: { websiteId: site.id, clientId: site.clientId, name, slug: taken ? `${slugify(name)}-${randomUUID().slice(0, 4)}` : slugify(name), group },
    select: { id: true },
  });
  return created.id;
}

async function freeSlug(websiteId: string, name: string, productId: string | null): Promise<string> {
  const base = slugify(name);
  for (let n = 1; ; n += 1) {
    const slug = n === 1 ? base : `${base}-${n}`;
    const clash = await prisma.product.findFirst({ where: { websiteId, slug, ...(productId ? { NOT: { id: productId } } : {}) }, select: { id: true } });
    if (!clash) return slug;
  }
}

/** Creates or updates the product; returns its id. */
async function upsert(site: Site, categoryId: string, productId: string, plan: ProductPlan): Promise<string> {
  const current = productId
    ? await prisma.product.findFirst({ where: { id: productId, websiteId: site.id }, include: { variants: true } })
    : null;
  const images = plan.image.mediaId ? [{ mediaId: plan.image.mediaId, alt: plan.name }] : [];
  const fields = {
    name: plan.name,
    slug: await freeSlug(site.id, plan.name, current?.id ?? null),
    description: plan.description.slice(0, 2000) || null,
    categoryId,
    listed: true,
    needsDelivery: false,
    optionSets: plan.optionSets,
    images: images as Prisma.InputJsonValue,
  };
  if (!current) {
    const created = await prisma.product.create({
      data: {
        ...fields,
        websiteId: site.id,
        clientId: site.clientId,
        variants: { create: plan.variants.map((v, i) => ({ id: randomUUID(), ...v, sortOrder: i })) },
      },
      select: { id: true },
    });
    return created.id;
  }
  await prisma.$transaction(async (tx) => {
    await tx.product.update({ where: { id: current.id }, data: fields });
    for (const [i, v] of plan.variants.entries()) {
      const match = current.variants.find((row) => row.name.toLowerCase() === v.name.toLowerCase());
      if (match) await tx.productVariant.update({ where: { id: match.id }, data: { ...v, sortOrder: i } });
      else await tx.productVariant.create({ data: { id: randomUUID(), productId: current.id, ...v, sortOrder: i } });
    }
    const keep = new Set(plan.variants.map((v) => v.name.toLowerCase()));
    const extra = current.variants.filter((row) => !keep.has(row.name.toLowerCase())).map((row) => row.id);
    // Old choices go; ones that orders still point at stay, out of stock.
    if (extra.length) {
      const ordered = await tx.shopOrderItem.findMany({ where: { variantId: { in: extra } }, select: { variantId: true }, distinct: ["variantId"] });
      const kept = new Set(ordered.map((row) => row.variantId));
      await tx.productVariant.deleteMany({ where: { id: { in: extra.filter((id) => !kept.has(id)) } } });
      if (kept.size) await tx.productVariant.updateMany({ where: { id: { in: [...kept].filter((id): id is string => Boolean(id)) } }, data: { quantity: 0 } });
    }
  });
  return current.id;
}

export async function syncCourseProduct(site: Site, course: InstituteCourse): Promise<string> {
  const categoryId = await categoryFor(site, COURSE_GROUP, "Course fees");
  const values = [APPLICATION_FEE, SEAT_RESERVATION, FULL_COURSE_FEE];
  const prices = [course.applicationFee, course.reservationFee, course.fullFee].map(paise);
  const optionSets = [
    {
      pricePaise: prices[0],
      costPaise: 0,
      options: [{ name: FEE_OPTION, values }],
      overrides: values.map((value, i) => ({ key: variantKey([value]), pricePaise: prices[i]! })),
    },
  ];
  return upsert(site, categoryId, course.productId, {
    name: course.name,
    description: course.summary,
    image: course.image,
    optionSets: optionSets as unknown as Prisma.InputJsonValue,
    variants: values.map((name, i) => ({ name, pricePaise: prices[i]!, quantity: i === 0 ? OPEN_STOCK : course.seats })),
  });
}

export async function syncWorkshopProduct(site: Site, workshop: InstituteWorkshop): Promise<string> {
  const categoryId = await categoryFor(site, WORKSHOP_GROUP, "Workshops");
  const price = paise(workshop.fee);
  return upsert(site, categoryId, workshop.productId, {
    name: workshop.name,
    description: workshop.description,
    image: workshop.image,
    optionSets: [{ pricePaise: price, costPaise: 0, options: [] }] as unknown as Prisma.InputJsonValue,
    variants: [{ name: "Standard", pricePaise: price, quantity: workshop.seats }],
  });
}

/** Removed course / workshop: its product goes, or is hidden when orders point at it. */
export async function retireProduct(websiteId: string, productId: string): Promise<void> {
  if (!productId) return;
  const ordered = await prisma.shopOrderItem.count({ where: { productId } });
  if (ordered > 0) await prisma.product.updateMany({ where: { id: productId, websiteId }, data: { listed: false } });
  else await prisma.product.deleteMany({ where: { id: productId, websiteId } });
}

export type ProductFacts = { slug: string; seats: number; imageUrl: string };

/** Slug (for the booking form), seats left and photo of each linked product. */
export async function productFacts(websiteId: string, ids: string[]): Promise<Map<string, ProductFacts>> {
  const wanted = ids.filter(Boolean);
  if (!wanted.length) return new Map();
  const rows = await prisma.product.findMany({
    where: { websiteId, id: { in: wanted } },
    select: { id: true, slug: true, images: true, variants: { select: { name: true, quantity: true } } },
  });
  return new Map(
    rows.map((row) => {
      const seatRow = row.variants.find((v) => v.name === SEAT_RESERVATION) ?? row.variants[0];
      const first = Array.isArray(row.images) ? (row.images[0] as { mediaId?: string } | undefined) : undefined;
      return [row.id, { slug: row.slug, seats: seatRow?.quantity ?? 0, imageUrl: first?.mediaId ? mediaUrl(first.mediaId) : "" }];
    }),
  );
}
