import Joi from "joi";

import { customerDetails, day, discount, gstin, gstPercent, id, MAX_LINES, money, optionalText, page, payment, phone, quantity, saleItems, search, unit } from "./accounts-fields.js";

export const accountsSiteParamsSchema = Joi.object({ id });
export const accountsRecordParamsSchema = Joi.object({ id, recordId: id });
export const invoiceVersionParamsSchema = Joi.object({ id, recordId: id, version: Joi.number().integer().min(1).max(9999).required() });

export const accountsSettingsSchema = Joi.object({
  // With up to 7 digits after it this stays within the 16 characters GST allows.
  invoicePrefix: Joi.string()
    .trim()
    .max(9)
    .pattern(/^[A-Za-z0-9/-]+$/)
    .messages({ "string.pattern.base": "Use letters, numbers, - and / only", "string.empty": "Enter a prefix" }),
  nextInvoiceNumber: Joi.number().integer().min(1).max(9_999_999),
  lowStockAt: Joi.number().integer().min(0).max(100_000),
  paymentTermsDays: Joi.number().integer().min(0).max(365),
  invoiceTerms: optionalText(2000),
  quotationTerms: optionalText(2000),
  payment: Joi.object({
    accountName: optionalText(120),
    bankName: optionalText(120),
    accountNumber: Joi.string()
      .trim()
      .pattern(/^\d{6,20}$/)
      .allow("", null)
      .optional()
      .messages({ "string.pattern.base": "Use 6 to 20 digits, without spaces" }),
    ifsc: Joi.string()
      .trim()
      .uppercase()
      .pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/)
      .allow("", null)
      .optional()
      .messages({ "string.pattern.base": "An IFSC has 11 characters, like SBIN0001234" }),
    branch: optionalText(120),
    upiId: Joi.string()
      .trim()
      .max(100)
      .pattern(/^[A-Za-z0-9._-]{2,}@[A-Za-z][A-Za-z0-9]{1,63}$/)
      .allow("", null)
      .optional()
      .messages({ "string.pattern.base": "A UPI ID looks like name@bank" }),
  }),
}).min(1);

export const itemsQuerySchema = Joi.object({ search, page, type: Joi.string().valid("product", "service").optional() });

const itemBase = {
  name: Joi.string().trim().min(1).max(160).required().messages({ "string.empty": "Enter a name" }),
  description: optionalText(2000),
  unit,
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
  status: Joi.string().valid("paid", "unpaid", "overdue", "cancelled").optional(),
});

export const invoiceCreateSchema = Joi.object({
  customerId: id.optional().allow(null),
  saveCustomer: Joi.boolean().optional(),
  customer: customerDetails,
  items: saleItems,
  discount,
  note: optionalText(500),
  payment: payment.allow(null).optional(),
  dueOn: day.allow(null).optional(),
  terms: optionalText(2000),
});

/** The same fields as a new invoice, but payments are recorded on their own. */
export const invoiceUpdateSchema = invoiceCreateSchema.fork(["payment"], (field) => field.forbidden());

export const invoiceCancelSchema = Joi.object({ reason: optionalText(300) });
export const invoiceEmailSchema = Joi.object({ to: Joi.string().trim().lowercase().email().max(255).allow("", null).optional() });

export const purchasesQuerySchema = Joi.object({ search, page });

export const purchaseCreateSchema = Joi.object({
  supplierId: id.optional().allow(null),
  saveSupplier: Joi.boolean().optional(),
  payment: payment.allow(null).optional(),
  supplierName: Joi.string().trim().min(1).max(160).required().messages({ "string.empty": "Enter the supplier's name" }),
  supplierPhone: phone,
  supplierGstin: gstin,
  billNumber: optionalText(60),
  purchasedOn: day.required(),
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
