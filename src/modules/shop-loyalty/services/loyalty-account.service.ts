/** A signed-in shopper's points on the live site: balance, what is on the way, what expires next, history. */
import { prisma } from "../../../config/prisma.js";
import { ShopOrderStatus } from "../../../generated/prisma/client.js";
import type { LoyaltyCustomerView, LoyaltyEntryView } from "../types/shop-loyalty.types.js";
import { balanceOf } from "./loyalty-ledger.js";
import { loyaltySettingsService } from "./loyalty-settings.service.js";

const HISTORY_SIZE = 20;
/** Orders still on their way, whose points come on delivery. */
const ON_THE_WAY: ShopOrderStatus[] = [ShopOrderStatus.PAID, ShopOrderStatus.PROCESSING, ShopOrderStatus.SHIPPED];

export const ENTRY_SELECT = {
  id: true,
  kind: true,
  points: true,
  note: true,
  remaining: true,
  expiresAt: true,
  createdAt: true,
  order: { select: { number: true } },
} as const;

type EntryRow = {
  id: string;
  kind: LoyaltyEntryView["kind"];
  points: number;
  note: string | null;
  remaining: number;
  expiresAt: Date | null;
  createdAt: Date;
  order: { number: number } | null;
};

export function toEntryView(row: EntryRow): LoyaltyEntryView {
  return {
    id: row.id,
    kind: row.kind,
    points: row.points,
    note: row.note,
    orderNumber: row.order?.number ?? null,
    createdAt: row.createdAt.toISOString(),
    remaining: row.remaining,
    expiresAt: row.expiresAt?.toISOString() ?? null,
  };
}

/** The live site's points block, or null when points are off for this shop. */
export async function customerLoyalty(websiteId: string, customerId: string): Promise<LoyaltyCustomerView | null> {
  const rule = await loyaltySettingsService.activeRule(websiteId);
  if (!rule) return null;
  const now = new Date();
  const [balance, pending, next, history] = await Promise.all([
    balanceOf(prisma, customerId, now),
    prisma.shopOrder.aggregate({
      where: { websiteId, customerId, status: { in: ON_THE_WAY }, loyaltyPointsEarned: { gt: 0 } },
      _sum: { loyaltyPointsEarned: true },
    }),
    prisma.shopLoyaltyEntry.findFirst({
      where: { customerId, remaining: { gt: 0 }, expiresAt: { gt: now } },
      orderBy: { expiresAt: "asc" },
      select: { expiresAt: true },
    }),
    prisma.shopLoyaltyEntry.findMany({
      where: { customerId, websiteId },
      orderBy: { createdAt: "desc" },
      take: HISTORY_SIZE,
      select: ENTRY_SELECT,
    }),
  ]);
  let nextExpiry: LoyaltyCustomerView["nextExpiry"] = null;
  if (next?.expiresAt) {
    // Everything that expires on that same day.
    const dayEnd = new Date(next.expiresAt.getTime() + 24 * 60 * 60 * 1000);
    const due = await prisma.shopLoyaltyEntry.aggregate({
      where: { customerId, remaining: { gt: 0 }, expiresAt: { gte: next.expiresAt, lt: dayEnd } },
      _sum: { remaining: true },
    });
    nextExpiry = { points: due._sum.remaining ?? 0, on: next.expiresAt.toISOString() };
  }
  return {
    enabled: true,
    balance,
    valuePaise: balance * rule.pointValuePaise,
    pendingPoints: pending._sum.loyaltyPointsEarned ?? 0,
    nextExpiry,
    rule,
    history: history.map(toEntryView),
  };
}
