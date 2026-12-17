import Joi from "joi";
import { password } from "../../auth/validators/auth.validator.js";

const email = Joi.string().trim().lowercase().email().max(255);

const verificationCode = Joi.string()
  .trim()
  .pattern(/^\d{6}$/)
  .messages({ "string.pattern.base": "Enter the 6-digit code" });

const phone = Joi.string()
  .trim()
  .pattern(/^\+?[0-9 ()-]{7,20}$/)
  .allow("")
  .optional()
  .messages({ "string.pattern.base": "Enter a valid phone number" });

export const shopAuthWebsiteParamsSchema = Joi.object({
  websiteId: Joi.string().guid().required(),
});

export const shopSignupSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(120).required(),
  email: email.required(),
  password: password.required(),
  phone: phone,
});

export const shopVerifyEmailSchema = Joi.object({
  email: email.required(),
  code: verificationCode.required(),
});

export const shopEmailOnlySchema = Joi.object({
  email: email.required(),
});

export const shopLoginSchema = Joi.object({
  email: email.required(),
  password: Joi.string().min(1).max(200).required(),
  remember: Joi.boolean().default(true),
});

export const shopResetPasswordSchema = Joi.object({
  token: Joi.string().trim().min(20).max(200).required(),
  password: password.required(),
});

export const shopProfileUpdateSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(120).optional(),
  phone: phone,
})
  .min(1)
  .messages({ "object.min": "Add at least one profile field to update" });

const addressPhone = Joi.string()
  .trim()
  .pattern(/^\+?[0-9 ()-]{7,20}$/)
  .required()
  .messages({ "string.pattern.base": "Enter a valid phone number" });

export const shopAddressSchema = Joi.object({
  label: Joi.string().trim().max(40).allow("").optional(),
  fullName: Joi.string().trim().min(2).max(120).required(),
  phone: addressPhone,
  line1: Joi.string().trim().min(1).max(200).required().messages({
    "string.empty": "Enter your address",
  }),
  line2: Joi.string().trim().max(200).allow("").optional(),
  city: Joi.string().trim().min(2).max(80).required(),
  state: Joi.string().trim().min(2).max(80).required(),
  postalCode: Joi.string()
    .trim()
    .pattern(/^[A-Za-z0-9][A-Za-z0-9 \-]{2,18}[A-Za-z0-9]$/)
    .required()
    .messages({ "string.pattern.base": "Enter a valid PIN / postal code" }),
  country: Joi.string().trim().uppercase().length(2).default("IN"),
  isDefault: Joi.boolean().optional(),
  // Map pin for distance delivery; both or neither.
  lat: Joi.number().min(6).max(37.5).allow(null).optional().messages({ "number.min": "The map pin must be in India", "number.max": "The map pin must be in India" }),
  lng: Joi.number().min(68).max(97.5).allow(null).optional().messages({ "number.min": "The map pin must be in India", "number.max": "The map pin must be in India" }),
}).and("lat", "lng");

export const shopGuestAddressSchema = shopAddressSchema.keys({
  email: email.required(),
});

export const shopPincodeParamsSchema = Joi.object({
  websiteId: Joi.string().guid().required(),
  pincode: Joi.string().pattern(/^\d{6}$/).required().messages({ "string.pattern.base": "A PIN code is 6 digits" }),
});

export const shopAddressParamsSchema = Joi.object({
  websiteId: Joi.string().guid().required(),
  addressId: Joi.string().guid().required(),
});

export const shopChangePasswordSchema = Joi.object({
  currentPassword: Joi.string().min(1).max(200).required(),
  newPassword: password.required(),
});

export const shopAddToCartSchema = Joi.object({
  variantId: Joi.string().guid().required(),
  quantity: Joi.number().integer().min(1).max(99).default(1),
  /** Buyer's note for the line, e.g. devotee name, birth star and date for a pooja. */
  note: Joi.string().trim().max(300).allow("").optional(),
});

export const shopUpdateCartItemSchema = Joi.object({
  quantity: Joi.number().integer().min(1).max(99).required(),
});

export const shopCartItemParamsSchema = Joi.object({
  websiteId: Joi.string().guid().required(),
  itemId: Joi.string().guid().required(),
});

export const shopProductParamsSchema = Joi.object({
  websiteId: Joi.string().guid().required(),
  variantId: Joi.string().guid().required(),
});

export const shopAddToWishlistSchema = Joi.object({
  variantId: Joi.string().guid().required(),
});

const razorpayId = Joi.string().trim().max(64).pattern(/^[A-Za-z0-9_]+$/).required();

const checkoutChoices = {
  paymentMethod: Joi.string().valid("online", "cod").optional(),
  deliverySlot: Joi.object({
    date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),
    time: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
  }).optional(),
};

export const shopCheckoutStartSchema = Joi.object({
  // Optional here: checkout asks for it only when something in the cart needs delivery.
  addressId: Joi.string().guid().optional().messages({
    "string.guid": "Choose a delivery address before paying.",
  }),
  couponCode: Joi.string().trim().max(40).allow("").optional(),
  /** Use the shopper's loyalty points (as many as the shop allows). */
  usePoints: Joi.boolean().optional(),
  giftCardCode: Joi.string().trim().max(40).allow("").optional(),
  ...checkoutChoices,
});

export const shopGuestCheckoutStartSchema = Joi.object({
  email: email.required(),
  fullName: Joi.string().trim().min(2).max(120).required(),
  phone: addressPhone,
  address: shopAddressSchema.required(),
  couponCode: Joi.string().trim().max(40).allow("").optional(),
  giftCardCode: Joi.string().trim().max(40).allow("").optional(),
  ...checkoutChoices,
});

export const shopCouponPreviewSchema = Joi.object({
  couponCode: Joi.string().trim().min(3).max(40).required().messages({
    "any.required": "Enter a coupon code.",
    "string.min": "Enter a coupon code.",
  }),
});

export const shopTrackParamsSchema = Joi.object({
  websiteId: Joi.string().guid().required(),
  token: Joi.string().trim().min(20).max(80).required(),
});

export const shopCheckoutConfirmSchema = Joi.object({
  razorpayOrderId: razorpayId,
  razorpayPaymentId: razorpayId,
  razorpaySignature: Joi.string().trim().hex().max(128).required(),
});

export const shopOrderParamsSchema = Joi.object({
  websiteId: Joi.string().guid().required(),
  orderId: Joi.string().guid().required(),
});

export const shopCancelOrderSchema = Joi.object({
  reason: Joi.string().trim().min(3).max(500).required().messages({
    "string.min": "Please share a short reason (at least 3 characters).",
    "any.required": "Please share why you are cancelling.",
  }),
});

export const shopReturnOrderSchema = Joi.object({
  reason: Joi.string().trim().min(3).max(500).required().messages({
    "string.min": "Please share a short reason (at least 3 characters).",
    "any.required": "Please share why you are returning this order.",
  }),
});
