import Joi from "joi";

const MAX_PAISE = 100_000_000; // ₹10,00,000

const optionalPaise = (label: string) =>
  Joi.number()
    .integer()
    .min(1)
    .max(MAX_PAISE)
    .allow(null)
    .optional()
    .messages({
      "number.base": `${label} must be an amount in rupees`,
      "number.min": `${label} must be more than ₹0, or left empty`,
      "number.max": `${label} is too large`,
    });

const zoneSchema = Joi.object({
  name: Joi.string().trim().min(1).max(36).required().messages({
    "string.empty": "Give every zone a name",
    "any.required": "Give every zone a name",
    "string.max": "Zone names must be 36 characters or less",
  }),
  pincodes: Joi.array()
    .items(Joi.string().trim().pattern(/^\d{6}$/).messages({ "string.pattern.base": "PIN codes must be 6 digits" }))
    .max(1000)
    .default([]),
  pincodePrefixes: Joi.array()
    .items(
      Joi.string().trim().pattern(/^\d{1,5}$/).messages({ "string.pattern.base": "A PIN code beginning must be 1 to 5 digits" }),
    )
    .max(200)
    .default([]),
  states: Joi.array().items(Joi.string().trim().min(2).max(60)).max(40).default([]),
  feePaise: Joi.number().integer().min(0).max(MAX_PAISE).required().messages({
    "number.base": "Enter each zone's delivery charge",
    "number.min": "A zone's delivery charge can't be negative",
  }),
  freeAbovePaise: optionalPaise("A zone's free delivery amount"),
  active: Joi.boolean().default(true),
}).custom((zone: { name: string; pincodes: string[]; pincodePrefixes: string[]; states: string[] }, helpers) => {
  if (zone.pincodes.length + zone.pincodePrefixes.length + zone.states.length === 0) {
    return helpers.message({ custom: `Zone "${zone.name}" needs at least one PIN code or state` });
  }
  return zone;
});

const paiseField = (label: string) =>
  Joi.number().integer().min(0).max(MAX_PAISE).required().messages({
    "number.base": `Enter the ${label}`,
    "number.min": `The ${label} can't be negative`,
    "number.max": `The ${label} is too large`,
  });

const distancePricingSchema = Joi.alternatives().try(
  Joi.object({
    kind: Joi.string().valid("bands").required(),
    bands: Joi.array()
      .items(
        Joi.object({
          uptoKm: Joi.number().greater(0).max(1000).required().messages({
            "number.greater": "Each distance band must end above 0 km",
            "number.base": "Enter the km each band goes up to",
          }),
          feePaise: paiseField("band's charge"),
        }),
      )
      .min(1)
      .max(20)
      .required()
      .messages({ "array.min": "Add at least one distance band" }),
  }),
  Joi.object({
    kind: Joi.string().valid("perKm").required(),
    baseKm: Joi.number().min(0).max(1000).required(),
    basePaise: paiseField("base charge"),
    perKmPaise: paiseField("charge per km"),
  }),
);

export const shopDeliverySettingsSchema = Joi.object({
  enabled: Joi.boolean().required(),
  mode: Joi.string().valid("flat", "zones", "distance").optional(),
  originLat: Joi.number().min(6).max(37.5).allow(null).optional().messages({ "number.min": "The shop's location must be in India", "number.max": "The shop's location must be in India" }),
  originLng: Joi.number().min(68).max(97.5).allow(null).optional().messages({ "number.min": "The shop's location must be in India", "number.max": "The shop's location must be in India" }),
  locationMethod: Joi.string().valid("pincode", "pin").optional(),
  roadFactor: Joi.number().min(1).max(3).optional().messages({ "number.min": "The road factor must be from 1 to 3", "number.max": "The road factor must be from 1 to 3" }),
  maxDistanceKm: Joi.number().greater(0).max(1000).allow(null).optional().messages({ "number.greater": "The maximum distance must be above 0 km" }),
  distancePricing: distancePricingSchema.allow(null).optional(),
  deliverOutsideZones: Joi.boolean().optional(),
  zones: Joi.array().items(zoneSchema).max(100).optional(),
  label: Joi.string().trim().max(40).allow("").optional().messages({
    "string.max": "The delivery name must be 40 characters or less",
  }),
  flatFeePaise: Joi.number().integer().min(0).max(MAX_PAISE).required().messages({
    "number.base": "Enter the delivery charge",
    "number.min": "The delivery charge can't be negative",
    "number.max": "The delivery charge is too large",
  }),
  freeAbovePaise: optionalPaise("Free delivery amount"),
  freeAfterCoupon: Joi.boolean().optional(),
  gstPercent: Joi.number().integer().min(0).max(100).allow(null).optional().messages({
    "number.base": "GST percent must be a whole number from 0 to 100",
    "number.min": "GST percent must be a whole number from 0 to 100",
    "number.max": "GST percent must be a whole number from 0 to 100",
  }),
}).custom(
  (
    input: { enabled: boolean; mode?: string; zones?: { active: boolean }[]; originLat?: number | null; originLng?: number | null; distancePricing?: unknown },
    helpers,
  ) => {
    if (input.enabled && input.mode === "zones" && input.zones && !input.zones.some((zone) => zone.active)) {
      return helpers.message({ custom: "Add at least one switched-on zone, or charge the same everywhere" });
    }
    if (input.enabled && input.mode === "distance") {
      if (input.originLat == null || input.originLng == null) {
        return helpers.message({ custom: "Set the shop's location before charging by distance" });
      }
      if (!input.distancePricing) return helpers.message({ custom: "Set the prices by distance" });
    }
    return input;
  },
);
