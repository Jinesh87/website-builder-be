/** "price": Request a price / Enquire now. "stock": Notify me when it's back. */
export const PRODUCT_ASK_KINDS = ["price", "stock"] as const;
export type ProductAskKind = (typeof PRODUCT_ASK_KINDS)[number];

/** What a shopper sends from a product on the live site. */
export type ProductAskInput = {
  kind: ProductAskKind;
  productId: string;
  /** The option they chose (size, colour, …); the product's first one when absent. */
  variantId?: string;
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
};

/** One line of a quote basket: the product, its option (empty = left for the shop to advise), how much and how. */
export type QuoteRequestItem = {
  productId: string;
  variantId?: string;
  quantity: number;
  unit?: string;
  note?: string;
};

/** A quote basket sent from a website's "Request a quote" page (one enquiry for every product in it). */
export type QuoteRequestInput = {
  name: string;
  customerType?: string;
  company?: string;
  businessType?: string;
  mobile?: string;
  whatsapp?: string;
  email?: string;
  gst?: string;
  project?: string;
  date?: string;
  deliveryLocation?: string;
  notes?: string;
  /** Files follow the request (enquiry-files). */
  hasFiles?: boolean;
  items: QuoteRequestItem[];
};

/** Shop → Stock alerts: one product option people are waiting for. */
export type StockAlertGroupView = {
  productId: string;
  productName: string;
  variantName: string;
  /** Units on hand now; null when the option no longer exists (renamed or removed). */
  stock: number | null;
  waiting: number;
  sent: number;
  failed: number;
  lastSignupAt: string;
};

/** Shop → Stock alerts: one sign-up. */
export type StockAlertView = {
  id: string;
  email: string;
  productId: string;
  productName: string;
  variantName: string;
  status: "waiting" | "sent" | "failed";
  error: string | null;
  createdAt: string;
  sentAt: string | null;
};

export type StockAlertsOverview = {
  totals: { waiting: number; sent: number; failed: number };
  groups: StockAlertGroupView[];
  recent: StockAlertView[];
};

/** The wording of a back-in-stock email; HTML is built when sending. */
export type StockAlertTemplateFields = {
  subject: string;
  heading: string;
  message: string;
  buttonLabel: string;
  showButton: boolean;
};

/** A ready-made (preset: true, id = its key) or saved back-in-stock email template. */
export type StockAlertTemplateView = StockAlertTemplateFields & {
  id: string;
  name: string;
  preset: boolean;
};

/** Shop → Stock alerts → Alert email. */
export type StockAlertEmailSettings = {
  active: string;
  presets: StockAlertTemplateView[];
  templates: StockAlertTemplateView[];
};
