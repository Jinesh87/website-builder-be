/**
 * Every 15 minutes: sends cards whose date has come, clears what is left on expired cards, gives back gift card
 * money held by checkouts that were never paid (and cancels those orders), and as a backstop re-syncs recent
 * orders whose gift card amount wasn't given back yet. The Redis lock keeps two API servers from working at once.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { redis } from "../../../config/redis.js";
import { ShopOrderStatus } from "../../../generated/prisma/client.js";
import { releaseStockForOrder } from "../../shop/utils/shop-stock-hold.js";
import { recordOrderStatusEvent } from "../../shop/utils/shop-order-timeline.js";
import { giftCardDeliveryService } from "./gift-card-delivery.service.js";
import { giveBack, lockCard, moveBalance, syncOrder } from "./gift-card-ledger.js";

const INTERVAL_MS = 15 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 60 * 1000;
const LOCK_KEY = "shop-gift-cards:lock";
const LOCK_TTL_MS = 10 * 60 * 1000;
const BATCH = 300;
/** A checkout still unpaid after this long is treated as abandoned. */
const ABANDONED_MS = 2 * 60 * 60 * 1000;
/** Orders changed in this window are checked by the backstop. */
const RECENT_MS = 3 * 24 * 60 * 60 * 1000;
/** Unpaid card purchases are tidied away after this long. */
const STALE_PURCHASE_MS = 24 * 60 * 60 * 1000;

/** What is left on cards past their expiry goes to zero, with an EXPIRE entry. */
export async function expireDue(now = new Date()): Promise<number> {
  const due = await prisma.shopGiftCard.findMany({
    where: { state: { in: ["SENT", "UNDELIVERED"] }, balancePaise: { gt: 0 }, expiresAt: { lte: now } },
    select: { id: true },
    take: BATCH,
  });
  let paise = 0;
  for (const { id } of due) {
    paise += await prisma.$transaction(async (tx) => {
      await lockCard(tx, id);
      const card = await tx.shopGiftCard.findUniqueOrThrow({ where: { id } });
      if (card.balancePaise <= 0 || !card.expiresAt || card.expiresAt > now) return 0;
      await moveBalance(tx, card, { kind: "EXPIRE", amountPaise: -card.balancePaise, note: "Expired" });
      return card.balancePaise;
    });
  }
  return paise;
}

/** Unpaid checkouts still holding gift card money after two hours: cancelled, and the money given back. */
export async function releaseAbandoned(now = new Date()): Promise<number> {
  const orders = await prisma.shopOrder.findMany({
    where: { status: ShopOrderStatus.PENDING, giftCardPaise: { gt: 0 }, createdAt: { lte: new Date(now.getTime() - ABANDONED_MS) } },
    select: { id: true, websiteId: true, items: { select: { variantId: true } } },
    take: BATCH,
  });
  for (const order of orders) {
    const note = "Checkout not completed";
    const cancelled = await prisma.$transaction(async (tx) => {
      const changed = await tx.shopOrder.updateMany({
        where: { id: order.id, status: ShopOrderStatus.PENDING },
        data: { status: ShopOrderStatus.CANCELLED, failureReason: note },
      });
      if (changed.count === 0) return false;
      await recordOrderStatusEvent(tx, { orderId: order.id, status: ShopOrderStatus.CANCELLED, actorType: "SYSTEM", note });
      return true;
    });
    if (!cancelled) continue;
    // If the payment still arrives, markPaid refunds it (the order is cancelled).
    await releaseStockForOrder(order.websiteId, order.id, order.items);
    await giveBack(order.id, false);
  }
  return orders.length;
}

async function resyncRecent(now: Date): Promise<number> {
  const orders = await prisma.shopOrder.findMany({
    where: {
      updatedAt: { gte: new Date(now.getTime() - RECENT_MS) },
      giftCardPaise: { gt: 0 },
      status: { in: [ShopOrderStatus.CANCELLED, ShopOrderStatus.FAILED, ShopOrderStatus.RETURNED] },
      giftCardEntries: { none: { kind: "REFUND" } },
    },
    select: { id: true },
    take: BATCH,
  });
  for (const order of orders) await syncOrder(order.id);
  return orders.length;
}

export class GiftCardWorker {
  private timer: NodeJS.Timeout | null = null;
  private first: NodeJS.Timeout | null = null;

  start(): void {
    this.first = setTimeout(() => void this.tick(), FIRST_RUN_DELAY_MS);
    this.timer = setInterval(() => void this.tick(), INTERVAL_MS);
  }

  stop(): void {
    if (this.first) clearTimeout(this.first);
    if (this.timer) clearInterval(this.timer);
    this.first = null;
    this.timer = null;
  }

  async tick(): Promise<void> {
    const locked = await redis.set(LOCK_KEY, String(process.pid), "PX", LOCK_TTL_MS, "NX").catch(() => null);
    if (!locked) return;
    try {
      const now = new Date();
      const sent = await giftCardDeliveryService.sendDue(now);
      const expiredPaise = await expireDue(now);
      const abandoned = await releaseAbandoned(now);
      const resynced = await resyncRecent(now);
      await prisma.shopGiftCard.updateMany({
        where: { state: "PENDING", createdAt: { lte: new Date(now.getTime() - STALE_PURCHASE_MS) } },
        data: { state: "CANCELLED" },
      });
      if (sent || expiredPaise || abandoned || resynced) logger.info({ sent, expiredPaise, abandoned, resynced }, "Gift card pass");
    } catch (error) {
      logger.error({ err: error }, "Gift card pass failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => {});
    }
  }
}

export const giftCardWorker = new GiftCardWorker();
