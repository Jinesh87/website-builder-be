import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { isShopInvoiceLayout, type ShopInvoiceRenderInput } from "../utils/shop-invoice-layouts.js";

export function invoiceMediaUrl(id: string | null | undefined): string | null {
  return id ? `${env.API_PUBLIC_URL}/api/media/files/${id}` : null;
}

export function invoiceDate(date: Date | null | undefined): string | null {
  if (!date) return null;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

const sellerSelect = {
  name: true,
  businessName: true,
  address: true,
  contactEmail: true,
  contactPhone: true,
  gstin: true,
  logoMediaId: true,
  shopEnabled: true,
  client: { select: { businessName: true, shopFeatureEnabled: true } },
} as const;

export type SellerPart = Pick<
  ShopInvoiceRenderInput,
  "layout" | "logoUrl" | "companyName" | "companyAddress" | "companyEmail" | "companyPhone" | "companyGstin"
>;

/** Who an invoice or quotation is from and the design it is printed in; null when the website is gone. */
export async function invoiceSeller(websiteId: string): Promise<{ shopOn: boolean; seller: SellerPart } | null> {
  const [website, design] = await Promise.all([
    prisma.website.findUnique({ where: { id: websiteId }, select: sellerSelect }),
    prisma.shopInvoiceDesign.findUnique({ where: { websiteId } }),
  ]);
  if (!website) return null;
  const showLogo = design?.showLogo ?? true;
  return {
    shopOn: website.client.shopFeatureEnabled && website.shopEnabled,
    seller: {
      layout: design && isShopInvoiceLayout(design.layout) ? design.layout : "classic",
      logoUrl: showLogo ? invoiceMediaUrl(design?.logoMediaId ?? website.logoMediaId) : null,
      companyName: website.businessName?.trim() || website.client.businessName?.trim() || website.name.trim() || "Shop",
      companyAddress: website.address?.trim() || "—",
      companyEmail: website.contactEmail,
      companyPhone: website.contactPhone,
      companyGstin: website.gstin?.trim() || null,
    },
  };
}
