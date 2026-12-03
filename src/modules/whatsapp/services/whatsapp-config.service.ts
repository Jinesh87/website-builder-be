import { randomBytes } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { decryptSecret, encryptSecret } from "../../../common/utils/secret-box.js";
import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import type { WhatsAppConfig } from "../../../generated/prisma/client.js";
import { getPhoneNumber, listTemplates, sendTemplateMessage, type CloudCredentials, type TemplateStatus } from "./whatsapp-cloud.client.js";
import {
  HOSTING_TEMPLATES,
  WHATSAPP_TEMPLATE_LANGUAGE,
  exampleValues,
  hostingButtonSuffix,
  paramsFor,
  type HostingNoticeKind,
} from "./whatsapp-hosting-templates.js";
import { whatsappMessageLog } from "./whatsapp-message-log.js";
import { toWhatsAppNumber } from "./whatsapp-phone.js";
import { templateViews, type WhatsAppTemplateView } from "./whatsapp-template-views.js";
import { pickLive, whatsappTemplateVersions } from "./whatsapp-template-versions.js";

const CONFIG_ID = "default";
/** Many WhatsApp Business Accounts come with this approved sample, so it can test the setup alone. */
const TEST_TEMPLATE = { name: "hello_world", language: "en_US" };

export const WHATSAPP_WEBHOOK_URL = `${env.API_PUBLIC_URL}/api/whatsapp/webhook`;

export type WhatsAppEventSwitches = Record<HostingNoticeKind, boolean>;

export type WhatsAppConfigView = {
  configured: boolean;
  enabled: boolean;
  phoneNumberId: string;
  businessAccountId: string;
  /** "••••••••a1b2"; the token is never returned. */
  accessTokenMasked: string | null;
  appSecretSet: boolean;
  webhookUrl: string;
  webhookVerifyToken: string | null;
  events: WhatsAppEventSwitches;
  templates: WhatsAppTemplateView[];
  /** Why template statuses couldn't be loaded, e.g. an expired token. */
  templatesError: string | null;
  updatedAt: string | null;
};

export type UpdateWhatsAppConfigInput = {
  phoneNumberId: string;
  businessAccountId: string;
  /** Empty or omitted keeps the stored token. */
  accessToken?: string;
  /** Empty or omitted keeps the stored secret. */
  appSecret?: string;
  enabled: boolean;
  events: Partial<WhatsAppEventSwitches>;
};

export function eventSwitches(stored: unknown): WhatsAppEventSwitches {
  const map = stored && typeof stored === "object" ? (stored as Record<string, unknown>) : {};
  return Object.fromEntries(HOSTING_TEMPLATES.map(({ kind }) => [kind, map[kind] !== false])) as WhatsAppEventSwitches;
}

function credentialsOf(config: WhatsAppConfig): CloudCredentials | null {
  const accessToken = decryptSecret(config.accessTokenCipher);
  if (!accessToken) return null;
  return { phoneNumberId: config.phoneNumberId, businessAccountId: config.businessAccountId, accessToken };
}

function maskToken(token: string): string {
  return `••••••••${token.slice(-4)}`;
}

const NOT_CONFIGURED = () => new AppError(400, "Save the WhatsApp connection first.", "WHATSAPP_NOT_CONFIGURED");

class WhatsAppConfigService {
  private load(): Promise<WhatsAppConfig | null> {
    return prisma.whatsAppConfig.findUnique({ where: { id: CONFIG_ID } });
  }

  /** Saved credentials whether or not sending is on (template edits work while notices are off). */
  async credentials(): Promise<CloudCredentials> {
    const config = await this.load();
    const creds = config ? credentialsOf(config) : null;
    if (!creds) throw NOT_CONFIGURED();
    return creds;
  }

  /** Credentials for sending, or null when WhatsApp notices are off or not set up. */
  async activeCredentials(): Promise<{ creds: CloudCredentials; events: WhatsAppEventSwitches } | null> {
    const config = await this.load();
    if (!config?.enabled) return null;
    const creds = credentialsOf(config);
    return creds ? { creds, events: eventSwitches(config.events) } : null;
  }

  /** The Meta app secret, for checking webhook signatures. */
  async webhookSecrets(): Promise<{ appSecret: string | null; verifyToken: string | null }> {
    const config = await this.load();
    return {
      appSecret: config?.appSecretCipher ? decryptSecret(config.appSecretCipher) : null,
      verifyToken: config?.webhookVerifyToken ?? null,
    };
  }

  async getView(): Promise<WhatsAppConfigView> {
    const config = await this.load();
    const creds = config ? credentialsOf(config) : null;
    let statuses: TemplateStatus[] = [];
    let templatesError: string | null = null;
    if (creds) {
      try {
        statuses = await listTemplates(creds);
      } catch (error) {
        templatesError = error instanceof Error ? error.message : "Couldn't load template statuses.";
      }
    }
    return {
      configured: Boolean(creds),
      enabled: config?.enabled ?? false,
      phoneNumberId: config?.phoneNumberId ?? "",
      businessAccountId: config?.businessAccountId ?? "",
      accessTokenMasked: creds ? maskToken(creds.accessToken) : null,
      appSecretSet: Boolean(config?.appSecretCipher),
      webhookUrl: WHATSAPP_WEBHOOK_URL,
      webhookVerifyToken: config?.webhookVerifyToken ?? null,
      events: eventSwitches(config?.events),
      templates: templateViews(await whatsappTemplateVersions.allVersions(), creds ? statuses : null),
      templatesError,
      updatedAt: config?.updatedAt.toISOString() ?? null,
    };
  }

  /** A new token is checked against the phone number before it's saved, so a typo never replaces a working one. */
  async update(input: UpdateWhatsAppConfigInput): Promise<WhatsAppConfigView> {
    const existing = await this.load();
    const newToken = input.accessToken?.trim();
    const accessToken = newToken || (existing ? decryptSecret(existing.accessTokenCipher) : null);
    if (!accessToken) throw new AppError(400, "Enter the access token.", "VALIDATION_ERROR", [{ path: ["accessToken"], message: "Enter the access token" }]);
    const creds = { phoneNumberId: input.phoneNumberId.trim(), businessAccountId: input.businessAccountId.trim(), accessToken };
    if (newToken || creds.phoneNumberId !== existing?.phoneNumberId) await getPhoneNumber(creds);

    const appSecret = input.appSecret?.trim();
    const data = {
      phoneNumberId: creds.phoneNumberId,
      businessAccountId: creds.businessAccountId,
      accessTokenCipher: encryptSecret(accessToken),
      ...(appSecret ? { appSecretCipher: encryptSecret(appSecret) } : {}),
      enabled: input.enabled,
      events: { ...eventSwitches(existing?.events), ...input.events },
    };
    await prisma.whatsAppConfig.upsert({
      where: { id: CONFIG_ID },
      create: { id: CONFIG_ID, webhookVerifyToken: randomBytes(16).toString("hex"), ...data },
      update: data,
    });
    return this.getView();
  }

  /**
   * Sends Meta's hello_world sample when the account has it (it checks the number, token and recipient
   * before our templates are approved); otherwise a live hosting template with example values.
   */
  async sendTest(phone: string): Promise<{ to: string; waMessageId: string; template: string }> {
    const creds = await this.credentials();
    const to = toWhatsAppNumber(phone);
    if (!to) throw new AppError(400, "Enter a valid phone number.", "VALIDATION_ERROR", [{ path: ["phone"], message: "Enter a valid phone number" }]);

    const statuses = await listTemplates(creds);
    const sample = statuses.some((item) => item.name === TEST_TEMPLATE.name && item.language === TEST_TEMPLATE.language && item.status === "APPROVED");
    let message: { template: string; language: string; bodyParams: string[]; buttonUrlSuffix?: string } | null = sample
      ? { template: TEST_TEMPLATE.name, language: TEST_TEMPLATE.language, bodyParams: [] }
      : null;
    if (!message) {
      for (const [kind, versions] of await whatsappTemplateVersions.allVersions()) {
        const live = pickLive(versions, statuses);
        if (!live) continue;
        message = {
          template: live.name,
          language: WHATSAPP_TEMPLATE_LANGUAGE,
          bodyParams: paramsFor(live.body, exampleValues(kind)),
          buttonUrlSuffix: hostingButtonSuffix("test"),
        };
        break;
      }
    }
    if (!message) {
      throw new AppError(
        400,
        "This WhatsApp account has no hello_world sample. Send the test once one of the templates below is approved.",
        "WHATSAPP_NO_TEST_TEMPLATE",
      );
    }
    const chosen = message;
    const result = await whatsappMessageLog.send({
      to,
      kind: "TEST",
      template: chosen.template,
      send: () => sendTemplateMessage(creds, { to, ...chosen }),
    });
    return { ...result, template: chosen.template };
  }
}

export const whatsappConfigService = new WhatsAppConfigService();
