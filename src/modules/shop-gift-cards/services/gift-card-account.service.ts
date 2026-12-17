/**
 * Gift cards on a shopper's account page: cards they bought, and cards sent to their email (once sent).
 * The buyer can still change a scheduled card's date, fix the recipient's email or send it now.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { ShopGiftCard } from "../../../generated/prisma/client.js";
import type { GiftCardAccountView, GiftCardCheckView, GiftCardRecipientUpdate, GiftCardSentPage, GiftCardView } from "../types/gift-card.types.js";
import { giftCardStatus, giftCardStatusText, isUsable, normalizeGiftCardCode, sendAtFor } from "../utils/gift-card-rules.js";
import { giftCardDeliveryService } from "./gift-card-delivery.service.js";
import { lockCard } from "./gift-card-ledger.js";
import { giftCardSettingsService } from "./gift-card-settings.service.js";

/** Cards sent to the shopper are few; the ones they bought load a page at a time as they scroll. */
const RECEIVED_LIMIT = 50;
export const SENT_PAGE_SIZE = 10;
const LISTED_STATES = { notIn: ["PENDING", "CANCELLED"] as ShopGiftCard["state"][] };

export function toCardView(card: ShopGiftCard, role: GiftCardView["role"], now = new Date()): GiftCardView {
  const status = giftCardStatus(card, now);
  const editable = role === "bought" && (card.state === "SCHEDULED" || card.state === "UNDELIVERED");
  return {
    id: card.id,
    role,
    code: card.code,
    status,
    statusText: giftCardStatusText(status, card),
    initialPaise: card.initialPaise,
    balancePaise: card.balancePaise,
    recipientName: card.recipientName,
    recipientEmail: card.recipientEmail,
    buyerName: card.buyerName,
    message: card.message,
    sendAt: card.sendAt.toISOString(),
    sentAt: card.sentAt?.toISOString() ?? null,
    expiresAt: card.expiresAt?.toISOString() ?? null,
    deliveryError: role === "bought" ? card.deliveryError : null,
    canEdit: editable,
    canSendNow: editable,
    createdAt: card.createdAt.toISOString(),
  };
}

async function customerEmail(websiteId: string, customerId: string): Promise<string> {
  const customer = await prisma.shopCustomer.findFirst({ where: { id: customerId, websiteId }, select: { email: true } });
  if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
  return customer.email.toLowerCase();
}

export class GiftCardAccountService {
  async list(websiteId: string, customerId: string): Promise<GiftCardAccountView> {
    const [shop, email] = await Promise.all([giftCardSettingsService.shopInfo(websiteId), customerEmail(websiteId, customerId)]);
    const [received, sent] = await Promise.all([
      prisma.shopGiftCard.findMany({
        // A card someone bought for themselves shows once, as bought.
        where: { websiteId, state: LISTED_STATES, recipientEmail: email, activatedAt: { not: null }, NOT: { buyerCustomerId: customerId } },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        take: RECEIVED_LIMIT,
      }),
      this.sentPage(websiteId, customerId),
    ]);
    const now = new Date();
    return {
      shop,
      cards: [...received.map((card) => toCardView(card, "received", now)), ...sent.cards],
      sentNextCursor: sent.nextCursor,
    };
  }

  /** One page of the cards this shopper bought, newest first. The cursor is the last card's id. */
  async sentPage(websiteId: string, customerId: string, cursor?: string): Promise<GiftCardSentPage> {
    const rows = await prisma.shopGiftCard.findMany({
      where: { websiteId, state: LISTED_STATES, buyerCustomerId: customerId },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      take: SENT_PAGE_SIZE + 1,
    });
    const more = rows.length > SENT_PAGE_SIZE;
    const page = more ? rows.slice(0, SENT_PAGE_SIZE) : rows;
    const now = new Date();
    return {
      cards: page.map((card) => toCardView(card, "bought", now)),
      nextCursor: more ? page[page.length - 1].id : null,
    };
  }

  private async ownCard(websiteId: string, customerId: string, giftCardId: string) {
    const card = await prisma.shopGiftCard.findFirst({ where: { id: giftCardId, websiteId, buyerCustomerId: customerId } });
    if (!card || card.state === "PENDING" || card.state === "CANCELLED") throw new AppError(404, "Gift card not found.", "GIFT_CARD_NOT_FOUND");
    return card;
  }

  async update(websiteId: string, customerId: string, giftCardId: string, input: GiftCardRecipientUpdate): Promise<GiftCardView> {
    const card = await this.ownCard(websiteId, customerId, giftCardId);
    if (card.state !== "SCHEDULED" && card.state !== "UNDELIVERED") {
      throw new AppError(400, "This gift card has already been sent, so it can't be changed.", "GIFT_CARD_ALREADY_SENT");
    }
    const sendAt = input.sendDate !== undefined ? sendAtFor(input.sendDate) : undefined;
    if (input.sendDate !== undefined) {
      if (card.state !== "SCHEDULED") throw new AppError(400, "Only a scheduled gift card can get a new date.", "GIFT_CARD_NOT_SCHEDULED");
      if (!sendAt) throw new AppError(400, "Pick a send date from today up to a year ahead.", "GIFT_CARD_DATE_INVALID");
    }
    const updated = await prisma.$transaction(async (tx) => {
      await lockCard(tx, card.id);
      const fresh = await tx.shopGiftCard.findUniqueOrThrow({ where: { id: card.id } });
      if (fresh.state !== "SCHEDULED" && fresh.state !== "UNDELIVERED") {
        throw new AppError(400, "This gift card has just been sent, so it can't be changed.", "GIFT_CARD_ALREADY_SENT");
      }
      return tx.shopGiftCard.update({
        where: { id: card.id },
        data: {
          ...(input.recipientName ? { recipientName: input.recipientName.trim() } : {}),
          ...(input.recipientEmail ? { recipientEmail: input.recipientEmail.trim().toLowerCase() } : {}),
          ...(sendAt ? { sendAt } : {}),
        },
      });
    });
    // A date of today on a scheduled card means "now"; the regular pass would send it within minutes anyway.
    if (updated.state === "SCHEDULED" && updated.sendAt <= new Date()) {
      await giftCardDeliveryService.send(updated.id, "now");
    }
    const after = await prisma.shopGiftCard.findUniqueOrThrow({ where: { id: card.id } });
    return toCardView(after, "bought");
  }

  /** "Send now" for a scheduled card, or "Send again" after a failed delivery. */
  async sendNow(websiteId: string, customerId: string, giftCardId: string): Promise<GiftCardView> {
    const card = await this.ownCard(websiteId, customerId, giftCardId);
    if (card.state !== "SCHEDULED" && card.state !== "UNDELIVERED") {
      throw new AppError(400, "This gift card has already been sent.", "GIFT_CARD_ALREADY_SENT");
    }
    const result = await giftCardDeliveryService.send(card.id, "now");
    const after = await prisma.shopGiftCard.findUniqueOrThrow({ where: { id: card.id } });
    if (result.error) {
      throw new AppError(502, "We couldn't send the gift card to that address. Check the email and try again.", "GIFT_CARD_SEND_FAILED");
    }
    return toCardView(after, "bought");
  }

  /** Public balance check for a typed code (rate-limited per visitor). */
  async check(websiteId: string, typed: string): Promise<GiftCardCheckView> {
    if (!(await giftCardSettingsService.active(websiteId))) {
      throw new AppError(400, "This shop isn't accepting gift cards right now.", "GIFT_CARDS_OFF");
    }
    const code = normalizeGiftCardCode(typed);
    const card = code ? await prisma.shopGiftCard.findUnique({ where: { websiteId_code: { websiteId, code } } }) : null;
    if (!card || card.state === "PENDING" || card.state === "CANCELLED") {
      throw new AppError(404, "We couldn't find that gift card. Check the code and try again.", "GIFT_CARD_NOT_FOUND");
    }
    const status = giftCardStatus(card);
    return {
      code: card.code,
      status,
      statusText: giftCardStatusText(status, card),
      balancePaise: card.state === "SCHEDULED" ? card.initialPaise : card.balancePaise,
      expiresAt: card.expiresAt?.toISOString() ?? null,
      usable: isUsable(card),
    };
  }
}

export const giftCardAccountService = new GiftCardAccountService();
