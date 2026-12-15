import Joi from "joi";
import { NewsletterSubscriberStatus } from "../../generated/prisma/client.js";
import { CUSTOM_HTML_MAX } from "./newsletter-custom-html.js";
import { NEWSLETTER_DESIGNS } from "./newsletter-designs.js";

const optionalText = (max: number) => Joi.string().trim().max(max).allow("", null).optional();
const webUrl = Joi.string().trim().uri({ scheme: ["http", "https"] }).max(1000);

export const subscriberListQuerySchema = Joi.object({
  search: Joi.string().trim().max(120).allow("").optional(),
  status: Joi.string()
    .valid(...Object.values(NewsletterSubscriberStatus))
    .optional(),
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(25),
});

const contentFields = {
  design: Joi.string()
    .valid(...NEWSLETTER_DESIGNS)
    .default("newsletter"),
  subject: Joi.string().trim().min(1).max(200).required(),
  heading: optionalText(200),
  // A custom HTML newsletter has no message: its HTML is the email.
  body: Joi.when("design", {
    is: "custom",
    then: Joi.string().trim().max(20_000).allow("").default(""),
    otherwise: Joi.string().trim().min(1).max(20_000).required(),
  }),
  imageUrl: webUrl.allow("", null).optional(),
  buttonLabel: optionalText(60),
  buttonUrl: webUrl.allow("", null).optional(),
  couponCode: optionalText(40),
  eventDetails: optionalText(160),
  customHtml: Joi.when("design", {
    is: "custom",
    then: Joi.string().trim().min(1).max(CUSTOM_HTML_MAX).required().messages({ "string.max": "The HTML is too big: keep it under 200 KB." }),
    otherwise: Joi.string().allow("", null).optional(),
  }),
};

// A button needs both its words and its link.
function buttonPair(value: { buttonLabel?: string | null; buttonUrl?: string | null }, helpers: Joi.CustomHelpers) {
  const hasLabel = Boolean(value.buttonLabel?.trim());
  const hasUrl = Boolean(value.buttonUrl?.trim());
  return hasLabel === hasUrl ? value : helpers.message({ custom: "Fill in both the button text and its link, or leave both empty." });
}

export const campaignContentSchema = Joi.object(contentFields).custom(buttonPair);

/** The editor's live preview: anything half-written is fine, it's only drawn. */
export const campaignPreviewSchema = Joi.object({
  ...contentFields,
  subject: Joi.string().trim().max(200).allow("").default(""),
  body: Joi.string().trim().max(20_000).allow("").default(""),
  customHtml: Joi.string().max(CUSTOM_HTML_MAX).allow("", null).optional(),
  imageUrl: Joi.string().trim().max(1000).allow("", null).optional(),
  buttonUrl: Joi.string().trim().max(1000).allow("", null).optional(),
});

export const campaignScheduleSchema = Joi.object({
  sendAt: Joi.date().iso().required(),
});

export const templateSchema = Joi.object({
  ...contentFields,
  name: Joi.string().trim().min(1).max(80).required(),
}).custom(buttonPair);
