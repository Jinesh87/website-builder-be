import Joi from "joi";
import { STAFF_PERMISSIONS } from "../../../common/constants/staff-permissions.js";
import { email, phone } from "../../auth/validators/auth.validator.js";

const fullName = Joi.string().trim().min(1).max(120);
const ticketAccess = Joi.string().valid("ALL", "ASSIGNED");
const crmAccess = Joi.string().valid("NONE", "STAFF", "MANAGER");
const permissions = Joi.array().items(Joi.string().valid(...STAFF_PERMISSIONS)).unique().max(STAFF_PERMISSIONS.length);
const team = Joi.string().trim().max(60).allow("");

export const staffParamsSchema = Joi.object({ userId: Joi.string().guid().required() });

export const addStaffSchema = Joi.object({
  fullName: fullName.required(),
  email: email.required(),
  phone: phone.optional(),
  team: team.optional(),
  ticketAccess: ticketAccess.default("ASSIGNED"),
  crmAccess: crmAccess.optional(),
  // Access to leads is enough on its own.
  permissions: permissions.default(["support.tickets"]).when("crmAccess", {
    is: Joi.valid("STAFF", "MANAGER").required(),
    otherwise: Joi.array().min(1).messages({ "array.min": "Choose at least one thing they can do" }),
  }),
});

export const updateStaffSchema = Joi.object({
  fullName: fullName.optional(),
  phone: phone.optional(),
  team: team.optional(),
  ticketAccess: ticketAccess.optional(),
  crmAccess: crmAccess.optional(),
  permissions: permissions.optional(),
}).min(1);

export const staffEnabledSchema = Joi.object({ enabled: Joi.boolean().required() });
