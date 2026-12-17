/**
 * Every hour: clears points that passed their expiry date, and as a backstop re-syncs recent orders whose
 * points don't match their status yet (a status change whose sync failed, say). The Redis lock keeps two API
 * servers from working at once.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { redis } from "../../../config/redis.js";
import { expireLots, lockCustomer } from "./loyalty-ledger.js";
import { syncOrder } from "./loyalty-orders.service.js";

const INTERVAL_MS = 60 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 2 * 60 * 1000;
const LOCK_KEY = "shop-loyalty:lock";
const LOCK_TTL_MS = 20 * 60 * 1000;
const BATCH = 500;
/** Orders changed in this window are checked by the backstop. */
const RECENT_MS = 3 * 24 * 60 * 60 * 1000;

async function expireDue(now: Date): Promise<number> {
  const owners = await prisma.shopLoyaltyEntry.findMany({
    where: { remaining: { gt: 0 }, expiresAt: { lte: now } },
    distinct: ["customerId"],
    select: { customerId: true, websiteId: true, clientId: true },
    take: BATCH,
  });
  let points = 0;
  for (const owner of owners) {
    points += await prisma.$transaction(async (tx) => {
      await lockCustomer(tx, owner.customerId);
      return expireLots(tx, owner, now);
    });
  }
  return points;
}

/** Recent orders with points whose ledger may lag behind their status. */
async function resyncRecent(now: Date): Promise<number> {
  const orders = await prisma.shopOrder.findMany({
    where: {
      updatedAt: { gte: new Date(now.getTime() - RECENT_MS) },
      customerId: { not: null },
      OR: [{ loyaltyPointsUsed: { gt: 0 } }, { loyaltyPointsEarned: { gt: 0 } }],
      status: { not: "PENDING" },
    },
    select: { id: true },
    take: BATCH,
  });
  for (const order of orders) await syncOrder(order.id);
  return orders.length;
}

export class LoyaltyExpiryWorker {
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
      const expired = await expireDue(now);
      const checked = await resyncRecent(now);
      if (expired > 0) logger.info({ expired, checked }, "Loyalty points expired");
    } catch (error) {
      logger.error({ err: error }, "Loyalty points pass failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => {});
    }
  }
}

export const loyaltyExpiryWorker = new LoyaltyExpiryWorker();
