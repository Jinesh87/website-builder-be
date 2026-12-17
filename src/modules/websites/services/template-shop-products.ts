/**
 * Sample products a template brings into a new website (Shop → Products), so the site looks complete on day one.
 * The owner edits or deletes them like any other product.
 */
import { randomUUID } from "node:crypto";
import type { Prisma } from "../../../generated/prisma/client.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { mediaService } from "../../media/services/media.service.js";
import { readObject } from "../../../common/storage/object-storage.js";
import { expandOptionSets, variantKey } from "../../shop/services/shop.service.js";
import type { ShopOptionSetInput } from "../../shop/types/shop.types.js";
import type { TemplateSampleProduct } from "../../../seeder/design-library/templates.js";

function slugify(name: string): string {
  // "Lumière" → "lumiere", not "lumi-re".
  return name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "item";
}

function optionSet(product: TemplateSampleProduct): ShopOptionSetInput {
  const pricePaise = Math.round(product.price * 100);
  const option = product.option;
  if (!option) return { pricePaise, costPaise: 0, options: [] };
  // A second choice (e.g. ring Size and Metal): every combination has the product's price.
  if (product.moreOptions?.length) return { pricePaise, costPaise: 0, options: [option, ...product.moreOptions].map(({ name, values }) => ({ name, values })) };
  const overrides = (option.prices ?? [])
    .map((price, index) => ({ key: variantKey([option.values[index] ?? ""]), pricePaise: Math.round(price * 100) }))
    .filter((row, index) => option.values[index] !== undefined && row.pricePaise !== pricePaise);
  return { pricePaise, costPaise: 0, options: [{ name: option.name, values: option.values }], ...(overrides.length ? { overrides } : {}) };
}

/** The bytes and name of a Template Studio picture given by its media url, or null when it's gone. */
async function replacementFile(url: string): Promise<{ buffer: Buffer; fileName: string } | null> {
  const id = /\/media\/files\/([0-9a-f-]{36})/i.exec(url)?.[1];
  const file = id ? await prisma.mediaFile.findUnique({ where: { id }, select: { storageKey: true, fileName: true } }) : null;
  return file ? { buffer: await readObject(file.storageKey), fileName: file.fileName } : null;
}

/** The template's own picture: its SVG drawing, or the photo downloaded from its public URL. */
async function pictureBytes(picture: NonNullable<TemplateSampleProduct["image"]>): Promise<Buffer> {
  if ("svg" in picture) return Buffer.from(picture.svg);
  const response = await fetch(picture.url, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`Picture ${picture.url} answered ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

/**
 * Saves each distinct sample picture once to the website's media library; returns fileName → media id.
 * A picture Super Admin replaced is copied from Template Studio instead (the template's drawing if that fails).
 */
async function storePictures(
  websiteId: string,
  clientId: string,
  userId: string,
  products: TemplateSampleProduct[],
  replaced: ReadonlyMap<string, string>,
): Promise<Map<string, string>> {
  const stored = new Map<string, string>();
  for (const product of products) {
    const picture = product.image;
    if (!picture || stored.has(picture.fileName)) continue;
    try {
      const replacementUrl = replaced.get(picture.fileName);
      const replacement = replacementUrl ? await replacementFile(replacementUrl).catch(() => null) : null;
      const view = await mediaService.storeImportAsset({
        clientId,
        websiteId,
        userId,
        buffer: replacement?.buffer ?? (await pictureBytes(picture)),
        fileName: replacement?.fileName ?? picture.fileName,
        altText: product.category,
      });
      stored.set(picture.fileName, view.id);
    } catch (error) {
      logger.warn({ err: error, websiteId, file: picture.fileName }, "Template sample picture not saved");
    }
  }
  return stored;
}

/** Creates the template's sample products. Never fails website creation: problems are logged. */
export async function createTemplateProducts(
  websiteId: string,
  clientId: string,
  userId: string,
  products: TemplateSampleProduct[],
  /** Super Admin's replacement photos: picture file name → Template Studio media url. */
  replaced: ReadonlyMap<string, string> = new Map(),
): Promise<void> {
  try {
    const pictures = await storePictures(websiteId, clientId, userId, products, replaced);
    const categories = await prisma.shopCategory.findMany({ where: { websiteId }, select: { id: true, name: true } });
    const categoryId = new Map(categories.map((category) => [category.name.toLowerCase(), category.id]));
    const used = new Set<string>();
    const rows: Prisma.ProductUncheckedCreateInput[] = products.map((product) => {
      let slug = slugify(product.name);
      for (let n = 2; used.has(slug); n += 1) slug = `${slugify(product.name)}-${n}`;
      used.add(slug);
      const { stored, variants } = expandOptionSets([optionSet(product)]);
      const category = categoryId.get(product.category.toLowerCase());
      const mediaId = product.image ? pictures.get(product.image.fileName) : undefined;
      return {
        id: randomUUID(),
        name: product.name,
        slug,
        description: product.description ?? null,
        optionSets: stored as unknown as Prisma.InputJsonValue,
        images: mediaId ? [{ mediaId, alt: product.name }] : [],
        websiteId,
        clientId,
        categoryId: category ?? null,
        needsDelivery: product.needsDelivery !== false,
        ...(product.priceMode ? { priceMode: product.priceMode } : {}),
        ...(product.details?.length ? { details: product.details as Prisma.InputJsonValue } : {}),
        variants: {
          create: variants.map((variant, order) => ({
            id: randomUUID(),
            name: variant.name,
            pricePaise: variant.pricePaise,
            quantity: product.stock,
            sortOrder: order,
          })),
        },
      };
    });
    // One transaction shares one now(): stamp each product a millisecond apart so the template's order is kept.
    const start = Date.now();
    await prisma.$transaction(rows.map((data, index) => prisma.product.create({ data: { ...data, createdAt: new Date(start + index) } })));
  } catch (error) {
    logger.warn({ err: error, websiteId }, "Template sample products not created");
  }
}
