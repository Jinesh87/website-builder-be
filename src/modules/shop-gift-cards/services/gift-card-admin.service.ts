/** Shop → Gift cards for the owner: totals, the card list, one card's history, and issuing or changing cards. */
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma, ShopGiftCard } from "../../../generated/prisma/client.js";
import type {
  GiftCardAdminDetail,
  GiftCardAdminRow,
  GiftCardAdminUpdate,
  GiftCardIssueInput,
  GiftCardStatus,
  GiftCardSummaryView,
} from "../types/gift-card.types.js";
import { giftCardStatus, giftCardStatusText, normalizeGiftCardCode, sendAtFor } from "../utils/gift-card-rules.js";
import { giftCardDeliveryService } from "./gift-card-delivery.service.js";
import { lockCard, moveBalance } from "./gift-card-ledger.js";
import { createWithNewCode } from "./gift-card-purchase.service.js";
import { openGiftCardsForAdmin } from "./gift-card-settings.service.js";

const PAGE_SIZE = 25;
const SHOWN: Prisma.ShopGiftCardWhereInput = { state: { notIn: ["PENDING", "CANCELLED"] } };

export function toAdminRow(card: ShopGiftCard, now = new Date()): GiftCardAdminRow {
  const status = giftCardStatus(card, now);
  return {
    id: card.id,
    code: card.code,
    source: card.source === "MANUAL" ? "manual" : "purchase",
    status,
    statusText: giftCardStatusText(status, card),
    initialPaise: card.initialPaise,
    balancePaise: card.balancePaise,
    buyerName: card.buyerName,
    buyerEmail: card.buyerEmail,
    recipientName: card.recipientName,
    recipientEmail: card.recipientEmail,
    message: card.message,
    sendAt: card.sendAt.toISOString(),
    sentAt: card.sentAt?.toISOString() ?? null,
    expiresAt: card.expiresAt?.toISOString() ?? null,
    deliveryError: card.deliveryError,
    createdAt: card.createdAt.toISOString(),
  };
}

/** Filters for the list's status menu. */
function statusWhere(status: GiftCardStatus | undefined, now: Date): Prisma.ShopGiftCardWhereInput {
  const notExpired: Prisma.ShopGiftCardWhereInput = { OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] };
  switch (status) {
    case "scheduled":
      return { state: "SCHEDULED" };
    case "undelivered":
      return { state: "UNDELIVERED", balancePaise: { gt: 0 }, ...notExpired };
    case "disabled":
      return { state: "DISABLED" };
    case "expired":
      return { state: { in: ["SENT", "UNDELIVERED"] }, expiresAt: { lte: now } };
    case "used":
      return { state: { in: ["SENT", "UNDELIVERED"] }, balancePaise: { lte: 0 }, ...notExpired };
    case "partly_used":
      return {
        state: { in: ["SENT", "UNDELIVERED"] },
        balancePaise: { gt: 0 },
        AND: [notExpired, { initialPaise: { gt: prisma.shopGiftCard.fields.balancePaise } }],
      };
    case "sent":
    case "issued":
      return {
        state: "SENT",
        AND: [notExpired, { initialPaise: { equals: prisma.shopGiftCard.fields.balancePaise } }],
        recipientEmail: status === "sent" ? { not: null } : null,
      };
    default:
      return {};
  }
}

function dateEnd(date: string): Date {
  return new Date(`${date}T23:59:59+05:30`);
}

export class GiftCardAdminService {
  async summary(websiteId: string, actor: AuthUser): Promise<GiftCardSummaryView> {
    await openGiftCardsForAdmin(websiteId, actor);
    const now = new Date();
    const [sold, issued, redeemed, expired, outstanding, scheduled] = await Promise.all([
      prisma.shopGiftCard.aggregate({ where: { websiteId, source: "PURCHASE", paidAt: { not: null } }, _count: true, _sum: { initialPaise: true } }),
      prisma.shopGiftCard.aggregate({ where: { websiteId, source: "MANUAL", ...SHOWN }, _count: true, _sum: { initialPaise: true } }),
      prisma.shopGiftCardEntry.aggregate({ where: { websiteId, kind: { in: ["REDEEM", "REFUND"] } }, _sum: { amountPaise: true } }),
      prisma.shopGiftCardEntry.aggregate({ where: { websiteId, kind: "EXPIRE" }, _sum: { amountPaise: true } }),
      prisma.shopGiftCard.aggregate({
        where: { websiteId, state: { in: ["SCHEDULED", "SENT", "UNDELIVERED"] }, OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
        _sum: { balancePaise: true },
      }),
      prisma.shopGiftCard.count({ where: { websiteId, state: "SCHEDULED" } }),
    ]);
    return {
      soldCount: sold._count,
      soldPaise: sold._sum.initialPaise ?? 0,
      issuedCount: issued._count,
      issuedPaise: issued._sum.initialPaise ?? 0,
      redeemedPaise: -(redeemed._sum.amountPaise ?? 0),
      outstandingPaise: outstanding._sum.balancePaise ?? 0,
      expiredPaise: -(expired._sum.amountPaise ?? 0),
      scheduledCount: scheduled,
    };
  }

  async list(
    websiteId: string,
    actor: AuthUser,
    query: { search?: string; status?: GiftCardStatus; page: number },
  ): Promise<{ cards: GiftCardAdminRow[]; total: number; page: number; pageSize: number }> {
    await openGiftCardsForAdmin(websiteId, actor);
    const now = new Date();
    const search = query.search?.trim();
    const code = search ? normalizeGiftCardCode(search) : null;
    const where: Prisma.ShopGiftCardWhereInput = {
      websiteId,
      ...SHOWN,
      AND: [
        statusWhere(query.status, now),
        search
          ? {
              OR: [
                ...(code ? [{ code }] : [{ code: { contains: search.toUpperCase() } }]),
                { recipientName: { contains: search, mode: "insensitive" } },
                { recipientEmail: { contains: search, mode: "insensitive" } },
                { buyerName: { contains: search, mode: "insensitive" } },
                { buyerEmail: { contains: search, mode: "insensitive" } },
              ],
            }
          : {},
      ],
    };
    const page = Math.max(1, query.page);
    const [rows, total] = await Promise.all([
      prisma.shopGiftCard.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
      prisma.shopGiftCard.count({ where }),
    ]);
    return { cards: rows.map((row) => toAdminRow(row, now)), total, page, pageSize: PAGE_SIZE };
  }

  private async card(websiteId: string, giftCardId: string) {
    const card = await prisma.shopGiftCard.findFirst({ where: { id: giftCardId, websiteId, ...SHOWN } });
    if (!card) throw new AppError(404, "Gift card not found.", "GIFT_CARD_NOT_FOUND");
    return card;
  }

  async detail(websiteId: string, giftCardId: string, actor: AuthUser): Promise<GiftCardAdminDetail> {
    await openGiftCardsForAdmin(websiteId, actor);
    const card = await this.card(websiteId, giftCardId);
    const entries = await prisma.shopGiftCardEntry.findMany({
      where: { giftCardId },
      orderBy: { createdAt: "desc" },
      take: 200,
      include: { order: { select: { number: true } } },
    });
    return {
      ...toAdminRow(card),
      entries: entries.map((entry) => ({
        id: entry.id,
        kind: entry.kind,
        amountPaise: entry.amountPaise,
        balancePaise: entry.balancePaise,
        note: entry.note,
        orderId: entry.orderId,
        orderNumber: entry.order?.number ?? null,
        createdAt: entry.createdAt.toISOString(),
      })),
    };
  }

  /** A card sold in the shop, or given as a goodwill gesture: no payment is taken. */
  async issue(websiteId: string, input: GiftCardIssueInput, actor: AuthUser): Promise<GiftCardAdminDetail> {
    const website = await openGiftCardsForAdmin(websiteId, actor);
    const email = input.recipientEmail?.trim().toLowerCase() || null;
    if (input.sendEmail && !email) throw new AppError(400, "Add the recipient's email to send them the card.", "GIFT_CARD_EMAIL_REQUIRED");
    const sendAt = input.sendEmail ? sendAtFor(input.sendDate) : new Date();
    if (!sendAt) throw new AppError(400, "Pick a send date from today up to a year ahead.", "GIFT_CARD_DATE_INVALID");
    const settings = await prisma.shopGiftCardSettings.findUnique({ where: { websiteId }, select: { validityMonths: true } });

    const created = await createWithNewCode({
      websiteId,
      clientId: website.clientId,
      source: "MANUAL",
      state: "SCHEDULED",
      initialPaise: input.amountPaise,
      balancePaise: 0,
      recipientName: input.recipientName.trim(),
      // Without "send email" the card is issued now with no email, whatever address was typed.
      recipientEmail: input.sendEmail ? email : null,
      message: input.message?.trim() || null,
      sendAt,
      validityMonths: settings ? settings.validityMonths : 12,
      issuedByUserId: actor.id,
      paidAt: new Date(),
    });
    await prisma.$transaction(async (tx) => {
      await lockCard(tx, created.id);
      await moveBalance(tx, created, { kind: "ISSUE", amountPaise: input.amountPaise, note: "Issued by the shop", userId: actor.id });
    });
    logger.info({ websiteId, giftCardId: created.id, actorId: actor.id, amountPaise: input.amountPaise }, "Gift card issued by the shop");
    if (sendAt <= new Date()) await giftCardDeliveryService.send(created.id, "issue");
    return this.detail(websiteId, created.id, actor);
  }

  /** Emails the card to the recipient again (or sends a scheduled one now). */
  async resend(websiteId: string, giftCardId: string, actor: AuthUser): Promise<GiftCardAdminDetail> {
    await openGiftCardsForAdmin(websiteId, actor);
    const card = await this.card(websiteId, giftCardId);
    if (!card.recipientEmail) throw new AppError(400, "Add the recipient's email first.", "GIFT_CARD_EMAIL_REQUIRED");
    if (card.state === "DISABLED") throw new AppError(400, "Turn the card back on before sending it.", "GIFT_CARD_DISABLED");
    const result = await giftCardDeliveryService.send(card.id, card.state === "SCHEDULED" ? "now" : "resend");
    if (result.error) throw new AppError(502, `The email couldn't be sent: ${result.error}`, "GIFT_CARD_SEND_FAILED");
    return this.detail(websiteId, card.id, actor);
  }

  async update(websiteId: string, giftCardId: string, input: GiftCardAdminUpdate, actor: AuthUser): Promise<GiftCardAdminDetail> {
    await openGiftCardsForAdmin(websiteId, actor);
    const card = await this.card(websiteId, giftCardId);
    const data: Prisma.ShopGiftCardUpdateInput = {};
    if (input.disabled === true && card.state !== "DISABLED") data.state = "DISABLED";
    if (input.disabled === false && card.state === "DISABLED") data.state = card.activatedAt ? "SENT" : "SCHEDULED";
    if (input.expiresOn !== undefined) {
      if (!card.activatedAt && input.expiresOn !== null) {
        throw new AppError(400, "The expiry is set when the card is sent.", "GIFT_CARD_NOT_SENT");
      }
      data.expiresAt = input.expiresOn === null ? null : dateEnd(input.expiresOn);
      if (card.activatedAt && input.expiresOn === null) data.validityMonths = null;
    }
    if (input.recipientName) data.recipientName = input.recipientName.trim();
    if (input.recipientEmail !== undefined) {
      if (card.source === "PURCHASE" && !input.recipientEmail) {
        throw new AppError(400, "A bought card needs the recipient's email.", "GIFT_CARD_EMAIL_REQUIRED");
      }
      data.recipientEmail = input.recipientEmail?.trim().toLowerCase() || null;
    }
    await prisma.$transaction(async (tx) => {
      await lockCard(tx, card.id);
      await tx.shopGiftCard.update({ where: { id: card.id }, data });
      // A new expiry after the card had expired brings back what the expiry took.
      if (data.expiresAt !== undefined && (data.expiresAt === null || (data.expiresAt as Date) > new Date())) {
        const expiredEntry = await tx.shopGiftCardEntry.findFirst({
          where: { giftCardId: card.id, kind: "EXPIRE" },
          orderBy: { createdAt: "desc" },
        });
        const lastEntry = await tx.shopGiftCardEntry.findFirst({ where: { giftCardId: card.id }, orderBy: { createdAt: "desc" } });
        if (expiredEntry && lastEntry?.id === expiredEntry.id && expiredEntry.amountPaise < 0) {
          await moveBalance(tx, card, { kind: "ADJUST", amountPaise: -expiredEntry.amountPaise, note: "Expiry extended", userId: actor.id });
        }
      }
    });
    logger.info({ websiteId, giftCardId, actorId: actor.id, ...input }, "Gift card changed by the shop");
    return this.detail(websiteId, card.id, actor);
  }
}

export const giftCardAdminService = new GiftCardAdminService();
