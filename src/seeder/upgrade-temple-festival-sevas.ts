import { logger } from "../config/logger.js";
import { prisma } from "../config/prisma.js";
import { redis } from "../config/redis.js";
import type { Prisma } from "../generated/prisma/client.js";
import { readTempleFestivals } from "../modules/temple-schedule/temple-content.types.js";
import { createTemplateProducts } from "../modules/websites/services/template-shop-products.js";
import { purgeWebsitePages } from "../modules/websites/services/purge-website-pages.js";
import { FESTIVAL_SEVAS, sevaProduct } from "./design-library/ecommerce/temple-connect.festival-sevas.js";

/**
 * Temple websites made before festivals had a Sponsor product: once, add the missing sponsorship products to
 * "Festival sevas" and link each starting festival (by its name) that has no product yet. A festival the temple
 * renamed or linked itself is left alone. Bump the name to run again after a change here.
 */
const UPGRADE_NAME = "temple-festival-sevas:2026-12-24-v1";

export async function upgradeTempleFestivalSevas(): Promise<void> {
  try {
    if ((await redis.set(UPGRADE_NAME, new Date().toISOString(), "NX")) !== "OK") return;
    let sites = 0;
    const websites = await prisma.website.findMany({
      where: { templeFestivals: { not: { equals: null } } as Prisma.JsonNullableFilter<"Website"> },
      select: { id: true, clientId: true, createdById: true, templeFestivals: true },
    });
    for (const w of websites) {
      const festivals = readTempleFestivals(w.templeFestivals);
      const category = await prisma.shopCategory.findFirst({ where: { websiteId: w.id, name: "Festival sevas" }, select: { id: true } });
      if (!festivals || !category || !w.createdById) continue;
      const have = new Set((await prisma.product.findMany({ where: { websiteId: w.id }, select: { name: true } })).map((p) => p.name));
      const wanted = FESTIVAL_SEVAS.filter((s) => festivals.some((f) => f.name === s.festival && !f.product));
      if (!wanted.length) continue;
      const missing = wanted.filter((s) => !have.has(s.product));
      if (missing.length) await createTemplateProducts(w.id, w.clientId, w.createdById, missing.map((s) => sevaProduct(s)));
      const linked = festivals.map((f) => (f.product ? f : { ...f, product: wanted.find((s) => s.festival === f.name)?.product ?? "" }));
      await prisma.website.update({ where: { id: w.id }, data: { templeFestivals: linked as unknown as Prisma.InputJsonValue } });
      purgeWebsitePages(w.id, "temple festival sevas");
      sites += 1;
    }
    logger.info({ sites, upgrade: UPGRADE_NAME }, "Temple festival Sponsor products added");
  } catch (error) {
    logger.warn({ err: error }, "Temple festival Sponsor products were not added");
  }
}
