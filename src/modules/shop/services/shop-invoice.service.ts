import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { ShopOrderChannel, type Prisma } from "../../../generated/prisma/client.js";
import { invoiceStatus, isOverdue } from "../../accounts/utils/accounts-dues.js";
import { dayText } from "../../accounts/utils/payment-methods.js";
import { invoicePayTo } from "../../accounts/services/invoice-pay-to.js";
import { shopToday } from "../utils/shop-day.js";
import { invoiceBuyerLines } from "../../accounts/utils/invoice-buyer.js";
import { accountsInvoiceNotes } from "../../accounts/utils/invoice-notes.js";
import { orderBuyer } from "../utils/shop-order-buyer.js";
import { openShopForAdmin } from "./shop-admin-access.js";
import { renderShopInvoiceHtml, type ShopInvoiceItem } from "../utils/shop-invoice-layouts.js";
import { invoiceDate, invoiceSeller } from "./shop-invoice-seller.js";

function addressLines(address: unknown): string[] {
  if (!address || typeof address !== "object" || Array.isArray(address)) return [];
  const row = address as Record<string, unknown>;
  const line1 = typeof row.line1 === "string" ? row.line1.trim() : "";
  const line2 = typeof row.line2 === "string" ? row.line2.trim() : "";
  const city = typeof row.city === "string" ? row.city.trim() : "";
  const state = typeof row.state === "string" ? row.state.trim() : "";
  const postalCode = typeof row.postalCode === "string" ? row.postalCode.trim() : "";
  const country = typeof row.country === "string" ? row.country.trim() : "";
  const phone = typeof row.phone === "string" ? row.phone.trim() : "";
  const cityLine = [city, state, postalCode].filter(Boolean).join(", ");
  return [line1, line2, cityLine, country, phone ? `Phone ${phone}` : ""].filter(Boolean);
}

const POS_PAYMENT_LABEL: Record<string, string> = {
  CASH: "Cash",
  UPI: "UPI",
  CARD: "Card",
  RAZORPAY_QR: "UPI (Razorpay QR)",
  BANK: "Bank transfer",
};

export type RenderedInvoice = { html: string; filename: string };

export class ShopInvoiceService {
  /** A shopper's own invoice (shop account pages and tracking links). */
  renderCustomerInvoice(websiteId: string, customerId: string, orderId: string): Promise<RenderedInvoice> {
    return this.render(websiteId, { id: orderId, websiteId, customerId });
  }

  /** Any order's invoice, for the shop owner (orders screen and POS). */
  async renderStoreInvoice(websiteId: string, orderId: string, actor: AuthUser): Promise<RenderedInvoice> {
    await openShopForAdmin(websiteId, actor);
    return this.render(websiteId, { id: orderId, websiteId, channel: { not: ShopOrderChannel.ACCOUNTS } });
  }

  /** An invoice made in Accounts: works without a shop and before payment. The caller checks access. */
  renderAccountsInvoice(websiteId: string, orderId: string): Promise<RenderedInvoice> {
    return this.render(websiteId, { id: orderId, websiteId, channel: ShopOrderChannel.ACCOUNTS });
  }

  private async render(websiteId: string, where: Prisma.ShopOrderWhereInput): Promise<RenderedInvoice> {
    const [order, from] = await Promise.all([
      prisma.shopOrder.findFirst({
        where,
        include: {
          // Accounts invoices in the order they were entered; shop orders (all 0) by name, as before.
          items: { orderBy: [{ sortOrder: "asc" }, { productName: "asc" }] },
          customer: { select: { fullName: true, email: true } },
          accountsPayments: { orderBy: [{ paidOn: "asc" }, { createdAt: "asc" }] },
        },
      }),
      invoiceSeller(websiteId),
    ]);

    if (!from) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    const isAccounts = order?.channel === ShopOrderChannel.ACCOUNTS;
    if (!isAccounts && !from.shopOn) throw new AppError(403, "Shop isn't available.", "SHOP_OFF");
    if (!order) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
    if (!order.paidAt && !isAccounts) {
      throw new AppError(400, "Invoice is available after payment.", "INVOICE_UNAVAILABLE");
    }

    const invoiceNumber = order.invoiceNumber ?? `INV-${order.number}`;
    const dueOn = order.accountsDueOn ? dayText(order.accountsDueOn) : null;
    const statusLabel = isAccounts
      ? isOverdue({ ...order, dueOn }, shopToday())
        ? "Overdue"
        : { cancelled: "Cancelled", paid: "Paid", partial: "Partly paid", unpaid: "Unpaid" }[invoiceStatus(order)]
      : order.status === "RETURNED"
        ? "Returned"
        : order.status === "CANCELLED"
          ? "Cancelled"
          : order.status === "DELIVERED"
            ? "Delivered"
            : order.status === "SHIPPED"
              ? "Shipped"
              : order.status === "PROCESSING"
                ? "Processing"
                : "Paid";
    const refundLabel =
      order.refundStatus === "PROCESSED"
        ? "Refunded"
        : order.refundStatus === "PENDING"
          ? "Refund pending"
          : order.refundStatus === "FAILED"
            ? "Refund failed"
            : null;

    const buyer = orderBuyer(order);
    const payTo = isAccounts ? await invoicePayTo(websiteId, { ...order, invoiceNumber }, from.seller.companyName) : null;
    const html = renderShopInvoiceHtml({
      ...from.seller,
      invoiceNumber,
      orderDate: invoiceDate(order.createdAt) || "",
      paidAt: invoiceDate(order.paidAt),
      statusLabel,
      refundLabel,
      customerName: buyer.fullName || "Customer",
      customerEmail: buyer.email ?? "",
      shippingLines: isAccounts
        ? invoiceBuyerLines(order.posCustomer)
        : order.channel === "POS"
          ? posLines(order, buyer.phone)
          : addressLines(order.shippingAddress),
      items: [
        ...order.items.map((item) => ({
          productName: item.productName,
          // One-size items made in Accounts have no variant worth printing.
          variantName: isAccounts && item.variantName === "Standard" ? "" : item.variantName,
          quantity: item.quantity,
          unitPricePaise: item.unitPricePaise,
          lineTotalPaise: item.lineTotalPaise,
          gstPercent: item.gstPercent ?? 0,
          taxablePaise: item.taxablePaise ?? item.lineTotalPaise,
          gstPaise: item.gstPaise ?? 0,
        })),
        ...deliveryInvoiceLine(order),
      ],
      totalPaise: order.totalPaise,
      currency: order.currency,
      notes: isAccounts ? accountsInvoiceNotes(order) : undefined,
      // Online coupons aren't spread over the items, so only Accounts invoices print a Discount row.
      ...(isAccounts
        ? {
            discountPaise: order.discountPaise ?? 0,
            dueDate: order.status === "CANCELLED" ? null : invoiceDate(order.accountsDueOn),
            terms: order.accountsTerms,
            payTo,
          }
        : {}),
    });

    // Prefixes may hold a slash (26-27/0001), which a file name can't.
    return { html, filename: `invoice-${(order.invoiceNumber ?? String(order.number)).replace(/[^A-Za-z0-9-]+/g, "-")}.pdf` };
  }
}

/** The delivery charge as its own invoice line, so it shows in the table and in the GST totals. */
function deliveryInvoiceLine(order: { deliveryPaise: number; deliveryGstPaise: number; deliveryLabel: string | null }): ShopInvoiceItem[] {
  if (order.deliveryPaise <= 0) return [];
  const taxablePaise = order.deliveryPaise - order.deliveryGstPaise;
  return [
    {
      productName: order.deliveryLabel?.trim() || "Delivery",
      variantName: "",
      quantity: 1,
      unitPricePaise: order.deliveryPaise,
      lineTotalPaise: order.deliveryPaise,
      gstPercent: taxablePaise > 0 ? Math.round((order.deliveryGstPaise / taxablePaise) * 100) : 0,
      taxablePaise,
      gstPaise: order.deliveryGstPaise,
    },
  ];
}

/** POS invoices have no delivery address: show the walk-in phone and how the sale was paid instead. */
function posLines(order: { posPaymentMethod: string | null }, phone: string | null): string[] {
  const paidBy = order.posPaymentMethod ? POS_PAYMENT_LABEL[order.posPaymentMethod] : null;
  return [phone ? `Phone ${phone}` : "", "In-store purchase", paidBy ? `Paid by ${paidBy}` : ""].filter(Boolean);
}

export const shopInvoiceService = new ShopInvoiceService();
