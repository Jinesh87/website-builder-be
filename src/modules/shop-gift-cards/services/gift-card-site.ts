/** The shop's name, live address and email look, for gift card emails and pages. */
import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { DomainStatus } from "../../../generated/prisma/client.js";
import { shopOrderEmailsService } from "../../shop/services/shop-order-emails.service.js";

export type ShopBrand = {
  shopName: string;
  /** The live site's home, e.g. https://shop.example.com or {API}/live/ramu. */
  siteUrl: string;
  logoUrl: string | null;
  accentColor: string;
};

export async function shopBrand(websiteId: string): Promise<ShopBrand> {
  const website = await prisma.website.findUnique({
    where: { id: websiteId },
    select: {
      name: true,
      businessName: true,
      subdomain: true,
      client: { select: { businessName: true } },
      domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
    },
  });
  const design = await shopOrderEmailsService.resolveDesign(websiteId);
  const shopName = website?.businessName?.trim() || website?.client.businessName?.trim() || website?.name.trim() || "Shop";
  const host = website?.domains[0]?.hostname;
  const siteUrl = host ? `https://${host}` : `${env.API_PUBLIC_URL}/live/${website?.subdomain ?? ""}`;
  return { shopName, siteUrl, logoUrl: design.logoUrl, accentColor: design.accentColor };
}

/** The account page's Gift cards tab. */
export function giftCardsAccountUrl(siteUrl: string): string {
  return `${siteUrl}/account?panel=giftcards`;
}
