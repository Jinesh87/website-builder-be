import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { istDateOf } from "../utils/shop-slot-stock.js";

export type Db = Prisma.TransactionClient | typeof prisma;

export const slotKey = (productId: string, start: Date) => `${productId}|${start.toISOString()}`;
export const dayKey = (productId: string, date: string) => `${productId}|${date}`;

type Booked = { bySlot: Map<string, number>; byDay: Map<string, number> };

/**
 * Units of each product already in confirmed orders, per slot start and per Indian day, for orders
 * delivered on the given days ("2026-12-01"). Whole-day stock reads `byDay`, per-slot stock `bySlot`.
 */
export async function bookedUnits(
  db: Db,
  websiteId: string,
  productIds: string[],
  dates: string[],
  excludeOrderId?: string,
): Promise<Booked> {
  const bySlot = new Map<string, number>();
  const byDay = new Map<string, number>();
  if (productIds.length === 0 || dates.length === 0) return { bySlot, byDay };
  const sorted = [...new Set(dates)].sort();
  const from = new Date(`${sorted[0]}T00:00:00+05:30`);
  const until = new Date(new Date(`${sorted[sorted.length - 1]}T00:00:00+05:30`).getTime() + 86_400_000);
  const rows = await db.shopOrderItem.findMany({
    where: {
      productId: { in: productIds },
      order: {
        websiteId,
        deliverySlotStart: { gte: from, lt: until },
        stockDeductedAt: { not: null },
        ...(excludeOrderId ? { id: { not: excludeOrderId } } : {}),
      },
    },
    select: { productId: true, quantity: true, order: { select: { deliverySlotStart: true } } },
  });
  for (const row of rows) {
    const start = row.order.deliverySlotStart;
    if (!row.productId || !start) continue;
    const slot = slotKey(row.productId, start);
    bySlot.set(slot, (bySlot.get(slot) ?? 0) + row.quantity);
    const day = dayKey(row.productId, istDateOf(start));
    byDay.set(day, (byDay.get(day) ?? 0) + row.quantity);
  }
  return { bySlot, byDay };
}
