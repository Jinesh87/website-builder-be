import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { ShopOrderStatus } from "../../../generated/prisma/client.js";
import { releaseStockForOrder } from "../utils/shop-stock-hold.js";
import { recordOrderStatusEvent } from "../utils/shop-order-timeline.js";
import { purgeShopPages } from "./shop-cache.js";
import { deductStockOnce } from "./shop-checkout.service.js";
import { shopOrderEmailsService } from "./shop-order-emails.service.js";
import { syncOrder as syncGiftCard } from "../../shop-gift-cards/services/gift-card-ledger.js";
import { shopOrderAlertsService } from "../../shop-whatsapp/services/shop-order-alerts.service.js";

function isStockFailure(error: unknown): error is AppError {
  return error instanceof AppError && (error.code === "INSUFFICIENT_STOCK" || error.code === "VARIANT_NOT_FOUND");
}

/**
 * Confirms a just-created PENDING Cash on Delivery order: takes the stock, redeems the coupon, empties the
 * cart and moves it to PROCESSING (nothing to pay online). The cash is collected on delivery, so paidAt
 * stays empty until the shop marks the order delivered.
 */
export async function placeCashOnDeliveryOrder(orderId: string): Promise<void> {
  await placeWithoutGateway(orderId, "cod");
}

/** Confirms a just-created PENDING order that a gift card paid in full: as above, but it is PAID straight away. */
export async function placeGiftCardPaidOrder(orderId: string): Promise<void> {
  await placeWithoutGateway(orderId, "giftcard");
}

async function placeWithoutGateway(orderId: string, mode: "cod" | "giftcard"): Promise<void> {
  const nextStatus = mode === "cod" ? ShopOrderStatus.PROCESSING : ShopOrderStatus.PAID;
  let order;
  try {
    order = await prisma.$transaction(async (tx) => {
      const pending = await tx.shopOrder.findUnique({ where: { id: orderId }, include: { items: true } });
      if (!pending) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
      const fits = mode === "cod" ? pending.cashOnDelivery : pending.totalPaise === 0 && pending.giftCardPaise > 0;
      if (pending.status !== ShopOrderStatus.PENDING || !fits) return pending;

      await deductStockOnce(tx, pending.id);
      await tx.shopOrder.update({
        where: { id: pending.id },
        data: { status: nextStatus, failureReason: null, ...(mode === "giftcard" ? { paidAt: new Date() } : {}) },
      });
      await recordOrderStatusEvent(tx, {
        orderId: pending.id,
        status: nextStatus,
        actorType: "SYSTEM",
        note: mode === "cod" ? "Cash on Delivery order confirmed — collect payment on delivery" : "Paid in full with a gift card",
      });

      if (pending.couponId && pending.customerId && pending.listAmountPaise != null && pending.discountPaise != null) {
        const { shopCouponService } = await import("./shop-coupon.service.js");
        await shopCouponService.redeemInTransaction(tx, {
          couponId: pending.couponId,
          websiteId: pending.websiteId,
          customerId: pending.customerId,
          shopOrderId: pending.id,
          listAmountPaise: pending.listAmountPaise,
          discountPaise: pending.discountPaise,
          // The coupon's own record covers goods only, not delivery.
          finalAmountPaise: pending.totalPaise - pending.deliveryPaise,
        });
      }

      const variantIds = pending.items.map((item) => item.variantId).filter((id): id is string => Boolean(id));
      if (variantIds.length > 0 && pending.customerId) {
        await tx.shopCartItem.deleteMany({
          where: { websiteId: pending.websiteId, customerId: pending.customerId, variantId: { in: variantIds } },
        });
      }
      return pending;
    });
  } catch (error) {
    const failed = await prisma.shopOrder.findUnique({ where: { id: orderId }, include: { items: true } });
    if (failed) {
      const reason = isStockFailure(error) ? `Sold out during checkout. ${error.message}`.slice(0, 300) : "Could not place the order";
      await prisma.shopOrder.update({
        where: { id: failed.id },
        data: { status: ShopOrderStatus.FAILED, failureReason: reason },
      });
      await releaseStockForOrder(failed.websiteId, failed.id, failed.items);
      await syncGiftCard(failed.id);
    }
    if (isStockFailure(error)) {
      throw new AppError(409, `${error.message} Please update your cart and try again.`, "STOCK_UNAVAILABLE");
    }
    throw error;
  }

  await releaseStockForOrder(order.websiteId, order.id, order.items);
  purgeShopPages(order.websiteId);
  logger.info({ websiteId: order.websiteId, orderId: order.id, number: order.number, mode }, "Shop order placed without online payment");
  void shopOrderEmailsService.notifyStatusChange(order.id, nextStatus);
  void shopOrderAlertsService.notifyNewOrder(order.id);
}
