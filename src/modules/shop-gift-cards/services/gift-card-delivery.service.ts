/**
 * Sending gift cards. A card becomes usable, and its validity starts, the first time it is sent (or issued
 * without an email). The recipient's email going out moves it to SENT; when sending fails it is UNDELIVERED and
 * the buyer is told, so they can fix the address. Emails to the buyer never block the card itself.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { ShopGiftCard } from "../../../generated/prisma/client.js";
import { emailService } from "../../email/services/email.service.js";
import { mediaUrl } from "../../media/services/media.service.js";
import { expiryFrom } from "../../shop-loyalty/utils/loyalty-math.js";
import { buyerReceiptEmail, buyerSentEmail, buyerUndeliveredEmail, recipientEmail, type GiftCardLook } from "./gift-card-email.js";
import { lockCard } from "./gift-card-ledger.js";
import { shopBrand } from "./gift-card-site.js";

/** Why a card is being sent: shown in logs, and decides what the buyer hears. */
export type SendReason = "purchase" | "scheduled" | "now" | "resend" | "issue";

export type SendResult = { sent: boolean; error: string | null };

async function lookOf(websiteId: string): Promise<GiftCardLook> {
  const settings = await prisma.shopGiftCardSettings.findUnique({
    where: { websiteId },
    select: { cardColor: true, imageMediaId: true, terms: true },
  });
  return {
    cardColor: settings?.cardColor ?? "#1f2937",
    imageUrl: settings?.imageMediaId ? mediaUrl(settings.imageMediaId) : null,
    terms: settings?.terms ?? null,
  };
}

function errorText(error: unknown): string {
  const message = error instanceof Error && error.message ? error.message : "The email couldn't be sent.";
  return message.slice(0, 300);
}

/** Sends to the buyer; never throws. */
async function tellBuyer(card: ShopGiftCard, render: () => { subject: string; html: string; text: string }): Promise<void> {
  if (!card.buyerEmail) return;
  try {
    const email = render();
    await emailService.sendRendered({ to: card.buyerEmail, ...email });
  } catch (error) {
    logger.warn({ err: error, giftCardId: card.id }, "Gift card email to the buyer failed");
  }
}

/**
 * Claims the card for sending under its row lock: which states may be sent depends on why. Marks it SENT
 * straight away (a second caller then finds nothing to do) and starts its validity the first time.
 */
async function claim(giftCardId: string, reason: SendReason, now: Date): Promise<ShopGiftCard | null> {
  return prisma.$transaction(async (tx) => {
    await lockCard(tx, giftCardId);
    const card = await tx.shopGiftCard.findUnique({ where: { id: giftCardId } });
    if (!card) return null;
    const allowed =
      reason === "scheduled"
        ? card.state === "SCHEDULED" && card.sendAt <= now
        : reason === "resend"
          ? card.state === "SENT" || card.state === "UNDELIVERED"
          : card.state === "SCHEDULED" || card.state === "UNDELIVERED";
    if (!allowed) return null;
    const activatedAt = card.activatedAt ?? now;
    return tx.shopGiftCard.update({
      where: { id: card.id },
      data: {
        state: "SENT",
        activatedAt,
        expiresAt: card.activatedAt ? card.expiresAt : expiryFrom(activatedAt, card.validityMonths),
        sentAt: now,
        deliveryError: null,
      },
    });
  });
}

export class GiftCardDeliveryService {
  /** Sends (or issues) one card now. Returns whether the recipient's email went out. */
  async send(giftCardId: string, reason: SendReason): Promise<SendResult> {
    const now = new Date();
    const card = await claim(giftCardId, reason, now);
    if (!card) return { sent: false, error: null };
    if (!card.recipientEmail) {
      // Issued by the owner without an email: usable now, nothing to send.
      logger.info({ giftCardId, reason }, "Gift card issued");
      return { sent: true, error: null };
    }
    const [brand, look] = await Promise.all([shopBrand(card.websiteId), lookOf(card.websiteId)]);
    try {
      const email = recipientEmail(card, brand, look);
      await emailService.sendRendered({ to: card.recipientEmail, ...email, ...(card.buyerEmail ? { replyTo: card.buyerEmail } : {}) });
    } catch (error) {
      const message = errorText(error);
      await prisma.shopGiftCard.update({ where: { id: card.id }, data: { state: "UNDELIVERED", deliveryError: message, sentAt: null } });
      logger.warn({ err: error, giftCardId, reason }, "Gift card email to the recipient failed");
      // The buyer pressed the button themselves for "now"/"resend" and sees the result on screen.
      if (reason === "scheduled" || reason === "purchase") await tellBuyer(card, () => buyerUndeliveredEmail(card, brand));
      return { sent: false, error: message };
    }
    logger.info({ giftCardId, reason }, "Gift card sent");
    if (reason === "scheduled") await tellBuyer(card, () => buyerSentEmail(card, brand));
    return { sent: true, error: null };
  }

  /** The buyer's receipt for a card that waits for its date. */
  async sendScheduledReceipt(card: ShopGiftCard): Promise<void> {
    const [brand, look] = await Promise.all([shopBrand(card.websiteId), lookOf(card.websiteId)]);
    await tellBuyer(card, () => buyerReceiptEmail(card, brand, look, false));
  }

  /** The buyer's receipt once a send-now card went out. */
  async sendSentReceipt(giftCardId: string): Promise<void> {
    const card = await prisma.shopGiftCard.findUnique({ where: { id: giftCardId } });
    if (!card) return;
    const [brand, look] = await Promise.all([shopBrand(card.websiteId), lookOf(card.websiteId)]);
    await tellBuyer(card, () => buyerReceiptEmail(card, brand, look, true));
  }

  /** Cards whose date has come (the regular pass). */
  async sendDue(now = new Date(), batch = 200): Promise<number> {
    const due = await prisma.shopGiftCard.findMany({
      where: { state: "SCHEDULED", sendAt: { lte: now } },
      select: { id: true },
      orderBy: { sendAt: "asc" },
      take: batch,
    });
    let sent = 0;
    for (const card of due) {
      const result = await this.send(card.id, "scheduled");
      if (result.sent) sent += 1;
    }
    return sent;
  }
}

export const giftCardDeliveryService = new GiftCardDeliveryService();
