import Joi from "joi";
import { QR_KINDS } from "../types/qr-code.types.js";

export const qrWebsiteParamsSchema = Joi.object({ id: Joi.string().guid().required() });
export const qrItemParamsSchema = Joi.object({ id: Joi.string().guid().required(), itemId: Joi.string().guid().required() });

/** Web pages, WhatsApp chats (https://wa.me/…) and phone calls (tel:). */
const qrUrl = Joi.alternatives().try(
  Joi.string().trim().uri({ scheme: ["http", "https"] }).max(2000),
  Joi.string().trim().pattern(/^tel:\+?[0-9]{6,15}$/).message("Enter a phone number with 6 to 15 digits."),
);

export const qrCodeSchema = Joi.object({
  name: Joi.string().trim().min(1).max(80).required(),
  kind: Joi.string()
    .valid(...QR_KINDS)
    .required(),
  target: Joi.string().trim().min(1).max(1000).required(),
  url: qrUrl.required(),
  color: Joi.string()
    .trim()
    .pattern(/^#[0-9a-fA-F]{6}$/)
    .message("Pick a colour like #111827.")
    .default("#111827"),
  withLogo: Joi.boolean().default(false),
  caption: Joi.string().trim().max(80).allow("", null).optional(),
});
