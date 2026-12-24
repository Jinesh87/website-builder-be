import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { mediaUrl } from "../media/services/media.service.js";
import { translationSyncService } from "../site-languages/services/translation-sync.service.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { scopeFor } from "../websites/services/website.service.js";
import {
  readJewelleryCollections,
  readJewelleryProjects,
  uniqueId,
  type JewelleryCollection,
  type JewelleryImage,
  type JewelleryProject,
  type JewelleryProjectSeed,
} from "./jewellery.types.js";

const json = (value: unknown) => value as Prisma.InputJsonValue;
const select = { id: true, clientId: true, jewelleryCollections: true, jewelleryPortfolio: true } as const;

/** The jewellery website the actor may manage; 404 for any other website. */
async function load(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({ where: { id: websiteId, ...scopeFor(actor) }, select });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (website.jewelleryCollections == null) throw new AppError(404, "This website has no collections section", "JEWELLERY_SITE_NOT_FOUND");
  return website;
}

const image = (img: JewelleryImage): JewelleryImage => ({ mediaId: img.mediaId, url: img.mediaId ? mediaUrl(img.mediaId) : img.url });

/** Keeps saved ids; new items get one from their name. */
function withIds<T extends { id: string }>(items: T[], previous: { id: string }[], name: (item: T) => string): T[] {
  const known = new Set(previous.map((p) => p.id));
  const taken = new Set(items.filter((i) => i.id && known.has(i.id)).map((i) => i.id));
  return items.map((item) => (item.id && known.has(item.id) ? item : { ...item, id: uniqueId(name(item), taken) }));
}

/** Only products of this website can be linked. */
async function ownProducts(websiteId: string, ids: string[]): Promise<Set<string>> {
  const wanted = [...new Set(ids.filter(Boolean))];
  if (!wanted.length) return new Set();
  const rows = await prisma.product.findMany({ where: { websiteId, id: { in: wanted } }, select: { id: true } });
  return new Set(rows.map((r) => r.id));
}

/** Collections and portfolio designs (Jewellery Brand template). Saving updates the live pages straight away. */
export const jewelleryService = {
  async collections(websiteId: string, actor: AuthUser): Promise<JewelleryCollection[]> {
    return readJewelleryCollections((await load(websiteId, actor)).jewelleryCollections) ?? [];
  },

  async saveCollections(websiteId: string, actor: AuthUser, input: JewelleryCollection[]): Promise<JewelleryCollection[]> {
    const site = await load(websiteId, actor);
    const previous = readJewelleryCollections(site.jewelleryCollections) ?? [];
    const designs = new Set(readJewelleryProjects(site.jewelleryPortfolio).map((p) => p.id));
    const collections = withIds(input, previous, (c) => c.name).map((c) => ({
      ...c,
      cover: image(c.cover),
      designs: [...new Set(c.designs)].filter((id) => designs.has(id)),
    }));
    await prisma.website.update({ where: { id: websiteId }, data: { jewelleryCollections: json(collections) } });
    purgeWebsitePages(websiteId, "jewellery collections");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return collections;
  },

  async portfolio(websiteId: string, actor: AuthUser): Promise<JewelleryProject[]> {
    return readJewelleryProjects((await load(websiteId, actor)).jewelleryPortfolio);
  },

  async savePortfolio(websiteId: string, actor: AuthUser, input: JewelleryProject[]): Promise<JewelleryProject[]> {
    const site = await load(websiteId, actor);
    const previous = readJewelleryProjects(site.jewelleryPortfolio);
    const products = await ownProducts(websiteId, input.map((p) => p.productId));
    const projects = withIds(input, previous, (p) => p.title).map((p) => ({
      ...p,
      images: p.images.map(image).filter((i) => i.url),
      productId: products.has(p.productId) ? p.productId : "",
    }));
    // Collections drop designs that are gone.
    const kept = new Set(projects.map((p) => p.id));
    const collections = (readJewelleryCollections(site.jewelleryCollections) ?? []).map((c) => ({ ...c, designs: c.designs.filter((id) => kept.has(id)) }));
    await prisma.website.update({
      where: { id: websiteId },
      data: { jewelleryPortfolio: json(projects), jewelleryCollections: json(collections) },
    });
    purgeWebsitePages(websiteId, "jewellery portfolio");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return projects;
  },

  /**
   * New website from the jewellery template (or a Template Studio copy of it): the starting collections and
   * designs, each design linked to the sample shop product of the same name.
   */
  async seedWebsite(websiteId: string, seed: { collections: JewelleryCollection[]; portfolio: JewelleryProjectSeed[] }): Promise<void> {
    const products = await prisma.product.findMany({ where: { websiteId, isService: false }, select: { id: true, name: true } });
    const byName = new Map(products.map((p) => [p.name.toLowerCase(), p.id]));
    const portfolio: JewelleryProject[] = seed.portfolio.map(({ productName, ...p }) => ({
      ...structuredClone(p),
      productId: (productName && byName.get(productName.toLowerCase())) || "",
    }));
    await prisma.website.update({
      where: { id: websiteId },
      data: { jewelleryCollections: json(structuredClone(seed.collections)), jewelleryPortfolio: json(portfolio) },
    });
  },
};
