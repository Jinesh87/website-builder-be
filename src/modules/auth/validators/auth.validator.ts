import Joi from "joi";

export const email = Joi.string().trim().lowercase().email().max(255);

/** bcrypt only uses the first 72 bytes, so cap the length there. */
export const password = Joi.string()
  .min(8)
  .max(72)
  .pattern(/[A-Za-z]/, "letter")
  .pattern(/\d/, "number")
  .messages({
    "string.min": "Password must be at least 8 characters",
    "string.max": "Password must be at most 72 characters",
    "string.pattern.name": "Password must contain at least one {#name}",
  });

/** Lowercase, no "@" (so login can tell it apart from an email), 3–40 characters. */
export const username = Joi.string()
  .trim()
  .lowercase()
  .min(3)
  .max(40)
  .pattern(/^[a-z0-9](?:[a-z0-9._-]*[a-z0-9])?$/)
  .messages({
    "string.min": "Username must be at least 3 characters",
    "string.max": "Username must be at most 40 characters",
    "string.pattern.base":
      "Use lowercase letters, numbers, dots, dashes or underscores, starting and ending with a letter or number",
  });

export const phone = Joi.string()
  .trim()
  .pattern(/^\+?[0-9 ()-]{7,20}$/)
  .allow("")
  .messages({ "string.pattern.base": "Enter a valid phone number" });

const verificationCode = Joi.string()
  .trim()
  .pattern(/^\d{6}$/)
  .messages({ "string.pattern.base": "Enter the 6-digit code" });

export const signupSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(120).required(),
  businessName: Joi.string().trim().min(2).max(160).required(),
  email: email.required(),
  password: password.required(),
  phone: phone.optional(),
  referralCode: Joi.string().trim().max(50).allow("", null).optional(),
  acceptTerms: Joi.boolean().valid(true).required().messages({
    "any.only": "You must accept the Terms of Service and Privacy Policy",
  }),
});

export const verifyEmailSchema = Joi.object({
  email: email.required(),
  code: verificationCode.required(),
});

export const emailOnlySchema = Joi.object({
  email: email.required(),
});

/** `identifier` is an email or a username; the legacy `email` key is still accepted. */
export const loginSchema = Joi.object({
  identifier: Joi.string().trim().lowercase().min(1).max(255).required().messages({
    "any.required": "Email or username is required",
    "string.empty": "Email or username is required",
  }),
  password: Joi.string().min(1).max(200).required(),
  remember: Joi.boolean().default(false),
}).rename("email", "identifier", { ignoreUndefined: true });

export const changePasswordSchema = Joi.object({
  newPassword: password.required(),
});

export const updateProfileSchema = Joi.object({
  phone: phone.optional(),
  whatsappNotices: Joi.boolean().optional(),
}).or("phone", "whatsappNotices");

export const verifyEmailChangeSchema = Joi.object({
  code: verificationCode.required(),
});

export const resetPasswordQuerySchema = Joi.object({
  token: Joi.string().trim().min(20).max(200).required(),
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().trim().min(20).max(200).required(),
  password: password.required(),
});

const loginChallengeId = Joi.string().guid({ version: "uuidv4" }).required();

export const verifyLoginOtpSchema = Joi.object({
  challengeId: loginChallengeId,
  code: verificationCode.required(),
});

export const resendLoginOtpSchema = Joi.object({
  challengeId: loginChallengeId,
});

export const sendLoginOtpSchema = Joi.object({
  challengeId: loginChallengeId,
  optionId: Joi.number().integer().min(0).max(99).required(),
});

export const addLoginOtpRecipientSchema = Joi.object({
  email: email.required(),
  label: Joi.string().trim().max(100).allow("").optional(),
});
