import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { listDeliverySlots, parseDeliverySlots, type DeliverySlotOption } from "../utils/shop-delivery-slots.js";
import { dailyUnitsFor, istDateOf, slotTimeOf, usesSlotStock, wholeDayUnits } from "../utils/shop-slot-stock.js";
import { bookedUnits, dayKey, slotKey, type Db } from "./shop-slot-stock-booked.js";

export type SlotLeft = Pick<DeliverySlotOption, "date" | "time" | "label" | "dayLabel" | "timeLabel"> & {
  /** Units still free for this slot (0 when sold out or the slot has closed). */
  left: number;
  /** The slot still takes orders (false = it has closed for today). */
  open: boolean;
  /** The product is sold at this time at all (false = per-slot stock left this time empty / 0). */
  offered: boolean;
};
export type ProductSlotStock = {
  slots: SlotLeft[];
  next: SlotLeft | null;
  /** Whole-day stock only: units left for each day ("2026-12-01"), shared by all its slots. */
  dayLeft?: Record<string, number>;
};

/** Units still free: whole-day stock counts the whole day's orders, per-slot stock only that slot's. */
function unitsLeft(slotStock: unknown, productId: string, start: Date, booked: Awaited<ReturnType<typeof bookedUnits>>): number {
  const whole = wholeDayUnits(slotStock);
  if (whole !== null) return Math.max(0, whole - (booked.byDay.get(dayKey(productId, istDateOf(start))) ?? 0));
  return Math.max(0, dailyUnitsFor(slotStock, slotTimeOf(start)) - (booked.bySlot.get(slotKey(productId, start)) ?? 0));
}

async function slotSetup(db: Db, websiteId: string) {
  const website = await db.website.findUnique({
    where: { id: websiteId },
    select: { shopDeliverySlots: true, shopShowStockCount: true },
  });
  const config = parseDeliverySlots(website?.shopDeliverySlots);
  return config?.dailyStock ? { ...config, showCount: website?.shopShowStockCount !== false } : null;
}

/** Public: what is left per slot for each product that sells from daily slot stock. */
export async function getSlotAvailability(
  websiteId: string,
  productIds: string[],
  now = new Date(),
): Promise<{ enabled: boolean; showCount: boolean; products: Record<string, ProductSlotStock> }> {
  const config = await slotSetup(prisma, websiteId);
  if (!config) return { enabled: false, showCount: true, products: {} };
  const where = productIds.length > 0 ? { websiteId, id: { in: productIds } } : { websiteId };
  const rows = await prisma.product.findMany({ where, select: { id: true, slotStock: true }, take: 500 });
  const stocked = rows.filter((row) => usesSlotStock(config, row.slotStock));
  const slots = listDeliverySlots(config, now);
  const dates = [...new Set(slots.map((slot) => slot.date))];
  const booked = await bookedUnits(prisma, websiteId, stocked.map((row) => row.id), dates);
  const products: Record<string, ProductSlotStock> = {};
  for (const row of stocked) {
    const whole = wholeDayUnits(row.slotStock);
    const list = slots.map((slot) => ({
      date: slot.date,
      time: slot.time,
      label: slot.label,
      dayLabel: slot.dayLabel,
      timeLabel: slot.timeLabel,
      open: slot.available,
      offered: dailyUnitsFor(row.slotStock, slot.time) > 0,
      left: slot.available ? unitsLeft(row.slotStock, row.id, new Date(slot.start), booked) : 0,
    }));
    const dayLeft =
      whole === null
        ? undefined
        : Object.fromEntries(dates.map((date) => [date, Math.max(0, whole - (booked.byDay.get(dayKey(row.id, date)) ?? 0))]));
    products[row.id] = { slots: list, next: list.find((slot) => slot.left > 0) ?? null, ...(dayLeft ? { dayLeft } : {}) };
  }
  return { enabled: true, showCount: config.showCount, products };
}

type Line = { productId: string | null; productName: string; quantity: number };

/**
 * Checks that the chosen slot still has daily stock for every slot-stocked line; returns those products so
 * the caller skips the normal stock checks for them. Locks the slot first when `lock` is set (order placing).
 */
async function checkSlotStock(
  db: Db,
  websiteId: string,
  lines: Line[],
  start: Date | null,
  slotLabel: string,
  options: { excludeOrderId?: string; lock?: boolean } = {},
): Promise<Set<string>> {
  const stocked = new Set<string>();
  const config = await slotSetup(db, websiteId);
  const ids = [...new Set(lines.map((line) => line.productId).filter((id): id is string => Boolean(id)))];
  if (!config || !start || ids.length === 0) return stocked;
  const products = await db.product.findMany({ where: { websiteId, id: { in: ids } }, select: { id: true, slotStock: true } });
  const stockOf = new Map<string, unknown>();
  for (const product of products) {
    if (!usesSlotStock(config, product.slotStock)) continue;
    stocked.add(product.id);
    stockOf.set(product.id, product.slotStock);
  }
  if (stocked.size === 0) return stocked;
  if (options.lock) {
    // One lock per shop and day: whole-day stock is shared by every slot of that day.
    await db.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`slot-stock|${websiteId}|${istDateOf(start)}`}))`;
  }
  const booked = await bookedUnits(db, websiteId, [...stocked], [istDateOf(start)], options.excludeOrderId);
  const wanted = new Map<string, { name: string; units: number }>();
  for (const line of lines) {
    if (!line.productId || !stocked.has(line.productId)) continue;
    const row = wanted.get(line.productId) ?? { name: line.productName, units: 0 };
    row.units += line.quantity;
    wanted.set(line.productId, row);
  }
  for (const [productId, row] of wanted) {
    const left = unitsLeft(stockOf.get(productId), productId, start, booked);
    if (row.units > left) {
      const message =
        left === 0
          ? `${row.name} is sold out for ${slotLabel}. Choose another delivery time.`
          : `Only ${left} left of ${row.name} for ${slotLabel}. Lower the quantity or choose another delivery time.`;
      throw new AppError(400, message, "INSUFFICIENT_STOCK");
    }
  }
  return stocked;
}

/** Checkout start: slot-stocked products in the cart, after checking the chosen slot has enough. */
export function checkCartSlotStock(websiteId: string, lines: Line[], slot: DeliverySlotOption | null) {
  return checkSlotStock(prisma, websiteId, lines, slot ? new Date(slot.start) : null, slot?.label ?? "that time");
}

type OrderForStock = {
  id: string;
  websiteId: string;
  deliverySlotStart: Date | null;
  deliverySlotLabel: string | null;
  items: Line[];
};

/** Order placing (inside its transaction): claims the slot stock; throws INSUFFICIENT_STOCK when it ran out. */
export function claimSlotStock(tx: Prisma.TransactionClient, order: OrderForStock) {
  return checkSlotStock(tx, order.websiteId, order.items, order.deliverySlotStart, order.deliverySlotLabel ?? "that time", {
    excludeOrderId: order.id,
    lock: true,
  });
}

/** Products in an order that sold from slot stock (cancelling frees it by itself, no stock to put back). */
export async function slotStockedProducts(tx: Prisma.TransactionClient, order: OrderForStock): Promise<Set<string>> {
  const config = await slotSetup(tx, order.websiteId);
  const ids = order.items.map((item) => item.productId).filter((id): id is string => Boolean(id));
  if (!config || !order.deliverySlotStart || ids.length === 0) return new Set();
  const products = await tx.product.findMany({ where: { websiteId: order.websiteId, id: { in: ids } }, select: { id: true, slotStock: true } });
  return new Set(products.filter((product) => usesSlotStock(config, product.slotStock)).map((product) => product.id));
}

/** Which of these products sell from daily slot stock (their units on hand don't limit the cart). */
export async function onSlotStock(websiteId: string, productIds: string[]): Promise<Set<string>> {
  if (productIds.length === 0) return new Set();
  const config = await slotSetup(prisma, websiteId);
  if (!config) return new Set();
  const rows = await prisma.product.findMany({ where: { websiteId, id: { in: productIds } }, select: { id: true, slotStock: true } });
  return new Set(rows.filter((row) => usesSlotStock(config, row.slotStock)).map((row) => row.id));
}

/** Cart lines of slot-stocked products are never shown as "Out of stock". */
export async function markSlotStockLines<T extends { productId: string; outOfStock?: boolean }>(websiteId: string, items: T[]): Promise<T[]> {
  const out = items.filter((item) => item.outOfStock).map((item) => item.productId);
  if (out.length === 0) return items;
  const stocked = await onSlotStock(websiteId, out);
  return items.map((item) => (stocked.has(item.productId) ? { ...item, outOfStock: false } : item));
}
