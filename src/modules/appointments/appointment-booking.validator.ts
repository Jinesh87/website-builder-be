import Joi from "joi";
import { MAX_REMINDER_HOURS } from "./appointment-reminder.worker.js";

const date = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Dates look like 2026-12-31" });
const uuid = Joi.string().guid();
const reason = Joi.string().trim().allow("").max(500);

export const siteParamsSchema = Joi.object({ websiteId: uuid.required() });
export const siteBookingParamsSchema = Joi.object({ websiteId: uuid.required(), bookingId: uuid.required() });
export const adminParamsSchema = Joi.object({ id: uuid.required() });
export const adminBookingParamsSchema = Joi.object({ id: uuid.required(), bookingId: uuid.required() });

export const openSlotsQuerySchema = Joi.object({ from: date.optional(), to: date.optional() });

export const bookSchema = Joi.object({
  slotId: uuid.required().messages({ "any.required": "Pick a time" }),
  note: Joi.string().trim().allow("").max(1000),
  phone: Joi.string().trim().allow("").max(32).pattern(/^[+0-9 ()-]*$/).messages({ "string.pattern.base": "Enter a valid phone number" }),
  whatsappUpdates: Joi.boolean(),
});

export const cancelSchema = Joi.object({ reason });
export const rescheduleSchema = Joi.object({ slotId: uuid.required().messages({ "any.required": "Pick a new time" }) });

export const listBookingsQuerySchema = Joi.object({
  status: Joi.string().valid("upcoming", "pending", "confirmed", "completed", "cancelled"),
  from: date,
  to: date,
  q: Joi.string().trim().allow("").max(120),
  page: Joi.number().integer().min(1).max(10_000),
});

export const setStatusSchema = Joi.object({
  status: Joi.string().valid("confirmed", "completed", "cancelled").required(),
  reason,
});

export const rulesSchema = Joi.object({
  autoConfirm: Joi.boolean(),
  reminderHours: Joi.number().integer().min(0).max(MAX_REMINDER_HOURS),
  changeCutoffHours: Joi.number().integer().min(0).max(168),
}).min(1);
