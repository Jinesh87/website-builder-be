/**
 * Booking updates on WhatsApp, sent from the website's own number (the shop WhatsApp connection) to visitors
 * who ticked "Send me updates on WhatsApp". Like the emails, a send never fails the request.
 */
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { shopWhatsAppConfigService } from "../shop-whatsapp/services/shop-whatsapp-config.service.js";
import { sendTemplateMessage } from "../whatsapp/services/whatsapp-cloud.client.js";
import { cleanParam } from "../whatsapp/services/whatsapp-hosting-templates.js";
import { isStatusAdvance, webhookStatus } from "../whatsapp/services/whatsapp-message-log.js";
import { maskWhatsAppNumber, toWhatsAppNumber } from "../whatsapp/services/whatsapp-phone.js";
import type { BookingEmailKind } from "./appointment-emails.js";
import { whenLabel, type BookingSite } from "./appointment-site.js";
import { BOOKING_TEMPLATE_LANGUAGE, BOOKING_TEMPLATES } from "./appointment-whatsapp-templates.js";

export type WhatsAppBooking = {
  id: string;
  fullName: string;
  phone: string | null;
  whatsappUpdates?: boolean;
  startsAt: Date;
  endsAt: Date;
};

/** The owner turned booking updates on and the website has a WhatsApp number connected. */
export async function bookingWhatsAppOpen(websiteId: string): Promise<boolean> {
  const [settings, config] = await Promise.all([
    prisma.appointmentSettings.findUnique({ where: { websiteId }, select: { whatsappEnabled: true } }),
    prisma.shopWhatsAppConfig.findUnique({ where: { websiteId }, select: { websiteId: true } }),
  ]);
  return Boolean(settings?.whatsappEnabled && config);
}

export async function sendBookingWhatsApp(kind: BookingEmailKind, site: BookingSite, booking: WhatsAppBooking): Promise<void> {
  const to = booking.whatsappUpdates ? toWhatsAppNumber(booking.phone) : null;
  if (!to) return;
  try {
    if (!(await bookingWhatsAppOpen(site.id))) return;
    const { creds } = await shopWhatsAppConfigService.credentials(site.id);
    const template = BOOKING_TEMPLATES[kind];
    const bodyParams = [booking.fullName || "there", site.name, whenLabel(booking.startsAt, booking.endsAt)].map(cleanParam);
    const base = { websiteId: site.id, bookingId: booking.id, kind, toPhone: to };
    try {
      const waMessageId = await sendTemplateMessage(creds, { to, template: template.name, language: BOOKING_TEMPLATE_LANGUAGE, bodyParams });
      await prisma.appointmentWhatsAppMessage.create({ data: { ...base, status: "SENT", waMessageId } });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Not sent";
      await prisma.appointmentWhatsAppMessage.create({ data: { ...base, status: "FAILED", error: message.slice(0, 300) } });
      logger.warn({ kind, websiteId: site.id, to: maskWhatsAppNumber(to), error: message }, "Appointment WhatsApp not sent");
    }
  } catch (error) {
    logger.warn({ err: error, kind, websiteId: site.id }, "Appointment WhatsApp skipped");
  }
}

/** Delivery status from the website's WhatsApp webhook; true when the message was a booking update. */
export async function applyBookingMessageStatus(websiteId: string, waMessageId: string, status: string, error: string | null): Promise<boolean> {
  const message = await prisma.appointmentWhatsAppMessage.findFirst({ where: { waMessageId, websiteId }, select: { id: true, status: true } });
  if (!message) return false;
  const next = webhookStatus(status);
  if (next && isStatusAdvance(message.status, next)) {
    await prisma.appointmentWhatsAppMessage.update({ where: { id: message.id }, data: { status: next, error: error?.slice(0, 300) ?? null } });
  }
  return true;
}

/** A STOP reply: no more booking updates to this number on this website's bookings. */
export async function stopBookingUpdates(websiteId: string, waNumber: string): Promise<number> {
  const bookings = await prisma.appointmentBooking.findMany({
    where: { websiteId, whatsappUpdates: true, phone: { not: null } },
    select: { id: true, phone: true },
  });
  const ids = bookings.filter((booking) => toWhatsAppNumber(booking.phone) === waNumber).map((booking) => booking.id);
  if (ids.length) await prisma.appointmentBooking.updateMany({ where: { id: { in: ids } }, data: { whatsappUpdates: false } });
  return ids.length;
}
