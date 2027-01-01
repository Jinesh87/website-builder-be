/**
 * Booking updates on WhatsApp for room guests who ticked "Send me updates on WhatsApp", sent from the website's
 * own number (the shop WhatsApp connection). Like the emails, a send never fails the request.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { shopWhatsAppConfigService } from "../../shop-whatsapp/services/shop-whatsapp-config.service.js";
import { sendTemplateMessage } from "../../whatsapp/services/whatsapp-cloud.client.js";
import { cleanParam } from "../../whatsapp/services/whatsapp-hosting-templates.js";
import { isStatusAdvance, webhookStatus } from "../../whatsapp/services/whatsapp-message-log.js";
import { maskWhatsAppNumber, toWhatsAppNumber } from "../../whatsapp/services/whatsapp-phone.js";
import { ROOM_TEMPLATE_SET, stayLabel, type RoomWhatsAppKind } from "../utils/room-whatsapp-templates.js";
import type { RoomSite } from "./room-site.js";

export type WhatsAppRoomBooking = { id: string; reference: string; guestName: string; guestPhone: string; whatsappUpdates: boolean; checkIn: string; checkOut: string };

/** The owner turned updates on and the website has a WhatsApp number connected. */
export async function roomWhatsAppOpen(websiteId: string): Promise<boolean> {
  const [settings, config] = await Promise.all([
    prisma.roomSettings.findUnique({ where: { websiteId }, select: { whatsappEnabled: true } }),
    prisma.shopWhatsAppConfig.findUnique({ where: { websiteId }, select: { websiteId: true } }),
  ]);
  return Boolean(settings?.whatsappEnabled && config);
}

/** Sends one update and logs it. Resolves once logged; never throws. */
export async function sendRoomWhatsApp(kind: RoomWhatsAppKind, site: Pick<RoomSite, "id" | "name">, booking: WhatsAppRoomBooking): Promise<boolean> {
  const to = booking.whatsappUpdates ? toWhatsAppNumber(booking.guestPhone) : null;
  if (!to) return false;
  try {
    if (!(await roomWhatsAppOpen(site.id))) return false;
    const { creds } = await shopWhatsAppConfigService.credentials(site.id);
    const template = ROOM_TEMPLATE_SET.templates[kind];
    const bodyParams = [booking.guestName || "there", site.name, booking.reference, stayLabel(booking.checkIn, booking.checkOut)].map(cleanParam);
    const base = { websiteId: site.id, bookingId: booking.id, kind, toPhone: to };
    try {
      const waMessageId = await sendTemplateMessage(creds, { to, template: template.name, language: ROOM_TEMPLATE_SET.language, bodyParams });
      await prisma.roomWhatsAppMessage.create({ data: { ...base, status: "SENT", waMessageId } });
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Not sent";
      await prisma.roomWhatsAppMessage.create({ data: { ...base, status: "FAILED", error: message.slice(0, 300) } });
      logger.warn({ kind, websiteId: site.id, to: maskWhatsAppNumber(to), error: message }, "Room booking WhatsApp not sent");
      return false;
    }
  } catch (error) {
    logger.warn({ err: error, kind, websiteId: site.id }, "Room booking WhatsApp skipped");
    return false;
  }
}

/** Delivery status from the website's WhatsApp webhook; true when the message was a room booking update. */
export async function applyRoomMessageStatus(websiteId: string, waMessageId: string, status: string, error: string | null): Promise<boolean> {
  const message = await prisma.roomWhatsAppMessage.findFirst({ where: { waMessageId, websiteId }, select: { id: true, status: true } });
  if (!message) return false;
  const next = webhookStatus(status);
  if (next && isStatusAdvance(message.status, next)) {
    await prisma.roomWhatsAppMessage.update({ where: { id: message.id }, data: { status: next, error: error?.slice(0, 300) ?? null } });
  }
  return true;
}

/** A STOP reply: no more updates to this number on this website's room bookings. */
export async function stopRoomUpdates(websiteId: string, waNumber: string): Promise<number> {
  const bookings = await prisma.roomBooking.findMany({ where: { websiteId, whatsappUpdates: true }, select: { id: true, guestPhone: true } });
  const ids = bookings.filter((booking) => toWhatsAppNumber(booking.guestPhone) === waNumber).map((booking) => booking.id);
  if (ids.length) await prisma.roomBooking.updateMany({ where: { id: { in: ids } }, data: { whatsappUpdates: false } });
  return ids.length;
}
