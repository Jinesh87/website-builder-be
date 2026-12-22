import type { Prisma, ShopPosPaymentMethod } from "../../../generated/prisma/client.js";
import { invoiceDate, type SellerPart } from "../../shop/services/shop-invoice-seller.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { orderBuyer } from "../../shop/utils/shop-order-buyer.js";
import { renderShopInvoiceHtml } from "../../shop/utils/shop-invoice-layouts.js";
import { invoiceStatus, isOverdue } from "../utils/accounts-dues.js";
import { invoiceBuyerLines } from "../utils/invoice-buyer.js";
import { accountsInvoiceNotes } from "../utils/invoice-notes.js";
import { dayText } from "../utils/payment-methods.js";
import { invoicePayTo } from "./invoice-pay-to.js";

/** What an Accounts invoice needs to be printed: a saved one, or one being made or changed (the preview). */
export type PrintableInvoice = {
  invoiceNumber: string;
  createdAt: Date;
  paidAt: Date | null;
  status: string;
  totalPaise: number;
  accountsPaidPaise: number;
  accountsPayments: { amountPaise: number; method: ShopPosPaymentMethod; reference: string | null; paidOn: Date }[];
  accountsDueOn: Date | null;
  accountsTerms: string | null;
  invoiceNote: string | null;
  posCustomer: Prisma.JsonValue | null;
  currency: string;
  discountPaise: number | null;
  items: {
    productName: string;
    variantName: string;
    quantity: number;
    unit: string | null;
    unitPricePaise: number;
    lineTotalPaise: number;
    gstPercent: number | null;
    taxablePaise: number | null;
    gstPaise: number | null;
  }[];
};

/**
 * The printed Accounts invoice. The print, the PDF, the email and the preview all come from here, so the preview
 * is what the customer gets. `statusLabel` replaces the usual Paid / Unpaid / Overdue (the preview says Preview).
 */
export async function accountsInvoiceHtml(websiteId: string, seller: SellerPart, invoice: PrintableInvoice, statusLabel?: string): Promise<string> {
  const dueOn = invoice.accountsDueOn ? dayText(invoice.accountsDueOn) : null;
  const cancelled = invoice.status === "CANCELLED";
  const status =
    statusLabel ??
    (isOverdue({ ...invoice, dueOn }, shopToday())
      ? "Overdue"
      : { cancelled: "Cancelled", paid: "Paid", partial: "Partly paid", unpaid: "Unpaid" }[invoiceStatus(invoice)]);
  const buyer = orderBuyer({ customer: null, posCustomer: invoice.posCustomer });
  return renderShopInvoiceHtml({
    ...seller,
    invoiceNumber: invoice.invoiceNumber,
    orderDate: invoiceDate(invoice.createdAt) || "",
    paidAt: invoiceDate(invoice.paidAt),
    statusLabel: status,
    refundLabel: null,
    customerName: buyer.fullName || "Customer",
    customerEmail: buyer.email ?? "",
    shippingLines: invoiceBuyerLines(invoice.posCustomer),
    items: invoice.items.map((item) => ({
      productName: item.productName,
      // One-size items have no variant worth printing.
      variantName: item.variantName === "Standard" ? "" : item.variantName,
      quantity: item.quantity,
      unit: item.unit,
      unitPricePaise: item.unitPricePaise,
      lineTotalPaise: item.lineTotalPaise,
      gstPercent: item.gstPercent ?? 0,
      taxablePaise: item.taxablePaise ?? item.lineTotalPaise,
      gstPaise: item.gstPaise ?? 0,
    })),
    totalPaise: invoice.totalPaise,
    currency: invoice.currency,
    notes: accountsInvoiceNotes(invoice),
    discountPaise: invoice.discountPaise ?? 0,
    dueDate: cancelled ? null : invoiceDate(invoice.accountsDueOn),
    terms: invoice.accountsTerms,
    payTo: await invoicePayTo(websiteId, invoice, seller.companyName),
  });
}
