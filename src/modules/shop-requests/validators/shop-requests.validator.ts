import Joi from "joi";
import { PRODUCT_ASK_KINDS } from "../types/shop-requests.types.js";

export const stockAlertParamsSchema = Joi.object({ id: Joi.string().guid().required() });
export const stockAlertItemParamsSchema = Joi.object({ id: Joi.string().guid().required(), itemId: Joi.string().guid().required() });

const optionalText = (max: number) => Joi.string().trim().max(max).allow("").optional();

/** A shopper's price request or back-in-stock sign-up. Anti-bot fields are read before this runs. */
export const productAskSchema = Joi.object({
  kind: Joi.string()
    .valid(...PRODUCT_ASK_KINDS)
    .required(),
  productId: Joi.string().guid().required(),
  variantId: Joi.string().guid().allow("").optional(),
  name: Joi.when("kind", {
    is: "price",
    then: Joi.string().trim().min(1).max(120).required().messages({ "any.required": "Your name is required.", "string.empty": "Your name is required." }),
    otherwise: optionalText(120),
  }),
  phone: optionalText(40).pattern(/^[+\d][\d\s()-]{5,39}$/).messages({ "string.pattern.base": "Enter a valid phone number." }),
  email: Joi.when("kind", {
    is: "stock",
    then: Joi.string().trim().email().max(255).required().messages({
      "any.required": "Enter your email address.",
      "string.empty": "Enter your email address.",
      "string.email": "Enter a valid email address.",
    }),
    otherwise: Joi.string().trim().email().max(255).allow("").optional().messages({ "string.email": "Enter a valid email address." }),
  }),
  message: optionalText(2000),
})
  .custom((value: { kind: string; phone?: string; email?: string }, helpers) =>
    value.kind === "price" && !value.phone && !value.email ? helpers.message({ custom: "Add your phone number or email so the shop can reply." }) : value,
  )
  .options({ stripUnknown: true });

export const stockAlertTemplateParamsSchema = Joi.object({ id: Joi.string().guid().required(), templateId: Joi.string().guid().required() });

const templateFields = {
  subject: Joi.string().trim().min(1).max(200).required().messages({ "string.empty": "Add a subject." }),
  heading: Joi.string().trim().min(1).max(160).required().messages({ "string.empty": "Add a heading." }),
  message: Joi.string().trim().min(1).max(2000).required().messages({ "string.empty": "Add a message." }),
  buttonLabel: Joi.string().trim().min(1).max(40).required().messages({ "string.empty": "Add the button text." }),
  showButton: Joi.boolean().required(),
};

/** Preview and test email: the wording being edited. */
export const stockAlertTemplateFieldsSchema = Joi.object(templateFields).options({ stripUnknown: true });

/** Save a template. */
export const stockAlertTemplateSchema = Joi.object({
  name: Joi.string().trim().min(1).max(80).required().messages({ "string.empty": "Give the template a name." }),
  ...templateFields,
}).options({ stripUnknown: true });

export const stockAlertActiveSchema = Joi.object({ template: Joi.string().trim().min(1).max(40).required() });
