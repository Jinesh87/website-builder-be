import Joi from "joi";

const RUPEE = 100;
const MAX_CARD_PAISE = 1_000_000 * RUPEE;
const date = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Pick a valid date." });
const name = Joi.string().trim().min(1).max(120).messages({
  "string.empty": "Enter the recipient's name.",
  "any.required": "Enter the recipient's name.",
});
const email = Joi.string().trim().email({ tlds: { allow: false } }).max(254).messages({
  "string.email": "Enter a valid email address.",
  "string.empty": "Enter the recipient's email.",
  "any.required": "Enter the recipient's email.",
});
const amount = Joi.number().integer().min(RUPEE).max(MAX_CARD_PAISE).messages({
  "number.min": "A gift card must be at least ₹1.",
  "number.max": "That amount is too large.",
  "any.required": "Choose an amount.",
});

export const giftCardSiteParamsSchema = Joi.object({ id: Joi.string().guid().required() });
export const giftCardAdminCardParamsSchema = Joi.object({ id: Joi.string().guid().required(), giftCardId: Joi.string().guid().required() });
export const giftCardShopParamsSchema = Joi.object({ websiteId: Joi.string().guid().required() });
export const giftCardSentQuerySchema = Joi.object({ cursor: Joi.string().guid() });
export const giftCardShopCardParamsSchema = Joi.object({ websiteId: Joi.string().guid().required(), giftCardId: Joi.string().guid().required() });

/** Shop → Gift cards settings; any subset may be saved. */
export const giftCardSettingsSchema = Joi.object({
  enabled: Joi.boolean(),
  amountsPaise: Joi.array().items(amount.multiple(RUPEE)).max(8).messages({ "array.max": "Offer at most 8 amounts." }),
  customAmount: Joi.boolean(),
  minCustomPaise: amount.multiple(RUPEE),
  maxCustomPaise: amount.multiple(RUPEE),
  validityMonths: Joi.number().integer().min(1).max(120).allow(null),
  cardColor: Joi.string().pattern(/^#[0-9a-fA-F]{6}$/).messages({ "string.pattern.base": "Pick a colour." }),
  imageMediaId: Joi.string().guid().allow(null),
  terms: Joi.string().trim().max(300).allow("", null),
}).min(1);

export const giftCardPurchaseSchema = Joi.object({
  amountPaise: amount.required(),
  recipientName: name.required(),
  recipientEmail: email.required(),
  message: Joi.string().trim().max(500).allow(""),
  sendDate: date.allow(""),
});

export const giftCardConfirmSchema = Joi.object({
  razorpayOrderId: Joi.string().trim().max(64).required(),
  razorpayPaymentId: Joi.string().trim().max(64).required(),
  razorpaySignature: Joi.string().trim().max(256).allow("").required(),
});

export const giftCardRecipientUpdateSchema = Joi.object({
  recipientName: name,
  recipientEmail: email,
  sendDate: date,
}).min(1);

export const giftCardCheckSchema = Joi.object({
  code: Joi.string().trim().min(4).max(40).required().messages({ "any.required": "Enter a gift card code.", "string.empty": "Enter a gift card code." }),
});

export const giftCardIssueSchema = Joi.object({
  amountPaise: amount.required(),
  recipientName: name.required(),
  recipientEmail: email.allow("", null),
  message: Joi.string().trim().max(500).allow("", null),
  sendEmail: Joi.boolean().required(),
  sendDate: date.allow(""),
});

export const giftCardAdminUpdateSchema = Joi.object({
  disabled: Joi.boolean(),
  expiresOn: date.allow(null),
  recipientName: name,
  recipientEmail: email.allow("", null),
}).min(1);
