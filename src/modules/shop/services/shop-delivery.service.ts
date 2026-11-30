import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { FREE_DELIVERY_RULE, type ShopDeliveryRule } from "../utils/shop-delivery-pricing.js";
import { openShopForAdmin } from "./shop-admin-access.js";
import { purgeShopPages } from "./shop-cache.js";

/** Delivery settings as the shop admin edits them. */
export type ShopDeliverySettingsView = {
  enabled: boolean;
  mode: "flat";
  label: string;
  flatFeePaise: number;
  freeAbovePaise: number | null;
  freeAfterCoupon: boolean;
  /** Null = use the shop's default GST percent. */
  gstPercent: number | null;
  /** The shop's default GST percent, so the form can say what "default" means. */
  shopGstPercent: number;
};

export type UpdateShopDeliveryInput = {
  enabled: boolean;
  label?: string;
  flatFeePaise: number;
  freeAbovePaise?: number | null;
  freeAfterCoupon?: boolean;
  gstPercent?: number | null;
};

/** What the storefront needs to show the delivery line before checkout. */
export type ShopDeliveryPublicRule = Omit<ShopDeliveryRule, "gstPercent">;

type SettingsRow = {
  enabled: boolean;
  label: string;
  flatFeePaise: number;
  freeAbovePaise: number | null;
  freeAfterCoupon: boolean;
  gstPercent: number | null;
} | null;

function toRule(row: SettingsRow, shopGstPercent: number): ShopDeliveryRule {
  if (!row) return { ...FREE_DELIVERY_RULE, gstPercent: shopGstPercent };
  return {
    enabled: row.enabled,
    mode: "flat",
    label: row.label,
    flatFeePaise: row.flatFeePaise,
    freeAbovePaise: row.freeAbovePaise,
    freeAfterCoupon: row.freeAfterCoupon,
    gstPercent: row.gstPercent ?? shopGstPercent,
  };
}

function toView(row: SettingsRow, shopGstPercent: number): ShopDeliverySettingsView {
  return {
    enabled: row?.enabled ?? false,
    mode: "flat",
    label: row?.label ?? FREE_DELIVERY_RULE.label,
    flatFeePaise: row?.flatFeePaise ?? 0,
    freeAbovePaise: row?.freeAbovePaise ?? null,
    freeAfterCoupon: row?.freeAfterCoupon ?? true,
    gstPercent: row?.gstPercent ?? null,
    shopGstPercent,
  };
}

const SETTINGS_SELECT = {
  enabled: true,
  label: true,
  flatFeePaise: true,
  freeAbovePaise: true,
  freeAfterCoupon: true,
  gstPercent: true,
} as const;

export class ShopDeliveryService {
  /** The rule checkout charges by. A shop that never set delivery up delivers free. */
  async ruleFor(websiteId: string): Promise<ShopDeliveryRule> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: { shopGstPercent: true, shopDelivery: { select: SETTINGS_SELECT } },
    });
    return toRule(website?.shopDelivery ?? null, website?.shopGstPercent ?? 0);
  }

  /** The rule without tax details, for the storefront cart. */
  async publicRule(websiteId: string): Promise<ShopDeliveryPublicRule> {
    const { gstPercent: _gst, ...rule } = await this.ruleFor(websiteId);
    return rule;
  }

  async getSettings(websiteId: string, actor: AuthUser): Promise<ShopDeliverySettingsView> {
    await openShopForAdmin(websiteId, actor);
    const website = await prisma.website.findUniqueOrThrow({
      where: { id: websiteId },
      select: { shopGstPercent: true, shopDelivery: { select: SETTINGS_SELECT } },
    });
    return toView(website.shopDelivery, website.shopGstPercent);
  }

  async updateSettings(websiteId: string, input: UpdateShopDeliveryInput, actor: AuthUser): Promise<ShopDeliverySettingsView> {
    await openShopForAdmin(websiteId, actor);
    const website = await prisma.website.findUniqueOrThrow({
      where: { id: websiteId },
      select: { clientId: true, shopGstPercent: true },
    });
    const data = {
      enabled: input.enabled,
      label: input.label?.trim() || FREE_DELIVERY_RULE.label,
      flatFeePaise: input.flatFeePaise,
      freeAbovePaise: input.freeAbovePaise ?? null,
      freeAfterCoupon: input.freeAfterCoupon ?? true,
      gstPercent: input.gstPercent ?? null,
    };
    const row = await prisma.shopDeliverySettings.upsert({
      where: { websiteId },
      create: { websiteId, clientId: website.clientId, ...data },
      update: data,
      select: SETTINGS_SELECT,
    });
    // Product pages show the delivery note, and published pages are cached.
    purgeShopPages(websiteId);
    return toView(row, website.shopGstPercent);
  }
}

export const shopDeliveryService = new ShopDeliveryService();
