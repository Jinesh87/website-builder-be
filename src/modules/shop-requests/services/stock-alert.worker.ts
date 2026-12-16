/**
 * Every minute: finds back-in-stock sign-ups whose product option has stock again and emails each one once.
 *
 * Stock comes back in many ways (Inventory, stock sheet, product import, a cancelled order, …); all of them
 * just change the variant's quantity, so this looks at quantities instead of hooking into each one.
 * A sign-up is marked sent before its email goes, so a slow or crashed send never emails twice.
 * The Redis lock keeps two API servers from working at once.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { redis } from "../../../config/redis.js";
import { emailService } from "../../email/services/email.service.js";
import { shopSite, type ShopSite } from "../../shop-whatsapp/services/shop-whatsapp-site.js";
import type { StockAlertTemplateFields } from "../types/shop-requests.types.js";
import { stockAlertEmail } from "./stock-alert-email.js";
import { ALERT_PRODUCT_SELECT, alertEmailParams } from "./stock-alert-params.js";
import { stockAlertTemplateService } from "./stock-alert-template.service.js";
import { FAILED, optionKey, SENT } from "./stock-alert.service.js";

const INTERVAL_MS = 60 * 1000;
const FIRST_RUN_DELAY_MS = 45 * 1000;
const LOCK_KEY = "stock-alerts:lock";
const LOCK_TTL_MS = 10 * 60 * 1000;
/** Sign-ups handled per pass; the rest go on the next minute. */
const BATCH = 300;
/** Gap between emails, to stay under the email provider's rate limit. */
const PACE_MS = 300;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Waiting sign-ups whose option (matched by name) has stock now. */
async function dueAlertIds(): Promise<string[]> {
  const rows = await prisma.$queryRaw<{ id: string }[]>`
    SELECT a.id
    FROM shop_stock_alerts a
    JOIN product_variants v
      ON v."productId" = a."productId"
     AND lower(btrim(v.name)) = lower(btrim(a."variantName"))
     AND v.quantity > 0
    WHERE a.status = 'waiting'
    ORDER BY a."createdAt"
    LIMIT ${BATCH}`;
  return rows.map((row) => row.id);
}

/** Emails due sign-ups; returns how many were sent. */
export async function sendBackInStock(): Promise<number> {
  const ids = await dueAlertIds();
  if (ids.length === 0) return 0;
  const alerts = await prisma.shopStockAlert.findMany({
    where: { id: { in: ids }, status: "waiting" },
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      email: true,
      websiteId: true,
      variantName: true,
      product: { select: ALERT_PRODUCT_SELECT },
    },
  });

  const sites = new Map<string, ShopSite>();
  const templates = new Map<string, StockAlertTemplateFields>();
  let sent = 0;
  for (const alert of alerts) {
    const { product } = alert;
    const shop = product.website;
    // A closed shop or a hidden product can't be bought: keep them waiting until it's back on sale.
    if (!product.listed || !shop.shopEnabled || !shop.client.shopFeatureEnabled) continue;
    const variant = product.variants.find((item) => optionKey(item.name) === optionKey(alert.variantName));
    if (!variant || variant.quantity <= 0) continue;

    let site = sites.get(alert.websiteId);
    if (!site) {
      site = await shopSite(alert.websiteId);
      sites.set(alert.websiteId, site);
    }
    let template = templates.get(alert.websiteId);
    if (!template) {
      template = await stockAlertTemplateService.activeFields(alert.websiteId);
      templates.set(alert.websiteId, template);
    }
    const claimed = await prisma.shopStockAlert.updateMany({
      where: { id: alert.id, status: "waiting" },
      data: { status: SENT, sentAt: new Date(), error: null },
    });
    if (claimed.count === 0) continue;

    const email = stockAlertEmail(alertEmailParams(product, variant, site), template);
    try {
      await emailService.sendRendered({ to: alert.email, ...email, fromName: site.name });
      sent += 1;
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      logger.warn({ alertId: alert.id, websiteId: alert.websiteId, err: error }, "Back-in-stock email failed");
      await prisma.shopStockAlert.update({ where: { id: alert.id }, data: { status: FAILED, error: reason.slice(0, 300) } });
    }
    await wait(PACE_MS);
  }
  return sent;
}

class StockAlertWorker {
  private timer: NodeJS.Timeout | null = null;
  private firstRun: NodeJS.Timeout | null = null;

  start(): void {
    if (this.timer) return;
    this.firstRun = setTimeout(() => void this.tick(), FIRST_RUN_DELAY_MS);
    this.firstRun.unref();
    this.timer = setInterval(() => void this.tick(), INTERVAL_MS);
    this.timer.unref();
  }

  stop(): void {
    if (this.firstRun) clearTimeout(this.firstRun);
    if (this.timer) clearInterval(this.timer);
    this.firstRun = null;
    this.timer = null;
  }

  private async tick(): Promise<void> {
    try {
      if ((await redis.set(LOCK_KEY, "1", "PX", LOCK_TTL_MS, "NX")) !== "OK") return;
    } catch (error) {
      logger.warn({ err: error }, "Back-in-stock alerts skipped: lock unavailable");
      return;
    }
    try {
      const sent = await sendBackInStock();
      if (sent) logger.info({ sent }, "Back-in-stock emails sent");
    } catch (error) {
      logger.error({ err: error }, "Back-in-stock pass failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => undefined);
    }
  }
}

export const stockAlertWorker = new StockAlertWorker();
