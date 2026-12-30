import { AppError } from "../../../common/errors/AppError.js";
import { quoteCheckout } from "../../shop-loyalty/services/loyalty-orders.service.js";
import { holdForOrder, quoteGiftCard, releaseUnpaidHolds, syncOrder as syncGiftCard } from "../../shop-gift-cards/services/gift-card-ledger.js";
import { mediaUrl } from "../../media/services/media.service.js";
import { UserStatus } from "../../../common/constants/roles.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { prisma } from "../../../config/prisma.js";
import { logger } from "../../../config/logger.js";
import { Prisma, ShopOrderStatus, ShopRefundStatus, type ShopOrder } from "../../../generated/prisma/client.js";
import {
  checkoutKeyOf,
  createRazorpayOrder,
  createRazorpayRefund,
  toRazorpayContact,
} from "../../wallet/services/razorpay.client.js";
import { shopRazorpayAuth } from "./shop-razorpay-auth.js";
import { PAYMENT_CURRENCY, type RazorpayWebhookEvent } from "../../wallet/services/wallet.service.js";
import { saleLabel } from "../utils/shop-sale-label.js";
import { razorpayErrorMessage, recordPaymentLog, refundReasonLabel } from "../utils/shop-payment-log.js";
import { verifyCheckoutPayment } from "./shop-payment-verify.js";
import { purgeShopPages } from "./shop-cache.js";
import { liveSale, salePricePaise } from "../../offers/offer-sale.js";
import { nextOrderNumber, priceOrderLine } from "../utils/shop-order-pricing.js";
import { parseDeliverySlots, resolveDeliverySlot } from "../utils/shop-delivery-slots.js";
import { checkCartSlotStock, claimSlotStock, slotStockedProducts } from "./shop-slot-stock.service.js";
import { placeCashOnDeliveryOrder, placeGiftCardPaidOrder } from "./shop-cod.js";
import { FREE_DELIVERY_RULE, quoteDelivery } from "../utils/shop-delivery-pricing.js";
import { shopDeliveryService } from "./shop-delivery.service.js";
import { withDeliveryLocation } from "./shop-pincode-location.js";
import { deliveryRefusal } from "../utils/shop-delivery-refusal.js";
import type {
  ShopCancelOrderInput,
  ShopCheckoutPaymentMethod,
  ShopCheckoutStartInput,
  ShopOrderDetailView,
  ShopOrderShippingAddress,
  ShopReturnOrderInput,
  ShopOrderSummary,
  ShopRefundStatusLabel,
} from "../types/shop-auth.types.js";
import { canCustomerCancelOrder, cancelUntilLabel } from "../utils/shop-order-cancel.js";
import {
  canCustomerReturnOrder,
  deliveredAtFromEvents,
  orderReturnWindowDays,
  returnDeadline,
  type ReturnProductPolicy,
} from "../utils/shop-order-return.js";
import { getReservedQty, releaseStockForOrder, reserveStockForOrder } from "../utils/shop-stock-hold.js";
import { recordOrderStatusEvent, toTimelineEvent, type ShopOrderTimelineEvent } from "../utils/shop-order-timeline.js";
import { newOrderAccessToken, orderTrackUrl } from "../utils/shop-order-access.js";
import { shopOrderEmailsService } from "./shop-order-emails.service.js";
import { env } from "../../../config/env.js";
import { assertPricesShown } from "../utils/shop-price-request.js";
import { shopOrderAlertsService } from "../../shop-whatsapp/services/shop-order-alerts.service.js";

function siteUrl(subdomain: string, customDomain: string | null): string {
  if (customDomain) return `https://${customDomain}`;
  return `${env.API_PUBLIC_URL}/live/${subdomain}`;
}

export type ShopCheckoutSession = {
  orderId: string;
  orderNumber: string;
  /** "cod": the order is already placed and there is no Razorpay step (keyId/razorpayOrderId are empty). */
  paymentMethod: ShopCheckoutPaymentMethod;
  deliverySlotLabel?: string;
  keyId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  businessName: string;
  prefill: { name: string; email?: string; contact?: string };
  /** Delivery charge inside amountPaise (0 = free). */
  deliveryPaise: number;
  deliveryLabel: string | null;
  /** Loyalty points used and what they took off (inside amountPaise). */
  pointsUsed?: number;
  pointsDiscountPaise?: number;
  /** Gift card used and what it paid (inside amountPaise's reduction). */
  giftCardCode?: string;
  giftCardPaise?: number;
  /** The gift card paid everything: the order is placed and there is no Razorpay step. */
  paidByGiftCard?: boolean;
  trackToken?: string;
  trackUrl?: string;
};

export type ShopCheckoutConfirmation = {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
};

function statusLabel(status: ShopOrderStatus): ShopOrderSummary["status"] {
  switch (status) {
    case ShopOrderStatus.PENDING:
      return "pending";
    case ShopOrderStatus.PAID:
      return "paid";
    case ShopOrderStatus.PROCESSING:
      return "processing";
    case ShopOrderStatus.SHIPPED:
      return "shipped";
    case ShopOrderStatus.DELIVERED:
      return "delivered";
    case ShopOrderStatus.FAILED:
      return "failed";
    case ShopOrderStatus.CANCELLED:
      return "cancelled";
    case ShopOrderStatus.RETURNED:
      return "returned";
    default:
      return "pending";
  }
}

function returnFlags(input: {
  status: ShopOrderStatus;
  events: Array<{ status: ShopOrderStatus; createdAt: Date }>;
  /** Fallback when no DELIVERED timeline event exists (older orders). */
  updatedAt?: Date | null;
  shopReturnDays: number | null | undefined;
  lineProducts: Array<ReturnProductPolicy | null | undefined>;
}): { canReturn: boolean; returnUntil: string | null } {
  const deliveredAt =
    deliveredAtFromEvents(input.events) ??
    (input.status === ShopOrderStatus.DELIVERED ? input.updatedAt ?? null : null);
  const days = orderReturnWindowDays(input.shopReturnDays, input.lineProducts);
  const canReturn = canCustomerReturnOrder({
    status: input.status,
    deliveredAt,
    shopReturnDays: input.shopReturnDays,
    lineProducts: input.lineProducts,
  });
  return {
    canReturn,
    returnUntil: canReturn && deliveredAt && days ? returnDeadline(deliveredAt, days).toISOString() : null,
  };
}

export function refundStatusLabel(status: ShopRefundStatus): ShopRefundStatusLabel {
  switch (status) {
    case ShopRefundStatus.PENDING:
      return "pending";
    case ShopRefundStatus.PROCESSED:
      return "processed";
    case ShopRefundStatus.FAILED:
      return "failed";
    default:
      return "none";
  }
}

function parseShippingAddress(value: Prisma.JsonValue | null | undefined): ShopOrderShippingAddress | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  const text = (key: string) => (typeof row[key] === "string" ? (row[key] as string) : "");
  const fullName = text("fullName");
  const line1 = text("line1");
  const city = text("city");
  if (!fullName || !line1 || !city) return null;
  return {
    label: typeof row.label === "string" ? row.label : null,
    fullName,
    phone: text("phone"),
    line1,
    line2: typeof row.line2 === "string" ? row.line2 : null,
    city,
    state: text("state"),
    postalCode: text("postalCode"),
    country: text("country") || "IN",
  };
}

function refundStatusFromRazorpay(status: string | undefined): ShopRefundStatus {
  if (status === "processed") return ShopRefundStatus.PROCESSED;
  if (status === "failed") return ShopRefundStatus.FAILED;
  return ShopRefundStatus.PENDING;
}

export function toOrderSummary(
  order: Pick<
    ShopOrder,
    "id" | "number" | "status" | "refundStatus" | "totalPaise" | "currency" | "createdAt" | "refundedAt" | "paidAt"
  > & { cashOnDelivery?: boolean; deliverySlotLabel?: string | null },
  cancelUntilStatus?: ShopOrderStatus | null,
  returns?: { canReturn: boolean; returnUntil: string | null },
): ShopOrderSummary {
  return {
    id: order.id,
    number: String(order.number),
    status: statusLabel(order.status),
    refundStatus: refundStatusLabel(order.refundStatus),
    totalPaise: order.totalPaise,
    currency: "INR",
    createdAt: order.createdAt.toISOString(),
    refundedAt: order.refundedAt?.toISOString() ?? null,
    canCancel: canCustomerCancelOrder(order.status, cancelUntilStatus ?? null),
    canReturn: returns?.canReturn ?? false,
    returnUntil: returns?.returnUntil ?? null,
    canDownloadInvoice: order.paidAt != null,
    ...(order.cashOnDelivery ? { cashOnDelivery: true } : {}),
    ...(order.deliverySlotLabel ? { deliverySlotLabel: order.deliverySlotLabel } : {}),
  };
}

/** Puts deducted units back on the shelf once when a paid order is cancelled. */
/** Puts a cancelled order's items back into stock once (clears stockDeductedAt). `userId` credits a store user in the log. */
export async function restoreStockOnce(
  tx: Prisma.TransactionClient,
  orderId: string,
  userId: string | null = null,
): Promise<boolean> {
  const order = await tx.shopOrder.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order?.stockDeductedAt) return false;
  // Daily slot stock frees itself once the order stops counting; there are no units to put back.
  const fromSlotStock = await slotStockedProducts(tx, order);

  for (const item of order.items) {
    if (!item.variantId) continue;
    if (item.productId && fromSlotStock.has(item.productId)) continue;
    const variant = await tx.productVariant.findFirst({
      where: { id: item.variantId, product: { websiteId: order.websiteId } },
      select: {
        id: true,
        name: true,
        product: { select: { id: true, name: true, isService: true } },
      },
    });
    if (!variant || variant.product.isService) continue;

    const updated = await tx.productVariant.update({
      where: { id: variant.id },
      data: { quantity: { increment: item.quantity } },
      select: { quantity: true },
    });
    await tx.inventoryMovement.create({
      data: {
        websiteId: order.websiteId,
        clientId: order.clientId,
        productId: variant.product.id,
        variantId: variant.id,
        productName: variant.product.name,
        variantName: variant.name,
        delta: item.quantity,
        quantityAfter: updated.quantity,
        note: order.channel === "ACCOUNTS" ? `${saleLabel(order)} cancelled` : `Order #${order.number} cancelled`,
        userId,
      },
    });
  }

  const cleared = await tx.shopOrder.updateMany({
    where: { id: order.id, stockDeductedAt: { not: null } },
    data: { stockDeductedAt: null },
  });
  return cleared.count > 0;
}

/**
 * Deducts stock for each line once using an atomic DB check (`quantity >= need`).
 * Throws INSUFFICIENT_STOCK / VARIANT_NOT_FOUND when a line cannot be taken — caller may refund.
 */
export async function deductStockOnce(
  tx: Prisma.TransactionClient,
  orderId: string,
  userId: string | null = null,
): Promise<boolean> {
  const order = await tx.shopOrder.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order || order.stockDeductedAt) return false;
  // Products on daily slot stock sell from the chosen slot's stock instead of the units on hand.
  const fromSlotStock = await claimSlotStock(tx, order);

  for (const item of order.items) {
    if (!item.variantId) continue;
    if (item.productId && fromSlotStock.has(item.productId)) continue;
    const variant = await tx.productVariant.findFirst({
      where: { id: item.variantId, product: { websiteId: order.websiteId } },
      select: {
        id: true,
        name: true,
        product: { select: { id: true, name: true, isService: true } },
      },
    });
    if (!variant) {
      throw new AppError(400, `${item.productName} is no longer available.`, "VARIANT_NOT_FOUND");
    }
    if (variant.product.isService) continue;

    const claimed = await tx.productVariant.updateMany({
      where: { id: variant.id, quantity: { gte: item.quantity } },
      data: { quantity: { decrement: item.quantity } },
    });
    if (claimed.count === 0) {
      throw new AppError(400, `Not enough stock for ${item.productName}.`, "INSUFFICIENT_STOCK");
    }

    const after = await tx.productVariant.findUnique({ where: { id: variant.id }, select: { quantity: true } });
    await tx.inventoryMovement.create({
      data: {
        websiteId: order.websiteId,
        clientId: order.clientId,
        productId: variant.product.id,
        variantId: variant.id,
        productName: variant.product.name,
        variantName: variant.name,
        delta: -item.quantity,
        quantityAfter: after?.quantity ?? 0,
        note: saleLabel(order),
        userId,
      },
    });
  }

  const marked = await tx.shopOrder.updateMany({
    where: { id: order.id, stockDeductedAt: null },
    data: { stockDeductedAt: new Date() },
  });
  return marked.count > 0;
}

function isStockFailure(error: unknown): error is AppError {
  return error instanceof AppError && (error.code === "INSUFFICIENT_STOCK" || error.code === "VARIANT_NOT_FOUND");
}

export class ShopCheckoutService {
  async listCustomerOrders(websiteId: string, customerId: string): Promise<ShopOrderSummary[]> {
    return this.listOrderSummaries(websiteId, { customerId });
  }

  /** Orders placed by guest checkout from this browser session, with their public tracking token. */
  async listGuestOrders(websiteId: string, guestSessionId: string): Promise<ShopOrderSummary[]> {
    return this.listOrderSummaries(websiteId, { guestSessionId }, true);
  }

  private async listOrderSummaries(
    websiteId: string,
    owner: { customerId: string } | { guestSessionId: string },
    withTrackToken = false,
  ): Promise<ShopOrderSummary[]> {
    const [rows, website] = await Promise.all([
      prisma.shopOrder.findMany({
        where: { websiteId, ...owner },
        orderBy: { createdAt: "desc" },
        take: 100,
        include: {
          items: { select: { productId: true, variantId: true, productName: true, quantity: true } },
          events: { select: { status: true, createdAt: true }, orderBy: { createdAt: "asc" } },
        },
      }),
      prisma.website.findUnique({
        where: { id: websiteId },
        select: { shopCancelUntilStatus: true, shopReturnDays: true },
      }),
    ]);
    const cancelUntil = website?.shopCancelUntilStatus ?? null;
    const shopReturnDays = website?.shopReturnDays ?? null;
    const productIds = [...new Set(rows.flatMap((row) => row.items.map((item) => item.productId).filter(Boolean)))] as string[];
    const products =
      productIds.length > 0
        ? await prisma.product.findMany({
            where: { id: { in: productIds }, websiteId },
            select: { id: true, returnsEnabled: true, returnDays: true },
          })
        : [];
    const productById = new Map(products.map((product) => [product.id, product]));
    const productPhotos = new Map(
      (productIds.length > 0
        ? await prisma.product.findMany({ where: { id: { in: productIds }, websiteId }, select: { id: true, images: true } })
        : []
      ).map((product) => [product.id, product.images]),
    );
    const variantIds = [...new Set(rows.flatMap((row) => row.items.map((item) => item.variantId).filter(Boolean)))] as string[];
    const variants =
      variantIds.length > 0
        ? await prisma.productVariant.findMany({ where: { id: { in: variantIds } }, select: { id: true, images: true } })
        : [];
    const variantImages = new Map(variants.map((variant) => [variant.id, variant.images]));
    const photoOf = (images: unknown): string | null => {
      const first = Array.isArray(images) ? (images[0] as { mediaId?: unknown } | undefined) : undefined;
      return typeof first?.mediaId === "string" && first.mediaId ? mediaUrl(first.mediaId) : null;
    };
    const itemsOf = (row: (typeof rows)[number]) =>
      row.items.slice(0, 4).map((item) => ({
        name: item.productName,
        quantity: item.quantity,
        imageUrl:
          (item.variantId ? photoOf(variantImages.get(item.variantId)) : null) ??
          (item.productId ? photoOf(productPhotos.get(item.productId)) : null),
      }));
    return rows.map((row) => {
      const lineProducts = row.items.map((item) => (item.productId ? productById.get(item.productId) ?? null : null));
      const summary = toOrderSummary(
        row,
        cancelUntil,
        returnFlags({
          status: row.status,
          events: row.events,
          updatedAt: row.updatedAt,
          shopReturnDays,
          lineProducts,
        }),
      );
      const withItems = { ...summary, thumbs: itemsOf(row) };
      return withTrackToken ? { ...withItems, trackToken: row.publicAccessToken } : withItems;
    });
  }

  async getCancelUntilStatus(websiteId: string) {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: { shopCancelUntilStatus: true },
    });
    return cancelUntilLabel(website?.shopCancelUntilStatus ?? null);
  }

  /** Builds a PENDING order from the cart and a matching Razorpay order for Checkout. */
  async startCheckout(
    websiteId: string,
    customerId: string,
    input: ShopCheckoutStartInput,
  ): Promise<ShopCheckoutSession> {
    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: {
        id: true,
        clientId: true,
        email: true,
        fullName: true,
        phone: true,
        website: {
          select: {
            id: true,
            name: true,
            subdomain: true,
            shopEnabled: true,
            shopCodEnabled: true,
            shopDeliverySlots: true,
            domains: { take: 1, orderBy: { createdAt: "asc" }, select: { hostname: true } },
            client: { select: { shopFeatureEnabled: true, ...moduleStateSelect } },
          },
        },
      },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    if (!customer.website.shopEnabled || !customer.website.client.shopFeatureEnabled) {
      throw new AppError(404, "Shop is not available on this website.", "SHOP_DISABLED");
    }

    // Course fees, workshop seats and other things nobody delivers need no address.
    const needsDelivery =
      (await prisma.shopCartItem.count({
        where: { websiteId, customerId: customer.id, product: { needsDelivery: true } },
      })) > 0;
    const addressId = input?.addressId?.trim();
    if (needsDelivery && !addressId) {
      throw new AppError(400, "Choose a delivery address before paying.", "ADDRESS_REQUIRED");
    }
    const address = needsDelivery
      ? await prisma.shopCustomerAddress.findFirst({
          where: { id: addressId, websiteId, customerId: customer.id },
        })
      : null;
    if (needsDelivery && !address) {
      throw new AppError(400, "Choose a delivery address before paying.", "ADDRESS_REQUIRED");
    }
    const shippingAddress: ShopOrderShippingAddress | null = address && {
      label: address.label,
      fullName: address.fullName,
      phone: address.phone,
      line1: address.line1,
      line2: address.line2,
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      country: address.country,
    };

    const paymentMethod: ShopCheckoutPaymentMethod = input?.paymentMethod === "cod" ? "cod" : "online";
    if (paymentMethod === "cod" && !(customer.website.shopCodEnabled && moduleActive(customer.website.client, "shop.cod"))) {
      throw new AppError(400, "Cash on Delivery isn't available for this shop.", "COD_NOT_AVAILABLE");
    }
    const slotConfig = parseDeliverySlots(customer.website.shopDeliverySlots);
    const slot = slotConfig && needsDelivery ? resolveDeliverySlot(slotConfig, input?.deliverySlot) : null;

    // Cash on Delivery needs no payment gateway; online payment needs the shop's Razorpay keys.
    const keys = paymentMethod === "online" ? await shopRazorpayAuth(websiteId) : null;
    // Checked again once the total is known: an order a gift card pays in full needs no gateway.
    if (paymentMethod === "online" && !keys && !input?.giftCardCode?.trim()) {
      throw new AppError(400, "This shop isn't set up to take payments yet.", "PAYMENTS_NOT_CONFIGURED");
    }

    const cart = await prisma.shopCartItem.findMany({
      where: { websiteId, customerId: customer.id },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            categoryId: true,
            gstPercent: true,
            priceIncludesGst: true,
            website: { select: { shopGstPercent: true, shopPriceIncludesGst: true } },
          },
        },
        variant: { select: { id: true, name: true, pricePaise: true, costPaise: true, quantity: true } },
      },
      orderBy: { updatedAt: "desc" },
    });
    if (cart.length === 0) throw new AppError(400, "Your cart is empty.", "CART_EMPTY");
    await assertPricesShown(websiteId, cart.map((line) => line.productId));

    const fromSlotStock = await checkCartSlotStock(
      websiteId,
      cart.map((line) => ({ productId: line.productId, productName: line.product.name, quantity: line.quantity })),
      slot,
    );
    const onHandByVariant = new Map<string, number>();
    for (const line of cart) {
      onHandByVariant.set(line.variantId, line.variant.quantity);
      if (fromSlotStock.has(line.productId)) continue;
      if (line.variant.quantity <= 0) {
        throw new AppError(400, `${line.product.name} is out of stock.`, "OUT_OF_STOCK");
      }
      const reserved = await getReservedQty(websiteId, line.variantId);
      const available = line.variant.quantity - reserved;
      if (available <= 0) {
        throw new AppError(400, `${line.product.name} is being purchased by someone else. Try again shortly.`, "STOCK_HELD");
      }
      if (line.quantity > available) {
        throw new AppError(
          400,
          available === 1
            ? `Only 1 left of ${line.product.name} (others are checking out).`
            : `Only ${available} left of ${line.product.name} (others are checking out).`,
          "INSUFFICIENT_STOCK",
        );
      }
    }

    // Live offer discounts are applied to the list price before GST, at the moment of checkout.
    const sale = await liveSale(websiteId);
    const linePricing = (line: (typeof cart)[number]) =>
      priceOrderLine(line.product, line.product.website, salePricePaise(sale, line.product, line.variant.pricePaise), line.quantity);
    const listAmountPaise = cart.reduce((sum, line) => sum + linePricing(line).lineTotal, 0);
    if (listAmountPaise < 100) {
      throw new AppError(400, "Order total must be at least ₹1.", "AMOUNT_TOO_LOW");
    }

    const { shopCouponService } = await import("./shop-coupon.service.js");
    const applied = await shopCouponService.quote({
      websiteId,
      customerId: customer.id,
      code: input?.couponCode,
      lines: cart.map((line) => ({
        productId: line.productId,
        variantId: line.variantId,
        lineTotalPaise: linePricing(line).lineTotal,
      })),
    });
    const goodsPaise = applied?.finalAmountPaise ?? listAmountPaise;
    if (goodsPaise < 100) {
      throw new AppError(400, "Order total after discount must be at least ₹1.", "AMOUNT_TOO_LOW");
    }
    // Delivery is charged on the goods after the coupon; the coupon never reduces delivery.
    const deliveryRule = needsDelivery ? await shopDeliveryService.ruleFor(websiteId) : FREE_DELIVERY_RULE;
    const deliveryTo =
      shippingAddress && address
        ? await withDeliveryLocation(deliveryRule, { ...shippingAddress, lat: address.lat, lng: address.lng })
        : null;
    const delivery = quoteDelivery(deliveryRule, goodsPaise, listAmountPaise, deliveryTo);
    if (delivery.blocked) {
      throw new AppError(400, deliveryRefusal(delivery, deliveryRule, shippingAddress?.postalCode), "DELIVERY_NOT_AVAILABLE");
    }
    const deliveryLabel = delivery.feePaise > 0 || delivery.freeApplied ? delivery.label : null;
    // Loyalty points come off the products after any coupon; delivery is worked out before them.
    const points = await quoteCheckout(websiteId, customer.id, goodsPaise, input?.usePoints === true);
    const payablePaise = goodsPaise - points.discountPaise + delivery.feePaise;
    // A gift card pays last, delivery included. Money an unpaid earlier checkout held on it comes back first.
    await releaseUnpaidHolds(websiteId, customer.id);
    const gift = await quoteGiftCard(websiteId, input?.giftCardCode, payablePaise, paymentMethod === "cod");
    const totalPaise = payablePaise - gift.amountPaise;
    const paidByGiftCard = paymentMethod === "online" && totalPaise === 0;
    if (paymentMethod === "online" && !paidByGiftCard && !keys) {
      throw new AppError(400, "This shop isn't set up to take payments yet.", "PAYMENTS_NOT_CONFIGURED");
    }

    const previousPending = await prisma.shopOrder.findMany({
      where: { websiteId, customerId: customer.id, status: ShopOrderStatus.PENDING },
      select: { id: true, items: { select: { variantId: true } } },
    });
    for (const previous of previousPending) {
      await releaseStockForOrder(websiteId, previous.id, previous.items);
    }

    const order = await prisma.$transaction(async (tx) => {
      await tx.shopOrder.updateMany({
        where: { websiteId, customerId: customer.id, status: ShopOrderStatus.PENDING },
        data: { status: ShopOrderStatus.CANCELLED, failureReason: "Replaced by a new checkout" },
      });

      const number = await nextOrderNumber(tx, websiteId);

      const created = await tx.shopOrder.create({
        data: {
          websiteId,
          clientId: customer.clientId,
          customerId: customer.id,
          number,
          status: ShopOrderStatus.PENDING,
          currency: PAYMENT_CURRENCY,
          totalPaise,
          ...(applied
            ? {
                couponId: applied.couponId,
                couponCode: applied.code,
                listAmountPaise: applied.listAmountPaise,
                discountPaise: applied.discountPaise,
              }
            : {}),
          publicAccessToken: newOrderAccessToken(),
          loyaltyPointsUsed: points.pointsUsed,
          loyaltyDiscountPaise: points.discountPaise,
          loyaltyPointsEarned: points.pointsEarned,
          giftCardId: gift.giftCardId,
          giftCardCode: gift.amountPaise > 0 ? gift.code : null,
          giftCardPaise: gift.amountPaise,
          shippingAddress: shippingAddress ? (shippingAddress as Prisma.InputJsonValue) : Prisma.DbNull,
          cashOnDelivery: paymentMethod === "cod",
          deliverySlotStart: slot ? new Date(slot.start) : null,
          deliverySlotLabel: slot?.orderLabel ?? null,
          deliveryPaise: delivery.feePaise,
          deliveryGstPaise: delivery.gstPaise,
          deliveryLabel,
          deliveryDistanceKm: delivery.distanceKm,
          items: {
            create: cart.map((line) => {
              const pricing = linePricing(line);
              return {
                productId: line.productId,
                variantId: line.variantId,
                productName: line.product.name,
                variantName: line.variant.name,
                unitPricePaise: pricing.unitPayable,
                quantity: line.quantity,
                lineTotalPaise: pricing.lineTotal,
                gstPercent: pricing.gst.gstPercent,
                priceIncludesGst: pricing.gst.priceIncludesGst,
                taxablePaise: pricing.taxablePaise,
                gstPaise: pricing.gstPaise,
                unitCostPaise: line.variant.costPaise,
                note: line.note,
              };
            }),
          },
          events: {
            create: {
              status: ShopOrderStatus.PENDING,
              actorType: "SYSTEM",
              note: paymentMethod === "cod" ? "Order placed — Cash on Delivery" : "Order placed — awaiting payment",
            },
          },
        },
        include: { items: { select: { variantId: true, productId: true, quantity: true, productName: true } } },
      });
      // Taken off the card with the order, so two checkouts can't spend the same balance.
      await holdForOrder(tx, gift, created);
      return created;
    });

    let hold;
    try {
      hold = await reserveStockForOrder(
        websiteId,
        order.id,
        order.items
          // Daily slot stock is checked when the order is placed, not held per unit on hand.
          .filter((item) => item.variantId && !(item.productId && fromSlotStock.has(item.productId)))
          .map((item) => ({
            variantId: item.variantId!,
            quantity: item.quantity,
            productName: item.productName,
          })),
        onHandByVariant,
      );
    } catch {
      await prisma.shopOrder.update({
        where: { id: order.id },
        data: { status: ShopOrderStatus.FAILED, failureReason: "Could not reserve stock" },
      });
      await syncGiftCard(order.id);
      throw new AppError(503, "Checkout is temporarily unavailable. Please try again.", "STOCK_HOLD_UNAVAILABLE");
    }
    if (!hold.ok) {
      await prisma.shopOrder.update({
        where: { id: order.id },
        data: { status: ShopOrderStatus.CANCELLED, failureReason: "Stock held by another checkout" },
      });
      await syncGiftCard(order.id);
      throw new AppError(
        400,
        `${hold.productName} is being purchased by someone else. Try again shortly.`,
        "STOCK_HELD",
      );
    }

    const withToken = await prisma.shopOrder.findUnique({
      where: { id: order.id },
      select: { publicAccessToken: true },
    });
    const trackToken = withToken?.publicAccessToken ?? undefined;
    const trackUrl = trackToken
      ? orderTrackUrl(siteUrl(customer.website.subdomain, customer.website.domains[0]?.hostname ?? null), trackToken)
      : undefined;
    const contact = toRazorpayContact(customer.phone);
    const session = {
      orderId: order.id,
      orderNumber: String(order.number),
      paymentMethod,
      ...(slot ? { deliverySlotLabel: slot.label } : {}),
      amountPaise: totalPaise,
      currency: PAYMENT_CURRENCY,
      businessName: customer.website.name,
      prefill: {
        name: customer.fullName,
        email: customer.email,
        ...(contact ? { contact } : {}),
      },
      deliveryPaise: delivery.feePaise,
      deliveryLabel,
      ...(applied
        ? {
            listAmountPaise: applied.listAmountPaise,
            discountPaise: applied.discountPaise,
            couponCode: applied.code,
          }
        : {}),
      ...(points.pointsUsed > 0 ? { pointsUsed: points.pointsUsed, pointsDiscountPaise: points.discountPaise } : {}),
      ...(gift.amountPaise > 0 && gift.code ? { giftCardCode: gift.code, giftCardPaise: gift.amountPaise } : {}),
      ...(trackToken ? { trackToken, trackUrl } : {}),
    };

    if (paidByGiftCard) {
      await placeGiftCardPaidOrder(order.id);
      return { ...session, paidByGiftCard: true, keyId: "", razorpayOrderId: "" };
    }

    if (paymentMethod === "cod" || !keys) {
      await placeCashOnDeliveryOrder(order.id);
      return { ...session, keyId: "", razorpayOrderId: "" };
    }

    let razorpay;
    try {
      razorpay = await createRazorpayOrder(keys, {
        amountPaise: totalPaise,
        currency: PAYMENT_CURRENCY,
        receipt: `shop_${order.id.replace(/-/g, "").slice(0, 32)}`,
        notes: {
          purpose: "shop_order",
          websiteId,
          shopOrderId: order.id,
          customerId: customer.id,
        },
      });
    } catch (error) {
      void recordPaymentLog({ websiteId, orderId: order.id, kind: "order_created", success: false, amountPaise: totalPaise, message: razorpayErrorMessage(error) });
      await releaseStockForOrder(websiteId, order.id, order.items);
      await prisma.shopOrder.update({
        where: { id: order.id },
        data: { status: ShopOrderStatus.FAILED, failureReason: "Could not create Razorpay order" },
      });
      await syncGiftCard(order.id);
      throw error;
    }
    void recordPaymentLog({ websiteId, orderId: order.id, kind: "order_created", success: true, amountPaise: totalPaise, razorpayRef: razorpay.id, message: "Checkout started." });

    await prisma.shopOrder.update({
      where: { id: order.id },
      data: { razorpayOrderId: razorpay.id },
    });

    return { ...session, keyId: checkoutKeyOf(keys), razorpayOrderId: razorpay.id };
  }

  /** Browser callback after Razorpay Checkout succeeds. Webhook is the backup. */
  async confirmCheckout(
    websiteId: string,
    customerId: string,
    input: ShopCheckoutConfirmation,
  ): Promise<ShopOrderSummary> {
    const order = await prisma.shopOrder.findFirst({
      where: { websiteId, customerId, razorpayOrderId: input.razorpayOrderId },
    });
    if (!order) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");

    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) throw new AppError(400, "This shop isn't set up to take payments yet.", "PAYMENTS_NOT_CONFIGURED");

    const payment = await verifyCheckoutPayment(websiteId, keys, order, input);

    const paid = await this.markPaid(order.id, payment.id);
    let trackToken = paid.publicAccessToken;
    if (!trackToken) {
      trackToken = newOrderAccessToken();
      await prisma.shopOrder.update({ where: { id: paid.id }, data: { publicAccessToken: trackToken } });
    }
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: {
        subdomain: true,
        domains: { take: 1, orderBy: { createdAt: "asc" }, select: { hostname: true } },
      },
    });
    const trackUrl = website
      ? orderTrackUrl(siteUrl(website.subdomain, website.domains[0]?.hostname ?? null), trackToken)
      : null;
    return { ...toOrderSummary(paid), trackToken, trackUrl };
  }

  /**
   * Full refund after a captured payment when we cannot fulfil (e.g. stock raced away).
   * Records refundStatus immediately; refund.processed webhook confirms money landed.
   */
  async refundCapturedPayment(
    websiteId: string,
    orderId: string,
    razorpayPaymentId: string,
    reason: string,
    purpose = "shop_stock_unavailable",
  ): Promise<{ ok: boolean; refundStatus: ShopRefundStatus }> {
    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) {
      logger.error({ websiteId, orderId, razorpayPaymentId }, "Shop refund skipped: payment keys missing");
      await prisma.shopOrder.update({
        where: { id: orderId },
        data: { razorpayPaymentId, refundStatus: ShopRefundStatus.FAILED },
      });
      return { ok: false, refundStatus: ShopRefundStatus.FAILED };
    }
    try {
      const receiptTail = Date.now().toString(36).slice(-6);
      const refund = await createRazorpayRefund(keys, razorpayPaymentId, {
        notes: { purpose, shopOrderId: orderId, reason: reason.slice(0, 100) },
        receipt: `srf_${orderId.replace(/-/g, "").slice(0, 24)}_${receiptTail}`.slice(0, 40),
      });
      const refundStatus = refundStatusFromRazorpay(refund.status);
      void recordPaymentLog({ websiteId, orderId, kind: "refund", success: true, razorpayRef: refund.id, amountPaise: refund.amount, message: `Refund ${refund.status ?? "created"}: ${refundReasonLabel(purpose)}.` });
      await prisma.shopOrder.update({
        where: { id: orderId },
        data: {
          razorpayPaymentId,
          razorpayRefundId: refund.id,
          refundStatus,
          ...(refundStatus === ShopRefundStatus.PROCESSED ? { refundedAt: new Date() } : { refundedAt: null }),
        },
      });
      return { ok: true, refundStatus };
    } catch (error) {
      logger.error({ err: error, websiteId, orderId, razorpayPaymentId }, "Shop Razorpay refund failed");
      void recordPaymentLog({ websiteId, orderId, kind: "refund", success: false, razorpayRef: razorpayPaymentId, message: `Refund failed (${refundReasonLabel(purpose)}): ${razorpayErrorMessage(error)}` });
      await prisma.shopOrder.update({
        where: { id: orderId },
        data: { razorpayPaymentId, refundStatus: ShopRefundStatus.FAILED },
      });
      return { ok: false, refundStatus: ShopRefundStatus.FAILED };
    }
  }

  /**
   * Marks the order paid, deducts stock once (atomic DB check), and clears matching cart lines.
   * If stock is gone after payment, refunds via Razorpay and marks the order failed.
   */
  async markPaid(orderId: string, razorpayPaymentId: string): Promise<ShopOrder> {
    const existing = await prisma.shopOrder.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!existing) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");

    if (
      existing.status === ShopOrderStatus.PAID ||
      existing.status === ShopOrderStatus.PROCESSING ||
      existing.status === ShopOrderStatus.SHIPPED ||
      existing.status === ShopOrderStatus.DELIVERED
    ) {
      if (!existing.stockDeductedAt) {
        await prisma.$transaction((tx) => deductStockOnce(tx, existing.id));
        purgeShopPages(existing.websiteId);
      }
      await releaseStockForOrder(existing.websiteId, existing.id, existing.items);
      return existing;
    }

    if (existing.status === ShopOrderStatus.FAILED) {
      await releaseStockForOrder(existing.websiteId, existing.id, existing.items);
      return existing;
    }

    if (existing.status === ShopOrderStatus.CANCELLED) {
      const refund = await this.refundCapturedPayment(
        existing.websiteId,
        existing.id,
        razorpayPaymentId,
        "Order was cancelled before fulfilment",
      );
      await prisma.shopOrder.update({
        where: { id: existing.id },
        data: {
          failureReason: refund.ok
            ? refund.refundStatus === ShopRefundStatus.PROCESSED
              ? "Order cancelled; payment refunded"
              : "Order cancelled; refund in progress"
            : "Order cancelled; refund failed — refund from Razorpay dashboard",
        },
      });
      await releaseStockForOrder(existing.websiteId, existing.id, existing.items);
      throw new AppError(
        400,
        refund.ok
          ? refund.refundStatus === ShopRefundStatus.PROCESSED
            ? "This order was cancelled. Your payment has been refunded."
            : "This order was cancelled. Your refund is in progress."
          : "This order was cancelled. Contact the store — a refund may be needed.",
        "ORDER_CANCELLED",
      );
    }

    try {
      const result = await prisma.$transaction(async (tx) => {
        const order = await tx.shopOrder.findUnique({ where: { id: orderId }, include: { items: true } });
        if (!order) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
        if (order.status !== ShopOrderStatus.PENDING) {
          return { order, items: order.items, stockChanged: false, alreadyPaid: true };
        }

        await deductStockOnce(tx, order.id);

        const paid = await tx.shopOrder.update({
          where: { id: order.id },
          data: {
            status: ShopOrderStatus.PAID,
            razorpayPaymentId,
            paidAt: new Date(),
            failureReason: null,
          },
        });
        await recordOrderStatusEvent(tx, {
          orderId: order.id,
          status: ShopOrderStatus.PAID,
          actorType: "SYSTEM",
          note: "Payment received",
        });

        if (order.couponId && order.customerId && order.listAmountPaise != null && order.discountPaise != null) {
          const { shopCouponService } = await import("./shop-coupon.service.js");
          await shopCouponService.redeemInTransaction(tx, {
            couponId: order.couponId,
            websiteId: order.websiteId,
            customerId: order.customerId,
            shopOrderId: order.id,
            listAmountPaise: order.listAmountPaise,
            discountPaise: order.discountPaise,
            // The coupon's own record covers goods only, not delivery.
            finalAmountPaise: order.totalPaise - order.deliveryPaise,
          });
        }

        const variantIds = order.items.map((item) => item.variantId).filter((id): id is string => Boolean(id));
        if (variantIds.length > 0 && order.customerId) {
          await tx.shopCartItem.deleteMany({
            where: { websiteId: order.websiteId, customerId: order.customerId, variantId: { in: variantIds } },
          });
        }

        return { order: paid, items: order.items, stockChanged: true, alreadyPaid: false };
      });

      await releaseStockForOrder(result.order.websiteId, result.order.id, result.items);

      if (result.stockChanged) purgeShopPages(result.order.websiteId);
      if (!result.alreadyPaid) {
        logger.info({ websiteId: result.order.websiteId, orderId: result.order.id, number: result.order.number }, "Shop order paid");
        void shopOrderEmailsService.notifyStatusChange(result.order.id, ShopOrderStatus.PAID);
        void shopOrderAlertsService.notifyNewOrder(result.order.id);
      }
      return result.order;
    } catch (error) {
      if (!isStockFailure(error)) throw error;

      const refund = await this.refundCapturedPayment(
        existing.websiteId,
        existing.id,
        razorpayPaymentId,
        error.message,
      );
      const failReason = refund.ok
        ? refund.refundStatus === ShopRefundStatus.PROCESSED
          ? `Sold out during checkout; payment refunded. ${error.message}`.slice(0, 300)
          : `Sold out during checkout; refund in progress. ${error.message}`.slice(0, 300)
        : `Sold out during checkout; refund failed — refund from Razorpay. ${error.message}`.slice(0, 300);
      await prisma.$transaction(async (tx) => {
        await tx.shopOrder.update({
          where: { id: existing.id },
          data: { status: ShopOrderStatus.FAILED, failureReason: failReason },
        });
        await recordOrderStatusEvent(tx, {
          orderId: existing.id,
          status: ShopOrderStatus.FAILED,
          actorType: "SYSTEM",
          note: failReason,
        });
      });
      void shopOrderEmailsService.notifyStatusChange(existing.id, ShopOrderStatus.FAILED);
      await releaseStockForOrder(existing.websiteId, existing.id, existing.items);
      logger.warn(
        { websiteId: existing.websiteId, orderId: existing.id, refundStatus: refund.refundStatus, ok: refund.ok },
        "Shop order refunded after stock failure",
      );
      throw new AppError(
        409,
        refund.ok
          ? refund.refundStatus === ShopRefundStatus.PROCESSED
            ? "This item sold out during checkout. We've refunded your payment."
            : "This item sold out during checkout. Your refund is in progress."
          : "This item sold out during checkout. Contact the store — a refund may be needed.",
        "STOCK_UNAVAILABLE_REFUNDED",
      );
    }
  }

  /** Updates refundStatus from Razorpay refund webhooks (created / processed / failed). */
  async applyRefundWebhook(websiteId: string, event: RazorpayWebhookEvent): Promise<boolean> {
    const refund = event.payload?.refund?.entity;
    if (!refund?.id || !refund.payment_id) return false;

    const order = await prisma.shopOrder.findFirst({
      where: { websiteId, razorpayPaymentId: refund.payment_id },
      select: { id: true, refundStatus: true },
    });
    if (!order) {
      const { roomRefundService } = await import("../../room-booking/services/room-refund.service.js");
      return roomRefundService.applyWebhook(event);
    }

    if (event.event === "refund.processed") {
      await prisma.shopOrder.update({
        where: { id: order.id },
        data: {
          razorpayRefundId: refund.id,
          refundStatus: ShopRefundStatus.PROCESSED,
          refundedAt: new Date(),
        },
      });
      return true;
    }
    if (event.event === "refund.failed") {
      await prisma.shopOrder.update({
        where: { id: order.id },
        data: {
          razorpayRefundId: refund.id,
          refundStatus: ShopRefundStatus.FAILED,
        },
      });
      return true;
    }
    if (event.event === "refund.created") {
      if (order.refundStatus === ShopRefundStatus.PROCESSED) return true;
      await prisma.shopOrder.update({
        where: { id: order.id },
        data: {
          razorpayRefundId: refund.id,
          refundStatus: ShopRefundStatus.PENDING,
        },
      });
      return true;
    }
    return false;
  }

  async markFailed(razorpayOrderId: string, reason: string | null): Promise<void> {
    const pending = await prisma.shopOrder.findMany({
      where: { razorpayOrderId, status: ShopOrderStatus.PENDING },
      select: { id: true, websiteId: true, items: { select: { variantId: true } } },
    });
    const note = reason?.slice(0, 300) || "Payment failed";
    await prisma.$transaction(async (tx) => {
      for (const order of pending) {
        await tx.shopOrder.update({
          where: { id: order.id },
          data: { status: ShopOrderStatus.FAILED, failureReason: note },
        });
        await recordOrderStatusEvent(tx, {
          orderId: order.id,
          status: ShopOrderStatus.FAILED,
          actorType: "SYSTEM",
          note,
        });
      }
    });
    for (const order of pending) {
      await releaseStockForOrder(order.websiteId, order.id, order.items);
      void shopOrderEmailsService.notifyStatusChange(order.id, ShopOrderStatus.FAILED);
    }
  }

  async getCustomerOrder(websiteId: string, customerId: string, orderId: string): Promise<ShopOrderDetailView> {
    await this.meGuard(websiteId, customerId);
    const [order, website] = await Promise.all([
      prisma.shopOrder.findFirst({
        where: { id: orderId, websiteId, customerId },
        include: {
          items: { orderBy: { productName: "asc" } },
          events: { orderBy: { createdAt: "asc" } },
        },
      }),
      prisma.website.findUnique({
        where: { id: websiteId },
        select: { shopCancelUntilStatus: true, shopReturnDays: true },
      }),
    ]);
    if (!order) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
    const cancelUntil = website?.shopCancelUntilStatus ?? null;
    const productIds = [...new Set(order.items.map((item) => item.productId).filter(Boolean))] as string[];
    const products =
      productIds.length > 0
        ? await prisma.product.findMany({
            where: { id: { in: productIds }, websiteId },
            select: { id: true, returnsEnabled: true, returnDays: true },
          })
        : [];
    const productById = new Map(products.map((product) => [product.id, product]));
    const lineProducts = order.items.map((item) => (item.productId ? productById.get(item.productId) ?? null : null));
    return {
      ...toOrderSummary(
        order,
        cancelUntil,
        returnFlags({
          status: order.status,
          events: order.events,
          updatedAt: order.updatedAt,
          shopReturnDays: website?.shopReturnDays ?? null,
          lineProducts,
        }),
      ),
      items: order.items.map((item) => ({
        id: item.id,
        productName: item.productName,
        variantName: item.variantName,
        unitPricePaise: item.unitPricePaise,
        quantity: item.quantity,
        lineTotalPaise: item.lineTotalPaise,
        ...(item.note ? { note: item.note } : {}),
      })),
      timeline: order.events.map(toTimelineEvent),
      failureReason: order.failureReason,
      cancelReason: order.cancelReason,
      returnReason: order.returnReason,
      shippingAddress: parseShippingAddress(order.shippingAddress),
      discountPaise: order.discountPaise ?? 0,
      couponCode: order.couponCode,
      pointsUsed: order.loyaltyPointsUsed,
      pointsDiscountPaise: order.loyaltyDiscountPaise,
      pointsEarned: order.loyaltyPointsEarned,
      giftCardCode: order.giftCardCode,
      giftCardPaise: order.giftCardPaise,
      deliveryPaise: order.deliveryPaise,
      deliveryLabel: order.deliveryLabel,
      paidAt: order.paidAt?.toISOString() ?? null,
      canDownloadInvoice: order.paidAt != null,
      updatedAt: order.updatedAt.toISOString(),
    };
  }

  /**
   * Shopper cancels their own order (when the website policy allows it).
   * Restores deducted stock, releases checkout holds, and refunds a captured payment.
   */
  async cancelCustomerOrder(
    websiteId: string,
    customerId: string,
    orderId: string,
    input: ShopCancelOrderInput,
  ): Promise<ShopOrderDetailView> {
    await this.meGuard(websiteId, customerId);
    const reason = input.reason.trim().slice(0, 500);
    if (reason.length < 3) {
      throw new AppError(400, "Please share a short reason for cancelling.", "CANCEL_REASON_REQUIRED");
    }

    const [existing, website] = await Promise.all([
      prisma.shopOrder.findFirst({
        where: { id: orderId, websiteId, customerId },
        include: { items: true },
      }),
      prisma.website.findUnique({
        where: { id: websiteId },
        select: { shopCancelUntilStatus: true, shopEnabled: true },
      }),
    ]);
    if (!existing) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
    if (!website?.shopEnabled) {
      throw new AppError(403, "Shop is not available on this website.", "SHOP_DISABLED");
    }
    if (!canCustomerCancelOrder(existing.status, website.shopCancelUntilStatus)) {
      throw new AppError(
        400,
        "This order can no longer be cancelled.",
        "ORDER_NOT_CANCELLABLE",
      );
    }
    if (
      existing.refundStatus === ShopRefundStatus.PENDING ||
      existing.refundStatus === ShopRefundStatus.PROCESSED
    ) {
      throw new AppError(400, "This order already has a refund in progress.", "REFUND_ALREADY_STARTED");
    }

    const note = `Customer cancelled: ${reason}`.slice(0, 300);
    let stockChanged = false;
    const allowedStatuses = [
      ShopOrderStatus.PENDING,
      ShopOrderStatus.PAID,
      ShopOrderStatus.PROCESSING,
      ShopOrderStatus.SHIPPED,
    ].filter((status) => canCustomerCancelOrder(status, website.shopCancelUntilStatus));

    await prisma.$transaction(async (tx) => {
      const locked = await tx.shopOrder.findFirst({
        where: { id: existing.id, websiteId, customerId, status: { in: allowedStatuses } },
        select: { id: true, status: true },
      });
      if (!locked || !canCustomerCancelOrder(locked.status, website.shopCancelUntilStatus)) {
        throw new AppError(400, "This order can no longer be cancelled.", "ORDER_NOT_CANCELLABLE");
      }
      stockChanged = await restoreStockOnce(tx, existing.id);
      await tx.shopOrder.update({
        where: { id: existing.id },
        data: {
          status: ShopOrderStatus.CANCELLED,
          cancelReason: reason,
          failureReason: note,
        },
      });
      await recordOrderStatusEvent(tx, {
        orderId: existing.id,
        status: ShopOrderStatus.CANCELLED,
        actorType: "CUSTOMER",
        note,
      });
    });

    await releaseStockForOrder(existing.websiteId, existing.id, existing.items);

    let refundMessage = "Order cancelled.";
    if (existing.razorpayPaymentId) {
      const refund = await this.refundCapturedPayment(
        existing.websiteId,
        existing.id,
        existing.razorpayPaymentId,
        reason,
        "shop_customer_cancel",
      );
      const refundNote = refund.ok
        ? refund.refundStatus === ShopRefundStatus.PROCESSED
          ? "Order cancelled; payment refunded"
          : "Order cancelled; refund in progress"
        : "Order cancelled; refund failed — contact the store";
      await prisma.shopOrder.update({
        where: { id: existing.id },
        data: { failureReason: `${refundNote}. ${reason}`.slice(0, 300) },
      });
      refundMessage = refund.ok
        ? refund.refundStatus === ShopRefundStatus.PROCESSED
          ? "Order cancelled. Your payment has been refunded."
          : "Order cancelled. Your refund is in progress."
        : "Order cancelled. Contact the store — a refund may be needed.";
      if (!refund.ok) {
        logger.error(
          { websiteId, orderId: existing.id, paymentId: existing.razorpayPaymentId },
          "Customer cancel refund failed",
        );
      }
    }

    if (stockChanged) purgeShopPages(websiteId);
    void shopOrderEmailsService.notifyStatusChange(existing.id, ShopOrderStatus.CANCELLED);
    logger.info({ websiteId, orderId: existing.id, number: existing.number }, "Shop order cancelled by customer");

    const detail = await this.getCustomerOrder(websiteId, customerId, existing.id);
    // Surface a clear message via failureReason for the UI toast path when refund wording differs.
    if (!existing.razorpayPaymentId) {
      return { ...detail, failureReason: refundMessage };
    }
    return { ...detail, failureReason: detail.failureReason || refundMessage };
  }

  /**
   * Shopper returns a delivered order within the shop/product return window.
   * Restores stock and refunds a captured payment (same as cancel).
   */
  async returnCustomerOrder(
    websiteId: string,
    customerId: string,
    orderId: string,
    input: ShopReturnOrderInput,
  ): Promise<ShopOrderDetailView> {
    await this.meGuard(websiteId, customerId);
    const reason = input.reason.trim().slice(0, 500);
    if (reason.length < 3) {
      throw new AppError(400, "Please share a short reason for returning.", "RETURN_REASON_REQUIRED");
    }

    const [existing, website] = await Promise.all([
      prisma.shopOrder.findFirst({
        where: { id: orderId, websiteId, customerId },
        include: {
          items: true,
          events: { select: { status: true, createdAt: true }, orderBy: { createdAt: "asc" } },
        },
      }),
      prisma.website.findUnique({
        where: { id: websiteId },
        select: { shopReturnDays: true, shopEnabled: true },
      }),
    ]);
    if (!existing) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
    if (!website?.shopEnabled) {
      throw new AppError(403, "Shop is not available on this website.", "SHOP_DISABLED");
    }

    const productIds = [...new Set(existing.items.map((item) => item.productId).filter(Boolean))] as string[];
    const products =
      productIds.length > 0
        ? await prisma.product.findMany({
            where: { id: { in: productIds }, websiteId },
            select: { id: true, returnsEnabled: true, returnDays: true },
          })
        : [];
    const productById = new Map(products.map((product) => [product.id, product]));
    const lineProducts = existing.items.map((item) => (item.productId ? productById.get(item.productId) ?? null : null));
    const deliveredAt =
      deliveredAtFromEvents(existing.events) ??
      (existing.status === ShopOrderStatus.DELIVERED ? existing.updatedAt : null);
    if (
      !canCustomerReturnOrder({
        status: existing.status,
        deliveredAt,
        shopReturnDays: website.shopReturnDays,
        lineProducts,
      })
    ) {
      throw new AppError(400, "This order can no longer be returned.", "ORDER_NOT_RETURNABLE");
    }
    if (
      existing.refundStatus === ShopRefundStatus.PENDING ||
      existing.refundStatus === ShopRefundStatus.PROCESSED
    ) {
      throw new AppError(400, "This order already has a refund in progress.", "REFUND_ALREADY_STARTED");
    }

    const note = `Customer returned: ${reason}`.slice(0, 300);

    await prisma.$transaction(async (tx) => {
      const locked = await tx.shopOrder.findFirst({
        where: { id: existing.id, websiteId, customerId, status: ShopOrderStatus.DELIVERED },
        select: { id: true, status: true },
      });
      if (!locked) {
        throw new AppError(400, "This order can no longer be returned.", "ORDER_NOT_RETURNABLE");
      }
      // Returned units stay out of sellable stock; merchants track them under Inventory → Returned.
      await tx.shopOrder.update({
        where: { id: existing.id },
        data: {
          status: ShopOrderStatus.RETURNED,
          returnReason: reason,
          failureReason: note,
        },
      });
      await recordOrderStatusEvent(tx, {
        orderId: existing.id,
        status: ShopOrderStatus.RETURNED,
        actorType: "CUSTOMER",
        note,
      });
    });

    // Returns are refunded by the store from Shop → Returns once the item is back; nothing is refunded here.
    const refundMessage = existing.razorpayPaymentId
      ? "Return accepted. The store will refund you once your return is checked."
      : "Return accepted.";

    void shopOrderEmailsService.notifyStatusChange(existing.id, ShopOrderStatus.RETURNED);
    logger.info({ websiteId, orderId: existing.id, number: existing.number }, "Shop order returned by customer");

    const detail = await this.getCustomerOrder(websiteId, customerId, existing.id);
    // The popup flashes failureReason after the action, so tell the shopper the refund comes from the store.
    return { ...detail, failureReason: refundMessage };
  }

  private async meGuard(websiteId: string, customerId: string): Promise<void> {
    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: { id: true },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
  }

  async applyWebhook(websiteId: string, event: RazorpayWebhookEvent): Promise<boolean> {
    if (event.event?.startsWith("refund.")) {
      return this.applyRefundWebhook(websiteId, event);
    }
    if (event.event === "qr_code.credited") {
      const qrId = event.payload?.qr_code?.entity?.id;
      if (!qrId) return false;
      const { shopPosService } = await import("./shop-pos.service.js");
      return shopPosService.applyQrCredited(websiteId, qrId, event.payload?.payment?.entity?.id);
    }

    const payment = event.payload?.payment?.entity;
    if (!payment?.order_id || !payment.id) return false;

    const order = await prisma.shopOrder.findFirst({
      where: { websiteId, razorpayOrderId: payment.order_id },
      select: { id: true },
    });
    if (!order) {
      const { giftCardPurchaseService } = await import("../../shop-gift-cards/services/gift-card-purchase.service.js");
      if (await giftCardPurchaseService.applyWebhook(websiteId, event)) return true;
      const { roomPaymentService } = await import("../../room-booking/services/room-payment.service.js");
      return roomPaymentService.applyWebhook(websiteId, event);
    }

    if (event.event === "payment.captured" || event.event === "order.paid") {
      try {
        await this.markPaid(order.id, payment.id);
      } catch (error) {
        // Stock raced away and we refunded (or tried to). Acknowledge so Razorpay stops retrying.
        if (error instanceof AppError && (error.code === "STOCK_UNAVAILABLE_REFUNDED" || error.code === "ORDER_CANCELLED")) {
          return true;
        }
        throw error;
      }
      return true;
    }
    if (event.event === "payment.failed") {
      await this.markFailed(payment.order_id, payment.error_description ?? null);
      return true;
    }
    return false;
  }
}

export const shopCheckoutService = new ShopCheckoutService();
