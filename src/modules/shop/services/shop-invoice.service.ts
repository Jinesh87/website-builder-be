import { AppError } from "../../../common/errors/AppError.js";
import { env } from "../../../config/env.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { orderBuyer } from "../utils/shop-order-buyer.js";
import { openShopForAdmin } from "./shop-admin-access.js";
import {
  isShopInvoiceLayout,
  renderShopInvoiceHtml,
  type ShopInvoiceItem,
} from "../utils/shop-invoice-layouts.js";

function mediaUrl(id: string | null | undefined): string | null {
  return id ? `${env.API_PUBLIC_URL}/api/media/files/${id}` : null;
}

function formatDate(iso: Date | null | undefined): string | null {
  if (!iso) return null;
  return iso.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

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
    return this.render(websiteId, { id: orderId, websiteId });
  }

  private async render(websiteId: string, where: Prisma.ShopOrderWhereInput): Promise<RenderedInvoice> {
    const [order, website, design] = await Promise.all([
      prisma.shopOrder.findFirst({
        where,
        include: {
          items: { orderBy: { productName: "asc" } },
          customer: { select: { fullName: true, email: true } },
        },
      }),
      prisma.website.findUnique({
        where: { id: websiteId },
        select: {
          name: true,
          businessName: true,
          address: true,
          contactEmail: true,
          contactPhone: true,
          gstin: true,
          logoMediaId: true,
          shopEnabled: true,
          client: { select: { businessName: true, shopFeatureEnabled: true } },
        },
      }),
      prisma.shopInvoiceDesign.findUnique({ where: { websiteId } }),
    ]);

    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    if (!website.client.shopFeatureEnabled || !website.shopEnabled) {
      throw new AppError(403, "Shop isn't available.", "SHOP_OFF");
    }
    if (!order) throw new AppError(404, "Order not found.", "ORDER_NOT_FOUND");
    if (!order.paidAt) {
      throw new AppError(400, "Invoice is available after payment.", "INVOICE_UNAVAILABLE");
    }

    const companyName =
      website.businessName?.trim() ||
      website.client.businessName?.trim() ||
      website.name.trim() ||
      "Shop";
    const companyAddress = website.address?.trim() || "";
    const layout = design && isShopInvoiceLayout(design.layout) ? design.layout : "classic";
    const showLogo = design?.showLogo ?? true;
    const logoUrl = showLogo ? mediaUrl(design?.logoMediaId ?? website.logoMediaId) : null;
    const invoiceNumber = `INV-${order.number}`;
    const statusLabel =
      order.status === "RETURNED"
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
    const html = renderShopInvoiceHtml({
      layout,
      logoUrl,
      companyName,
      companyAddress: companyAddress || "—",
      companyEmail: website.contactEmail,
      companyPhone: website.contactPhone,
      companyGstin: website.gstin?.trim() || null,
      invoiceNumber,
      orderDate: formatDate(order.createdAt) || "",
      paidAt: formatDate(order.paidAt),
      statusLabel,
      refundLabel,
      customerName: buyer.fullName || "Customer",
      customerEmail: buyer.email ?? "",
      shippingLines: order.channel === "POS" ? posLines(order, buyer.phone) : addressLines(order.shippingAddress),
      items: [
        ...order.items.map((item) => ({
          productName: item.productName,
          variantName: item.variantName,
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
    });

    return { html, filename: `invoice-${order.number}.pdf` };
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
