import Joi from "joi";
import { email, phone } from "../../auth/validators/auth.validator.js";

const id = Joi.string().guid();
const status = Joi.string().valid("OPEN", "IN_PROGRESS", "WAITING_ON_CUSTOMER", "RESOLVED", "CLOSED");
const priority = Joi.string().valid("LOW", "MEDIUM", "HIGH", "URGENT");
const body = Joi.string().trim().min(1).max(10_000);

export const ticketParamsSchema = Joi.object({ id: id.required() });
export const fileParamsSchema = Joi.object({ id: id.required(), fileId: id.required() });
export const websiteParamsSchema = Joi.object({ websiteId: id.required() });
export const categoryParamsSchema = Joi.object({ websiteId: id.required(), categoryId: id.required() });
export const savedReplyParamsSchema = Joi.object({ id: id.required() });

export const ticketListQuerySchema = Joi.object({
  status: Joi.alternatives(status, Joi.string().valid("ACTIVE")).optional(),
  priority: priority.optional(),
  websiteId: id.optional(),
  categoryId: id.optional(),
  assignee: Joi.alternatives(Joi.string().valid("me", "unassigned"), id).optional(),
  search: Joi.string().trim().max(120).allow("").optional(),
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(5).max(100).default(25),
});

/** Multipart form: fields arrive as text. */
export const staffMessageSchema = Joi.object({
  body: body.required(),
  internal: Joi.boolean().truthy("true").falsy("false").default(false),
  status: status.optional(),
});

export const ticketUpdateSchema = Joi.object({
  status: status.optional(),
  priority: priority.optional(),
  categoryId: id.allow(null).optional(),
  assigneeId: id.allow(null).optional(),
}).min(1);

export const deskSchema = Joi.object({
  enabled: Joi.boolean().required(),
  ticketPrefix: Joi.string()
    .trim()
    .pattern(/^[A-Za-z0-9]{1,8}$/)
    .required()
    .messages({ "string.pattern.base": "Use 1 to 8 letters or numbers" }),
});

export const categorySchema = Joi.object({ name: Joi.string().trim().min(1).max(60).required() });

export const savedReplySchema = Joi.object({
  title: Joi.string().trim().min(1).max(80).required(),
  body: body.required(),
});

/* ---------- Live site ---------- */

export const siteParamsSchema = Joi.object({ websiteId: id.required() });
export const siteTicketParamsSchema = Joi.object({ websiteId: id.required(), number: Joi.number().integer().min(1).required() });
export const siteFileParamsSchema = siteTicketParamsSchema.keys({ fileId: id.required() });

/** Signed-in visitors' name and email come from their account, so those fields may be empty for them. */
export const newTicketSchema = Joi.object({
  name: Joi.string().trim().max(120).allow("").default(""),
  email: email.allow("").default(""),
  phone: phone.optional(),
  subject: Joi.string().trim().min(1).max(200).required(),
  categoryId: id.allow("").optional(),
  priority: Joi.string().valid("LOW", "MEDIUM", "HIGH", "URGENT").optional(),
  message: body.required(),
  _wb_pow: Joi.string().max(1000).allow("").optional(),
  _wb_hp: Joi.string().max(200).allow("").optional(),
});

export const customerMessageSchema = Joi.object({ body: body.required() });

/** Support portal sign-in: ask for a code (guests prove they're a person), then send it back. */
export const portalCodeSchema = Joi.object({
  email: email.required(),
  _wb_pow: Joi.string().max(1000).allow("").optional(),
  _wb_hp: Joi.string().max(200).allow("").optional(),
});

export const portalVerifySchema = Joi.object({
  email: email.required(),
  code: Joi.string().trim().pattern(/^\d{6}$/).required().messages({ "string.pattern.base": "Enter the 6-digit code from the email." }),
});
