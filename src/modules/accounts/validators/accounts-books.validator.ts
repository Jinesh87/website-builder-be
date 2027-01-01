import Joi from "joi";
import { EXPENSE_CATEGORIES } from "../utils/expense-categories.js";
import { parseReportParts, REPORT_PARTS } from "../utils/report-parts.js";
import { amount, customerDetails, day, discount, email, gstin, id, method, optionalText, page, payment, phone, saleItems, search } from "./accounts-fields.js";

const kind = Joi.string().valid("customers", "suppliers").required();
const category = Joi.string().valid(...Object.keys(EXPENSE_CATEGORIES));

export const partyKindParamsSchema = Joi.object({ id, kind });
export const partyParamsSchema = Joi.object({ id, kind, recordId: id });
export const websiteCustomerParamsSchema = Joi.object({ id, shopCustomerId: id });
export const billPaymentsParamsSchema = Joi.object({ id, bill: Joi.string().valid("invoices", "purchases").required(), recordId: id });
export const billPaymentParamsSchema = billPaymentsParamsSchema.keys({ paymentId: id });

export const partiesQuerySchema = Joi.object({ search, page });

export const partySchema = Joi.object({
  name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Enter a name" }),
  phone,
  email,
  gstin,
  address: optionalText(500),
  note: optionalText(500),
});

/** In the body, not the address: these are personal details. */
export const lookalikesSchema = Joi.object({
  // Compared as typed so far, so nothing here has to be complete.
  phone: optionalText(32),
  email: optionalText(255),
  gstin: optionalText(20),
});

export const mergeSchema = Joi.object({ partyId: Joi.string().guid(), shopCustomerId: Joi.string().guid() }).xor("partyId", "shopCustomerId");

export const paymentSchema = Joi.object({
  amountPaise: amount.required(),
  method,
  reference: optionalText(100),
  paidOn: day.required(),
  refund: Joi.boolean().optional(),
});

export const quotationsQuerySchema = Joi.object({
  search,
  page,
  status: Joi.string().valid("draft", "sent", "expired", "accepted", "declined", "invoiced").optional(),
});

export const quotationSchema = Joi.object({
  customerId: id.optional().allow(null),
  saveCustomer: Joi.boolean().optional(),
  customer: customerDetails,
  items: saleItems,
  discount,
  validUntil: day.allow(null).optional(),
  note: optionalText(500),
  terms: optionalText(2000),
  leadId: id.optional().allow(null),
});

export const quotationStatusSchema = Joi.object({
  action: Joi.string().valid("sent", "accepted", "declined", "reopen").required(),
  reason: optionalText(300),
});
export const quotationVersionParamsSchema = Joi.object({ id, recordId: id, revision: Joi.number().integer().min(0).max(999).required() });
export const quotationInvoiceSchema = Joi.object({ payment: payment.allow(null).optional() });
export const quotationEmailSchema = Joi.object({ to: email });

const range = { from: day.optional(), to: day.optional() };
export const expensesQuerySchema = Joi.object({ search, page, category: category.optional(), ...range });
export const expenseSchema = Joi.object({
  category: category.required(),
  amountPaise: amount.required(),
  gstPaise: Joi.number().integer().min(0).max(2_000_000_000).optional(),
  spentOn: day.required(),
  method,
  paidTo: optionalText(160),
  reference: optionalText(100),
  note: optionalText(500),
});

export const reportQuerySchema = Joi.object(range);
/** `parts` is a comma list such as "sales,gst"; left out, the file has every part. */
export const reportFileQuerySchema = Joi.object({
  ...range,
  parts: Joi.string()
    .max(200)
    .custom((text: string, helpers) => parseReportParts(text) ?? helpers.error("any.invalid"))
    .messages({ "any.invalid": `Choose what to download: ${REPORT_PARTS.join(", ")}` })
    .optional(),
});
export const reportFileParamsSchema = Joi.object({ id, format: Joi.string().valid("csv", "pdf").required() });
