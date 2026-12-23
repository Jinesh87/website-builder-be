/**
 * New-order alerts on WhatsApp: the shop's own connected number messages up to three of the shop's numbers
 * (owner, manager…) with the order in detail, once per website order that is paid or placed as cash on
 * delivery. Like the order emails, a send never fails the checkout.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { ShopOrderChannel, type WhatsAppMessageStatus } from "../../../generated/prisma/client.js";
import { orderBuyer } from "../../shop/utils/shop-order-buyer.js";
import { graph, listTemplates, type CloudCredentials } from "../../whatsapp/services/whatsapp-cloud.client.js";
import { isStatusAdvance, webhookStatus } from "../../whatsapp/services/whatsapp-message-log.js";
import { maskWhatsAppNumber, toWhatsAppNumber } from "../../whatsapp/services/whatsapp-phone.js";
import { sendTemplateComponents } from "./shop-whatsapp-cloud.js";
import { shopWhatsAppConfigService } from "./shop-whatsapp-config.service.js";
import {
  MAX_ALERT_NUMBERS,
  ORDER_ALERT_EXAMPLE,
  ORDER_ALERT_LANGUAGE,
  ORDER_ALERT_LINK,
  ORDER_ALERT_TEMPLATE,
  orderAlertParams,
  orderAlertTemplate,
  orderAlertText,
  orderPath,
  type AlertOrder,
} from "./shop-order-alert-message.js";

export type OrderAlertTemplateStatus = "NOT_SUBMITTED" | "APPROVED" | "PENDING" | "REJECTED" | "PAUSED" | "DISABLED" | "UNKNOWN";

export type OrderAlertView = {
  connected: boolean;
  displayPhone: string;
  enabled: boolean;
  /** As typed numbers come back: "+91 98470 12345". */
  numbers: string[];
  template: { name: string; status: OrderAlertTemplateStatus; rejectedReason: string | null } | null;
  /** Set when Meta couldn't be asked for the review status. */
  templateError: string | null;
  /** A sample alert, as the phone shows it. */
  preview: string;
  /** The alert has an "Open order" button (needs the dashboard on a public https address). */
  hasButton: boolean;
  recent: { id: string; orderNumber: number | null; toPhone: string; status: WhatsAppMessageStatus; error: string | null; createdAt: string }[];
};

export type SaveOrderAlertsInput = { enabled: boolean; numbers: string[] };

const RECENT = 20;
const KNOWN = new Set<OrderAlertTemplateStatus>(["APPROVED", "PENDING", "REJECTED", "PAUSED", "DISABLED"]);
const errorText = (error: unknown) => (error instanceof Error ? error.message : "Couldn't reach WhatsApp.");

/** "919847012345" → "+91 98470 12345" (Indian numbers), other countries as +digits. */
function shownNumber(digits: string): string {
  return digits.length === 12 && digits.startsWith("91") ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}` : `+${digits}`;
}

async function templateStatus(creds: CloudCredentials): Promise<NonNullable<OrderAlertView["template"]>> {
  const found = (await listTemplates(creds)).find((item) => item.name === ORDER_ALERT_TEMPLATE && item.language === ORDER_ALERT_LANGUAGE);
  const status: OrderAlertTemplateStatus = !found ? "NOT_SUBMITTED" : KNOWN.has(found.status as OrderAlertTemplateStatus) ? (found.status as OrderAlertTemplateStatus) : "UNKNOWN";
  const rejectedReason = found?.rejected_reason && found.rejected_reason !== "NONE" ? found.rejected_reason : null;
  return { name: ORDER_ALERT_TEMPLATE, status, rejectedReason };
}

async function shopName(websiteId: string): Promise<string> {
  const website = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: { name: true, businessName: true } });
  return website.businessName?.trim() || website.name;
}

/** Sends one alert and logs it; returns the error text when it failed. */
async function sendOne(
  creds: CloudCredentials,
  websiteId: string,
  to: string,
  params: string[],
  order: { id: string; number: number } | null,
): Promise<string | null> {
  const components: unknown[] = [{ type: "body", parameters: params.map((text) => ({ type: "text", text })) }];
  if (ORDER_ALERT_LINK) {
    const suffix = order ? orderPath(websiteId, order.id) : `websites/${websiteId}?tab=shop&section=orders`;
    components.push({ type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: suffix }] });
  }
  const base = { websiteId, orderId: order?.id ?? null, orderNumber: order?.number ?? null, toPhone: to };
  try {
    const waMessageId = await sendTemplateComponents(creds, { to, template: ORDER_ALERT_TEMPLATE, language: ORDER_ALERT_LANGUAGE, components });
    await prisma.shopOrderWhatsAppAlert.create({ data: { ...base, status: "SENT", waMessageId } });
    return null;
  } catch (error) {
    const message = errorText(error).slice(0, 300);
    await prisma.shopOrderWhatsAppAlert.create({ data: { ...base, status: "FAILED", error: message } });
    logger.warn({ websiteId, orderNumber: order?.number, to: maskWhatsAppNumber(to), error: message }, "Order WhatsApp alert not sent");
    return message;
  }
}

class ShopOrderAlertsService {
  async view(websiteId: string): Promise<OrderAlertView> {
    const [config, name, alerts] = await Promise.all([
      shopWhatsAppConfigService.load(websiteId),
      shopName(websiteId),
      prisma.shopOrderWhatsAppAlert.findMany({ where: { websiteId }, orderBy: { createdAt: "desc" }, take: RECENT }),
    ]);
    let template: OrderAlertView["template"] = null;
    let templateError: string | null = null;
    if (config) {
      try {
        template = await templateStatus((await shopWhatsAppConfigService.credentials(websiteId)).creds);
      } catch (error) {
        templateError = errorText(error);
      }
    }
    return {
      connected: Boolean(config),
      displayPhone: config?.displayPhone ?? "",
      enabled: config?.orderAlerts ?? false,
      numbers: (config?.orderAlertNumbers ?? []).map(shownNumber),
      template,
      templateError,
      preview: orderAlertText([ORDER_ALERT_EXAMPLE[0], name, ...ORDER_ALERT_EXAMPLE.slice(2)]),
      hasButton: ORDER_ALERT_LINK,
      recent: alerts.map((alert) => ({
        id: alert.id,
        orderNumber: alert.orderNumber,
        toPhone: maskWhatsAppNumber(alert.toPhone),
        status: alert.status,
        error: alert.error,
        createdAt: alert.createdAt.toISOString(),
      })),
    };
  }

  /** Saves the switch and numbers; turning alerts on sends the template for review when Meta doesn't have it. */
  async save(websiteId: string, input: SaveOrderAlertsInput): Promise<OrderAlertView> {
    const config = await shopWhatsAppConfigService.load(websiteId);
    if (!config) throw new AppError(400, "Connect your WhatsApp number first.", "WHATSAPP_NOT_CONFIGURED");
    const own = toWhatsAppNumber(config.displayPhone);
    const numbers: string[] = [];
    for (const [index, typed] of input.numbers.entries()) {
      if (!typed.trim()) continue;
      const digits = toWhatsAppNumber(typed);
      const field = (message: string) => new AppError(400, `${message}.`, "VALIDATION_ERROR", [{ path: ["numbers", index], message }]);
      if (!digits) throw field("Enter a WhatsApp number with 10 digits, or + and the country code");
      if (digits === own) throw field("This is the shop's own WhatsApp number. Alerts need a different number");
      if (!numbers.includes(digits)) numbers.push(digits);
    }
    if (numbers.length > MAX_ALERT_NUMBERS) throw new AppError(400, `Up to ${MAX_ALERT_NUMBERS} numbers.`, "VALIDATION_ERROR");
    if (input.enabled && !numbers.length) {
      throw new AppError(400, "Add the number that should get the alerts.", "VALIDATION_ERROR", [{ path: ["numbers", 0], message: "Add a number" }]);
    }
    await prisma.shopWhatsAppConfig.update({ where: { websiteId }, data: { orderAlerts: input.enabled, orderAlertNumbers: numbers } });
    if (input.enabled) await this.submitIfMissing(websiteId).catch(() => undefined);
    return this.view(websiteId);
  }

  async submitTemplate(websiteId: string): Promise<OrderAlertView> {
    await this.submitIfMissing(websiteId);
    return this.view(websiteId);
  }

  /** A sample alert to every saved number, so the owner sees it arrive. */
  async sendTest(websiteId: string): Promise<OrderAlertView> {
    const { config, creds } = await shopWhatsAppConfigService.credentials(websiteId);
    if (!config.orderAlertNumbers.length) throw new AppError(400, "Save at least one number first.", "VALIDATION_ERROR");
    const params = [ORDER_ALERT_EXAMPLE[0], await shopName(websiteId), ...ORDER_ALERT_EXAMPLE.slice(2)];
    const errors: string[] = [];
    for (const to of config.orderAlertNumbers) {
      const error = await sendOne(creds, websiteId, to, params, null);
      if (error) errors.push(error);
    }
    if (errors.length === config.orderAlertNumbers.length) throw new AppError(502, errors[0], "WHATSAPP_API_ERROR");
    return this.view(websiteId);
  }

  /** Called once a website order is paid or placed; never throws. */
  async notifyNewOrder(orderId: string): Promise<void> {
    try {
      const order = await prisma.shopOrder.findUnique({
        where: { id: orderId },
        include: { items: { orderBy: { sortOrder: "asc" } }, customer: { select: { fullName: true, email: true, phone: true } } },
      });
      if (!order || order.channel !== ShopOrderChannel.ONLINE) return;
      const config = await shopWhatsAppConfigService.load(order.websiteId);
      if (!config?.orderAlerts || !config.orderAlertNumbers.length) return;
      // Payment callbacks can arrive twice: one alert per order.
      if (await prisma.shopOrderWhatsAppAlert.findFirst({ where: { orderId }, select: { id: true } })) return;
      const { creds } = await shopWhatsAppConfigService.credentials(order.websiteId);
      const buyer = orderBuyer(order);
      const alertOrder: AlertOrder = { ...order, buyer: { name: buyer.fullName, phone: buyer.phone, email: buyer.email } };
      const params = orderAlertParams(alertOrder, await shopName(order.websiteId));
      for (const to of config.orderAlertNumbers) await sendOne(creds, order.websiteId, to, params, { id: order.id, number: order.number });
    } catch (error) {
      logger.warn({ err: error, orderId }, "Order WhatsApp alert skipped");
    }
  }

  /** Delivery status from the shop's webhook; true when the message was an order alert. */
  async applyStatus(websiteId: string, waMessageId: string, status: string, error: string | null): Promise<boolean> {
    const alert = await prisma.shopOrderWhatsAppAlert.findFirst({ where: { waMessageId, websiteId }, select: { id: true, status: true } });
    if (!alert) return false;
    const next = webhookStatus(status);
    if (next && isStatusAdvance(alert.status, next)) {
      await prisma.shopOrderWhatsAppAlert.update({ where: { id: alert.id }, data: { status: next, error: error?.slice(0, 300) ?? null } });
    }
    return true;
  }

  private async submitIfMissing(websiteId: string): Promise<void> {
    const { creds } = await shopWhatsAppConfigService.credentials(websiteId);
    if ((await templateStatus(creds)).status !== "NOT_SUBMITTED") return;
    await graph(`/${creds.businessAccountId}/message_templates`, creds.accessToken, { method: "POST", body: orderAlertTemplate() });
  }
}

export const shopOrderAlertsService = new ShopOrderAlertsService();
