/**
 * A quote basket sent from a website's "Request a quote" page. Every product in it goes into one ordinary website
 * enquiry, titled "Quotation request: 3 products", so the owner answers it in Enquiries like any other (and gets
 * the usual email). Products are read from the shop, never trusted from the page.
 */
import { prisma } from "../../../config/prisma.js";
import { shopSite } from "../../shop-whatsapp/services/shop-whatsapp-site.js";
import { websiteEnquiryService } from "../../website-enquiries/website-enquiry.service.js";
import type { WebsiteEnquiryField } from "../../website-enquiries/website-enquiry.types.js";
import type { QuoteRequestInput } from "../types/shop-requests.types.js";

export const QUOTE_REQUEST_THANKS = "Thank you. Our team will review your requirements and contact you with a quotation.";

/** Customer details in form order; empty answers are left out. */
const DETAILS: [keyof QuoteRequestInput, string][] = [
  ["customerType", "Customer type"],
  ["company", "Company name"],
  ["businessType", "Business type"],
  ["mobile", "Mobile number"],
  ["whatsapp", "WhatsApp number"],
  ["email", "Email address"],
  ["gst", "GST number"],
  ["project", "Project name"],
  ["date", "Required delivery date"],
  ["deliveryLocation", "Delivery location"],
  ["notes", "Additional instructions"],
];

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export class QuoteRequestService {
  /** Records the request; returns its reference (e.g. ENQ-0042) and id. */
  async send(websiteId: string, input: QuoteRequestInput, options: { spamReason?: string } = {}): Promise<{ reference: string; id: string }> {
    const ids = [...new Set(input.items.map((item) => item.productId))];
    const products = ids.length
      ? await prisma.product.findMany({
          where: { id: { in: ids }, websiteId, listed: true },
          select: { id: true, name: true, slug: true, variants: { select: { id: true, name: true } } },
        })
      : [];
    const byId = new Map(products.map((product) => [product.id, product]));
    const site = ids.length ? await shopSite(websiteId) : null;

    const lines = input.items.flatMap((item) => {
      const product = byId.get(item.productId);
      if (!product) return [];
      const variant = product.variants.find((candidate) => candidate.id === item.variantId);
      const spec = variant ? variant.name : product.variants.length > 1 ? "Specification to be advised" : "";
      const amount = `${item.quantity.toLocaleString("en-IN")} ${text(item.unit) || "units"}`;
      const link = site ? `${site.baseUrl}/${site.productPageSlug.replace(/^\/+/, "")}/${encodeURIComponent(product.slug)}` : "";
      return [{ title: product.name, spec, amount, note: text(item.note), link }];
    });

    const count = lines.length;
    const productText = lines.map((line, index) =>
      [`${index + 1}. ${line.title}${line.spec ? ` (${line.spec})` : ""}: ${line.amount}`, ...(line.note ? [`   ${line.note}`] : []), ...(line.link ? [`   ${line.link}`] : [])].join("\n"),
    );
    const details = DETAILS.flatMap(([key, label]) => (text(input[key]) ? [{ label, value: text(input[key]) }] : []));
    const fields: WebsiteEnquiryField[] = [
      ...details,
      ...lines.map((line, index) => ({
        label: `Product ${index + 1}`,
        value: [line.title, line.spec, line.amount, line.note].filter(Boolean).join(" · "),
      })),
    ];
    const message = [
      count ? `Quotation request for ${count} ${count === 1 ? "product" : "products"}:` : input.hasFiles ? "Quotation request: the product list is in the attached files." : "Quotation request without a product list.",
      ...productText,
      ...(details.length ? ["", ...details.map((detail) => `${detail.label}: ${detail.value}`)] : []),
    ].join("\n");

    const { enquiry } = await websiteEnquiryService.record(
      websiteId,
      {
        senderName: text(input.name) || "Shop visitor",
        senderEmail: text(input.email) || undefined,
        senderPhone: text(input.mobile) || text(input.whatsapp) || undefined,
        subject: count ? `Quotation request: ${count} ${count === 1 ? "product" : "products"}` : "Quotation request",
        message,
        fields,
      },
      { ...options, origin: "QUOTE_REQUEST" },
    );
    return { reference: enquiry.referenceId, id: enquiry.id };
  }
}

export const quoteRequestService = new QuoteRequestService();
