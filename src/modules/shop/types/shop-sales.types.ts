import type { PosPaymentMethodLabel } from "./shop-pos.types.js";

/** Totals for one channel (or both) over a report's days. */
export type SalesChannelTotals = {
  /** Paid orders that still stand (not cancelled, returned or failed). */
  ordersCount: number;
  revenuePaise: number;
  discountPaise: number;
  /** Delivery charges collected, inside revenuePaise (GST included). */
  deliveryPaise: number;
  averagePaise: number;
  itemsSold: number;
  /** Goods revenue without GST, after discounts. Delivery charges are not included. */
  netSalesPaise: number;
  /** Base price × quantity of the items sold that have a base price. */
  costPaise: number;
  /** Net sales minus cost, over the items that have a base price. */
  profitPaise: number;
  /** Units sold whose product has no base price, so they are left out of cost and profit. */
  uncostedItems: number;
  /** Paid orders later cancelled. */
  cancelledCount: number;
  returnedCount: number;
  returnedPaise: number;
};

/** Online store and POS sales together for the IST days `from` through `to`. */
export type SalesSummary = {
  from: string;
  to: string;
  total: SalesChannelTotals;
  online: SalesChannelTotals;
  pos: SalesChannelTotals;
  /** Paid invoices made in the Accounts module. */
  accounts: SalesChannelTotals;
  /** Online orders by where they are in fulfilment. */
  fulfilment: { toFulfil: number; shipped: number; delivered: number };
  /** Revenue by how it was paid; online orders are all paid through Razorpay checkout. */
  byPayment: Record<"online" | "accounts" | PosPaymentMethodLabel, { count: number; totalPaise: number }>;
  /** Refunds Razorpay has processed for orders in this period. */
  refunds: { count: number; totalPaise: number };
};

export type SalesReportOrder = {
  /** Order number (#1001) or an invoice's own number (INV-A0001). */
  number: string;
  date: string;
  channel: string;
  status: string;
  payment: string;
  customer: string;
  email: string | null;
  phone: string | null;
  items: number;
  coupon: string | null;
  discountPaise: number;
  deliveryPaise: number;
  totalPaise: number;
  refund: string;
};

/** Everything a sales download shows, whatever its format. */
export type SalesReport = {
  websiteName: string;
  from: string;
  to: string;
  figures: { label: string; money: boolean; online: number; pos: number; accounts: number; total: number }[];
  /** False when the period has no Accounts invoices, so the report leaves that column out. */
  hasAccounts: boolean;
  payments: { label: string; count: number; totalPaise: number }[];
  refunds: { count: number; totalPaise: number };
  fulfilment: { toFulfil: number; shipped: number; delivered: number };
  orders: SalesReportOrder[];
  /** True when the period had more orders than the download lists. */
  truncated: boolean;
};
