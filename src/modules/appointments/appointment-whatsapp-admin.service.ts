/**
 * Website owner: booking updates on WhatsApp. The number itself is connected through the shop WhatsApp
 * screen (/api/websites/:id/shop/whatsapp), which booking websites may also use.
 */
import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { WhatsAppMessageStatus } from "../../generated/prisma/client.js";
import { shopWhatsAppConfigService } from "../shop-whatsapp/services/shop-whatsapp-config.service.js";
import { maskWhatsAppNumber } from "../whatsapp/services/whatsapp-phone.js";
import { appointmentSlotService } from "./appointment-slot.service.js";
import { bookingTemplateStatuses, submitMissingBookingTemplates, type BookingTemplateView } from "./appointment-whatsapp-templates.js";

export type BookingWhatsAppMessageView = {
  id: string;
  kind: string;
  toPhone: string;
  fullName: string;
  status: WhatsAppMessageStatus;
  error: string | null;
  createdAt: string;
};

export type BookingWhatsAppView = {
  enabled: boolean;
  connected: boolean;
  displayPhone: string;
  verifiedName: string;
  templates: BookingTemplateView[];
  /** Set when Meta couldn't be asked for the review status. */
  templatesError: string | null;
  recent: BookingWhatsAppMessageView[];
};

const RECENT = 20;
const errorText = (error: unknown) => (error instanceof Error ? error.message : "Couldn't reach WhatsApp.");

class AppointmentWhatsAppAdminService {
  async get(websiteId: string, actor: AuthUser): Promise<BookingWhatsAppView> {
    await appointmentSlotService.openForAdmin(websiteId, actor);
    return this.view(websiteId);
  }

  async setEnabled(websiteId: string, actor: AuthUser, enabled: boolean): Promise<BookingWhatsAppView> {
    await appointmentSlotService.openForAdmin(websiteId, actor);
    if (enabled && !(await shopWhatsAppConfigService.load(websiteId))) {
      throw new AppError(400, "Connect your WhatsApp number first.", "WHATSAPP_NOT_CONFIGURED");
    }
    await prisma.appointmentSettings.upsert({ where: { websiteId }, create: { websiteId, whatsappEnabled: enabled }, update: { whatsappEnabled: enabled } });
    return this.view(websiteId);
  }

  /** Sends the booking templates Meta doesn't have yet for review. */
  async submitTemplates(websiteId: string, actor: AuthUser): Promise<BookingWhatsAppView> {
    await appointmentSlotService.openForAdmin(websiteId, actor);
    const { creds } = await shopWhatsAppConfigService.credentials(websiteId);
    await submitMissingBookingTemplates(creds);
    return this.view(websiteId);
  }

  private async view(websiteId: string): Promise<BookingWhatsAppView> {
    const [settings, config, messages] = await Promise.all([
      prisma.appointmentSettings.findUnique({ where: { websiteId }, select: { whatsappEnabled: true } }),
      shopWhatsAppConfigService.load(websiteId),
      prisma.appointmentWhatsAppMessage.findMany({
        where: { websiteId },
        orderBy: { createdAt: "desc" },
        take: RECENT,
        select: { id: true, kind: true, toPhone: true, status: true, error: true, createdAt: true, booking: { select: { fullName: true } } },
      }),
    ]);
    let templates: BookingTemplateView[] = [];
    let templatesError: string | null = null;
    if (config) {
      try {
        templates = await bookingTemplateStatuses((await shopWhatsAppConfigService.credentials(websiteId)).creds);
      } catch (error) {
        templatesError = errorText(error);
      }
    }
    return {
      enabled: Boolean(settings?.whatsappEnabled),
      connected: Boolean(config),
      displayPhone: config?.displayPhone ?? "",
      verifiedName: config?.verifiedName ?? "",
      templates,
      templatesError,
      recent: messages.map((message) => ({
        id: message.id,
        kind: message.kind,
        toPhone: maskWhatsAppNumber(message.toPhone),
        fullName: message.booking.fullName,
        status: message.status,
        error: message.error,
        createdAt: message.createdAt.toISOString(),
      })),
    };
  }
}

export const appointmentWhatsAppAdminService = new AppointmentWhatsAppAdminService();
