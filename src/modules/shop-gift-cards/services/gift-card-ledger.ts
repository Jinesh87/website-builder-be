/**
 * Gift card balances and orders. Checkout holds the card's amount when the order is created ({@link holdForOrder},
 * inside the order's own transaction), so two orders can never spend the same money. {@link syncOrder} gives it
 * back when the order is cancelled, fails or is returned; it runs after every status change (see
 * shop-order-emails.service.ts), when a newer checkout replaces an unpaid one, and in the regular pass.
 *
 * Every change runs while holding the card's row lock, and each order spends and gets back its amount once
 * (unique order + kind), so running anything twice changes nothing.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, ShopOrderStatus, type ShopGiftCardEntryKind } from "../../../generated/prisma/client.js";
import { giftCardCover, isUsable, normalizeGiftCardCode } from "../utils/gift-card-rules.js";
import { giftCardSettingsService } from "./gift-card-settings.service.js";

type Tx = Prisma.TransactionClient;

const UNDONE: ShopOrderStatus[] = [ShopOrderStatus.CANCELLED, ShopOrderStatus.FAILED, ShopOrderStatus.RETURNED];

/** Serialises changes to one card. */
export async function lockCard(tx: Tx, giftCardId: string): Promise<void> {
  await tx.$queryRaw`SELECT id FROM shop_gift_cards WHERE id = ${giftCardId}::uuid FOR UPDATE`;
}

/** Moves a card's balance by `amountPaise` and records it. Call with the card locked. */
export async function moveBalance(
  tx: Tx,
  card: { id: string; websiteId: string },
  entry: { kind: ShopGiftCardEntryKind; amountPaise: number; orderId?: string | null; note?: string | null; userId?: string | null },
): Promise<number> {
  const updated = await tx.shopGiftCard.update({
    where: { id: card.id },
    data: { balancePaise: { increment: entry.amountPaise } },
    select: { balancePaise: true },
  });
  await tx.shopGiftCardEntry.create({
    data: {
      giftCardId: card.id,
      websiteId: card.websiteId,
      orderId: entry.orderId ?? null,
      kind: entry.kind,
      amountPaise: entry.amountPaise,
      balancePaise: updated.balancePaise,
      note: entry.note?.slice(0, 200) ?? null,
      userId: entry.userId ?? null,
    },
  });
  return updated.balancePaise;
}

export type CheckoutGiftCard = {
  giftCardId: string | null;
  code: string | null;
  amountPaise: number;
};

const NO_CARD: CheckoutGiftCard = { giftCardId: null, code: null, amountPaise: 0 };

/** The card behind a code typed at checkout, if it can be used now; otherwise a reason the shopper understands. */
export async function findUsableCard(websiteId: string, typed: string) {
  const code = normalizeGiftCardCode(typed);
  if (!code) throw new AppError(400, "That gift card code doesn't look right. Check it and try again.", "GIFT_CARD_NOT_FOUND");
  const card = await prisma.shopGiftCard.findUnique({ where: { websiteId_code: { websiteId, code } } });
  if (!card || card.state === "PENDING" || card.state === "CANCELLED") {
    throw new AppError(400, "We couldn't find that gift card. Check the code and try again.", "GIFT_CARD_NOT_FOUND");
  }
  if (card.state === "SCHEDULED") throw new AppError(400, "This gift card hasn't been sent yet, so it can't be used.", "GIFT_CARD_NOT_ACTIVE");
  if (card.state === "DISABLED") throw new AppError(400, "This gift card has been disabled by the shop.", "GIFT_CARD_DISABLED");
  if (card.expiresAt && card.expiresAt <= new Date()) throw new AppError(400, "This gift card has expired.", "GIFT_CARD_EXPIRED");
  if (!isUsable(card)) throw new AppError(400, "This gift card has no balance left.", "GIFT_CARD_USED");
  return card;
}

/**
 * What a gift card pays of an order: `payablePaise` is the products after coupon and points, plus delivery.
 * No code, or gift cards off, pays nothing; a bad code throws so the shopper sees why.
 */
export async function quoteGiftCard(
  websiteId: string,
  typedCode: string | null | undefined,
  payablePaise: number,
  cashOnDelivery: boolean,
): Promise<CheckoutGiftCard> {
  if (!typedCode?.trim()) return NO_CARD;
  if (!(await giftCardSettingsService.active(websiteId))) {
    throw new AppError(400, "This shop isn't accepting gift cards right now.", "GIFT_CARDS_OFF");
  }
  const card = await findUsableCard(websiteId, typedCode);
  return { giftCardId: card.id, code: card.code, amountPaise: giftCardCover(card.balancePaise, payablePaise, cashOnDelivery) };
}

/** Takes the quoted amount off the card for a new order, inside the order's transaction. */
export async function holdForOrder(tx: Tx, gift: CheckoutGiftCard, order: { id: string; websiteId: string; number: number }): Promise<void> {
  if (!gift.giftCardId || gift.amountPaise <= 0) return;
  await lockCard(tx, gift.giftCardId);
  const card = await tx.shopGiftCard.findUnique({ where: { id: gift.giftCardId } });
  if (!card || !isUsable(card) || card.balancePaise < gift.amountPaise) {
    throw new AppError(409, "Your gift card balance just changed. Check it and try again.", "GIFT_CARD_BALANCE_CHANGED");
  }
  await moveBalance(tx, card, { kind: "REDEEM", amountPaise: -gift.amountPaise, orderId: order.id, note: `Order #${order.number}` });
}

/** Gives a cancelled, failed or returned order's gift card amount back. Never throws: cards must not break an order. */
export async function syncOrder(orderId: string): Promise<void> {
  try {
    await giveBack(orderId, false);
  } catch (error) {
    logger.error({ err: error, orderId }, "Gift card sync failed");
  }
}

/**
 * Returns the order's amount to its card when the order is undone, or (`evenIfPending`) when an unpaid order is
 * being replaced or abandoned. Returns true when something was given back.
 */
export async function giveBack(orderId: string, evenIfPending: boolean): Promise<boolean> {
  const order = await prisma.shopOrder.findUnique({
    where: { id: orderId },
    select: { id: true, number: true, status: true, giftCardId: true, giftCardPaise: true, websiteId: true },
  });
  if (!order?.giftCardId || order.giftCardPaise <= 0) return false;
  const undone = UNDONE.includes(order.status) || (evenIfPending && order.status === ShopOrderStatus.PENDING);
  if (!undone) return false;
  const giftCardId = order.giftCardId;
  const given = await prisma.$transaction(async (tx) => {
    await lockCard(tx, giftCardId);
    const entries = await tx.shopGiftCardEntry.findMany({ where: { orderId }, select: { kind: true, amountPaise: true } });
    const spent = entries.find((entry) => entry.kind === "REDEEM");
    if (!spent || entries.some((entry) => entry.kind === "REFUND")) return false;
    const label = order.status === ShopOrderStatus.RETURNED ? "returned" : order.status === ShopOrderStatus.PENDING ? "not paid" : "cancelled";
    await moveBalance(tx, { id: giftCardId, websiteId: order.websiteId }, {
      kind: "REFUND",
      amountPaise: -spent.amountPaise,
      orderId,
      note: `Order #${order.number} ${label} — amount given back`,
    });
    return true;
  });
  if (given) logger.info({ orderId, giftCardId, status: order.status }, "Gift card amount given back");
  return given;
}

/** Unpaid orders of this shopper still holding gift card money: given back before a new checkout. */
export async function releaseUnpaidHolds(websiteId: string, customerId: string): Promise<void> {
  const pending = await prisma.shopOrder.findMany({
    where: { websiteId, customerId, status: ShopOrderStatus.PENDING, giftCardPaise: { gt: 0 } },
    select: { id: true },
  });
  for (const order of pending) await giveBack(order.id, true);
}
