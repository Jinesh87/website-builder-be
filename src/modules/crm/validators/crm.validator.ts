import Joi from "joi";
import { LOGGED_KINDS } from "../types/crm.types.js";
import { LEAD_ORIGINS, LEAD_PRIORITIES, LEAD_SOURCES, LEAD_STAGES } from "../utils/lead-stage.js";

const guid = Joi.string().guid();
const day = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Pick a valid date." });
const tags = Joi.array().items(Joi.string().trim().max(40)).max(20);
const text = (max: number) => Joi.string().trim().max(max).allow("", null);

export const leadParamsSchema = Joi.object({ id: guid.required() });
export const leadFileParamsSchema = Joi.object({ id: guid.required(), fileId: guid.required() });

export const leadListSchema = Joi.object({
  search: Joi.string().trim().max(120).allow(""),
  stage: Joi.string().valid("ALL", "OPEN", ...LEAD_STAGES),
  source: Joi.string().valid(...LEAD_SOURCES),
  origin: Joi.string().valid(...LEAD_ORIGINS),
  priority: Joi.string().valid(...LEAD_PRIORITIES),
  tag: Joi.string().trim().max(40),
  owner: Joi.alternatives(guid, Joi.string().valid("me", "none")),
  websiteId: guid,
  from: day,
  to: day,
  sort: Joi.string().valid("newest", "oldest", "updated", "priority", "name"),
  page: Joi.number().integer().min(1).max(10_000).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(25),
});

const name = Joi.string().trim().min(1).max(120).messages({ "string.empty": "Enter the lead's name.", "any.required": "Enter the lead's name." });

export const leadCreateSchema = Joi.object({
  websiteId: guid.required().messages({ "any.required": "Choose the website this lead is for." }),
  name: name.required(),
  email: Joi.string().trim().email().max(255).allow("", null).messages({ "string.email": "Enter a valid email address." }),
  phone: text(50),
  company: text(160),
  subject: text(200),
  message: text(10_000),
  source: Joi.string().valid(...LEAD_SOURCES).required(),
  priority: Joi.string().valid(...LEAD_PRIORITIES),
  tags,
  ownerId: guid.allow(null),
}).or("email", "phone").messages({ "object.missing": "Add a phone number or an email so you can contact them." });

export const leadUpdateSchema = Joi.object({
  name,
  email: Joi.string().trim().email().max(255).allow("", null).messages({ "string.email": "Enter a valid email address." }),
  phone: text(50),
  company: text(160),
  subject: Joi.string().trim().min(1).max(200),
  source: Joi.string().valid(...LEAD_SOURCES),
  priority: Joi.string().valid(...LEAD_PRIORITIES),
  tags,
  stage: Joi.string().valid(...LEAD_STAGES),
  lostReason: text(300),
  read: Joi.boolean(),
}).min(1);

export const leadAssignSchema = Joi.object({ ownerId: guid.allow(null).required() });

export const leadActivitySchema = Joi.object({
  kind: Joi.string().valid(...LOGGED_KINDS).required(),
  body: Joi.string().trim().min(1).max(5000).required().messages({ "string.empty": "Write what happened first.", "any.required": "Write what happened first." }),
});
