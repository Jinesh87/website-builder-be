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
  business: AccountsBusiness;
  /** GST a new item starts with (the shop's default). */
  defaultGstPercent: number;
  defaultPriceIncludesGst: boolean;
  /** The website's shop is on, so items can be shown there. */
  shopOn: boolean;
};

export type AccountsSettingsInput = { invoicePrefix?: string; nextInvoiceNumber?: number; lowStockAt?: number };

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
  gstPercent: number;
  priceIncludesGst: boolean;
  listed?: boolean;
};

export type ItemCreateInput = ItemBase & ItemVariantInput & { type: ItemType; openingStock?: number };
export type ItemUpdateInput = ItemBase & { variants: (ItemVariantInput & { id: string })[] };

export type InvoicePaymentMethod = "cash" | "upi" | "card" | "bank";
export type InvoiceStatus = "paid" | "unpaid" | "cancelled";

export type InvoiceBuyer = {
  name: string;
  phone: string | null;
  email: string | null;
  gstin: string | null;
  address: string | null;
};

export type InvoicePaymentInput = { method: InvoicePaymentMethod; reference?: string | null };

export type InvoiceCreateInput = {
  customer: { name: string; phone?: string | null; email?: string | null; gstin?: string | null; address?: string | null };
  items: { variantId: string; quantity: number; pricePaise?: number | null }[];
  discount?: { type: "amount" | "percent"; value: number } | null;
  note?: string | null;
  /** Left out when the customer pays later. */
  payment?: InvoicePaymentInput | null;
};

export type InvoiceRow = {
  id: string;
  number: string;
  status: InvoiceStatus;
  customer: InvoiceBuyer;
  totalPaise: number;
  createdAt: string;
  paidAt: string | null;
  paymentMethod: InvoicePaymentMethod | null;
};

export type InvoiceDetail = InvoiceRow & {
  items: {
    id: string;
    productName: string;
    variantName: string;
    quantity: number;
    gstPercent: number;
    taxablePaise: number;
    gstPaise: number;
    totalPaise: number;
  }[];
  discountPaise: number;
  taxablePaise: number;
  gstPaise: number;
  paymentReference: string | null;
  note: string | null;
  cancelReason: string | null;
  createdBy: string | null;
};

export type InvoicePage = {
  invoices: InvoiceRow[];
  page: number;
  pageSize: number;
  total: number;
  /** All unpaid invoices of the website, whatever the filter. */
  unpaid: { count: number; totalPaise: number };
};

export type PurchaseCreateInput = {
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

export type PurchaseRow = {
  id: string;
  number: string;
  supplierName: string;
  billNumber: string | null;
  purchasedOn: string;
  units: number;
  totalPaise: number;
  returnedPaise: number;
};

export type PurchaseDetail = PurchaseRow & {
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
