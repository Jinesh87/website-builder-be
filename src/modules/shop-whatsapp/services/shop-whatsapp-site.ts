/** Where offer links point: the live site (custom domain first) and the page that shows one product. */
import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { DomainStatus } from "../../../generated/prisma/enums.js";

export type ShopSite = { name: string; baseUrl: string; productPageSlug: string };

/** True when a page's sections include a product detail section. */
function hasProductDetail(sections: unknown): boolean {
  return Array.isArray(sections) && sections.some((section) => (section as { type?: unknown })?.type === "product_detail");
}

export async function shopSite(websiteId: string): Promise<ShopSite> {
  const website = await prisma.website.findUniqueOrThrow({
    where: { id: websiteId },
    select: {
      name: true,
      subdomain: true,
      domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
      pages: { select: { slug: true, sections: true } },
    },
  });
  const hostname = website.domains[0]?.hostname;
  const baseUrl = hostname ? `https://${hostname}` : `${env.API_PUBLIC_URL.replace(/\/$/, "")}/live/${website.subdomain}`;
  const detailPage = website.pages.find((page) => hasProductDetail(page.sections));
  return { name: website.name, baseUrl, productPageSlug: detailPage?.slug || "product" };
}
