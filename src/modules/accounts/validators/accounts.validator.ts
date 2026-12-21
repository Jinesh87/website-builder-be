import Joi from "joi";

const MAX_PRICE_PAISE = 1_000_000_000;
const MAX_LINES = 100;

const optionalText = (max: number) => Joi.string().trim().max(max).allow("", null).optional();
const id = Joi.string().guid().required();
const page = Joi.number().integer().min(1).default(1);
const search = Joi.string().trim().max(120).allow("").optional();
const quantity = Joi.number().integer().min(1).max(100_000).required().messages({
  "number.min": "Enter a quantity of 1 or more",
  "number.max": "That quantity is too high",
  "number.base": "Enter a quantity",
});
const money = Joi.number().integer().min(0).max(MAX_PRICE_PAISE).messages({
  "number.max": "That price is too high",
  "number.base": "Enter a price",
});
const gstPercent = Joi.number().integer().min(0).max(100).required();
const gstin = Joi.string()
  .trim()
  .uppercase()
  .pattern(/^[0-9]{2}[A-Z0-9]{13}$/)
  .allow("", null)
  .optional()
  .messages({ "string.pattern.base": "A GSTIN has 15 letters and numbers, starting with 2 digits" });
const phone = Joi.string()
  .trim()
  .pattern(/^\+?[0-9 ()-]{7,20}$/)
  .allow("", null)
  .optional()
  .messages({ "string.pattern.base": "Enter a valid phone number" });

export const accountsSiteParamsSchema = Joi.object({ id });
export const accountsRecordParamsSchema = Joi.object({ id, recordId: id });

export const accountsSettingsSchema = Joi.object({
  // With up to 7 digits after it this stays within the 16 characters GST allows.
  invoicePrefix: Joi.string()
    .trim()
    .max(9)
    .pattern(/^[A-Za-z0-9/-]+$/)
    .messages({ "string.pattern.base": "Use letters, numbers, - and / only", "string.empty": "Enter a prefix" }),
  nextInvoiceNumber: Joi.number().integer().min(1).max(9_999_999),
  lowStockAt: Joi.number().integer().min(0).max(100_000),
}).min(1);

export const itemsQuerySchema = Joi.object({ search, page, type: Joi.string().valid("product", "service").optional() });

const itemBase = {
  name: Joi.string().trim().min(1).max(160).required().messages({ "string.empty": "Enter a name" }),
  description: optionalText(2000),
  gstPercent,
  priceIncludesGst: Joi.boolean().required(),
  listed: Joi.boolean().optional(),
};
const itemVariant = {
  pricePaise: money.required(),
  costPaise: money.allow(null).optional(),
  sku: optionalText(64),
  barcode: optionalText(64),
};

export const itemCreateSchema = Joi.object({
  type: Joi.string().valid("product", "service").required(),
  ...itemBase,
  ...itemVariant,
  openingStock: Joi.number().integer().min(0).max(1_000_000).optional(),
});

export const itemUpdateSchema = Joi.object({
  ...itemBase,
  variants: Joi.array().items(Joi.object({ id, ...itemVariant })).min(1).max(500).unique("id").required(),
});

export const invoicesQuerySchema = Joi.object({
  search,
  page,
  status: Joi.string().valid("paid", "unpaid", "cancelled").optional(),
});

const payment = Joi.object({
  method: Joi.string().valid("cash", "upi", "card", "bank").required(),
  reference: optionalText(100),
});

export const invoiceCreateSchema = Joi.object({
  customer: Joi.object({
    name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Enter the customer's name" }),
    phone,
    email: Joi.string().trim().lowercase().email().max(255).allow("", null).optional(),
    gstin,
    address: optionalText(500),
  }).required(),
  items: Joi.array()
    .items(Joi.object({ variantId: id, quantity, pricePaise: money.allow(null).optional() }))
    .min(1)
    .max(MAX_LINES)
    .unique("variantId")
    .required()
    .messages({ "array.min": "Add at least one item", "array.unique": "The same item is listed twice" }),
  discount: Joi.object({
    type: Joi.string().valid("amount", "percent").required(),
    value: Joi.number().min(0).required().when("type", { is: "percent", then: Joi.number().max(100) }),
  })
    .allow(null)
    .optional(),
  note: optionalText(500),
  payment: payment.allow(null).optional(),
});

export const invoicePaymentSchema = Joi.object({ payment: payment.allow(null).required() });
export const invoiceCancelSchema = Joi.object({ reason: optionalText(300) });
export const invoiceEmailSchema = Joi.object({ to: Joi.string().trim().lowercase().email().max(255).allow("", null).optional() });

export const purchasesQuerySchema = Joi.object({ search, page });

export const purchaseCreateSchema = Joi.object({
  supplierName: Joi.string().trim().min(1).max(160).required().messages({ "string.empty": "Enter the supplier's name" }),
  supplierPhone: phone,
  supplierGstin: gstin,
  billNumber: optionalText(60),
  purchasedOn: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value: string, helpers) => {
      const date = new Date(`${value}T00:00:00Z`);
      return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? helpers.error("string.pattern.base") : value;
    })
    .required()
    .messages({ "string.pattern.base": "Choose the purchase date" }),
  note: optionalText(500),
  items: Joi.array()
    .items(Joi.object({ variantId: id, quantity, unitCostPaise: money.required(), gstPercent }))
    .min(1)
    .max(MAX_LINES)
    .unique("variantId")
    .required()
    .messages({ "array.min": "Add at least one item", "array.unique": "The same item is listed twice" }),
  updateCosts: Joi.boolean().required(),
});

export const purchaseReturnSchema = Joi.object({
  items: Joi.array().items(Joi.object({ itemId: id, quantity })).min(1).max(MAX_LINES).unique("itemId").required(),
  note: optionalText(200),
});
