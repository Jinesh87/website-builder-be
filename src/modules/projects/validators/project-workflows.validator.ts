import Joi from "joi";

const id = Joi.string().guid().required();
const text = (max: number) => Joi.string().trim().max(max);

export const projectsSiteParamsSchema = Joi.object({ id });
export const projectsRecordParamsSchema = Joi.object({ id, recordId: id });

export const stageSchema = Joi.object({
  // New stages may come without one; the server gives them an id.
  id: Joi.string().max(40).allow("").default(""),
  name: text(60).min(1).required().messages({ "string.empty": "Give every stage a name" }),
  enabled: Joi.boolean().default(true),
  days: Joi.number().integer().min(0).max(999).allow(null).default(null),
  ownerUserId: Joi.string().guid().allow(null).default(null),
  ownerTeam: text(60).allow("", null).default(null),
  tasks: Joi.array().items(text(120).allow("")).max(40).default([]),
  approval: Joi.string().valid("none", "team", "customer").default("none"),
  waitsForPrevious: Joi.boolean().default(true),
  files: Joi.string().valid("off", "allowed", "required").default("allowed"),
  billing: Joi.string().valid("none", "milestone", "wip", "claim").default("none"),
  billPercent: Joi.number().integer().min(0).max(100).default(0),
  remindBeforeDays: Joi.number().integer().min(0).max(60).allow(null).default(null),
  remindOverdue: Joi.boolean().default(true),
});

export const workflowSchema = Joi.object({
  name: text(80).min(1).required().messages({ "string.empty": "Give the workflow a name" }),
  description: text(300).allow("", null).default(null),
  stages: Joi.array().items(stageSchema).min(1).max(30).required().messages({ "array.min": "Add at least one stage" }),
});
