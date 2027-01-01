import Joi from "joi";
import { BOOKING_STATUSES, HOTEL_PAYMENT_METHODS, OCCUPANCIES, PAY_PLANS, PAYMENT_MODES, ROOM_KINDS } from "../types/room-booking.types.js";
import { EXTRA_UNITS, PROMOTION_KINDS } from "../types/room-prices.types.js";

const RUPEE = 100;
const MAX_RATE_PAISE = 10_000_000 * RUPEE;
const date = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Pick a valid date.", "any.required": "Pick your dates." });
const time = Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).messages({ "string.pattern.base": "Enter a time like 12:00." });
const guid = Joi.string().guid();
const price = (label: string) =>
  Joi.number().integer().min(0).max(MAX_RATE_PAISE).required().messages({ "number.base": `Enter the ${label} price.`, "any.required": `Enter the ${label} price.`, "number.max": "That price is too large." });

/** Optional extras ticked and an offer code typed, on every booking that is priced. */
const priceChoices = {
  extraIds: Joi.array().items(guid).max(50).default([]),
  code: Joi.string().trim().max(30).allow("", null),
};

export const roomSiteParamsSchema = Joi.object({ id: guid.required() });
export const roomTypeParamsSchema = Joi.object({ id: guid.required(), roomTypeId: guid.required() });
export const roomBookingParamsSchema = Joi.object({ id: guid.required(), bookingId: guid.required() });
export const roomGuestParamsSchema = Joi.object({ websiteId: guid.required() });

export const roomTypeSchema = Joi.object({
  name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Enter the room type's name.", "any.required": "Enter the room type's name." }),
  kind: Joi.string().valid(...ROOM_KINDS).required(),
  description: Joi.string().trim().max(2000).allow("", null),
  facilities: Joi.array().items(Joi.string().trim().max(60)).max(30).default([]),
  images: Joi.array().items(Joi.string().trim().uri({ scheme: ["http", "https"] }).max(1000)).max(12).default([]).messages({ "array.max": "Add up to 12 photos." }),
  rooms: Joi.array()
    .items(Joi.object({ id: guid, number: Joi.string().trim().min(1).max(20).required().messages({ "string.max": "A room number can be up to 20 characters." }) }))
    .min(1)
    .max(1000)
    .required()
    .messages({ "array.min": "Add at least one room number.", "any.required": "Add the room numbers." }),
  singlePaise: price("single"),
  doublePaise: price("double"),
  maxChildren: Joi.number().integer().min(0).max(10).default(2),
  active: Joi.boolean().default(true),
  sortOrder: Joi.number().integer().min(0).max(10_000),
});

export const roomSettingsSchema = Joi.object({
  taxBps: Joi.number().integer().min(0).max(5000).messages({ "number.max": "Tax can be up to 50%." }),
  checkInTime: time,
  checkOutTime: time,
  maxNights: Joi.number().integer().min(1).max(365),
  advanceDays: Joi.number().integer().min(1).max(730),
  policy: Joi.string().trim().max(2000).allow("", null),
  notifyEmail: Joi.string().trim().email({ tlds: { allow: false } }).max(254).allow("", null).messages({ "string.email": "Enter a valid email address." }),
  paymentMode: Joi.string().valid(...PAYMENT_MODES),
  advanceBps: Joi.number().integer().min(500).max(9500).messages({ "number.min": "The advance must be at least 5%.", "number.max": "The advance can be up to 95%." }),
}).min(1);

export const roomBookingListSchema = Joi.object({
  search: Joi.string().trim().max(120).allow(""),
  status: Joi.string().valid("ACTIVE", "BALANCE_DUE", "REFUND_PENDING", ...BOOKING_STATUSES),
  today: Joi.string().valid("ARRIVALS", "DEPARTURES", "IN_HOUSE"),
  roomTypeId: guid,
  roomId: guid,
  from: date,
  to: date,
  page: Joi.number().integer().min(1).max(10_000),
});

export const roomBookingCancelSchema = Joi.object({
  reason: Joi.string().trim().max(500).allow("", null),
  notifyGuest: Joi.boolean().default(true),
  refundPaise: Joi.number().integer().min(0).max(MAX_RATE_PAISE).default(0),
});

const guests = {
  adults: Joi.number().integer().min(1).max(100).required().messages({ "number.min": "At least one adult is needed." }),
  children: Joi.number().integer().min(0).max(100).default(0),
};

export const roomStaySchema = Joi.object({ checkIn: date.required(), checkOut: date.required(), ...guests });

export const roomStartSchema = Joi.object({
  checkIn: date.required(),
  checkOut: date.required(),
  ...guests,
  lines: Joi.array()
    .items(Joi.object({ roomTypeId: guid.required(), occupancy: Joi.string().valid(...OCCUPANCIES).required(), rooms: Joi.number().integer().min(0).max(50).required() }))
    .min(1)
    .max(20)
    .required()
    .messages({ "array.min": "Choose at least one room." }),
  payPlan: Joi.string().valid(...PAY_PLANS),
  ...priceChoices,
  guest: Joi.object({
    name: Joi.string().trim().min(2).max(120).required().messages({ "string.empty": "Enter your name.", "string.min": "Enter your name.", "any.required": "Enter your name." }),
    phone: Joi.string().trim().pattern(/^\+?[0-9][0-9 -]{6,18}$/).required().messages({ "string.pattern.base": "Enter a valid mobile number.", "string.empty": "Enter your mobile number.", "any.required": "Enter your mobile number." }),
    email: Joi.string().trim().email({ tlds: { allow: false } }).max(254).required().messages({ "string.email": "Enter a valid email address.", "string.empty": "Enter your email.", "any.required": "Enter your email." }),
    address: Joi.string().trim().max(500).allow("", null),
    requests: Joi.string().trim().max(1000).allow("", null),
    whatsappUpdates: Joi.boolean(),
  }).required(),
});

export const roomConfirmSchema = Joi.object({
  bookingId: guid.required(),
  razorpayOrderId: Joi.string().trim().max(64).required(),
  razorpayPaymentId: Joi.string().trim().max(64).required(),
  razorpaySignature: Joi.string().trim().max(256).allow("").default(""),
});

export const roomReleaseSchema = Joi.object({ bookingId: guid.required(), razorpayOrderId: Joi.string().trim().max(64).required() });

export const roomHotelPaymentSchema = Joi.object({
  amountPaise: Joi.number().integer().min(100).max(MAX_RATE_PAISE).required().messages({ "number.min": "Enter the amount received.", "any.required": "Enter the amount received." }),
  method: Joi.string().valid(...HOTEL_PAYMENT_METHODS).required(),
  note: Joi.string().trim().max(300).allow("", null),
});

export const roomPayTokenParamsSchema = Joi.object({ websiteId: guid.required(), token: Joi.string().trim().pattern(/^[A-Za-z0-9_-]{16,40}$/).required() });

export const roomBalanceConfirmSchema = Joi.object({
  razorpayOrderId: Joi.string().trim().max(64).required(),
  razorpayPaymentId: Joi.string().trim().max(64).required(),
  razorpaySignature: Joi.string().trim().max(256).allow("").default(""),
});

export const roomCalendarSchema = Joi.object({ from: date.required(), days: Joi.number().integer().min(1).max(62).default(31) });
export const roomNightSchema = Joi.object({ date: date.required() });
export const roomBlockParamsSchema = Joi.object({ id: guid.required(), blockId: guid.required() });

export const roomBlockSchema = Joi.object({
  roomTypeId: guid.required().messages({ "any.required": "Choose the room type." }),
  from: date.required(),
  to: date.required(),
  rooms: Joi.number().integer().min(1).max(1000).messages({ "number.min": "Block at least one room." }),
  roomIds: Joi.array().items(guid).max(1000),
  reason: Joi.string().trim().max(200).allow("", null),
});

export const roomRefundSchema = Joi.object({
  amountPaise: Joi.number().integer().min(100).max(MAX_RATE_PAISE).required().messages({ "number.min": "Enter the amount to refund.", "any.required": "Enter the amount to refund." }),
  note: Joi.string().trim().max(300).allow("", null),
});

export const roomRefundParamsSchema = Joi.object({ id: guid.required(), bookingId: guid.required(), refundId: guid.required() });

const lineList = Joi.array()
  .items(Joi.object({ roomTypeId: guid.required(), occupancy: Joi.string().valid(...OCCUPANCIES).required(), rooms: Joi.number().integer().min(0).max(50).required() }))
  .min(1)
  .max(20)
  .required()
  .messages({ "array.min": "Choose at least one room." });

const deskGuest = Joi.object({
  name: Joi.string().trim().min(2).max(120).required().messages({ "string.empty": "Enter the guest's name.", "string.min": "Enter the guest's name.", "any.required": "Enter the guest's name." }),
  phone: Joi.string().trim().pattern(/^\+?[0-9][0-9 -]{6,18}$/).required().messages({ "string.pattern.base": "Enter a valid mobile number.", "string.empty": "Enter the mobile number.", "any.required": "Enter the mobile number." }),
  email: Joi.string().trim().email({ tlds: { allow: false } }).max(254).allow("", null).messages({ "string.email": "Enter a valid email address." }),
  address: Joi.string().trim().max(500).allow("", null),
  requests: Joi.string().trim().max(1000).allow("", null),
  whatsappUpdates: Joi.boolean(),
});

export const roomDeskAvailabilitySchema = Joi.object({ checkIn: date.required(), checkOut: date.required(), ...guests, exceptBookingId: guid });

export const roomDeskBookingSchema = Joi.object({
  checkIn: date.required(),
  checkOut: date.required(),
  ...guests,
  lines: lineList,
  ...priceChoices,
  guest: deskGuest.required(),
  payment: Joi.alternatives()
    .try(
      Joi.object({
        mode: Joi.string().valid("DESK").required(),
        amountPaise: Joi.number().integer().min(100).max(MAX_RATE_PAISE).required().messages({ "number.min": "Enter the amount paid.", "any.required": "Enter the amount paid." }),
        method: Joi.string().valid(...HOTEL_PAYMENT_METHODS).required(),
        note: Joi.string().trim().max(300).allow("", null),
      }),
      Joi.object({ mode: Joi.string().valid("LINK").required(), plan: Joi.string().valid(...PAY_PLANS).required() }),
      Joi.object({ mode: Joi.string().valid("LATER").required() }),
    )
    .required(),
  notifyGuest: Joi.boolean().default(true),
});

export const roomBookingEditSchema = Joi.object({
  guest: deskGuest,
  stay: Joi.object({ checkIn: date.required(), checkOut: date.required(), ...guests, lines: lineList, extraIds: Joi.array().items(guid).max(50), code: priceChoices.code }),
  notifyGuest: Joi.boolean().default(false),
}).or("guest", "stay");

export const roomAssignSchema = Joi.object({ roomIds: Joi.array().items(guid).max(100).required() });

export const roomQuoteSchema = Joi.object({ checkIn: date.required(), checkOut: date.required(), ...guests, lines: lineList, ...priceChoices });

export const roomPricingParamsSchema = Joi.object({ id: guid.required(), itemId: guid.required() });

const name = (what: string) => Joi.string().trim().min(1).max(120).required().messages({ "string.empty": `Enter a name for the ${what}.`, "any.required": `Enter a name for the ${what}.` });
const typeIds = Joi.array().items(guid).max(50).default([]);

export const roomRateSchema = Joi.object({
  name: name("date price"),
  roomTypeIds: typeIds,
  from: date.required(),
  to: date.required(),
  weekdays: Joi.array().items(Joi.number().integer().min(0).max(6)).max(7).default([]),
  singlePaise: price("single"),
  doublePaise: price("double"),
  active: Joi.boolean().default(true),
});

export const roomPromotionSchema = Joi.object({
  name: name("offer"),
  code: Joi.string()
    .trim()
    .pattern(/^[A-Za-z0-9_-]{3,30}$/)
    .allow("", null)
    .messages({ "string.pattern.base": "A code is 3 to 30 letters or numbers, no spaces." }),
  kind: Joi.string().valid(...PROMOTION_KINDS).required(),
  value: Joi.number().integer().min(1).max(MAX_RATE_PAISE).required().messages({ "number.min": "Enter the discount.", "any.required": "Enter the discount." }),
  minNights: Joi.number().integer().min(1).max(365).default(1),
  roomTypeIds: typeIds,
  stayFrom: date.allow(null, ""),
  stayTo: date.allow(null, ""),
  maxUses: Joi.number().integer().min(1).max(1_000_000).allow(null).default(null),
  active: Joi.boolean().default(true),
});

export const roomExtraSchema = Joi.object({
  name: name("extra charge"),
  description: Joi.string().trim().max(300).allow("", null),
  pricePaise: Joi.number().integer().min(100).max(MAX_RATE_PAISE).required().messages({ "number.min": "Enter the price.", "any.required": "Enter the price." }),
  per: Joi.string().valid(...EXTRA_UNITS).required(),
  optional: Joi.boolean().default(true),
  active: Joi.boolean().default(true),
});

export const roomDeskQuoteSchema = roomQuoteSchema.keys({ exceptBookingId: guid });

export const roomReportSchema = Joi.object({ from: date.optional(), to: date.optional() });
export const roomReportDownloadSchema = roomReportSchema.keys({ format: Joi.string().valid("xlsx", "pdf").required() });

export const roomWhatsAppSchema = Joi.object({ enabled: Joi.boolean().required() });
