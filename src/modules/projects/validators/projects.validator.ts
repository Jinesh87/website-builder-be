import Joi from "joi";
import { stageSchema } from "./project-workflows.validator.js";

const id = Joi.string().guid().required();
const day = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Use a date like 2026-12-31" });
const optional = (max: number) => Joi.string().trim().max(max).allow("", null).default(null);

export const projectParamsSchema = Joi.object({ id, recordId: id });
export const stageParamsSchema = Joi.object({ id, recordId: id, stageId: id });
export const taskParamsSchema = Joi.object({ id, recordId: id, stageId: id, taskId: Joi.string().max(40).required() });
export const fileParamsSchema = Joi.object({ id, recordId: id, stageId: id, mediaId: id });

export const projectsQuerySchema = Joi.object({
  search: Joi.string().trim().max(120).allow("").optional(),
  filter: Joi.string().valid("open", "completed", "cancelled", "all").default("open"),
  page: Joi.number().integer().min(1).default(1),
});

const money = Joi.number().integer().min(0).max(20_000_000_00).allow(null).default(null).messages({ "number.max": "Amounts can be up to ₹2 crore" });
const stages = Joi.array().items(stageSchema).min(1).max(30).required().messages({ "array.min": "Add at least one stage", "array.max": "A project can have up to 30 stages" });

const details = {
  name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Give the project a name" }),
  customerName: optional(120),
  customerPhone: optional(32),
  customerEmail: Joi.string().trim().email().max(255).allow("", null).default(null),
  scope: optional(2000),
  valuePaise: money,
  budgetPaise: money,
  deadline: day.allow(null).default(null),
};

export const projectReportFileSchema = Joi.object({ id, format: Joi.string().valid("csv", "pdf").required() });
/** Projects started between two days (each optional). */
export const projectReportQuerySchema = Joi.object({
  show: Joi.string().valid("all", "open", "completed").default("all"),
  from: day.optional(),
  to: day.optional(),
});

export const projectDetailsSchema = Joi.object(details);
export const projectCreateSchema = Joi.object({
  ...details,
  workflowId: id,
  quotationId: Joi.string().guid().allow(null).default(null),
  orderId: Joi.string().guid().allow(null).default(null),
  stages,
  startDate: day.required(),
});

export const projectStagesSchema = Joi.object({ knownIds: Joi.array().items(Joi.string().guid()).max(60).required(), stages });
export const projectStatusSchema = Joi.object({ status: Joi.string().valid("ACTIVE", "ON_HOLD", "CANCELLED").required() });
export const taskAddSchema = Joi.object({ text: Joi.string().trim().min(1).max(120).required() });
export const taskSetSchema = Joi.object({ done: Joi.boolean().required() });
export const fileAddSchema = Joi.object({ mediaId: id });
export const sendBackSchema = Joi.object({ note: optional(1000) });
export const stageChangeSchema = Joi.object({
  ownerUserId: Joi.string().guid().allow(null),
  ownerTeam: Joi.string().trim().max(60).allow("", null),
  days: Joi.number().integer().min(0).max(999).allow(null),
  dueOn: day.allow(null),
  note: Joi.string().trim().max(1000).allow("", null),
  progressPercent: Joi.number().integer().min(0).max(100),
}).min(1);

export const purchaseParamsSchema = Joi.object({ id, recordId: id, purchaseId: id });
export const claimParamsSchema = Joi.object({ id, recordId: id, stageId: id, lineId: id });
export const stockParamsSchema = Joi.object({ id, recordId: id, itemId: id });
export const stockQuerySchema = Joi.object({ search: Joi.string().trim().max(120).allow("").optional() });
export const stockTakeSchema = Joi.object({
  variantId: id,
  quantity: Joi.number().integer().min(1).max(100_000).required(),
  stageId: Joi.string().guid().allow(null).default(null),
  note: Joi.string().trim().max(200).allow("", null).default(null),
});
export const stockReturnSchema = Joi.object({ quantity: Joi.number().integer().min(1).max(100_000).required() });
export const purchaseAddSchema = Joi.object({ purchaseId: id });
export const ordersQuerySchema = Joi.object({ order: Joi.string().guid().optional() });
export const purchasesQuerySchema = Joi.object({ search: Joi.string().trim().max(120).allow("").optional() });
export const claimAddSchema = Joi.object({
  description: Joi.string().trim().min(1).max(160).required().messages({ "string.empty": "Say what the line is for" }),
  quantity: Joi.number().integer().min(1).max(100_000).required(),
  unit: Joi.string().trim().max(20).allow("", null).default(null),
  ratePaise: Joi.number().integer().min(0).max(10_000_000_00).required(),
  gstPercent: Joi.number().integer().min(0).max(100).required(),
});
