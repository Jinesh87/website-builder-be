import {
  Prisma,
  ShopOrderStatus,
  type ShopOrderChannel,
  type ShopPosPaymentMethod,
  type ShopRefundStatus,
} from "../../../generated/prisma/client.js";
import type { ShopRefundStatusLabel } from "../types/shop-auth.types.js";
import { orderBuyer, type OrderBuyer } from "../utils/shop-order-buyer.js";
import { toTimelineEvent, type ShopOrderTimelineEvent } from "../utils/shop-order-timeline.js";
import { refundStatusLabel } from "./shop-checkout.service.js";

/** Admin order lists show this many orders per page. */
export const ORDER_PAGE_SIZE = 20;

/** Relations every admin order view needs. */
export const ORDER_VIEW_INCLUDE = {
  customer: { select: { id: true, fullName: true, email: true, phone: true, isGuest: true } },
  items: { orderBy: { productName: "asc" } },
  events: { orderBy: { createdAt: "asc" } },
} satisfies Prisma.ShopOrderInclude;

export type ShopOrderStatusLabel =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "failed"
  | "cancelled"
  | "returned";

export type ShopOrderItemView = {
  id: string;
  productName: string;
  variantName: string;
  unitPricePaise: number;
  quantity: number;
  lineTotalPaise: number;
  /** Buyer's note on the line, e.g. pooja booking details. */
  note?: string;
};

export type ShopOrderView = {
  id: string;
  number: string;
  status: ShopOrderStatusLabel;
  refundStatus: ShopRefundStatusLabel;
  totalPaise: number;
  currency: "INR";
  couponId: string | null;
  couponCode: string | null;
  listAmountPaise: number | null;
  discountPaise: number | null;
  /** Loyalty points used and what they took off (inside totalPaise), and what the order earns on delivery. */
  pointsUsed: number;
  pointsDiscountPaise: number;
  pointsEarned: number;
  /** Gift card that paid part of the order (already taken off totalPaise). */
  giftCardCode: string | null;
  giftCardPaise: number;
  /** Delivery charge inside totalPaise (0 = free or none). */
  deliveryPaise: number;
  deliveryLabel: string | null;
  /** Shop account, or the POS walk-in (id null, `walkIn` true). */
  customer: OrderBuyer;
  /** "online" shop checkout, "pos" till sale or "accounts" invoice. */
  channel: "online" | "pos" | "accounts";
  /** Accounts invoices: the printed number, e.g. INV-A0001. */
  invoiceNumber: string | null;
  /** Online order placed as Cash on Delivery; paid once paidAt is set (on delivery). */
  cashOnDelivery: boolean;
  /** Delivery slot the shopper picked, e.g. "Today, 1:00 PM" (null when slots are off). */
  deliverySlot: { start: string; label: string } | null;
  pos: {
    paymentMethod: "cash" | "upi" | "card" | "razorpay_qr" | null;
    cashReceivedPaise: number | null;
    /** Cash handed back; null unless paid in cash. */
    changePaise: number | null;
    paymentReference: string | null;
  } | null;
  items: ShopOrderItemView[];
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  razorpayRefundId: string | null;
  paidAt: string | null;
  /** Set while the order's items are taken out of stock; cancelling puts them back. */
  stockDeductedAt: string | null;
  refundedAt: string | null;
  failureReason: string | null;
  cancelReason: string | null;
  returnReason: string | null;
  shippingAddress: {
    label: string | null;
    fullName: string;
    phone: string;
    line1: string;
    line2: string | null;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  } | null;
  timeline: ShopOrderTimelineEvent[];
  createdAt: string;
  updatedAt: string;
};

export type ShopOrderPage = {
  orders: ShopOrderView[];
  page: number;
  pageSize: number;
  total: number;
};

export const STATUS_FROM_LABEL: Record<ShopOrderStatusLabel, ShopOrderStatus> = {
  pending: ShopOrderStatus.PENDING,
  paid: ShopOrderStatus.PAID,
  processing: ShopOrderStatus.PROCESSING,
  shipped: ShopOrderStatus.SHIPPED,
  delivered: ShopOrderStatus.DELIVERED,
  failed: ShopOrderStatus.FAILED,
  cancelled: ShopOrderStatus.CANCELLED,
  returned: ShopOrderStatus.RETURNED,
};

export const LABEL_FROM_STATUS: Record<ShopOrderStatus, ShopOrderStatusLabel> = {
  [ShopOrderStatus.PENDING]: "pending",
  [ShopOrderStatus.PAID]: "paid",
  [ShopOrderStatus.PROCESSING]: "processing",
  [ShopOrderStatus.SHIPPED]: "shipped",
  [ShopOrderStatus.DELIVERED]: "delivered",
  [ShopOrderStatus.FAILED]: "failed",
  [ShopOrderStatus.CANCELLED]: "cancelled",
  [ShopOrderStatus.RETURNED]: "returned",
};

function parseShippingAddress(value: Prisma.JsonValue | null | undefined): ShopOrderView["shippingAddress"] {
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

export function toView(order: {
  id: string;
  number: number;
  status: ShopOrderStatus;
  refundStatus: ShopRefundStatus;
  totalPaise: number;
  couponId?: string | null;
  couponCode?: string | null;
  listAmountPaise?: number | null;
  discountPaise?: number | null;
  loyaltyPointsUsed?: number;
  loyaltyDiscountPaise?: number;
  loyaltyPointsEarned?: number;
  giftCardCode?: string | null;
  giftCardPaise?: number;
  deliveryPaise?: number;
  deliveryLabel?: string | null;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  razorpayRefundId: string | null;
  paidAt: Date | null;
  stockDeductedAt: Date | null;
  refundedAt: Date | null;
  failureReason: string | null;
  cancelReason: string | null;
  returnReason: string | null;
  shippingAddress?: Prisma.JsonValue | null;
  createdAt: Date;
  updatedAt: Date;
  customer: { id: string; fullName: string; email: string; phone: string | null; isGuest: boolean } | null;
  posCustomer?: Prisma.JsonValue | null;
  channel?: ShopOrderChannel;
  invoiceNumber?: string | null;
  posPaymentMethod?: ShopPosPaymentMethod | null;
  posCashReceivedPaise?: number | null;
  posPaymentReference?: string | null;
  cashOnDelivery?: boolean;
  deliverySlotStart?: Date | null;
  deliverySlotLabel?: string | null;
  items: {
    id: string;
    productName: string;
    variantName: string;
    unitPricePaise: number;
    quantity: number;
    lineTotalPaise: number;
    note?: string | null;
  }[];
  events?: {
    id: string;
    status: ShopOrderStatus;
    actorType: string;
    note: string | null;
    createdAt: Date;
  }[];
}): ShopOrderView {
  return {
    id: order.id,
    number: String(order.number),
    status: LABEL_FROM_STATUS[order.status],
    refundStatus: refundStatusLabel(order.refundStatus),
    totalPaise: order.totalPaise,
    currency: "INR",
    couponId: order.couponId ?? null,
    couponCode: order.couponCode ?? null,
    listAmountPaise: order.listAmountPaise ?? null,
    discountPaise: order.discountPaise ?? null,
    pointsUsed: order.loyaltyPointsUsed ?? 0,
    pointsDiscountPaise: order.loyaltyDiscountPaise ?? 0,
    pointsEarned: order.loyaltyPointsEarned ?? 0,
    giftCardCode: order.giftCardCode ?? null,
    giftCardPaise: order.giftCardPaise ?? 0,
    deliveryPaise: order.deliveryPaise ?? 0,
    deliveryLabel: order.deliveryLabel ?? null,
    customer: orderBuyer(order),
    channel: order.channel ? (order.channel.toLowerCase() as ShopOrderView["channel"]) : "online",
    invoiceNumber: order.invoiceNumber ?? null,
    pos: order.channel === "POS" ? posView(order) : null,
    cashOnDelivery: Boolean(order.cashOnDelivery),
    deliverySlot:
      order.deliverySlotStart && order.deliverySlotLabel
        ? { start: order.deliverySlotStart.toISOString(), label: order.deliverySlotLabel }
        : null,
    items: order.items.map((item) => ({
      id: item.id,
      productName: item.productName,
      variantName: item.variantName,
      unitPricePaise: item.unitPricePaise,
      quantity: item.quantity,
      lineTotalPaise: item.lineTotalPaise,
      ...(item.note ? { note: item.note } : {}),
    })),
    razorpayOrderId: order.razorpayOrderId,
    razorpayPaymentId: order.razorpayPaymentId,
    razorpayRefundId: order.razorpayRefundId,
    paidAt: order.paidAt?.toISOString() ?? null,
    stockDeductedAt: order.stockDeductedAt?.toISOString() ?? null,
    refundedAt: order.refundedAt?.toISOString() ?? null,
    failureReason: order.failureReason,
    cancelReason: order.cancelReason,
    returnReason: order.returnReason,
    shippingAddress: parseShippingAddress(order.shippingAddress),
    timeline: (order.events ?? []).map(toTimelineEvent),
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
  };
}

function posView(order: {
  totalPaise: number;
  posPaymentMethod?: ShopPosPaymentMethod | null;
  posCashReceivedPaise?: number | null;
  posPaymentReference?: string | null;
}): NonNullable<ShopOrderView["pos"]> {
  const cash = order.posPaymentMethod === "CASH" ? (order.posCashReceivedPaise ?? null) : null;
  return {
    paymentMethod: order.posPaymentMethod ? (order.posPaymentMethod.toLowerCase() as "cash") : null,
    cashReceivedPaise: cash,
    changePaise: cash != null ? Math.max(0, cash - order.totalPaise) : null,
    paymentReference: order.posPaymentReference ?? null,
  };
}
