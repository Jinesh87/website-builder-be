import Joi from "joi";
import { offerDesignSchema } from "./offer-design.js";

/** A path on the site ("/shop", "/#contact") or a full http(s) link. */
const link = Joi.string()
  .trim()
  .max(500)
  .pattern(/^(\/|https?:\/\/)/)
  .messages({ "string.pattern.base": "Links start with / (a page on your site) or https://" });

const optionalText = (max: number) => Joi.string().trim().max(max).allow("", null).empty(["", null]).default(null);

const fields = {
  title: Joi.string().trim().min(2).max(80).messages({
    "string.empty": "Give the offer a title",
    "string.min": "Give the offer a title",
    "string.max": "Keep the title under 80 characters",
  }),
  message: optionalText(240).messages({ "string.max": "Keep the message under 240 characters" }),
  display: Joi.string().valid("bar", "popup"),
  buttonLabel: optionalText(40).messages({ "string.max": "Keep the button text under 40 characters" }),
  buttonLink: link.allow("", null).empty(["", null]).default(null),
  discountPercent: Joi.number().integer().min(1).max(90).allow(null).default(null).messages({
    "number.min": "The discount is 1% to 90%",
    "number.max": "The discount is 1% to 90%",
    "number.base": "Enter the discount as a number",
  }),
  appliesTo: Joi.string().valid("all", "categories", "products").default("all"),
  categoryIds: Joi.array().items(Joi.string().guid()).max(200).unique().default([]),
  productIds: Joi.array().items(Joi.string().guid()).max(500).unique().default([]),
  imageUrl: Joi.string().trim().max(1000).uri({ scheme: ["http", "https"] }).allow("", null).empty(["", null]).default(null),
  design: offerDesignSchema.allow(null).default(null),
  startsAt: Joi.date().iso().messages({ "date.base": "Pick when the offer starts", "date.format": "Pick when the offer starts" }),
  endsAt: Joi.date().iso().messages({ "date.base": "Pick when the offer ends", "date.format": "Pick when the offer ends" }),
  paused: Joi.boolean(),
};

export const offerParamsSchema = Joi.object({
  id: Joi.string().guid().required(),
  offerId: Joi.string().guid().required(),
});

export const createOfferSchema = Joi.object({
  ...fields,
  title: fields.title.required(),
  display: fields.display.default("bar"),
  startsAt: fields.startsAt.required(),
  endsAt: fields.endsAt.required(),
  paused: fields.paused.default(false),
});

/** Every field is sent again on edit (the form holds the whole offer). */
export const updateOfferSchema = createOfferSchema;

/** What the form holds so far: the title may still be empty. */
export const previewOfferSchema = Joi.object({
  title: Joi.string().trim().max(80).allow("").default(""),
  message: fields.message,
  display: fields.display.default("bar"),
  buttonLabel: fields.buttonLabel,
  discountPercent: Joi.number().min(0).max(100).allow(null).default(null),
  imageUrl: fields.imageUrl,
  design: fields.design,
});

export const pauseOfferSchema = Joi.object({ paused: Joi.boolean().required() });
