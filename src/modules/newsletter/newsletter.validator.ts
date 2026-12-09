import Joi from "joi";
import { NewsletterSubscriberStatus } from "../../generated/prisma/client.js";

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

export const campaignContentSchema = Joi.object({
  subject: Joi.string().trim().min(1).max(200).required(),
  heading: optionalText(200),
  body: Joi.string().trim().min(1).max(20_000).required(),
  imageUrl: webUrl.allow("", null).optional(),
  buttonLabel: optionalText(60),
  buttonUrl: webUrl.allow("", null).optional(),
})
  // A button needs both its words and its link.
  .custom((value: { buttonLabel?: string | null; buttonUrl?: string | null }, helpers) => {
    const hasLabel = Boolean(value.buttonLabel?.trim());
    const hasUrl = Boolean(value.buttonUrl?.trim());
    return hasLabel === hasUrl ? value : helpers.message({ custom: "Fill in both the button text and its link, or leave both empty." });
  });
