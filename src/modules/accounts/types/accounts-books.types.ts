import type { LineAmounts } from "../../shop/utils/invoice-list-line.js";
import type { AccountsItem, InvoiceCreateInput, InvoicePaymentInput, InvoicePaymentMethod } from "./accounts.types.js";

export type PartyKind = "customer" | "supplier";

/** A row of the customer or supplier list. Website shoppers not used in Accounts yet have no `partyId`. */
export type PartyRow = {
  partyId: string | null;
  shopCustomerId: string | null;
  name: string;
  phone: string | null;
  email: string | null;
  gstin: string | null;
  /** They have an account on the website. */
  onWebsite: boolean;
  /** Customers: what they owe. Suppliers: what is owed to them. */
  duePaise: number;
};

export type PartyPage = { parties: PartyRow[]; page: number; pageSize: number; total: number };

export type PartyInput = {
  name: string;
  phone?: string | null;
  email?: string | null;
  gstin?: string | null;
  address?: string | null;
  note?: string | null;
};

export type Party = {
  id: string;
  kind: PartyKind;
  name: string;
  phone: string | null;
  email: string | null;
  gstin: string | null;
  address: string | null;
  note: string | null;
  onWebsite: boolean;
};

export type PartyRecord = {
  kind: "invoice" | "website-order" | "quotation" | "purchase";
  id: string;
  number: string;
  date: string;
  status: string;
  totalPaise: number;
  /** Null where nothing is owed through Accounts (website orders, quotations). */
  duePaise: number | null;
};

export type PartyDetail = Party & {
  totals: {
    /** Invoices or purchases in force, less goods returned. */
    billedPaise: number;
    websitePaise: number;
    duePaise: number;
    /** Money to give back to a customer, or to get back from a supplier. */
    refundPaise: number;
  };
  records: PartyRecord[];
  /** Others in the list with the same phone, email or GSTIN: perhaps the same person. */
  lookalikes: PartyRow[];
};

/** Who `mergeWith` points at: someone in the list, or a website shopper not used in Accounts yet. */
export type PartyRef = { partyId?: string; shopCustomerId?: string };

export type PaymentTarget = { kind: "invoice" | "purchase"; id: string };

export type PaymentInput = {
  amountPaise: number;
  method: InvoicePaymentMethod;
  reference?: string | null;
  /** YYYY-MM-DD */
  paidOn: string;
  /** Money going back: to the customer of a cancelled invoice, or from a supplier. */
  refund?: boolean;
};

export type PaymentView = {
  id: string;
  /** Negative when the money went back. */
  amountPaise: number;
  method: InvoicePaymentMethod;
  reference: string | null;
  paidOn: string;
  createdBy: string | null;
};

/** "expired": sent, and past its last valid day. It can still be accepted or invoiced. */
export type QuotationStatus = "draft" | "sent" | "expired" | "accepted" | "declined" | "invoiced";

/** What can be done to a quotation's status: send it, record the customer's answer, or take that answer back. */
export type QuotationAction = "sent" | "accepted" | "declined" | "reopen";

export type QuotationInput = Pick<InvoiceCreateInput, "customerId" | "saveCustomer" | "customer" | "items" | "discount" | "note" | "terms"> & {
  /** YYYY-MM-DD */
  validUntil?: string | null;
  /** New quotations only: the CRM lead it is for. */
  leadId?: string | null;
};

export type QuotationRow = {
  id: string;
  number: string;
  status: QuotationStatus;
  customer: { name: string; phone: string | null; email: string | null; gstin: string | null; address: string | null };
  totalPaise: number;
  createdAt: string;
  validUntil: string | null;
  /** 0 for the first version. `number` includes it from 1 on: QUO-0001-R1. */
  revision: number;
  /** When this version was last sent, and when the customer said yes or no. */
  sentAt: string | null;
  decidedAt: string | null;
};

export type QuotationDetail = QuotationRow & {
  customerId: string | null;
  /** The CRM lead it was made for. */
  lead: { id: string; referenceId: string } | null;
  items: {
    id: string;
    productName: string;
    variantName: string;
    quantity: number;
    unit: string | null;
    pricePaise: number;
    gstPercent: number;
    taxablePaise: number;
    gstPaise: number;
    /** After this line's share of the discount: what is really charged. */
    totalPaise: number;
    /** Price of one unit, GST included, before the discount. */
    unitPricePaise: number;
    /** The line at its own price, before the discount, as it is shown. */
    beforeDiscount: LineAmounts;
    /** Typed on the quotation rather than picked from the items: `productName` is its description, `variantName` its detail. */
    typed: boolean;
    /** Typed lines: whether `pricePaise` includes GST. */
    priceIncludesGst: boolean;
    /** The item as it is now, for editing the quotation. Null once deleted. */
    current: { item: AccountsItem; variantId: string } | null;
  }[];
  discount: { type: "amount" | "percent"; value: number } | null;
  /** All lines before the discount. */
  subtotalPaise: number;
  discountPaise: number;
  taxablePaise: number;
  gstPaise: number;
  note: string | null;
  terms: string | null;
  invoice: { id: string; number: string } | null;
  createdBy: string | null;
  declineReason: string | null;
  /** Earlier versions, oldest first. */
  versions: QuotationVersionRow[];
};

export type QuotationVersionRow = {
  revision: number;
  /** As printed: QUO-0001, QUO-0001-R1… */
  number: string;
  /** Its status when it was replaced. */
  status: QuotationStatus;
  totalPaise: number;
  replacedAt: string;
  replacedBy: string | null;
};

/** An earlier version, as it was. Read-only: its items aren't linked to the item list. */
export type QuotationSnapshot = Omit<QuotationDetail, "versions" | "items"> & {
  items: Omit<QuotationDetail["items"][number], "current">[];
};

export type QuotationPage = { quotations: QuotationRow[]; page: number; pageSize: number; total: number };
export type QuotationInvoiceInput = { payment?: InvoicePaymentInput | null };

export type ExpenseInput = {
  category: string;
  amountPaise: number;
  gstPaise?: number;
  spentOn: string;
  method: InvoicePaymentMethod;
  paidTo?: string | null;
  reference?: string | null;
  note?: string | null;
};

export type ExpenseRow = {
  id: string;
  category: string;
  amountPaise: number;
  gstPaise: number;
  spentOn: string;
  method: InvoicePaymentMethod;
  paidTo: string | null;
  reference: string | null;
  note: string | null;
  createdBy: string | null;
};

export type ExpensePage = {
  expenses: ExpenseRow[];
  page: number;
  pageSize: number;
  total: number;
  /** Of everything that matches, not only this page. */
  sumPaise: number;
};

export type ReportChannel = { count: number; salesPaise: number; gstPaise: number };

export type AccountsReport = {
  from: string;
  to: string;
  /** The website has a shop or once sold through it, so the website and POS lines are worth showing. */
  hasShop: boolean;
  /** Without GST. */
  sales: { website: ReportChannel; pos: ReportChannel; accounts: ReportChannel; total: ReportChannel };
  /** Accounts invoices in the period not fully paid yet, GST included. */
  unpaidInvoices: { count: number; duePaise: number };
  costPaise: number;
  uncostedUnits: number;
  expenses: { totalPaise: number; byCategory: { category: string; amountPaise: number }[] };
  profitPaise: number;
  purchases: { count: number; costPaise: number };
  gst: { collectedPaise: number; onPurchasesPaise: number; onExpensesPaise: number; balancePaise: number };
};

export type DueRow = {
  partyId: string | null;
  name: string;
  phone: string | null;
  bills: number;
  /** YYYY-MM-DD of the oldest bill not fully paid. */
  oldest: string;
  duePaise: number;
  /** The part of it past its due date (customers only). */
  overduePaise: number;
};

/** As of now, whatever period the report covers. */
export type AccountsDues = { customers: DueRow[]; suppliers: DueRow[]; customersPaise: number; suppliersPaise: number };
