/**
 * Shop → Gift cards settings. Cards are sold and accepted on a website only when the Super Admin has given the
 * client the feature, the shop is on, and the owner has switched gift cards on here.
 */
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { ShopGiftCardSettings } from "../../../generated/prisma/client.js";
import { mediaUrl } from "../../media/services/media.service.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { scopeFor } from "../../websites/services/website.service.js";
import type { GiftCardSettingsInput, GiftCardSettingsView, GiftCardShopInfo } from "../types/gift-card.types.js";
import { shopBrand } from "./gift-card-site.js";

const DEFAULTS: Omit<GiftCardSettingsView, "imageUrl"> = {
  enabled: false,
  amountsPaise: [50000, 100000, 200000],
  customAmount: false,
  minCustomPaise: 50000,
  maxCustomPaise: 1000000,
  validityMonths: 12,
  cardColor: "#1f2937",
  imageMediaId: null,
  terms: null,
};

type SettingsRow = Pick<
  ShopGiftCardSettings,
  "enabled" | "amountsPaise" | "customAmount" | "minCustomPaise" | "maxCustomPaise" | "validityMonths" | "cardColor" | "imageMediaId" | "terms"
>;

function toView(row: SettingsRow | null): GiftCardSettingsView {
  const value = row ?? DEFAULTS;
  return {
    enabled: value.enabled,
    amountsPaise: [...value.amountsPaise].sort((a, b) => a - b),
    customAmount: value.customAmount,
    minCustomPaise: value.minCustomPaise,
    maxCustomPaise: value.maxCustomPaise,
    validityMonths: value.validityMonths,
    cardColor: value.cardColor,
    imageMediaId: value.imageMediaId,
    imageUrl: value.imageMediaId ? mediaUrl(value.imageMediaId) : null,
    terms: value.terms,
  };
}

/** The website, when this user manages it and the client has gift cards. */
export async function openGiftCardsForAdmin(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, clientId: true, shopEnabled: true, client: { select: { shopFeatureEnabled: true, giftCardFeatureEnabled: true } } },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!website.client.giftCardFeatureEnabled || !website.client.shopFeatureEnabled) {
    throw new AppError(403, "Gift cards are turned off. You can turn them on under Apps.", "GIFT_CARDS_NOT_ALLOWED");
  }
  return website;
}

export class GiftCardSettingsService {
  async get(websiteId: string, actor: AuthUser): Promise<GiftCardSettingsView> {
    await openGiftCardsForAdmin(websiteId, actor);
    return toView(await prisma.shopGiftCardSettings.findUnique({ where: { websiteId } }));
  }

  async update(websiteId: string, input: GiftCardSettingsInput, actor: AuthUser): Promise<GiftCardSettingsView> {
    const website = await openGiftCardsForAdmin(websiteId, actor);
    const current = toView(await prisma.shopGiftCardSettings.findUnique({ where: { websiteId } }));
    const next = { ...current, ...input };
    if (next.minCustomPaise > next.maxCustomPaise) {
      throw new AppError(400, "The smallest amount can't be more than the largest.", "GIFT_CARD_RANGE_INVALID");
    }
    if (next.amountsPaise.length === 0 && !next.customAmount) {
      throw new AppError(400, "Offer at least one amount, or let shoppers type their own.", "GIFT_CARD_NO_AMOUNTS");
    }
    if (input.imageMediaId) {
      const media = await prisma.mediaFile.findFirst({ where: { id: input.imageMediaId, clientId: website.clientId }, select: { id: true } });
      if (!media) throw new AppError(400, "That picture isn't in this company's media.", "MEDIA_NOT_FOUND");
    }
    const data = { ...input, ...(input.amountsPaise ? { amountsPaise: [...new Set(input.amountsPaise)].sort((a, b) => a - b) } : {}) };
    const row = await prisma.shopGiftCardSettings.upsert({
      where: { websiteId },
      create: { websiteId, clientId: website.clientId, ...DEFAULTS, ...data },
      update: data,
    });
    logger.info({ websiteId, actorId: actor.id, ...input }, "Shop gift card settings updated");
    return toView(row);
  }

  /** The settings checkout and the account page should use, or null when gift cards are off for this website. */
  async active(websiteId: string): Promise<GiftCardSettingsView | null> {
    const row = await prisma.shopGiftCardSettings.findFirst({
      where: { websiteId, enabled: true, website: { shopEnabled: true, client: { giftCardFeatureEnabled: true, shopFeatureEnabled: true } } },
    });
    return row ? toView(row) : null;
  }

  /** For the account page's Gift cards tab. */
  async shopInfo(websiteId: string): Promise<GiftCardShopInfo> {
    const [settings, brand] = await Promise.all([this.active(websiteId), shopBrand(websiteId)]);
    if (!settings) {
      return { ...DEFAULTS, imageUrl: null, enabled: false, canBuy: false, shopName: brand.shopName };
    }
    const { imageMediaId: _imageMediaId, ...shown } = settings;
    return { ...shown, canBuy: Boolean(await shopRazorpayAuth(websiteId)), shopName: brand.shopName };
  }
}

export const giftCardSettingsService = new GiftCardSettingsService();
