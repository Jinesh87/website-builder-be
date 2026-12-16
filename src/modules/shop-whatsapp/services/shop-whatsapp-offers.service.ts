/**
 * Sending an offer: a template, its products (one, or exactly the carousel's card count) and the owner's offer
 * line, to every shopper who opted in. Messages go out in the background a few at a time; each one's delivery
 * status comes back on the shop's webhook.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { hidesPrice, PRICE_ON_REQUEST_TEXT } from "../../shop/utils/shop-price-request.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { UserStatus, WhatsAppMessageStatus } from "../../../generated/prisma/enums.js";
import { toWhatsAppNumber } from "../../whatsapp/services/whatsapp-phone.js";
import { formatInr } from "../../wallet/services/wallet.service.js";
import { sendTemplateComponents, uploadMessageImage, type ShopCloudCredentials } from "./shop-whatsapp-cloud.js";
import { optedInWhere, shopWhatsAppConfigService } from "./shop-whatsapp-config.service.js";
import { firstImageId, whatsappImageFromMedia } from "./shop-whatsapp-image.js";
import {
  OFFER_LANGUAGE,
  offerSendComponents,
  productLinkSuffix,
  type OfferProduct,
  type OfferTemplateKind,
  type OfferTemplateShape,
} from "./shop-whatsapp-offer-template.js";
import { shopSite } from "./shop-whatsapp-site.js";
import { shopWhatsAppTemplatesService } from "./shop-whatsapp-templates.service.js";

const SEND_CONCURRENCY = 5;
const HISTORY_SIZE = 20;

export type SendOfferInput = {
  templateId: string;
  /** In card order. `priceText` overrides the product's own price. */
  items: { productId: string; priceText?: string }[];
  offerText: string;
};

type CampaignProduct = { productId: string; name: string; priceText: string };

export type OfferCampaignView = {
  id: string;
  templateLabel: string | null;
  products: CampaignProduct[];
  offerText: string;
  recipients: number;
  /** Counts by status; recipients not yet attempted are `queued`. */
  counts: { queued: number; sent: number; delivered: number; read: number; failed: number };
  createdAt: string;
};

/** "₹349", or "from ₹199" when the options cost different amounts. */
export function priceTextFor(prices: number[]): string {
  if (!prices.length) return "";
  const low = Math.min(...prices);
  return low === Math.max(...prices) ? formatInr(low) : `from ${formatInr(low)}`;
}

/** One number per shopper, and each number only once. */
export function offerRecipients<T extends { id: string; fullName: string; phone: string | null }>(customers: T[]) {
  const seen = new Set<string>();
  const recipients: { customerId: string; name: string; to: string }[] = [];
  for (const customer of customers) {
    const to = toWhatsAppNumber(customer.phone);
    if (!to || seen.has(to)) continue;
    seen.add(to);
    recipients.push({ customerId: customer.id, name: customer.fullName, to });
  }
  return recipients;
}

type Recipient = ReturnType<typeof offerRecipients>[number];

async function deliver(
  campaignId: string,
  creds: ShopCloudCredentials,
  template: string,
  recipients: Recipient[],
  components: (recipient: Recipient) => unknown[],
): Promise<void> {
  let next = 0;
  async function worker() {
    while (next < recipients.length) {
      const recipient = recipients[next++]!;
      const base = { campaignId, customerId: recipient.customerId, toPhone: recipient.to };
      try {
        const waMessageId = await sendTemplateComponents(creds, {
          to: recipient.to,
          template,
          language: OFFER_LANGUAGE,
          components: components(recipient),
        });
        await prisma.shopWhatsAppMessage.create({ data: { ...base, status: WhatsAppMessageStatus.SENT, waMessageId } });
      } catch (error) {
        const text = error instanceof Error ? error.message : "Send failed";
        await prisma.shopWhatsAppMessage.create({ data: { ...base, status: WhatsAppMessageStatus.FAILED, error: text.slice(0, 300) } });
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(SEND_CONCURRENCY, recipients.length) }, worker));
}

class ShopWhatsAppOffersService {
  /** Each product with its photo uploaded to the shop's number, in the order given. */
  private async offerProducts(websiteId: string, clientId: string, creds: ShopCloudCredentials, items: SendOfferInput["items"]) {
    const ids = items.map((item) => item.productId);
    if (new Set(ids).size !== ids.length) throw new AppError(400, "Pick each product only once.", "DUPLICATE_PRODUCT");
    const rows = await prisma.product.findMany({
      where: { id: { in: ids }, websiteId },
      select: {
        id: true,
        name: true,
        slug: true,
        listed: true,
        images: true,
        priceMode: true,
        website: { select: { shopPriceRequest: true } },
        variants: { select: { pricePaise: true, images: true } },
      },
    });
    const site = await shopSite(websiteId);
    const products: (OfferProduct & { productId: string })[] = [];
    for (const item of items) {
      const product = rows.find((row) => row.id === item.productId);
      if (!product) throw new AppError(404, "One of the products wasn't found. Pick it again.", "PRODUCT_NOT_FOUND");
      if (!product.listed) throw new AppError(400, `"${product.name}" is hidden from the shop. List it before sending an offer.`, "PRODUCT_HIDDEN");
      const mediaId = firstImageId(product);
      const image = mediaId ? await whatsappImageFromMedia(mediaId, clientId) : null;
      if (!image) throw new AppError(400, `Add a photo to "${product.name}" first. The offer shows it.`, "NO_PRODUCT_PHOTO");
      products.push({
        productId: product.id,
        name: product.name,
        // The owner's own price text wins; a product with its price hidden on the site says so instead of the price.
        priceText: (
          item.priceText?.trim() ||
          (hidesPrice(product, product.website) ? PRICE_ON_REQUEST_TEXT : priceTextFor(product.variants.map((variant) => variant.pricePaise)))
        ).slice(0, 60),
        imageId: await uploadMessageImage(creds, image),
        linkSuffix: productLinkSuffix(site.productPageSlug, product.slug),
      });
    }
    return { products, shopName: site.name };
  }

  async send(websiteId: string, clientId: string, actorId: string, input: SendOfferInput): Promise<OfferCampaignView> {
    const { config, creds } = await shopWhatsAppConfigService.credentials(websiteId);
    if (!config.enabled) throw new AppError(400, "WhatsApp offers are switched off. Turn them on first.", "WHATSAPP_OFF");
    const { template, version } = await shopWhatsAppTemplatesService.live(websiteId, input.templateId);
    if (input.items.length !== template.cardCount) {
      throw new AppError(400, `"${template.label}" takes exactly ${template.cardCount} product${template.cardCount === 1 ? "" : "s"}.`, "WRONG_PRODUCT_COUNT");
    }

    const customers = await prisma.shopCustomer.findMany({
      where: { ...optedInWhere(websiteId), status: UserStatus.ACTIVE },
      select: { id: true, fullName: true, phone: true },
    });
    const recipients = offerRecipients(customers);
    if (!recipients.length) throw new AppError(400, "No shoppers have turned on WhatsApp offers yet.", "NO_RECIPIENTS");

    const { products, shopName } = await this.offerProducts(websiteId, clientId, creds, input.items);
    const offerText = input.offerText.trim();
    const campaign = await prisma.shopWhatsAppCampaign.create({
      data: {
        websiteId,
        clientId,
        templateId: template.id,
        products: products.map(({ productId, name, priceText }) => ({ productId, name, priceText })),
        offerText,
        template: version.metaName,
        recipients: recipients.length,
        createdById: actorId,
      },
    });

    const shape: OfferTemplateShape = { kind: template.kind as OfferTemplateKind, cardCount: template.cardCount, body: version.body, cardBody: version.cardBody };
    const components = (recipient: Recipient) => offerSendComponents(shape, { customerName: recipient.name, shopName, offerText }, products);
    void deliver(campaign.id, creds, version.metaName, recipients, components).catch((error) =>
      logger.error({ err: error, campaignId: campaign.id }, "WhatsApp offer sending stopped"),
    );

    return (await this.list(websiteId)).find((view) => view.id === campaign.id)!;
  }

  async list(websiteId: string): Promise<OfferCampaignView[]> {
    const campaigns = await prisma.shopWhatsAppCampaign.findMany({
      where: { websiteId },
      orderBy: { createdAt: "desc" },
      take: HISTORY_SIZE,
      include: { offerTemplate: { select: { label: true } } },
    });
    if (!campaigns.length) return [];
    const grouped = await prisma.shopWhatsAppMessage.groupBy({
      by: ["campaignId", "status"],
      where: { campaignId: { in: campaigns.map((campaign) => campaign.id) } },
      _count: { _all: true },
    });
    return campaigns.map((campaign) => {
      const counts = { queued: 0, sent: 0, delivered: 0, read: 0, failed: 0 };
      for (const row of grouped) {
        if (row.campaignId !== campaign.id) continue;
        counts[row.status.toLowerCase() as Exclude<keyof typeof counts, "queued">] = row._count._all;
      }
      counts.queued = Math.max(0, campaign.recipients - counts.sent - counts.delivered - counts.read - counts.failed);
      return {
        id: campaign.id,
        templateLabel: campaign.offerTemplate?.label ?? null,
        products: Array.isArray(campaign.products) ? (campaign.products as CampaignProduct[]) : [],
        offerText: campaign.offerText,
        recipients: campaign.recipients,
        counts,
        createdAt: campaign.createdAt.toISOString(),
      };
    });
  }
}

export const shopWhatsAppOffersService = new ShopWhatsAppOffersService();
