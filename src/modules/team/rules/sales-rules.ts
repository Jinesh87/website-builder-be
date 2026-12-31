import { allow, type GateRule } from "./rule.js";

/** Order statuses that don't give money back. Cancelling can refund the customer, so it needs more. */
const PLAIN_STATUSES = new Set(["pending", "paid", "processing", "shipped", "delivered"]);
const orderStatus: GateRule[] = allow("sales.orders", "PATCH /orders/:id").map((rule) => ({
  ...rule,
  needsFor: (body) => {
    const status = (body as { status?: unknown } | undefined)?.status;
    return typeof status === "string" && PLAIN_STATUSES.has(status) ? rule.needs : ["sales.refunds"];
  },
}));

/**
 * /api/websites/:id/shop. Not listed, so only for the owner: Razorpay and its logs, delivery charges,
 * shop settings, order emails, the invoice template and WhatsApp.
 */
export const SALES_RULES = [
  ...allow(
    "sales.view",
    "GET /home-products",
    "GET /categories",
    "GET /customers",
    "GET /customers/:id",
    "GET /orders",
    "GET /orders/:id",
    "GET /orders/:id/invoice",
    "GET /returns/summary",
    "GET /returns",
  ),
  // The website editor draws the shop's products and delivery charge.
  ...allow(["sales.view", "website.edit"], "GET /products"),
  ...allow("website.edit", "GET /delivery"),
  // Accounts shows the same stock.
  ...allow(["sales.view", "accounts.view"], "GET /slot-stock", "GET /inventory", "GET /inventory/log", "GET /inventory/returns/:id", "GET /inventory/stock-list.xlsx"),
  ...allow(["sales.products", "accounts.edit"], "PATCH /inventory/:id", "POST /inventory/stock-list/preview", "POST /inventory/stock-list"),
  ...allow(
    "sales.products",
    "PUT /home-products",
    "POST /categories",
    "PATCH /categories/:id",
    "PATCH /category-groups/visibility",
    "POST /products",
    "PATCH /products/:id",
    "PUT /products/:id/seo",
    "PUT /products/:id/slot-stock",
    "POST /products/import/preview",
    "POST /products/import",
    "GET /products/import/seo",
  ),
  ...allow("sales.delete", "DELETE /categories/:id", "DELETE /products/:id"),
  ...orderStatus,
  ...allow("sales.refunds", "POST /orders/:id/refund"),
  ...allow(
    "sales.pos",
    "GET /pos/catalog",
    "GET /pos/code/:code",
    "GET /pos/stock",
    "GET /pos/summary",
    "POST /pos/sales",
    "GET /pos/sales/:id/qr",
    "POST /pos/sales/:id/qr/cancel",
    "GET /pos/sales/:id/receipt",
    "POST /pos/sales/:id/email",
  ),
  ...allow("sales.reports", "GET /sales/summary", "GET /sales/export.csv", "GET /sales/export.pdf"),
  ...allow("sales.offers", "GET /coupons", "POST /coupons", "GET /coupons/:id/redemptions", "PATCH /coupons/:id"),
];

/** /api/websites/:id/offers. */
export const OFFERS_RULES = allow("sales.offers", "GET /", "POST /", "POST /preview", "PUT /:id", "PATCH /:id/paused", "DELETE /:id");
