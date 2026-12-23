import Joi from "joi";

export const FESTIVAL_EFFECTS = ["none", "petals", "konna", "snow", "confetti", "stars", "diyas", "lanterns", "hearts", "balloons", "fireworks"] as const;
export const FESTIVAL_DECORATIONS = ["none", "lights", "marigold", "bunting", "stars", "lanterns"] as const;
export const FESTIVAL_RIBBONS = ["classic", "gradient", "soft", "dark", "floating"] as const;

const hex = Joi.string()
  .trim()
  .pattern(/^#[0-9a-fA-F]{6}$/)
  .messages({ "string.pattern.base": "Pick a colour", "string.empty": "Pick a colour" });

export const createFestivalSchema = Joi.object({
  occasion: Joi.string().trim().lowercase().pattern(/^[a-z-]{2,20}$/).required(),
  greeting: Joi.string().trim().min(2).max(80).required().messages({
    "string.empty": "Write the greeting",
    "string.min": "Write the greeting",
    "string.max": "Keep the greeting under 80 characters",
  }),
  message: Joi.string().trim().max(200).allow("", null).empty(["", null]).default(null).messages({ "string.max": "Keep the message under 200 characters" }),
  showGreeting: Joi.boolean().default(true),
  ribbon: Joi.string().valid(...FESTIVAL_RIBBONS).default("classic"),
  effect: Joi.string().valid(...FESTIVAL_EFFECTS).default("none"),
  decoration: Joi.string().valid(...FESTIVAL_DECORATIONS).default("none"),
  color: hex.required(),
  accent: hex.required(),
  startsAt: Joi.date().iso().required().messages({ "date.base": "Pick when it starts", "any.required": "Pick when it starts" }),
  endsAt: Joi.date().iso().required().messages({ "date.base": "Pick when it ends", "any.required": "Pick when it ends" }),
  paused: Joi.boolean().default(false),
});

/** Every field is sent again on edit (the form holds the whole festival). */
export const updateFestivalSchema = createFestivalSchema;

export const festivalParamsSchema = Joi.object({
  id: Joi.string().guid().required(),
  festivalId: Joi.string().guid().required(),
});

export const pauseFestivalSchema = Joi.object({ paused: Joi.boolean().required() });

/** The form's live preview: the look only, sent while the owner is still typing. */
export const previewFestivalSchema = Joi.object({
  greeting: Joi.string().trim().max(80).allow("").default(""),
  message: Joi.string().trim().max(200).allow("", null).empty(["", null]).default(null),
  showGreeting: Joi.boolean().default(true),
  ribbon: Joi.string().valid(...FESTIVAL_RIBBONS).default("classic"),
  effect: Joi.string().valid(...FESTIVAL_EFFECTS).default("none"),
  decoration: Joi.string().valid(...FESTIVAL_DECORATIONS).default("none"),
  color: hex.required(),
  accent: hex.required(),
});
