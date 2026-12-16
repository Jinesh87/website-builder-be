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
