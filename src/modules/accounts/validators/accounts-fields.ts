import Joi from "joi";
import { MAX_TOTAL_PAISE } from "../utils/accounts-math.js";

/** Fields the Accounts forms share. */

export const MAX_PRICE_PAISE = 1_000_000_000;
export const MAX_LINES = 100;

export const optionalText = (max: number) => Joi.string().trim().max(max).allow("", null).optional();
export const id = Joi.string().guid().required();
export const page = Joi.number().integer().min(1).default(1);
export const search = Joi.string().trim().max(120).allow("").optional();
export const quantity = Joi.number().integer().min(1).max(100_000).required().messages({
  "number.min": "Enter a quantity of 1 or more",
  "number.max": "That quantity is too high",
  "number.base": "Enter a quantity",
});
export const money = Joi.number().integer().min(0).max(MAX_PRICE_PAISE).messages({
  "number.max": "That price is too high",
  "number.base": "Enter a price",
});
export const gstPercent = Joi.number().integer().min(0).max(100).required();
export const gstin = Joi.string()
  .trim()
  .uppercase()
  .pattern(/^[0-9]{2}[A-Z0-9]{13}$/)
  .allow("", null)
  .optional()
  .messages({ "string.pattern.base": "A GSTIN has 15 letters and numbers, starting with 2 digits" });
export const phone = Joi.string()
  .trim()
  .pattern(/^\+?[0-9 ()-]{7,20}$/)
  .allow("", null)
  .optional()
  .messages({ "string.pattern.base": "Enter a valid phone number" });

/** A date without a time, YYYY-MM-DD. */
export const day = Joi.string()
  .pattern(/^\d{4}-\d{2}-\d{2}$/)
  .custom((value: string, helpers) => {
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? helpers.error("string.pattern.base") : value;
  })
  .messages({ "string.pattern.base": "Choose a date", "string.empty": "Choose a date" });

export const method = Joi.string().valid("cash", "upi", "card", "bank").required();
/** More than nothing, up to the most one bill can be. */
export const amount = Joi.number().integer().min(1).max(MAX_TOTAL_PAISE).messages({
  "number.min": "Enter an amount",
  "number.max": "That amount is too high",
  "number.base": "Enter an amount",
});
export const payment = Joi.object({ method, reference: optionalText(100), amountPaise: amount.allow(null).optional() });

export const email = Joi.string().trim().lowercase().email().max(255).allow("", null).optional();

export const customerDetails = Joi.object({
  name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Enter the customer's name" }),
  phone,
  email,
  gstin,
  address: optionalText(500),
}).required();

/** What a quantity is counted in: pcs, kg, hour, or the business's own word. */
export const unit = Joi.string().trim().max(20).allow("", null).optional().messages({ "string.max": "A unit can be up to 20 characters" });

/** A line typed on the bill: not an item from the list, so it has no stock. */
const typedLine = Joi.object({
  description: Joi.string().trim().min(1).max(160).required().messages({ "string.empty": "Describe the line" }),
  detail: optionalText(120),
  quantity,
  unit,
  pricePaise: money.required(),
  gstPercent,
  priceIncludesGst: Joi.boolean().required(),
});

export const saleItems = Joi.array()
  .items(Joi.alternatives().conditional(Joi.object({ variantId: Joi.exist() }).unknown(), {
    then: Joi.object({ variantId: id, quantity, unit, pricePaise: money.allow(null).optional() }),
    otherwise: typedLine,
  }))
  .min(1)
  .max(MAX_LINES)
  // Only items from the list can't repeat; typed lines may say the same thing twice.
  .unique((a: { variantId?: string }, b: { variantId?: string }) => Boolean(a.variantId) && a.variantId === b.variantId)
  .required()
  .messages({ "array.min": "Add at least one item", "array.unique": "The same item is listed twice" });

export const discount = Joi.object({
  type: Joi.string().valid("amount", "percent").required(),
  value: Joi.number().min(0).required().when("type", { is: "percent", then: Joi.number().max(100) }),
})
  .allow(null)
  .optional();
