import { invoiceDate, type SellerPart } from "../../shop/services/shop-invoice-seller.js";
import { renderShopInvoiceHtml } from "../../shop/utils/shop-invoice-layouts.js";
import { PAYMENT_CURRENCY } from "../../wallet/services/wallet.service.js";
import type { InvoiceBuyer } from "../types/accounts.types.js";
import { invoiceBuyerLines } from "../utils/invoice-buyer.js";

/** What a quotation needs to be printed: a saved one, an earlier version, or one being made (the preview). */
export type PrintableQuotation = {
  number: string;
  createdAt: Date;
  customer: InvoiceBuyer;
  items: {
    productName: string;
    variantName: string;
    quantity: number;
    unit: string | null;
    unitPricePaise: number;
    lineTotalPaise: number;
    gstPercent: number;
    taxablePaise: number;
    gstPaise: number;
  }[];
  totalPaise: number;
  discountPaise: number;
  note: string | null;
  terms: string | null;
};

/** The printed quotation, in the same design as the invoices. The print, the PDF, the email and the preview use it. */
export function quotationHtml(seller: SellerPart, quotation: PrintableQuotation, statusLabel: string): string {
  return renderShopInvoiceHtml({
    ...seller,
    documentName: "Quotation",
    invoiceNumber: quotation.number,
    orderDate: invoiceDate(quotation.createdAt) ?? "",
    paidAt: null,
    statusLabel,
    refundLabel: null,
    customerName: quotation.customer.name,
    customerEmail: quotation.customer.email ?? "",
    shippingLines: invoiceBuyerLines(quotation.customer),
    items: quotation.items.map((item) => ({ ...item, variantName: item.variantName === "Standard" ? "" : item.variantName })),
    totalPaise: quotation.totalPaise,
    currency: PAYMENT_CURRENCY,
    notes: ["This is a quotation, not a tax invoice.", quotation.note ?? ""],
    discountPaise: quotation.discountPaise,
    terms: quotation.terms,
  });
}
