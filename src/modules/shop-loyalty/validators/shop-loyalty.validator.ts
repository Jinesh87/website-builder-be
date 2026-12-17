import Joi from "joi";

export const loyaltySiteParamsSchema = Joi.object({ id: Joi.string().guid().required() });
export const loyaltyMemberParamsSchema = Joi.object({ id: Joi.string().guid().required(), customerId: Joi.string().guid().required() });
export const loyaltyPublicParamsSchema = Joi.object({ websiteId: Joi.string().guid().required() });

/** Shop → Loyalty points settings; any subset may be saved. */
export const loyaltySettingsSchema = Joi.object({
  enabled: Joi.boolean(),
  earnPointsPer100: Joi.number().integer().min(1).max(1000).messages({
    "number.min": "Give at least 1 point per ₹100.",
    "number.max": "Give at most 1,000 points per ₹100.",
  }),
  // ₹0.01 to ₹100 per point.
  pointValuePaise: Joi.number().integer().min(1).max(10_000).messages({
    "number.min": "A point must be worth at least ₹0.01.",
    "number.max": "A point can be worth at most ₹100.",
  }),
  minRedeemPoints: Joi.number().integer().min(0).max(1_000_000),
  maxRedeemPercent: Joi.number().integer().min(1).max(100).messages({
    "number.min": "Let points pay for at least 1% of an order.",
    "number.max": "Points can pay for at most 100% of the products.",
  }),
  expiryMonths: Joi.number().integer().min(1).max(120).allow(null),
}).min(1);

export const loyaltyAdjustSchema = Joi.object({
  points: Joi.number().integer().min(-1_000_000).max(1_000_000).invalid(0).required().messages({
    "any.invalid": "Enter how many points to add or remove.",
    "any.required": "Enter how many points to add or remove.",
  }),
  note: Joi.string().trim().min(2).max(200).required().messages({
    "any.required": "Add a short note, e.g. “Diwali bonus”.",
    "string.empty": "Add a short note, e.g. “Diwali bonus”.",
    "string.min": "Add a short note, e.g. “Diwali bonus”.",
  }),
});
