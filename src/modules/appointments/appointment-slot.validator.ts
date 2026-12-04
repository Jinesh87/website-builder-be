import Joi from "joi";

const date = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Dates look like 2026-12-31" });
const time = Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).messages({ "string.pattern.base": "Times look like 09:30" });
const capacity = Joi.number().integer().min(1).max(500).messages({
  "number.base": "Enter how many people can book each slot",
  "number.min": "At least 1 person must be able to book a slot",
  "number.max": "A slot can take up to 500 people",
});

export const slotParamsSchema = Joi.object({
  id: Joi.string().guid().required(),
  slotId: Joi.string().guid().required(),
});

export const listSlotsQuerySchema = Joi.object({
  from: date.optional(),
  to: date.optional(),
});

export const createSlotsSchema = Joi.object({
  from: date.required().messages({ "any.required": "Pick the first day" }),
  to: date.required().messages({ "any.required": "Pick the last day" }),
  weekdays: Joi.array().items(Joi.number().integer().min(0).max(6)).min(1).max(7).unique().required().messages({
    "array.min": "Pick at least one day of the week",
    "any.required": "Pick at least one day of the week",
  }),
  startTime: time.required(),
  endTime: time.required(),
  lengthMinutes: Joi.number().integer().min(5).max(720).required().messages({
    "number.min": "Slots must be at least 5 minutes",
    "number.max": "Slots can be up to 12 hours",
  }),
  gapMinutes: Joi.number().integer().min(0).max(240).default(0),
  capacity: capacity.default(1),
});

export const updateSlotSchema = Joi.object({
  capacity: capacity.required(),
});

export const deleteSlotsSchema = Joi.object({
  ids: Joi.array().items(Joi.string().guid()).min(1).max(1000).unique().required(),
});
