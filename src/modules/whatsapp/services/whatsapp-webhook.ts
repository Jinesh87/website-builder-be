/**
 * Meta's WhatsApp webhook: delivery statuses for messages we sent, and replies. A reply of STOP turns
 * WhatsApp notices off for that number (Meta expects an easy opt-out).
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { webhookStatus, whatsappMessageLog } from "./whatsapp-message-log.js";
import { toWhatsAppNumber } from "./whatsapp-phone.js";

const OPT_OUT_WORDS = new Set(["stop", "unsubscribe", "stop notifications", "stop offers"]);

/** X-Hub-Signature-256 is "sha256=" + HMAC-SHA256 of the raw body with the Meta app secret. */
export function isValidSignature(rawBody: Buffer, header: string | undefined, appSecret: string): boolean {
  if (!header?.startsWith("sha256=")) return false;
  const expected = Buffer.from(createHmac("sha256", appSecret).update(rawBody).digest("hex"));
  const given = Buffer.from(header.slice("sha256=".length));
  return given.length === expected.length && timingSafeEqual(given, expected);
}

type StatusUpdate = { id: string; status: string; errors?: { code?: number; title?: string; message?: string; error_data?: { details?: string } }[] };
type InboundMessage = {
  id?: string;
  from: string;
  type: string;
  text?: { body?: string };
  button?: { text?: string };
  interactive?: { button_reply?: { title?: string }; list_reply?: { title?: string } };
  image?: { caption?: string };
  video?: { caption?: string };
  document?: { caption?: string; filename?: string };
};
type Contact = { wa_id?: string; profile?: { name?: string } };
type WebhookPayload = {
  object?: string;
  entry?: { changes?: { field?: string; value?: { statuses?: StatusUpdate[]; messages?: InboundMessage[]; contacts?: Contact[] } }[] }[];
};

/** A message someone sent to the business number (not an opt-out). */
export type InboundWhatsApp = { waMessageId: string; from: string; name: string | null; text: string };

export type ParsedWebhook = {
  statuses: { waMessageId: string; status: string; error: string | null }[];
  optOuts: string[];
  inbound: InboundWhatsApp[];
};

const MEDIA_WORDS: Record<string, string> = {
  image: "a photo",
  video: "a video",
  audio: "a voice message",
  voice: "a voice message",
  document: "a document",
  sticker: "a sticker",
  location: "a location",
  contacts: "a contact",
};

/** What the message says, or "(Sent a photo)" and the like for media. */
function messageText(message: InboundMessage): string {
  const said =
    message.text?.body ??
    message.button?.text ??
    message.interactive?.button_reply?.title ??
    message.interactive?.list_reply?.title ??
    message.image?.caption ??
    message.video?.caption ??
    message.document?.caption;
  if (said?.trim()) return said.trim();
  const media = MEDIA_WORDS[message.type];
  return media ? `(Sent ${media}${message.document?.filename ? `: ${message.document.filename}` : ""})` : "(Sent a message)";
}

export function parseWebhook(payload: unknown): ParsedWebhook {
  const parsed: ParsedWebhook = { statuses: [], optOuts: [], inbound: [] };
  const body = payload as WebhookPayload | null;
  if (body?.object !== "whatsapp_business_account") return parsed;
  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      if (change.field !== "messages") continue;
      for (const status of change.value?.statuses ?? []) {
        const error = status.errors?.[0];
        const errorText = error ? [error.title ?? error.message, error.error_data?.details].filter(Boolean).join(": ") : null;
        parsed.statuses.push({ waMessageId: status.id, status: status.status, error: errorText || null });
      }
      const names = new Map((change.value?.contacts ?? []).map((contact) => [contact.wa_id, contact.profile?.name?.trim() || null]));
      for (const message of change.value?.messages ?? []) {
        const text = (message.text?.body ?? message.button?.text ?? "").trim().toLowerCase();
        if (OPT_OUT_WORDS.has(text)) {
          parsed.optOuts.push(message.from);
          continue;
        }
        if (message.id && message.from) {
          parsed.inbound.push({ waMessageId: message.id, from: message.from, name: names.get(message.from) ?? null, text: messageText(message) });
        }
      }
    }
  }
  return parsed;
}

/** Turns notices off for every user whose saved phone is this WhatsApp number. */
async function optOut(waNumber: string): Promise<number> {
  const users = await prisma.user.findMany({ where: { whatsappNotices: true, phone: { not: null } }, select: { id: true, phone: true } });
  const ids = users.filter((user) => toWhatsAppNumber(user.phone) === waNumber).map((user) => user.id);
  if (ids.length) {
    await prisma.user.updateMany({ where: { id: { in: ids } }, data: { whatsappNotices: false, whatsappOptedOutAt: new Date() } });
  }
  return ids.length;
}

export async function applyWebhook(payload: unknown): Promise<void> {
  const { statuses, optOuts } = parseWebhook(payload);
  for (const update of statuses) {
    const status = webhookStatus(update.status);
    if (status) await whatsappMessageLog.applyStatus(update.waMessageId, status, update.error);
  }
  for (const number of optOuts) {
    const count = await optOut(number);
    logger.info({ count }, "WhatsApp notices turned off after a STOP reply");
  }
}
