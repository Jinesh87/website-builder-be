/**
 * WhatsApp messages to a shop's own business number become leads (CRM app on). A number that already has an open
 * lead gets the message added to that lead's history instead, so one person never turns into many leads.
 */
import { randomUUID } from "node:crypto";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { redis } from "../../../config/redis.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { notificationService } from "../../notifications/services/notification.service.js";
import type { InboundWhatsApp } from "../../whatsapp/services/whatsapp-webhook.js";
import { websiteEnquiryService } from "../../website-enquiries/website-enquiry.service.js";
import { OPEN_STAGES } from "../utils/lead-stage.js";
import { CRM_MODULE } from "./crm-access.js";
import { leadLink } from "./crm-notify.js";

/** Meta sends a webhook again if it isn't answered quickly; each message is handled once. */
const SEEN_TTL_SECONDS = 3 * 24 * 60 * 60;
const MESSAGE_MAX = 5000;
/** One bell alert per lead while the customer keeps typing; every message still goes in the history. */
const ALERT_QUIET_SECONDS = 30 * 60;
/** Messages from one number are handled one at a time, so two arriving together can't make two leads. */
const LOCK_MS = 15_000;
const LOCK_WAIT_MS = 10_000;
const LOCK_RETRY_MS = 200;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Holds the number's lock while `work` runs. If it can't be had in time, runs anyway: a lost message is worse. */
async function withNumberLock<T>(clientId: string, waNumber: string, work: () => Promise<T>): Promise<T> {
  const key = `crm:wa-lock:${clientId}:${waNumber}`;
  const token = randomUUID();
  let held = false;
  for (const started = Date.now(); Date.now() - started < LOCK_WAIT_MS; await sleep(LOCK_RETRY_MS)) {
    if ((await redis.set(key, token, "PX", LOCK_MS, "NX")) === "OK") {
      held = true;
      break;
    }
  }
  if (!held) logger.warn({ clientId }, "WhatsApp lead lock not free; going ahead");
  try {
    return await work();
  } finally {
    // Only free it if it is still ours (it may have run out and been taken).
    if (held && (await redis.get(key)) === token) await redis.del(key);
  }
}

/** True the first time in the quiet window for this lead. */
async function alertDue(leadId: string): Promise<boolean> {
  return (await redis.set(`crm:wa-alert:${leadId}`, "1", "EX", ALERT_QUIET_SECONDS, "NX")) === "OK";
}

/** The newest open lead of this company whose phone is this WhatsApp number (digits with country code). */
async function openLeadFor(clientId: string, waNumber: string): Promise<{ id: string; name: string; ownerId: string | null } | null> {
  // Phones are saved as typed ("98470 00002", "+91 98470-00002"): compare the last 10 digits.
  const last10 = waNumber.slice(-10);
  const rows = await prisma.$queryRaw<{ id: string; name: string; ownerId: string | null }[]>`
    SELECT "id", "name", "ownerId" FROM "website_enquiries"
    WHERE "clientId" = ${clientId}::uuid
      AND "stage"::text = ANY(${OPEN_STAGES})
      AND "phone" IS NOT NULL
      AND right(regexp_replace("phone", '\\D', '', 'g'), 10) = ${last10}
    ORDER BY "createdAt" DESC
    LIMIT 1`;
  return rows[0] ?? null;
}

export async function recordWhatsAppLead(websiteId: string, message: InboundWhatsApp): Promise<"created" | "added" | "skipped"> {
  const site = await prisma.website.findUnique({ where: { id: websiteId }, select: { clientId: true, client: { select: moduleStateSelect } } });
  if (!site?.client || !moduleActive(site.client, CRM_MODULE)) return "skipped";
  // The shop's own phones (they get new-order alerts on this number) are not customers.
  const config = await prisma.shopWhatsAppConfig.findUnique({ where: { websiteId }, select: { orderAlertNumbers: true } });
  if (config?.orderAlertNumbers.includes(message.from)) return "skipped";
  if ((await redis.set(`crm:wa-in:${message.waMessageId}`, "1", "EX", SEEN_TTL_SECONDS, "NX")) !== "OK") return "skipped";

  const text = message.text.slice(0, MESSAGE_MAX);
  return withNumberLock(site.clientId, message.from, () => saveMessage(websiteId, site.clientId, message, text));
}

async function saveMessage(websiteId: string, clientId: string, message: InboundWhatsApp, text: string): Promise<"created" | "added"> {
  const existing = await openLeadFor(clientId, message.from);
  if (existing) {
    await prisma.websiteEnquiry.update({
      where: { id: existing.id },
      data: {
        // Unread again, so it stands out in the list.
        readAt: null,
        activity: { create: { kind: "WHATSAPP_LOGGED", body: `They wrote on WhatsApp: ${text}`, meta: { inbound: true, waMessageId: message.waMessageId } } },
      },
    });
    if (await alertDue(existing.id)) {
      const notice = { kind: "crm_whatsapp_message", title: `WhatsApp from ${existing.name}`, body: text.slice(0, 300), link: leadLink(existing.id) };
      await (existing.ownerId ? notificationService.notifyUser(clientId, existing.ownerId, notice) : notificationService.notifyClient(clientId, notice));
    }
    return "added";
  }

  const { enquiry } = await websiteEnquiryService.record(
    websiteId,
    {
      senderName: message.name ?? `+${message.from}`,
      senderPhone: `+${message.from}`,
      subject: "WhatsApp message",
      message: text,
      fields: [],
    },
    { origin: "WHATSAPP", source: "WHATSAPP" },
  );
  // The new-enquiry email already told the owner; the next messages in the quiet window add no alert.
  await redis.set(`crm:wa-alert:${enquiry.id}`, "1", "EX", ALERT_QUIET_SECONDS);
  return "created";
}

/** Never fails the webhook: a lead that can't be saved is only logged. */
export async function recordWhatsAppLeads(websiteId: string, messages: InboundWhatsApp[]): Promise<void> {
  for (const message of messages) {
    await recordWhatsAppLead(websiteId, message).catch((error: unknown) => logger.warn({ err: error, websiteId }, "WhatsApp lead not saved"));
  }
}
