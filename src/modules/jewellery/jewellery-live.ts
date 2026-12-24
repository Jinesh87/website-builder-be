/**
 * Live pages of a jewellery website: /collection-<id> and /project-<id> show the design's collection / project page
 * (/collection, /project) filled with that one, and every list of collections and designs comes from admin.
 */
import { hidesPrice } from "../shop/utils/shop-price-request.js";
import * as cheerio from "cheerio";
import { prisma } from "../../config/prisma.js";
import { WRITTEN_LANGUAGE, type ContentLanguage } from "../../common/utils/content-language.js";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { fillCollectionPage, fillProjectPage } from "./jewellery-detail-render.js";
import { fillCollectionLists, fillProjectLists, type ShopLink } from "./jewellery-render.js";
import { withoutShop } from "./jewellery-shop-off.js";
import { translateCollection, translateProject } from "./jewellery-translation.js";
import { readJewelleryCollections, readJewelleryProjects, type JewelleryCollection, type JewelleryProject } from "./jewellery.types.js";

const MARKS = /data-wb-jw-/;
type ImportedData = { html?: unknown };
type Filler = (html: string) => string;

/** Listed shop products of the designs: page slug and lowest price in rupees. */
export async function shopLinks(websiteId: string, ids: string[]): Promise<Map<string, ShopLink>> {
  const wanted = [...new Set(ids.filter(Boolean))];
  if (!wanted.length) return new Map();
  const rows = await prisma.product.findMany({
    where: { websiteId, id: { in: wanted }, listed: true },
    select: { id: true, slug: true, priceMode: true, variants: { select: { pricePaise: true } } },
  });
  const website = await prisma.website.findUnique({ where: { id: websiteId }, select: { shopPriceRequest: true } });
  const shop = { shopPriceRequest: website?.shopPriceRequest === true };
  return new Map(
    rows
      .filter((row) => row.variants.length)
      .map((row) => [
        row.id,
        { slug: row.slug, price: hidesPrice(row, shop) ? null : Math.min(...row.variants.map((v) => v.pricePaise)) / 100 },
      ]),
  );
}

function fillImported<T extends { imported?: ImportedData | null }>(part: T, fill: Filler): T {
  const html = part.imported?.html;
  if (typeof html !== "string" || !MARKS.test(html)) return part;
  return { ...part, imported: { ...part.imported, html: fill(html) } };
}

/** Which page the address shows, and the collection or design it is about. */
function route(snapshot: PublishSnapshot, slug: string, collections: JewelleryCollection[], projects: JewelleryProject[]) {
  const own = snapshot.pages.some((page) => page.slug === slug);
  const collectionId = !own && /^\/collection-([a-z0-9-]+)$/.exec(slug)?.[1];
  const projectId = !own && /^\/project-([a-z0-9-]+)$/.exec(slug)?.[1];
  const shownC = collections.filter((c) => c.visible);
  const shownP = projects.filter((p) => p.visible);
  if (collectionId) {
    const collection = shownC.find((c) => c.id === collectionId);
    return collection ? { target: "/collection", collection } : { target: slug };
  }
  if (projectId) {
    const project = shownP.find((p) => p.id === projectId);
    return project ? { target: "/project", project } : { target: slug };
  }
  if (slug === "/collection") return { target: slug, collection: shownC[0] };
  if (slug === "/project") return { target: slug, project: shownP[0] };
  return { target: slug };
}

/**
 * The snapshot with this page's collections / designs filled in, and the page slug to render.
 * Websites without collections get both back unchanged.
 */
export async function applyJewelleryContent<S extends PublishSnapshot>(
  websiteId: string,
  snapshot: S,
  slug: string,
  stored: { collections: unknown; portfolio: unknown },
  /** Shop on (website switch and client feature). Off: no shop, collections or portfolio pages, links or icons. */
  shopOpen = true,
  /** The page's language: collections and designs are shown in it. */
  language: ContentLanguage = WRITTEN_LANGUAGE,
): Promise<{ snapshot: S; slug: string }> {
  const read = readJewelleryCollections(stored.collections);
  if (!read) return { snapshot, slug };
  const collections = read.map((c) => translateCollection(c, language.t));
  const projects = readJewelleryProjects(stored.portfolio).map((p) => translateProject(p, language.t));
  if (!shopOpen) snapshot = withoutShop(snapshot);
  const { target, collection, project } = route(snapshot, slug, collections, projects);
  const shop = shopOpen ? await shopLinks(websiteId, projects.filter((p) => p.visible).map((p) => p.productId)) : new Map<string, ShopLink>();
  const shown = projects.filter((p) => p.visible);
  const at = project ? shown.findIndex((p) => p.id === project.id) : -1;

  const fill: Filler = (html) => {
    const $ = cheerio.load(html, null, false);
    if (collection) fillCollectionPage($, collection, projects, language);
    if (project) {
      fillProjectPage($, project, {
        collection: collections.find((c) => c.visible && c.designs.includes(project.id)),
        shop: shop.get(project.productId),
        prev: shown.length > 1 ? shown[(at - 1 + shown.length) % shown.length] : undefined,
        next: shown.length > 1 ? shown[(at + 1) % shown.length] : undefined,
      }, language);
    }
    fillCollectionLists($, collections, collection, language);
    fillProjectLists($, projects, shop, collection, language);
    return $.html();
  };
  const title = collection?.name ?? project?.title;
  const filled = {
    ...snapshot,
    header: snapshot.header ? fillImported(snapshot.header as { imported?: ImportedData | null }, fill) : snapshot.header,
    footer: snapshot.footer ? fillImported(snapshot.footer as { imported?: ImportedData | null }, fill) : snapshot.footer,
    pages: snapshot.pages.map((page) => {
      if (page.slug !== target) return page;
      const sections = page.sections.map((section) => {
        const data = section.data as ImportedData | undefined;
        if (section.type !== "imported_html" || typeof data?.html !== "string" || !MARKS.test(data.html)) return section;
        return { ...section, data: { ...data, html: fill(data.html) } } as typeof section;
      });
      // The collection / design page is titled after the one it shows.
      return title && (target === "/collection" || target === "/project") ? { ...page, sections, name: title } : { ...page, sections };
    }),
  } as S;
  return { snapshot: filled, slug: target };
}
