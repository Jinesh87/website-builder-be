/**
 * Back-in-stock alerts: a shopper leaves their email on an out-of-stock product option, and
 * stock-alert.worker.ts emails them once when it has stock again. Shop → Stock alerts shows who is waiting.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { parseDeliverySlots } from "../../shop/utils/shop-delivery-slots.js";
import { hidesPrice } from "../../shop/utils/shop-price-request.js";
import { usesSlotStock } from "../../shop/utils/shop-slot-stock.js";
import type { ProductAskInput, StockAlertGroupView, StockAlertsOverview, StockAlertView } from "../types/shop-requests.types.js";

export const STOCK_ALERT_MESSAGES = {
  saved: "Done! We'll email you when it's back in stock.",
  inStock: "Good news: it's in stock now, so you can order it straight away.",
} as const;

/** One email can wait on this many items per shop; stops a script filling the table. */
const MAX_PER_EMAIL = 50;
const RECENT = 200;
export const WAITING = "waiting";
export const SENT = "sent";
export const FAILED = "failed";

const NOT_FOUND = () => new AppError(404, "This product is no longer in the shop.", "PRODUCT_NOT_FOUND");

/** Option names are matched without caring about case or spacing ("M / Blue" = "m / blue "). */
export function optionKey(name: string): string {
  return name.trim().toLowerCase();
}

function statusOf(value: string): StockAlertView["status"] {
  return value === SENT || value === FAILED ? value : WAITING;
}

export class StockAlertService {
  /** Saves the sign-up; returns the message for the shopper. */
  async signup(websiteId: string, input: ProductAskInput): Promise<string> {
    const product = await prisma.product.findFirst({
      where: { id: input.productId, websiteId, listed: true },
      select: {
        id: true,
        clientId: true,
        priceMode: true,
        slotStock: true,
        variants: { orderBy: { sortOrder: "asc" }, select: { id: true, name: true, quantity: true } },
        website: { select: { shopPriceRequest: true, shopDeliverySlots: true } },
      },
    });
    if (!product) throw NOT_FOUND();
    if (hidesPrice(product, product.website)) {
      throw new AppError(400, "Ask the shop about this product instead.", "PRICE_ON_REQUEST");
    }
    if (usesSlotStock(parseDeliverySlots(product.website.shopDeliverySlots), product.slotStock)) {
      throw new AppError(400, "This item is made fresh every day. Check back tomorrow.", "DAILY_STOCK");
    }
    const variant = product.variants.find((item) => item.id === input.variantId) ?? (product.variants.length === 1 ? product.variants[0] : undefined);
    if (!variant) throw new AppError(400, "Choose an option first.", "OPTION_REQUIRED");
    if (variant.quantity > 0) return STOCK_ALERT_MESSAGES.inStock;

    const email = input.email!.trim().toLowerCase();
    const waiting = await prisma.shopStockAlert.count({ where: { websiteId, email, status: WAITING } });
    if (waiting >= MAX_PER_EMAIL) {
      throw new AppError(429, "You're already waiting on a lot of items here.", "TOO_MANY_ALERTS");
    }
    const variantName = variant.name.trim();
    const existing = await prisma.shopStockAlert.findFirst({
      where: { productId: product.id, email, variantName: { equals: variantName, mode: "insensitive" } },
      select: { id: true },
    });
    if (existing) {
      // Signed up again after an earlier email: wait for the next restock.
      await prisma.shopStockAlert.update({
        where: { id: existing.id },
        data: { status: WAITING, error: null, sentAt: null, createdAt: new Date() },
      });
    } else {
      await prisma.shopStockAlert
        .create({ data: { websiteId, clientId: product.clientId, productId: product.id, variantName, email } })
        .catch((error: unknown) => {
          // Two taps at once: the first one saved it.
          if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002")) throw error;
        });
    }
    return STOCK_ALERT_MESSAGES.saved;
  }

  /** Shop → Stock alerts: what people are waiting for, most wanted first, and the latest sign-ups. */
  async overview(websiteId: string): Promise<StockAlertsOverview> {
    const [counts, recentRows] = await Promise.all([
      prisma.shopStockAlert.groupBy({
        by: ["productId", "variantName", "status"],
        where: { websiteId },
        _count: { _all: true },
        _max: { createdAt: true },
      }),
      prisma.shopStockAlert.findMany({
        where: { websiteId },
        orderBy: { createdAt: "desc" },
        take: RECENT,
        select: {
          id: true,
          email: true,
          productId: true,
          variantName: true,
          status: true,
          error: true,
          createdAt: true,
          sentAt: true,
          product: { select: { name: true } },
        },
      }),
    ]);
    const products = await prisma.product.findMany({
      where: { id: { in: [...new Set(counts.map((row) => row.productId))] } },
      select: { id: true, name: true, variants: { select: { name: true, quantity: true } } },
    });
    const byId = new Map(products.map((product) => [product.id, product]));

    const groups = new Map<string, StockAlertGroupView>();
    const totals = { waiting: 0, sent: 0, failed: 0 };
    for (const row of counts) {
      const product = byId.get(row.productId);
      if (!product) continue;
      const key = `${row.productId}|${optionKey(row.variantName)}`;
      const variant = product.variants.find((item) => optionKey(item.name) === optionKey(row.variantName));
      const group = groups.get(key) ?? {
        productId: row.productId,
        productName: product.name,
        variantName: row.variantName,
        stock: variant ? variant.quantity : null,
        waiting: 0,
        sent: 0,
        failed: 0,
        lastSignupAt: new Date(0).toISOString(),
      };
      const status = statusOf(row.status);
      group[status] += row._count._all;
      totals[status] += row._count._all;
      const latest = row._max.createdAt?.toISOString();
      if (latest && latest > group.lastSignupAt) group.lastSignupAt = latest;
      groups.set(key, group);
    }

    return {
      totals,
      groups: [...groups.values()].sort((a, b) => b.waiting - a.waiting || b.lastSignupAt.localeCompare(a.lastSignupAt)),
      recent: recentRows.map((row) => ({
        id: row.id,
        email: row.email,
        productId: row.productId,
        productName: row.product.name,
        variantName: row.variantName,
        status: statusOf(row.status),
        error: row.error,
        createdAt: row.createdAt.toISOString(),
        sentAt: row.sentAt?.toISOString() ?? null,
      })),
    };
  }

  /** Waiting sign-ups per product option, keyed `productId|option` (Inventory's "5 waiting" badges). */
  async waitingCounts(websiteId: string): Promise<Record<string, number>> {
    const rows = await prisma.shopStockAlert.groupBy({
      by: ["productId", "variantName"],
      where: { websiteId, status: WAITING },
      _count: { _all: true },
    });
    const out: Record<string, number> = {};
    for (const row of rows) {
      const key = `${row.productId}|${optionKey(row.variantName)}`;
      out[key] = (out[key] ?? 0) + row._count._all;
    }
    return out;
  }

  async remove(websiteId: string, id: string): Promise<void> {
    const { count } = await prisma.shopStockAlert.deleteMany({ where: { id, websiteId } });
    if (count === 0) throw new AppError(404, "That sign-up is gone already.", "STOCK_ALERT_NOT_FOUND");
  }
}

export const stockAlertService = new StockAlertService();
