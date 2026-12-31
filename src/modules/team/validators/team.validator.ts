import Joi from "joi";
import { email, phone } from "../../auth/validators/auth.validator.js";

const fullName = Joi.string().trim().min(1).max(120);
const ticketAccess = Joi.string().valid("ALL", "ASSIGNED");
const crmAccess = Joi.string().valid("NONE", "STAFF", "MANAGER");

export const staffParamsSchema = Joi.object({ userId: Joi.string().guid().required() });

export const addStaffSchema = Joi.object({
  fullName: fullName.required(),
  email: email.required(),
  phone: phone.optional(),
  ticketAccess: ticketAccess.required(),
  crmAccess: crmAccess.optional(),
});

export const updateStaffSchema = Joi.object({
  fullName: fullName.optional(),
  phone: phone.optional(),
  ticketAccess: ticketAccess.optional(),
  crmAccess: crmAccess.optional(),
}).min(1);

export const staffEnabledSchema = Joi.object({ enabled: Joi.boolean().required() });
