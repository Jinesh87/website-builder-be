import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma, ShopOrderStatus } from "../../../generated/prisma/client.js";
import { orderBuyer } from "../../shop/utils/shop-order-buyer.js";
import { projectCode } from "../utils/project-view.js";

/** Confirmed: paid, or accepted as Cash on Delivery. */
const CONFIRMED: ShopOrderStatus[] = ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"];
const buyer = { customer: { select: { id: true, fullName: true, email: true, phone: true, isGuest: true } } } as const satisfies Prisma.ShopOrderInclude;
const orderLabel = (number: number) => `Order #${number}`;

export type OrderChoice = { id: string; label: string; customerName: string; totalPaise: number };

/** Confirmed shop orders that have no project yet, newest first. Accounts invoices start from their quotation instead. */
export async function ordersToStart(websiteId: string, orderId?: string): Promise<OrderChoice[]> {
  const rows = await prisma.shopOrder.findMany({
    where: { websiteId, ...(orderId ? { id: orderId } : {}), channel: { not: "ACCOUNTS" }, status: { in: CONFIRMED }, projectInvoice: null },
    orderBy: { number: "desc" },
    take: 50,
    include: buyer,
  });
  return rows.map((row) => ({ id: row.id, label: orderLabel(row.number), customerName: orderBuyer(row).fullName, totalPaise: row.totalPaise }));
}

/** What a project takes from the confirmed order. The order stays the commercial record: it is linked, not copied. */
export async function fromOrder(websiteId: string, orderId: string) {
  const order = await prisma.shopOrder.findFirst({
    where: { id: orderId, websiteId, channel: { not: "ACCOUNTS" } },
    include: { ...buyer, items: true, projectInvoice: { select: { project: { select: { number: true } } } } },
  });
  if (!order) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
  const label = orderLabel(order.number);
  if (order.projectInvoice) throw new AppError(409, `${label} already has project ${projectCode(order.projectInvoice.project.number)}.`, "ORDER_HAS_PROJECT");
  if (!CONFIRMED.includes(order.status)) throw new AppError(409, `${label} isn't confirmed, so a project can't start from it.`, "ORDER_NOT_CONFIRMED");
  const who = orderBuyer(order);
  const lines = order.items.map((item) => `${item.quantity} × ${item.productName}${item.variantName && item.variantName !== "Default" ? ` (${item.variantName})` : ""}`);
  return {
    orderId: order.id,
    label,
    customerName: who.fullName.trim() || null,
    customerPhone: who.phone?.trim() || null,
    customerEmail: who.email?.trim() || null,
    valuePaise: order.totalPaise || null,
    scope: [`As ordered in ${label}:`, ...lines].join("\n").slice(0, 2000),
  };
}
