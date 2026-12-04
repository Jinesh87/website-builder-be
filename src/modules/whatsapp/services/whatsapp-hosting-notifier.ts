import { UserRole, UserStatus } from "../../../common/constants/roles.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { HostingEvent } from "../../hosting/types/hosting-events.js";
import { sendTemplateMessage } from "./whatsapp-cloud.client.js";
import { whatsappConfigService } from "./whatsapp-config.service.js";
import { WHATSAPP_TEMPLATE_LANGUAGE, hostingButtonSuffix, hostingValues, paramsFor } from "./whatsapp-hosting-templates.js";
import { whatsappMessageLog } from "./whatsapp-message-log.js";
import { maskWhatsAppNumber, toWhatsAppNumber } from "./whatsapp-phone.js";
import { whatsappTemplateVersions } from "./whatsapp-template-versions.js";

export type WhatsAppHostingTarget = { clientId: string; websiteId: string; websiteName: string };

/**
 * The client's users who asked for WhatsApp notices and have a usable number, each number once
 * (two logins sharing a phone get one message).
 */
async function recipients(clientId: string) {
  const users = await prisma.user.findMany({
    where: {
      clientId,
      status: UserStatus.ACTIVE,
      role: { in: [UserRole.CLIENT, UserRole.PARTNER] },
      whatsappNotices: true,
      phone: { not: null },
    },
    select: { id: true, fullName: true, phone: true },
    orderBy: { createdAt: "asc" },
  });
  const seen = new Set<string>();
  return users.flatMap((user) => {
    const to = toWhatsAppNumber(user.phone);
    if (!to || seen.has(to)) return [];
    seen.add(to);
    return [{ id: user.id, fullName: user.fullName, to }];
  });
}

/**
 * Sends one hosting notice to the client's opted-in users. Does nothing while WhatsApp is off, not set up
 * or the notice is switched off; a failed send is logged and never affects billing or the other channels.
 */
export async function notifyHostingByWhatsApp(target: WhatsAppHostingTarget, event: HostingEvent): Promise<void> {
  const active = await whatsappConfigService.activeCredentials();
  if (!active || !active.events[event.kind]) return;
  const kind = `HOSTING_${event.kind}`;
  const users = await recipients(target.clientId);
  if (!users.length) return;
  const template = (await whatsappTemplateVersions.liveVersions(active.creds)).get(event.kind);
  if (!template) {
    logger.warn({ kind }, "WhatsApp notice skipped: no approved template for it yet");
    return;
  }
  for (const user of users) {
    const params = paramsFor(template.body, hostingValues(event, user.fullName, target.websiteName));
    try {
      await whatsappMessageLog.send({
        to: user.to,
        kind,
        template: template.name,
        userId: user.id,
        clientId: target.clientId,
        send: () =>
          sendTemplateMessage(active.creds, {
            to: user.to,
            template: template.name,
            language: WHATSAPP_TEMPLATE_LANGUAGE,
            bodyParams: params,
            buttonUrlSuffix: hostingButtonSuffix(target.websiteId),
          }),
      });
    } catch (error) {
      logger.warn({ err: error, kind, to: maskWhatsAppNumber(user.to), websiteId: target.websiteId }, "WhatsApp notice not sent");
    }
  }
}
