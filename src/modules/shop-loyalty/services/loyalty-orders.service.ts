/**
 * Points and orders. Checkout asks {@link quoteCheckout} what the shopper's points take off and what the order
 * will earn, and stores both on the order. {@link syncOrder} then makes the ledger match the order's status, and
 * runs after every status change (see shop-order-emails.service.ts) and in the daily pass as a backstop:
 *
 * - paid / processing / shipped / delivered: the points used are taken (Cash on Delivery: when it is placed);
 * - delivered: the points earned are added;
 * - cancelled / failed / returned: points used come back, and points earned are taken back.
 *
 * Each step is recorded once per order (unique order + kind), so running it again changes nothing.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { ShopOrderStatus, type ShopLoyaltyEntryKind } from "../../../generated/prisma/client.js";
import { addPoints, balanceOf, lockCustomer, takePoints } from "./loyalty-ledger.js";
import { loyaltySettingsService } from "./loyalty-settings.service.js";
import { expiryFrom, pointsEarned, redeemQuote } from "../utils/loyalty-math.js";

const SPENT: ShopOrderStatus[] = [ShopOrderStatus.PAID, ShopOrderStatus.PROCESSING, ShopOrderStatus.SHIPPED, ShopOrderStatus.DELIVERED];
const UNDONE: ShopOrderStatus[] = [ShopOrderStatus.CANCELLED, ShopOrderStatus.FAILED, ShopOrderStatus.RETURNED];

export type CheckoutPoints = {
  pointsUsed: number;
  discountPaise: number;
  pointsEarned: number;
};

const NO_POINTS: CheckoutPoints = { pointsUsed: 0, discountPaise: 0, pointsEarned: 0 };

/**
 * What points do for a signed-in shopper's order: `goodsPaise` is the products after any coupon. Points are
 * used only when the shopper asked; the order earns on what is left to pay for the products.
 */
export async function quoteCheckout(websiteId: string, customerId: string, goodsPaise: number, usePoints: boolean): Promise<CheckoutPoints> {
  const rule = await loyaltySettingsService.activeRule(websiteId);
  if (!rule) return NO_POINTS;
  const redeem = usePoints ? redeemQuote(await balanceOf(prisma, customerId), goodsPaise, rule) : { points: 0, discountPaise: 0 };
  return {
    pointsUsed: redeem.points,
    discountPaise: redeem.discountPaise,
    pointsEarned: pointsEarned(goodsPaise - redeem.discountPaise, rule),
  };
}

/** Brings one order's points in line with its status. Never throws: points must not break an order. */
export async function syncOrder(orderId: string): Promise<void> {
  try {
    await syncOrderOrThrow(orderId);
  } catch (error) {
    logger.error({ err: error, orderId }, "Loyalty points sync failed");
  }
}

async function syncOrderOrThrow(orderId: string): Promise<void> {
  const order = await prisma.shopOrder.findUnique({
    where: { id: orderId },
    select: {
      id: true,
      number: true,
      websiteId: true,
      clientId: true,
      customerId: true,
      status: true,
      loyaltyPointsUsed: true,
      loyaltyPointsEarned: true,
      loyaltyEntries: { select: { kind: true, points: true } },
    },
  });
  if (!order?.customerId || (order.loyaltyPointsUsed === 0 && order.loyaltyPointsEarned === 0)) return;
  const customerId = order.customerId;
  const has = (kind: ShopLoyaltyEntryKind) => order.loyaltyEntries.some((entry) => entry.kind === kind);
  const spent = SPENT.includes(order.status);
  const undone = UNDONE.includes(order.status);
  const needs = {
    redeem: order.loyaltyPointsUsed > 0 && spent && !has("REDEEM") && !has("REFUND"),
    earn: order.loyaltyPointsEarned > 0 && order.status === ShopOrderStatus.DELIVERED && !has("EARN"),
    refund: undone && has("REDEEM") && !has("REFUND"),
    revoke: undone && has("EARN") && !has("REVOKE"),
  };
  if (!needs.redeem && !needs.earn && !needs.refund && !needs.revoke) return;

  const owner = { websiteId: order.websiteId, clientId: order.clientId, customerId };
  const label = `Order #${order.number}`;
  const settings = await prisma.shopLoyaltySettings.findUnique({ where: { websiteId: order.websiteId }, select: { expiryMonths: true } });
  const now = new Date();
  const expiresAt = expiryFrom(now, settings?.expiryMonths ?? null);

  await prisma.$transaction(async (tx) => {
    await lockCustomer(tx, customerId);
    // Another run may have got here first.
    const done = new Set((await tx.shopLoyaltyEntry.findMany({ where: { orderId }, select: { kind: true } })).map((entry) => entry.kind));
    if (needs.redeem && !done.has("REDEEM")) {
      const taken = await takePoints(tx, owner, { kind: "REDEEM", points: order.loyaltyPointsUsed, orderId, note: label }, now);
      if (taken < order.loyaltyPointsUsed) {
        // The discount was already given at checkout; points expired or were removed in between.
        logger.warn({ orderId, wanted: order.loyaltyPointsUsed, taken }, "Loyalty points short when the order was paid");
      }
    }
    if (needs.earn && !done.has("EARN")) {
      await addPoints(tx, owner, { kind: "EARN", points: order.loyaltyPointsEarned, expiresAt, orderId, note: label });
    }
    if (needs.refund && !done.has("REFUND")) {
      const used = -(order.loyaltyEntries.find((entry) => entry.kind === "REDEEM")?.points ?? 0);
      if (used > 0) await addPoints(tx, owner, { kind: "REFUND", points: used, expiresAt, orderId, note: `${label} — points given back` });
    }
    if (needs.revoke && !done.has("REVOKE")) {
      const earned = order.loyaltyEntries.find((entry) => entry.kind === "EARN")?.points ?? 0;
      // Points already spent elsewhere are not clawed back below zero.
      if (earned > 0) await takePoints(tx, owner, { kind: "REVOKE", points: earned, orderId, note: `${label} — returned` }, now);
    }
  });
  logger.info({ orderId, status: order.status, ...needs }, "Loyalty points synced for order");
}

/** "You earned 45 points on this order. You now have 1,245 points." */
export function earnedPointsLine(earned: { points: number; balance: number }): string {
  const count = (n: number) => `${n.toLocaleString("en-IN")} point${n === 1 ? "" : "s"}`;
  return `You earned ${count(earned.points)} on this order. You now have ${count(earned.balance)}.`;
}

/** Points the order earned once it was delivered, for the delivered email. */
export async function earnedOnOrder(orderId: string): Promise<{ points: number; balance: number } | null> {
  const entry = await prisma.shopLoyaltyEntry.findUnique({
    where: { orderId_kind: { orderId, kind: "EARN" } },
    select: { points: true, customerId: true },
  });
  if (!entry) return null;
  return { points: entry.points, balance: await balanceOf(prisma, entry.customerId) };
}
