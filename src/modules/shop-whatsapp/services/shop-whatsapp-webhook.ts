/**
 * A shop's WhatsApp webhook (/api/shop/whatsapp/webhook/:websiteId): delivery statuses for its offers, and
 * Stop offers / STOP replies, which turn offers off for that shopper. Booking websites share the same webhook:
 * their appointment and room booking updates get statuses here too, and STOP turns those updates off. New-order alerts to the
 * shop's own numbers get their statuses here as well. Any other message from a customer becomes a CRM lead.
 */
import { prisma } from "../../../config/prisma.js";
import { isStatusAdvance, webhookStatus } from "../../whatsapp/services/whatsapp-message-log.js";
import { toWhatsAppNumber } from "../../whatsapp/services/whatsapp-phone.js";
import { parseWebhook } from "../../whatsapp/services/whatsapp-webhook.js";
import { applyBookingMessageStatus, stopBookingUpdates } from "../../appointments/appointment-whatsapp.js";
import { applyRoomMessageStatus, stopRoomUpdates } from "../../room-booking/services/room-whatsapp.js";
import { recordWhatsAppLeads } from "../../crm/services/crm-whatsapp-leads.js";
import { shopOrderAlertsService } from "./shop-order-alerts.service.js";

async function applyStatus(websiteId: string, waMessageId: string, status: string, error: string | null): Promise<void> {
  const next = webhookStatus(status);
  if (!next) return;
  const message = await prisma.shopWhatsAppMessage.findFirst({
    where: { waMessageId, campaign: { websiteId } },
    select: { id: true, status: true },
  });
  if (!message || !isStatusAdvance(message.status, next)) return;
  await prisma.shopWhatsAppMessage.update({ where: { id: message.id }, data: { status: next, error: error?.slice(0, 300) ?? null } });
}

/** Turns offers off for every shopper of this shop whose phone is this WhatsApp number. */
export async function stopOffers(websiteId: string, waNumber: string): Promise<number> {
  const customers = await prisma.shopCustomer.findMany({
    where: { websiteId, whatsappOffers: true, phone: { not: null } },
    select: { id: true, phone: true },
  });
  const ids = customers.filter((customer) => toWhatsAppNumber(customer.phone) === waNumber).map((customer) => customer.id);
  if (ids.length) {
    await prisma.shopCustomer.updateMany({ where: { id: { in: ids } }, data: { whatsappOffers: false, whatsappOffersStopAt: new Date() } });
  }
  return ids.length;
}

export async function applyShopWebhook(websiteId: string, payload: unknown): Promise<void> {
  const { statuses, optOuts, inbound } = parseWebhook(payload);
  await prisma.shopWhatsAppConfig.updateMany({ where: { websiteId }, data: { webhookSeenAt: new Date() } });
  for (const update of statuses) {
    if (await applyBookingMessageStatus(websiteId, update.waMessageId, update.status, update.error)) continue;
    if (await applyRoomMessageStatus(websiteId, update.waMessageId, update.status, update.error)) continue;
    if (await shopOrderAlertsService.applyStatus(websiteId, update.waMessageId, update.status, update.error)) continue;
    await applyStatus(websiteId, update.waMessageId, update.status, update.error);
  }
  for (const number of optOuts) {
    await stopOffers(websiteId, number);
    await stopBookingUpdates(websiteId, number);
    await stopRoomUpdates(websiteId, number);
  }
  // Other messages from customers become CRM leads (when the CRM app is installed).
  await recordWhatsAppLeads(websiteId, inbound);
}
