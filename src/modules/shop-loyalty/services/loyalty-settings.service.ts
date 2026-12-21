/**
 * Shop → Loyalty points settings. Points run on a website only when the Super Admin has given the client the
 * feature, the shop is on, and the owner has switched points on here.
 */
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { scopeFor } from "../../websites/services/website.service.js";
import type { LoyaltyPublicRule, LoyaltyRule, LoyaltySettingsInput, LoyaltySettingsView } from "../types/shop-loyalty.types.js";
import { DEFAULT_LOYALTY_RULE } from "../utils/loyalty-math.js";

type SettingsRow = LoyaltyRule & { enabled: boolean };

function toView(row: SettingsRow | null): LoyaltySettingsView {
  if (!row) return { enabled: false, ...DEFAULT_LOYALTY_RULE };
  return {
    enabled: row.enabled,
    earnPointsPer100: row.earnPointsPer100,
    pointValuePaise: row.pointValuePaise,
    minRedeemPoints: row.minRedeemPoints,
    maxRedeemPercent: row.maxRedeemPercent,
    expiryMonths: row.expiryMonths,
  };
}

/** The website, when this user manages it and the client has loyalty points. */
export async function openLoyaltyForAdmin(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, clientId: true, shopEnabled: true, client: { select: { shopFeatureEnabled: true, loyaltyFeatureEnabled: true } } },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!website.client.loyaltyFeatureEnabled || !website.client.shopFeatureEnabled) {
    throw new AppError(403, "Loyalty points are turned off. You can turn them on under Apps.", "LOYALTY_NOT_ALLOWED");
  }
  return website;
}

export class LoyaltySettingsService {
  async get(websiteId: string, actor: AuthUser): Promise<LoyaltySettingsView> {
    await openLoyaltyForAdmin(websiteId, actor);
    return toView(await prisma.shopLoyaltySettings.findUnique({ where: { websiteId } }));
  }

  async update(websiteId: string, input: LoyaltySettingsInput, actor: AuthUser): Promise<LoyaltySettingsView> {
    const website = await openLoyaltyForAdmin(websiteId, actor);
    const row = await prisma.shopLoyaltySettings.upsert({
      where: { websiteId },
      create: { websiteId, clientId: website.clientId, ...DEFAULT_LOYALTY_RULE, ...input },
      update: input,
    });
    logger.info({ websiteId, actorId: actor.id, ...input }, "Shop loyalty settings updated");
    return toView(row);
  }

  /** The rules checkout should use now, or null when points are off for this website. */
  async activeRule(websiteId: string): Promise<LoyaltyRule | null> {
    const row = await prisma.shopLoyaltySettings.findFirst({
      where: { websiteId, enabled: true, website: { shopEnabled: true, client: { loyaltyFeatureEnabled: true, shopFeatureEnabled: true } } },
    });
    if (!row) return null;
    const { enabled: _enabled, ...rule } = toView(row);
    return rule;
  }

  /** For "Earn 45 points" on the live site; nothing secret. */
  async publicRule(websiteId: string): Promise<LoyaltyPublicRule> {
    const rule = await this.activeRule(websiteId);
    return rule ? { enabled: true, earnPointsPer100: rule.earnPointsPer100, pointValuePaise: rule.pointValuePaise } : { enabled: false };
  }
}

export const loyaltySettingsService = new LoyaltySettingsService();
