import type { LineAmounts } from "../../shop/utils/invoice-list-line.js";
import type { PaymentDetails } from "../utils/payment-details.js";
import type { PaymentView } from "./accounts-books.types.js";

export type AccountsBusiness = {
  businessName: string | null;
  gstin: string | null;
  address: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
};

export type AccountsSettingsView = {
  invoicePrefix: string;
  nextInvoiceNumber: number;
  /** How the next invoice will be numbered, e.g. INV-A0001. */
  nextInvoiceLabel: string;
  lowStockAt: number;
  /** Days a new invoice gives to pay; 0 is due on receipt. */
  paymentTermsDays: number;
  /** Terms a new invoice or quotation starts with. */
  invoiceTerms: string | null;
  quotationTerms: string | null;
  /** How customers can pay, printed on invoices with money due. */
  payment: PaymentDetails;
  business: AccountsBusiness;
  /** GST a new item starts with (the shop's default). */
  defaultGstPercent: number;
  defaultPriceIncludesGst: boolean;
  /** The website's shop is on, so items can be shown there. */
  shopOn: boolean;
};

export type AccountsSettingsInput = {
  invoicePrefix?: string;
  nextInvoiceNumber?: number;
  lowStockAt?: number;
  paymentTermsDays?: number;
  invoiceTerms?: string | null;
  quotationTerms?: string | null;
  payment?: Partial<Record<keyof PaymentDetails, string | null>>;
};

export type ItemType = "product" | "service";

export type AccountsItemVariant = {
  id: string;
  name: string;
  sku: string | null;
  barcode: string | null;
  pricePaise: number;
  /** What the customer pays per unit, GST included. */
  payablePaise: number;
  costPaise: number | null;
  quantity: number;
};

export type AccountsItem = {
  id: string;
  type: ItemType;
  name: string;
  description: string | null;
  /** What it is counted in on bills: pcs, kg, hour…; null = none. */
  unit: string | null;
  gstPercent: number;
  priceIncludesGst: boolean;
  /** Shown in the website's shop. */
  listed: boolean;
  variants: AccountsItemVariant[];
};

export type AccountsItemPage = { items: AccountsItem[]; page: number; pageSize: number; total: number };

export type ItemVariantInput = {
  pricePaise: number;
  costPaise?: number | null;
  sku?: string | null;
  barcode?: string | null;
};

type ItemBase = {
  name: string;
  description?: string | null;
  unit?: string | null;
  gstPercent: number;
  priceIncludesGst: boolean;
  listed?: boolean;
};

export type ItemCreateInput = ItemBase & ItemVariantInput & { type: ItemType; openingStock?: number };
export type ItemUpdateInput = ItemBase & { variants: (ItemVariantInput & { id: string })[] };

export type InvoicePaymentMethod = "cash" | "upi" | "card" | "bank";
export type InvoiceStatus = "paid" | "partial" | "unpaid" | "cancelled";
/** What the list can be narrowed to; "unpaid" also finds partly paid ones. */
export type InvoiceFilter = "paid" | "unpaid" | "overdue" | "cancelled";

export type InvoiceBuyer = {
  name: string;
  phone: string | null;
  email: string | null;
  gstin: string | null;
  address: string | null;
};

/** A line of an invoice or quotation: an item from the list, at its own price or one agreed with the customer. */
/** `unit` left out: the item's own unit. */
export type ListedLineInput = { variantId: string; quantity: number; unit?: string | null; pricePaise?: number | null };
/** A line typed on the bill (labour, a one-off charge): not in the item list, no stock. */
export type TypedLineInput = {
  description: string;
  detail?: string | null;
  quantity: number;
  unit?: string | null;
  pricePaise: number;
  gstPercent: number;
  priceIncludesGst: boolean;
};
export type SaleItemInput = ListedLineInput | TypedLineInput;

/** Money handed over with a new bill. Left without an amount, it is the whole total. */
export type InvoicePaymentInput = { method: InvoicePaymentMethod; reference?: string | null; amountPaise?: number | null };

export type InvoiceCreateInput = {
  /** The saved customer it is for. */
  customerId?: string | null;
  /** Without `customerId`: also keeps these details in the customer list. */
  saveCustomer?: boolean;
  customer: { name: string; phone?: string | null; email?: string | null; gstin?: string | null; address?: string | null };
  items: SaleItemInput[];
  discount?: { type: "amount" | "percent"; value: number } | null;
  note?: string | null;
  /** Left out when the customer pays later. */
  payment?: InvoicePaymentInput | null;
  /** YYYY-MM-DD. Left out: the usual payment terms from the settings (on an edit: unchanged). */
  dueOn?: string | null;
  /** Printed at the bottom. Left out: the usual terms from the settings (on an edit: unchanged). */
  terms?: string | null;
};

/** Changes to an invoice in force. Payments are recorded on their own, so they aren't part of it. */
export type InvoiceUpdateInput = Omit<InvoiceCreateInput, "payment">;

export type InvoiceRow = {
  id: string;
  number: string;
  status: InvoiceStatus;
  customer: InvoiceBuyer;
  totalPaise: number;
  /** Still to be paid. Negative on a cancelled invoice whose money hasn't been given back. */
  duePaise: number;
  createdAt: string;
  /** The day payment is due, YYYY-MM-DD; null on invoices made before due dates. */
  dueOn: string | null;
  /** Something is still due after that day. */
  overdue: boolean;
};

export type InvoiceDetail = InvoiceRow & {
  items: {
    id: string;
    productName: string;
    variantName: string;
    quantity: number;
    unit: string | null;
    gstPercent: number;
    taxablePaise: number;
    gstPaise: number;
    /** After this line's share of the discount: what is really charged. */
    totalPaise: number;
    /** The line at its own price, before the discount, as it is shown. */
    beforeDiscount: LineAmounts;
    /** The price per unit as it was typed, before the discount; with GST or before it, as `priceIncludesGst` says. */
    pricePaise: number;
    priceIncludesGst: boolean;
    /** Not from the item list: typed on the invoice, or its item has been deleted since. */
    typed: boolean;
    /** The item it is in the list now, for editing; null for typed lines. */
    current: { item: AccountsItem; variantId: string } | null;
  }[];
  /** All lines before the discount. */
  subtotalPaise: number;
  discountPaise: number;
  /** The discount as it was given, for editing. */
  discount: { type: "amount" | "percent"; value: number } | null;
  taxablePaise: number;
  gstPaise: number;
  customerId: string | null;
  payments: PaymentView[];
  /** The quotation it was made from. */
  quotation: { id: string; number: string } | null;
  note: string | null;
  terms: string | null;
  cancelReason: string | null;
  createdBy: string | null;
  /** Earlier versions, kept each time the invoice was edited; oldest first. */
  versions: InvoiceVersionRow[];
};

export type InvoiceVersionRow = { version: number; totalPaise: number; replacedAt: string; replacedBy: string | null };

/** An earlier version of an invoice, read-only. */
export type InvoiceSnapshot = Omit<InvoiceDetail, "payments" | "versions" | "items"> & {
  items: Omit<InvoiceDetail["items"][number], "current">[];
};

export type InvoicePage = {
  invoices: InvoiceRow[];
  page: number;
  pageSize: number;
  total: number;
  /** All unpaid invoices of the website, whatever the filter. */
  unpaid: { count: number; duePaise: number };
};

export type PurchaseCreateInput = {
  supplierId?: string | null;
  /** Without `supplierId`: also keeps these details in the supplier list. */
  saveSupplier?: boolean;
  payment?: InvoicePaymentInput | null;
  supplierName: string;
  supplierPhone?: string | null;
  supplierGstin?: string | null;
  billNumber?: string | null;
  /** YYYY-MM-DD */
  purchasedOn: string;
  note?: string | null;
  items: { variantId: string; quantity: number; unitCostPaise: number; gstPercent: number }[];
  /** Also saves each cost as the item's cost price. */
  updateCosts: boolean;
};

/** "unknown": saved before payments were recorded. "refund": more was paid than kept. */
export type PurchaseStatus = "unknown" | "paid" | "partial" | "unpaid" | "refund";

export type PurchaseRow = {
  id: string;
  number: string;
  supplierName: string;
  billNumber: string | null;
  purchasedOn: string;
  units: number;
  totalPaise: number;
  returnedPaise: number;
  status: PurchaseStatus;
  /** Still to be paid. Negative when the supplier owes money back. */
  duePaise: number;
};

export type PurchaseDetail = PurchaseRow & {
  supplierId: string | null;
  payments: PaymentView[];
  supplierPhone: string | null;
  supplierGstin: string | null;
  note: string | null;
  taxablePaise: number;
  gstPaise: number;
  createdBy: string | null;
  createdAt: string;
  items: {
    id: string;
    productName: string;
    variantName: string;
    quantity: number;
    returnedQuantity: number;
    unitCostPaise: number;
    gstPercent: number;
    totalPaise: number;
  }[];
};

export type PurchasePage = { purchases: PurchaseRow[]; page: number; pageSize: number; total: number };

export type PurchaseReturnInput = { items: { itemId: string; quantity: number }[]; note?: string | null };
