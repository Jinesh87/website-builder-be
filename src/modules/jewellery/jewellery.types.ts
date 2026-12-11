/**
 * Jewellery Brand template: collections and the design portfolio the admin manages in Shop → Collections /
 * Portfolio. Stored on the website as JSON; each one has its own live page (/collection-<id>, /project-<id>) built
 * from the design's collection / project page. A portfolio design may link to the shop product made from it.
 */
import { slugify, uniqueId } from "../institute/institute.types.js";

export { slugify, uniqueId };

export type JewelleryImage = { mediaId: string | null; url: string };

export type JewelleryCollection = {
  /** Address key: the collection page is /collection-<id>. Made from the name on first save. */
  id: string;
  name: string;
  /** Jewellery category, e.g. "Rings"; the Collections page filters by it. */
  category: string;
  description: string;
  cover: JewelleryImage;
  /** Portfolio design ids shown on the collection page, in order. */
  designs: string[];
  visible: boolean;
};

export type JewelleryProject = {
  /** Address key: the design page is /project-<id>. */
  id: string;
  title: string;
  /** Portfolio category, e.g. "CAD Designs"; the Portfolio page filters by it. */
  category: string;
  /** YYYY-MM-DD (completed); newest first in "Latest creations". "" when unknown. */
  date: string;
  /** Shown under "Signature designs" on the home page. */
  featured: boolean;
  visible: boolean;
  images: JewelleryImage[];
  description: string;
  inspiration: string;
  materials: string;
  process: string;
  /** Shop product made from this design ("View in shop"); "" when it isn't sold. */
  productId: string;
};

export const JEWELLERY_COLLECTIONS_MAX = 40;
export const JEWELLERY_PROJECTS_MAX = 120;
export const JEWELLERY_PROJECT_IMAGES_MAX = 12;
export const JEWELLERY_TEMPLATE_KEY = "jewellery-brand";
/** The design's collection page carries this mark; Template Studio copies are recognised by it. */
export const COLLECTION_PAGE_MARK = "data-wb-jw-cp";

type SetupPage = { templateKey: string | null; sections?: unknown };

/** A Jewellery Brand site (or Template Studio copy of it) without its Collections / Portfolio yet. */
export function canSetUpJewellery(site: { jewelleryCollections: unknown; pages: SetupPage[] }): boolean {
  if (site.jewelleryCollections != null) return false;
  if (site.pages.some((page) => page.templateKey === JEWELLERY_TEMPLATE_KEY)) return true;
  return site.pages.some((page) => JSON.stringify(page.sections ?? "").includes(COLLECTION_PAGE_MARK));
}

const text = (v: unknown) => (typeof v === "string" ? v : "");
const objects = (value: unknown[]) =>
  value.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object" && !Array.isArray(item));
function image(v: unknown): JewelleryImage {
  const o = v && typeof v === "object" ? (v as Record<string, unknown>) : {};
  return { mediaId: typeof o.mediaId === "string" && o.mediaId ? o.mediaId : null, url: text(o.url) };
}

/** Stored collections; null when the website isn't a jewellery website. */
export function readJewelleryCollections(value: unknown): JewelleryCollection[] | null {
  if (!Array.isArray(value)) return null;
  return objects(value)
    .map((c) => ({
      id: text(c.id),
      name: text(c.name),
      category: text(c.category),
      description: text(c.description),
      cover: image(c.cover),
      designs: Array.isArray(c.designs) ? c.designs.filter((d): d is string => typeof d === "string" && d !== "") : [],
      visible: c.visible !== false,
    }))
    .filter((c) => c.id && c.name)
    .slice(0, JEWELLERY_COLLECTIONS_MAX);
}

/** Stored portfolio designs; [] when there are none. */
export function readJewelleryProjects(value: unknown): JewelleryProject[] {
  if (!Array.isArray(value)) return [];
  return objects(value)
    .map((p) => ({
      id: text(p.id),
      title: text(p.title),
      category: text(p.category),
      date: /^\d{4}-\d{2}-\d{2}$/.test(text(p.date)) ? text(p.date) : "",
      featured: p.featured === true,
      visible: p.visible !== false,
      images: Array.isArray(p.images) ? p.images.map(image).filter((i) => i.url).slice(0, JEWELLERY_PROJECT_IMAGES_MAX) : [],
      description: text(p.description),
      inspiration: text(p.inspiration),
      materials: text(p.materials),
      process: text(p.process),
      productId: text(p.productId),
    }))
    .filter((p) => p.id && p.title)
    .slice(0, JEWELLERY_PROJECTS_MAX);
}

/** Template seed form: a design names its shop product, linked to the product's id when the website is made. */
export type JewelleryProjectSeed = Omit<JewelleryProject, "productId"> & { productName?: string };
