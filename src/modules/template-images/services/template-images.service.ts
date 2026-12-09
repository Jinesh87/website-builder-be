import { createHash } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { templateOrigin } from "../../websites/services/admin-template-rules.js";
import { ensureTemplateStudio } from "../../websites/services/template-studio.js";
import { collectTemplateImages, replaceImageUrls } from "./template-image-refs.js";
import { collectEmptySpots, fillEmptySpots } from "./template-image-slots.js";
import { collectProductPictures, PRODUCT_PREFIX } from "./template-product-pictures.js";
import {
  addPreviewProducts,
  previewProductKey,
  previewProductPages,
  previewProductsOf,
} from "./template-preview-products.js";
import { WEBSITE_TEMPLATE_SEEDS } from "../../../seeder/design-library/templates.js";

/** A picture of a built-in template as Super Admin sees it in "Change pictures". */
export type TemplateImageView = {
  /** The picture in the template's code, or an empty spot's key (`slot:…`); the id to replace or reset it. */
  originalUrl: string;
  /** What websites and the gallery get: the replacement, or the original (one of its sizes). */
  url: string;
  alt: string;
  /** Pages (and Header / Footer) it appears on. */
  places: string[];
  replaced: boolean;
  /** An empty spot the template draws a placeholder for; `url` is "" until a picture is chosen. */
  spot: boolean;
  /** A sample product photo (Shop → Products of new websites); `alt` names its products, `places` starts with "Shop products". */
  product: boolean;
  /** A product card only the template's preview and gallery show (also `product` and `spot`); websites don't get it. */
  previewOnly: boolean;
};

/** Place name shown for sample product photos; the dialog filters on it. */
export const SHOP_PRODUCTS_PLACE = "Shop products";

const sampleProducts = (key: string) => WEBSITE_TEMPLATE_SEEDS.find((seed) => seed.key === key)?.shopDefaults?.products;

export type TemplateImagesView = {
  template: { id: string; key: string; name: string };
  images: TemplateImageView[];
  /** Template Studio's media library, where template pictures are uploaded and picked. */
  mediaClientId: string;
};

const hashOf = (url: string) => createHash("sha256").update(url).digest("hex");

const NOT_FOUND = () => new AppError(404, "Template not found", "TEMPLATE_NOT_FOUND");

async function replacementsFor(templateId: string): Promise<Map<string, string>> {
  const rows = await prisma.templateImageOverride.findMany({ where: { templateId }, select: { originalUrl: true, url: true } });
  return new Map(rows.map((row) => [row.originalUrl, row.url]));
}

/** Pages of template content (`{ pages }`) or of a preview (`{ site: { pages } }`). */
function pagesOf(content: unknown): unknown {
  const value = content as { pages?: unknown; site?: { pages?: unknown } } | null;
  return value?.pages ?? value?.site?.pages;
}

/** Super Admin: replaces pictures of built-in templates (admin-made ones change them in Template Studio). */
class TemplateImagesService {
  private async builtInOrThrow(templateId: string) {
    const template = await prisma.websiteTemplate.findFirst({
      where: { id: templateId, clientId: null },
      select: { id: true, key: true, name: true, header: true, footer: true, pages: true },
    });
    if (!template) throw NOT_FOUND();
    if (templateOrigin(template) !== "BUILT_IN") {
      throw new AppError(400, "Change this template's pictures in Template Studio with Edit design.", "TEMPLATE_NOT_BUILT_IN");
    }
    return template;
  }

  async list(templateId: string): Promise<TemplateImagesView> {
    const template = await this.builtInOrThrow(templateId);
    const [replacements, mediaClientId] = await Promise.all([replacementsFor(template.id), ensureTemplateStudio()]);
    return {
      mediaClientId,
      template: { id: template.id, key: template.key, name: template.name },
      images: [
        ...collectTemplateImages(template).map((image) => ({
          originalUrl: image.url,
          url: replacements.get(image.url) ?? image.sampleUrl,
          alt: image.alt,
          places: image.places,
          replaced: replacements.has(image.url),
          spot: false,
          product: false,
          previewOnly: false,
        })),
        ...collectEmptySpots(template.pages).map((spot) => ({
          originalUrl: spot.key,
          url: replacements.get(spot.key) ?? "",
          alt: spot.label,
          places: [spot.place],
          replaced: replacements.has(spot.key),
          spot: true,
          product: false,
          previewOnly: false,
        })),
        ...collectProductPictures(sampleProducts(template.key)).map((picture) => ({
          originalUrl: picture.key,
          url: replacements.get(picture.key) ?? picture.previewUrl,
          alt: picture.label,
          places: [SHOP_PRODUCTS_PLACE],
          replaced: replacements.has(picture.key),
          spot: false,
          product: true,
          previewOnly: false,
        })),
        ...previewProductsOf(template.key).map((product) => {
          const key = previewProductKey(product.name);
          return {
            originalUrl: key,
            url: replacements.get(key) ?? "",
            alt: product.name,
            places: [SHOP_PRODUCTS_PLACE, ...previewProductPages(template.pages)],
            replaced: replacements.has(key),
            spot: true,
            product: true,
            previewOnly: true,
          };
        }),
      ],
    };
  }

  async replace(templateId: string, originalUrl: string, url: string, actor: AuthUser): Promise<TemplateImagesView> {
    const template = await this.builtInOrThrow(templateId);
    const known =
      collectTemplateImages(template).some((image) => image.url === originalUrl) ||
      collectEmptySpots(template.pages).some((spot) => spot.key === originalUrl) ||
      collectProductPictures(sampleProducts(template.key)).some((picture) => picture.key === originalUrl) ||
      previewProductsOf(template.key).some((product) => previewProductKey(product.name) === originalUrl);
    if (!known) {
      throw new AppError(404, "That picture isn't in this template any more.", "TEMPLATE_IMAGE_NOT_FOUND");
    }
    const originalHash = hashOf(originalUrl);
    await prisma.templateImageOverride.upsert({
      where: { templateId_originalHash: { templateId: template.id, originalHash } },
      create: { templateId: template.id, originalHash, originalUrl, url, updatedById: actor.id },
      update: { url, updatedById: actor.id },
    });
    logger.info({ templateId: template.id, actorId: actor.id }, "Template picture replaced");
    return this.list(template.id);
  }

  /** Puts the template's own picture back. */
  async reset(templateId: string, originalUrl: string, actor: AuthUser): Promise<TemplateImagesView> {
    const template = await this.builtInOrThrow(templateId);
    await prisma.templateImageOverride.deleteMany({ where: { templateId: template.id, originalHash: hashOf(originalUrl) } });
    logger.info({ templateId: template.id, actorId: actor.id }, "Template picture reset");
    return this.list(template.id);
  }

  /**
   * `content` (a template's header, footer and pages, or a preview built from them) with Super Admin's
   * replaced pictures. Built-in templates are read from code, so this runs on the content, not the row.
   */
  async replaceIn<T>(templateId: string, content: T): Promise<T> {
    const replacements = await replacementsFor(templateId);
    // replaceImageUrls returns a copy whenever there is anything to apply, so the spots can be filled in place.
    const next = replaceImageUrls(content, replacements);
    if (next !== content) fillEmptySpots(pagesOf(next), replacements);
    return next;
  }

  /** A template's preview (gallery, Change pictures) with replaced pictures and its preview product cards. */
  async preview<T extends { site: { pages: unknown } }>(template: { id: string; key: string }, preview: T): Promise<T> {
    const next = await this.replaceIn(template.id, preview);
    const products = previewProductsOf(template.key);
    if (products.length === 0) return next;
    const copy = structuredClone(next);
    addPreviewProducts(copy.site.pages, products, await replacementsFor(template.id));
    return copy;
  }

  /** Replaced sample product photos: picture file name → new url (a Template Studio media file). */
  async productPictures(templateId: string): Promise<Map<string, string>> {
    const replacements = await replacementsFor(templateId);
    return new Map(
      [...replacements].filter(([key]) => key.startsWith(PRODUCT_PREFIX)).map(([key, url]) => [key.slice(PRODUCT_PREFIX.length), url]),
    );
  }

  /** For the public gallery, which draws built-in templates from code: template key → original url → new url. */
  async allReplacements(): Promise<Record<string, Record<string, string>>> {
    const rows = await prisma.templateImageOverride.findMany({
      where: { template: { clientId: null, isActive: true, archivedAt: null } },
      select: { originalUrl: true, url: true, template: { select: { key: true } } },
    });
    const byKey: Record<string, Record<string, string>> = {};
    for (const row of rows) (byKey[row.template.key] ??= {})[row.originalUrl] = row.url;
    return byKey;
  }
}

export const templateImagesService = new TemplateImagesService();
