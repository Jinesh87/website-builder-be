/**
 * Rooms → Settings → WhatsApp, for the owner: turn guest updates on, see Meta's review of the templates and send
 * them for review, and the latest messages. The number itself is connected on the shop WhatsApp screen.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { WhatsAppMessageStatus } from "../../../generated/prisma/client.js";
import { shopWhatsAppConfigService } from "../../shop-whatsapp/services/shop-whatsapp-config.service.js";
import { maskWhatsAppNumber } from "../../whatsapp/services/whatsapp-phone.js";
import { submitMissingTemplates, templateStatuses, type TemplateView } from "../../whatsapp/services/whatsapp-template-set.js";
import { ROOM_TEMPLATE_SET, type RoomWhatsAppKind } from "../utils/room-whatsapp-templates.js";

export type RoomWhatsAppView = {
  enabled: boolean;
  connected: boolean;
  displayPhone: string;
  templates: TemplateView<RoomWhatsAppKind>[];
  /** Set when Meta couldn't be asked for the review status. */
  templatesError: string | null;
  recent: { id: string; kind: string; reference: string; guestName: string; toPhone: string; status: WhatsAppMessageStatus; error: string | null; sentAt: string }[];
};

const RECENT = 20;
const errorText = (error: unknown) => (error instanceof Error ? error.message : "Couldn't reach WhatsApp.");

async function view(websiteId: string): Promise<RoomWhatsAppView> {
  const [settings, config, messages] = await Promise.all([
    prisma.roomSettings.findUnique({ where: { websiteId }, select: { whatsappEnabled: true } }),
    shopWhatsAppConfigService.load(websiteId),
    prisma.roomWhatsAppMessage.findMany({
      where: { websiteId },
      orderBy: { createdAt: "desc" },
      take: RECENT,
      select: { id: true, kind: true, toPhone: true, status: true, error: true, createdAt: true, booking: { select: { reference: true, guestName: true } } },
    }),
  ]);
  let templates: TemplateView<RoomWhatsAppKind>[] = [];
  let templatesError: string | null = null;
  if (config) {
    try {
      templates = await templateStatuses((await shopWhatsAppConfigService.credentials(websiteId)).creds, ROOM_TEMPLATE_SET);
    } catch (error) {
      templatesError = errorText(error);
    }
  }
  return {
    enabled: Boolean(settings?.whatsappEnabled),
    connected: Boolean(config),
    displayPhone: config?.displayPhone ?? "",
    templates,
    templatesError,
    recent: messages.map((message) => ({
      id: message.id,
      kind: message.kind,
      reference: message.booking.reference,
      guestName: message.booking.guestName,
      toPhone: maskWhatsAppNumber(message.toPhone),
      status: message.status,
      error: message.error,
      sentAt: message.createdAt.toISOString(),
    })),
  };
}

/** Callers check the website and the module first. */
export const roomWhatsAppAdminService = {
  view,

  async setEnabled(websiteId: string, clientId: string, enabled: boolean): Promise<RoomWhatsAppView> {
    if (enabled && !(await shopWhatsAppConfigService.load(websiteId))) throw new AppError(400, "Connect your WhatsApp number first.", "WHATSAPP_NOT_CONFIGURED");
    await prisma.roomSettings.upsert({ where: { websiteId }, create: { websiteId, clientId, whatsappEnabled: enabled }, update: { whatsappEnabled: enabled } });
    return view(websiteId);
  },

  async submitTemplates(websiteId: string): Promise<RoomWhatsAppView> {
    const { creds } = await shopWhatsAppConfigService.credentials(websiteId);
    await submitMissingTemplates(creds, ROOM_TEMPLATE_SET);
    return view(websiteId);
  },
};
