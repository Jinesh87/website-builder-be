/**
 * School fees: set per class in Shop → Classes, seats & fees. Two hidden shop products carry them through the cart and
 * orders: the application fee, and the admission fee with the registration fee inside. Choices are updated in place, so
 * carts and past orders keep pointing at them; a class without a fee has no choice to pay.
 */
import { randomUUID } from "node:crypto";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { variantKey } from "../shop/services/shop.service.js";
import { ADMISSION_FEE, APPLICATION_FEE, FEE_CATEGORY, FEE_GROUP, payable, type SchoolClass } from "./school.types.js";

/** Seats limit admissions, not payments. */
const OPEN_STOCK = 9999;
type Site = { id: string; clientId: string };
type Tx = Prisma.TransactionClient;

const ABOUT: Record<string, string> = {
  [APPLICATION_FEE]: "Paid once with the admission application. Non-refundable.",
  [ADMISSION_FEE]: "One-time fee with the registration fee included, paid after the school approves the application.",
};

async function category(tx: Tx, site: Site): Promise<string> {
  const found = await tx.shopCategory.findFirst({ where: { websiteId: site.id, group: FEE_GROUP }, select: { id: true } });
  if (found) return found.id;
  const slug = `admission-fees-${randomUUID().slice(0, 6)}`;
  return (await tx.shopCategory.create({ data: { websiteId: site.id, clientId: site.clientId, name: FEE_CATEGORY, slug, group: FEE_GROUP }, select: { id: true } })).id;
}

async function syncFee(tx: Tx, site: Site, categoryId: string, name: string, prices: { name: string; pricePaise: number }[]): Promise<void> {
  const current = await tx.product.findFirst({ where: { websiteId: site.id, categoryId, name }, include: { variants: true } });
  if (!current && !prices.length) return;
  const fields = {
    name,
    description: ABOUT[name]!,
    categoryId,
    listed: prices.length > 0,
    needsDelivery: false,
    returnsEnabled: false,
    ...(prices.length
      ? {
          optionSets: [
            {
              pricePaise: prices[0]!.pricePaise,
              costPaise: 0,
              options: [{ name: "Class", values: prices.map((p) => p.name) }],
              overrides: prices.map((p) => ({ key: variantKey([p.name]), pricePaise: p.pricePaise })),
            },
          ] as unknown as Prisma.InputJsonValue,
        }
      : {}),
  };
  const variants = prices.map((p, sortOrder) => ({ ...p, quantity: OPEN_STOCK, sortOrder }));
  if (!current) {
    const base = name.toLowerCase().replace(/ /g, "-");
    const taken = await tx.product.count({ where: { websiteId: site.id, slug: base } });
    await tx.product.create({ data: { ...fields, slug: taken ? `${base}-${randomUUID().slice(0, 6)}` : base, websiteId: site.id, clientId: site.clientId, variants: { create: variants } } });
    return;
  }
  await tx.product.update({ where: { id: current.id }, data: fields });
  for (const variant of variants) {
    const match = current.variants.find((row) => row.name === variant.name);
    if (match) await tx.productVariant.update({ where: { id: match.id }, data: variant });
    else await tx.productVariant.create({ data: { ...variant, productId: current.id } });
  }
  const gone = current.variants.filter((row) => !variants.some((v) => v.name === row.name)).map((row) => row.id);
  if (!gone.length) return;
  // Paid choices stay for the order history, but can't be bought again.
  await tx.productVariant.deleteMany({ where: { id: { in: gone }, orderItems: { none: {} } } });
  await tx.productVariant.updateMany({ where: { id: { in: gone } }, data: { quantity: 0 } });
}

export async function syncFees(tx: Tx, site: Site, classes: SchoolClass[]): Promise<void> {
  const categoryId = await category(tx, site);
  const prices = (fee: (c: SchoolClass) => number) => classes.filter((c) => fee(c) > 0).map((c) => ({ name: c.name, pricePaise: fee(c) * 100 }));
  await syncFee(tx, site, categoryId, APPLICATION_FEE, prices((c) => payable(c).application));
  await syncFee(tx, site, categoryId, ADMISSION_FEE, prices((c) => payable(c).admission));
}

/** A copy of the school template starts without the fee products; they are made when the school opens its classes. */
export async function ensureFees(site: Site, classes: SchoolClass[]): Promise<void> {
  const ready = await prisma.product.count({ where: { websiteId: site.id, category: { group: FEE_GROUP } } });
  if (!ready) await prisma.$transaction((tx) => syncFees(tx, site, classes));
}
