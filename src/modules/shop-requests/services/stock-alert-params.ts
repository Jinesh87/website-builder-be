/** Turns a product option into what the back-in-stock email shows. Shared by the worker and the template preview. */
import { Prisma } from "../../../generated/prisma/client.js";
import { mediaUrl } from "../../media/services/media.service.js";
import { readImages } from "../../shop/services/shop.service.js";
import { effectiveGst, payableUnitPaise } from "../../shop/utils/shop-gst.js";
import { hidesPrice } from "../../shop/utils/shop-price-request.js";
import type { ShopSite } from "../../shop-whatsapp/services/shop-whatsapp-site.js";
import type { StockAlertEmailParams } from "./stock-alert-email.js";

export const ALERT_PRODUCT_SELECT = {
  name: true,
  slug: true,
  listed: true,
  images: true,
  priceMode: true,
  gstPercent: true,
  priceIncludesGst: true,
  variants: { orderBy: { sortOrder: "asc" }, select: { name: true, pricePaise: true, quantity: true, images: true } },
  website: {
    select: {
      shopEnabled: true,
      shopPriceRequest: true,
      shopGstPercent: true,
      shopPriceIncludesGst: true,
      client: { select: { shopFeatureEnabled: true } },
    },
  },
} satisfies Prisma.ProductSelect;

export type AlertProduct = Prisma.ProductGetPayload<{ select: typeof ALERT_PRODUCT_SELECT }>;
type AlertVariant = AlertProduct["variants"][number];

function formatInr(paise: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(paise / 100);
}

export function alertEmailParams(product: AlertProduct, variant: AlertVariant, site: ShopSite): StockAlertEmailParams {
  const variantImages = Array.isArray(variant.images) ? variant.images : [];
  const firstVariantImage = (variantImages[0] as { mediaId?: unknown } | undefined)?.mediaId;
  const imageUrl = typeof firstVariantImage === "string" ? mediaUrl(firstVariantImage) : (readImages(product.images)[0]?.url ?? null);
  const shop = product.website;
  return {
    shopName: site.name,
    productName: product.name,
    optionName: product.variants.length > 1 ? variant.name.trim() : "",
    price: hidesPrice(product, shop) ? "" : formatInr(payableUnitPaise(variant.pricePaise, effectiveGst(product, shop))),
    imageUrl,
    productUrl: `${site.baseUrl}/${site.productPageSlug.replace(/^\/+/, "")}/${encodeURIComponent(product.slug)}`,
  };
}
