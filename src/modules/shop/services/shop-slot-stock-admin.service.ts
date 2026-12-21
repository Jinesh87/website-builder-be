import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { scopeFor } from "../../websites/services/website.service.js";
import { parseDeliverySlots } from "../utils/shop-delivery-slots.js";
import { istDateOf, parseSlotStock, type SlotStock } from "../utils/shop-slot-stock.js";
import { purgeShopPages } from "./shop-cache.js";
import { getSlotAvailability } from "./shop-slot-stock.service.js";

export type SlotStockSheet = {
  /** The shop turned on "Daily stock per slot" (Shop settings → Delivery slots). */
  enabled: boolean;
  slots: { time: string; label: string }[];
  products: {
    id: string;
    name: string;
    categoryName: string | null;
    /** Units per day for each slot time; null = sells from normal stock. */
    slotStock: SlotStock | null;
    /** What is left today per slot time (only for products on slot stock). */
    leftToday: Record<string, number>;
    /** Whole-day stock: what is left today for the whole day; null otherwise. */
    dayLeftToday: number | null;
  }[];
};

async function openShop(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, shopEnabled: true, shopDeliverySlots: true, client: { select: { shopFeatureEnabled: true } } },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!website.client.shopFeatureEnabled || !website.shopEnabled) {
    throw new AppError(403, "Turn the shop on first.", "SHOP_OFF");
  }
  return website;
}

function timeLabel(time: string): string {
  const [hours, minutes] = time.split(":").map(Number) as [number, number];
  const hour = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
}

export const shopSlotStockAdminService = {
  /** Every product with its daily units per slot and what is left today (Inventory → Daily slot stock). */
  async sheet(websiteId: string, actor: AuthUser): Promise<SlotStockSheet> {
    const website = await openShop(websiteId, actor);
    const config = parseDeliverySlots(website.shopDeliverySlots);
    const slots = (config?.slots ?? [])
      .filter((slot) => slot.enabled !== false)
      .map((slot) => ({ time: slot.time, label: slot.label ?? timeLabel(slot.time) }));
    const rows = await prisma.product.findMany({
      where: { websiteId, isService: false },
      orderBy: [{ category: { sortOrder: "asc" } }, { name: "asc" }],
      select: { id: true, name: true, slotStock: true, category: { select: { name: true } } },
    });
    const availability = await getSlotAvailability(websiteId, rows.map((row) => row.id));
    const today = availability.products;
    const todayDate = istDateOf(new Date());
    return {
      enabled: Boolean(config?.dailyStock),
      slots,
      products: rows.map((row) => {
        const leftToday: Record<string, number> = {};
        const first = today[row.id]?.slots[0]?.date;
        for (const slot of today[row.id]?.slots ?? []) if (slot.date === first) leftToday[slot.time] = slot.left;
        return {
          id: row.id,
          name: row.name,
          categoryName: row.category?.name ?? null,
          slotStock: parseSlotStock(row.slotStock),
          leftToday,
          dayLeftToday: today[row.id]?.dayLeft?.[todayDate] ?? (parseSlotStock(row.slotStock)?.day ?? null),
        };
      }),
    };
  },

  /** Saves a product's daily units per slot; null / empty puts it back on normal stock. */
  async save(websiteId: string, productId: string, value: unknown, actor: AuthUser): Promise<SlotStock | null> {
    await openShop(websiteId, actor);
    const product = await prisma.product.findFirst({ where: { id: productId, websiteId }, select: { id: true } });
    if (!product) throw new AppError(404, "Product not found", "PRODUCT_NOT_FOUND");
    const slotStock = parseSlotStock(value);
    await prisma.product.update({
      where: { id: product.id },
      data: { slotStock: slotStock ? (slotStock as Prisma.InputJsonValue) : Prisma.DbNull },
    });
    purgeShopPages(websiteId);
    return slotStock;
  },
};
