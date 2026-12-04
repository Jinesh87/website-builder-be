/**
 * A shop's own WhatsApp Cloud API connection: the owner pastes the IDs and keys from their Meta app (as they
 * do for Razorpay) and we check them with Meta. Offer templates are in shop-whatsapp-templates.service.ts.
 */
import { randomBytes } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { decryptSecret, encryptSecret } from "../../../common/utils/secret-box.js";
import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import type { ShopWhatsAppConfig } from "../../../generated/prisma/client.js";
import { getPhoneNumber } from "../../whatsapp/services/whatsapp-cloud.client.js";
import { checkAppId, type ShopCloudCredentials } from "./shop-whatsapp-cloud.js";
import { shopSite } from "./shop-whatsapp-site.js";

export type ShopWhatsAppView = {
  configured: boolean;
  enabled: boolean;
  phoneNumberId: string;
  businessAccountId: string;
  appId: string;
  /** "••••••••a1b2"; secrets are never returned. */
  accessTokenMasked: string | null;
  appSecretSet: boolean;
  displayPhone: string;
  verifiedName: string;
  webhookUrl: string;
  webhookVerifyToken: string | null;
  webhookSeenAt: string | null;
  /** Shoppers who ticked "Send me offers on WhatsApp" and have a phone number. */
  optedInCount: number;
  siteBaseUrl: string;
  shopName: string;
};

export type SaveShopWhatsAppInput = {
  phoneNumberId: string;
  businessAccountId: string;
  appId: string;
  /** Empty or omitted keeps the stored value. */
  accessToken?: string;
  appSecret?: string;
  enabled: boolean;
};

export function shopWebhookUrl(websiteId: string): string {
  return `${env.API_PUBLIC_URL.replace(/\/$/, "")}/api/shop/whatsapp/webhook/${websiteId}`;
}

function credentialsOf(config: ShopWhatsAppConfig): ShopCloudCredentials | null {
  const accessToken = decryptSecret(config.accessTokenCipher);
  if (!accessToken) return null;
  return { phoneNumberId: config.phoneNumberId, businessAccountId: config.businessAccountId, appId: config.appId, accessToken };
}

export const fieldError = (path: string, message: string) =>
  new AppError(400, `${message}.`, "VALIDATION_ERROR", [{ path: [path], message }]);

const NOT_CONFIGURED = () => new AppError(400, "Connect your WhatsApp number first.", "WHATSAPP_NOT_CONFIGURED");

export function optedInWhere(websiteId: string) {
  return { websiteId, whatsappOffers: true, phone: { not: null } } as const;
}

class ShopWhatsAppConfigService {
  load(websiteId: string): Promise<ShopWhatsAppConfig | null> {
    return prisma.shopWhatsAppConfig.findUnique({ where: { websiteId } });
  }

  async credentials(websiteId: string): Promise<{ config: ShopWhatsAppConfig; creds: ShopCloudCredentials }> {
    const config = await this.load(websiteId);
    if (!config) throw NOT_CONFIGURED();
    const creds = credentialsOf(config);
    if (!creds) throw new AppError(400, "The saved access token can't be read. Paste it again.", "WHATSAPP_TOKEN_UNREADABLE");
    return { config, creds };
  }

  async getView(websiteId: string): Promise<ShopWhatsAppView> {
    const [config, site, optedInCount] = await Promise.all([
      this.load(websiteId),
      shopSite(websiteId),
      prisma.shopCustomer.count({ where: optedInWhere(websiteId) }),
    ]);
    const creds = config ? credentialsOf(config) : null;
    const token = creds?.accessToken;
    return {
      configured: Boolean(config),
      enabled: config?.enabled ?? false,
      phoneNumberId: config?.phoneNumberId ?? "",
      businessAccountId: config?.businessAccountId ?? "",
      appId: config?.appId ?? "",
      accessTokenMasked: token ? `••••••••${token.slice(-4)}` : null,
      appSecretSet: Boolean(config?.appSecretCipher),
      displayPhone: config?.displayPhone ?? "",
      verifiedName: config?.verifiedName ?? "",
      webhookUrl: shopWebhookUrl(websiteId),
      webhookVerifyToken: config?.webhookVerifyToken ?? null,
      webhookSeenAt: config?.webhookSeenAt?.toISOString() ?? null,
      optedInCount,
      siteBaseUrl: site.baseUrl,
      shopName: site.name,
    };
  }

  /** Checks the keys with Meta before saving them. */
  async save(websiteId: string, clientId: string, input: SaveShopWhatsAppInput): Promise<ShopWhatsAppView> {
    const existing = await this.load(websiteId);
    const accessToken = input.accessToken?.trim() || (existing ? decryptSecret(existing.accessTokenCipher) : null);
    const appSecret = input.appSecret?.trim() || (existing ? decryptSecret(existing.appSecretCipher) : null);
    if (!accessToken) throw fieldError("accessToken", "Paste the permanent access token");
    if (!appSecret) throw fieldError("appSecret", "Paste the app secret");

    const creds: ShopCloudCredentials = {
      phoneNumberId: input.phoneNumberId,
      businessAccountId: input.businessAccountId,
      appId: input.appId,
      accessToken,
    };
    const number = await getPhoneNumber(creds);
    await checkAppId(creds);

    const data = {
      phoneNumberId: input.phoneNumberId,
      businessAccountId: input.businessAccountId,
      appId: input.appId,
      accessTokenCipher: encryptSecret(accessToken),
      appSecretCipher: encryptSecret(appSecret),
      displayPhone: number.displayPhoneNumber.slice(0, 40),
      verifiedName: number.verifiedName.slice(0, 200),
      enabled: input.enabled,
    };
    await prisma.shopWhatsAppConfig.upsert({
      where: { websiteId },
      create: { websiteId, clientId, webhookVerifyToken: randomBytes(18).toString("base64url"), ...data },
      update: data,
    });
    return this.getView(websiteId);
  }

  async remove(websiteId: string): Promise<void> {
    await prisma.shopWhatsAppConfig.deleteMany({ where: { websiteId } });
  }
}

export const shopWhatsAppConfigService = new ShopWhatsAppConfigService();
