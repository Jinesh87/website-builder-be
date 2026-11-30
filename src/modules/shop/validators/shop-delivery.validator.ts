import Joi from "joi";

const MAX_PAISE = 100_000_000; // ₹10,00,000

const optionalPaise = (label: string) =>
  Joi.number()
    .integer()
    .min(1)
    .max(MAX_PAISE)
    .allow(null)
    .optional()
    .messages({
      "number.base": `${label} must be an amount in rupees`,
      "number.min": `${label} must be more than ₹0, or left empty`,
      "number.max": `${label} is too large`,
    });

export const shopDeliverySettingsSchema = Joi.object({
  enabled: Joi.boolean().required(),
  label: Joi.string().trim().max(40).allow("").optional().messages({
    "string.max": "The delivery name must be 40 characters or less",
  }),
  flatFeePaise: Joi.number().integer().min(0).max(MAX_PAISE).required().messages({
    "number.base": "Enter the delivery charge",
    "number.min": "The delivery charge can't be negative",
    "number.max": "The delivery charge is too large",
  }),
  freeAbovePaise: optionalPaise("Free delivery amount"),
  freeAfterCoupon: Joi.boolean().optional(),
  gstPercent: Joi.number().integer().min(0).max(100).allow(null).optional().messages({
    "number.base": "GST percent must be a whole number from 0 to 100",
    "number.min": "GST percent must be a whole number from 0 to 100",
    "number.max": "GST percent must be a whole number from 0 to 100",
  }),
});
