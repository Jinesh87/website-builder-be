/**
 * "Request a price" / "Enquire now" from a product on the live site. It becomes an ordinary website enquiry,
 * titled "Price request: <product>", so the owner answers it in Enquiries like any other (and gets the usual email).
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { shopSite } from "../../shop-whatsapp/services/shop-whatsapp-site.js";
import { websiteEnquiryService } from "../../website-enquiries/website-enquiry.service.js";
import type { WebsiteEnquiryField } from "../../website-enquiries/website-enquiry.types.js";
import type { ProductAskInput } from "../types/shop-requests.types.js";

export const PRICE_REQUEST_THANKS = "Thanks! We'll get back to you with the price soon.";

const NOT_FOUND = () => new AppError(404, "This product is no longer in the shop.", "PRODUCT_NOT_FOUND");

/** "M / Blue" for a product with options; nothing for a single, unnamed one. */
function optionLabel(variants: { id: string; name: string }[], variantId: string | undefined): string {
  const variant = variants.find((item) => item.id === variantId) ?? (variants.length === 1 ? variants[0] : undefined);
  const name = variant?.name.trim() ?? "";
  return variants.length > 1 || (name && !/^(default|standard)$/i.test(name)) ? name : "";
}

export class PriceRequestService {
  async send(websiteId: string, input: ProductAskInput, options: { spamReason?: string } = {}): Promise<void> {
    const product = await prisma.product.findFirst({
      where: { id: input.productId, websiteId, listed: true },
      select: { name: true, slug: true, variants: { orderBy: { sortOrder: "asc" }, select: { id: true, name: true } } },
    });
    if (!product) throw NOT_FOUND();
    const option = optionLabel(product.variants, input.variantId);
    const site = await shopSite(websiteId);
    const link = `${site.baseUrl}/${site.productPageSlug.replace(/^\/+/, "")}/${encodeURIComponent(product.slug)}`;
    const title = option ? `${product.name} (${option})` : product.name;
    const note = input.message?.trim() ?? "";

    const fields: WebsiteEnquiryField[] = [
      { label: "Product", value: product.name },
      ...(option ? [{ label: "Option", value: option }] : []),
      { label: "Product page", value: link },
      ...(note ? [{ label: "Message", value: note }] : []),
    ];
    await websiteEnquiryService.record(
      websiteId,
      {
        senderName: input.name?.trim() || "Shop visitor",
        senderEmail: input.email?.trim() || undefined,
        senderPhone: input.phone?.trim() || undefined,
        subject: `Price request: ${title}`,
        message: [`Asked for the price of ${title}.`, link, ...(note ? ["", note] : [])].join("\n"),
        fields,
      },
      { ...options, origin: "PRICE_REQUEST" },
    );
  }
}

export const priceRequestService = new PriceRequestService();
