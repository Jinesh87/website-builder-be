import Joi from "joi";
import { BOOKING_STATUSES, OCCUPANCIES, ROOM_KINDS } from "../types/room-booking.types.js";

const RUPEE = 100;
const MAX_RATE_PAISE = 10_000_000 * RUPEE;
const date = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Pick a valid date.", "any.required": "Pick your dates." });
const time = Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).messages({ "string.pattern.base": "Enter a time like 12:00." });
const guid = Joi.string().guid();
const price = (label: string) =>
  Joi.number().integer().min(0).max(MAX_RATE_PAISE).required().messages({ "number.base": `Enter the ${label} price.`, "any.required": `Enter the ${label} price.`, "number.max": "That price is too large." });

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
  roomCount: Joi.number().integer().min(1).max(1000).required().messages({ "number.min": "A room type needs at least one room.", "any.required": "Enter how many rooms of this type you have." }),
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
}).min(1);

export const roomBookingListSchema = Joi.object({
  search: Joi.string().trim().max(120).allow(""),
  status: Joi.string().valid("ACTIVE", ...BOOKING_STATUSES),
  from: date,
  to: date,
  page: Joi.number().integer().min(1).max(10_000),
});

export const roomBookingCancelSchema = Joi.object({
  reason: Joi.string().trim().max(500).allow("", null),
  notifyGuest: Joi.boolean().default(true),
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
  guest: Joi.object({
    name: Joi.string().trim().min(2).max(120).required().messages({ "string.empty": "Enter your name.", "string.min": "Enter your name.", "any.required": "Enter your name." }),
    phone: Joi.string().trim().pattern(/^\+?[0-9][0-9 -]{6,18}$/).required().messages({ "string.pattern.base": "Enter a valid mobile number.", "string.empty": "Enter your mobile number.", "any.required": "Enter your mobile number." }),
    email: Joi.string().trim().email({ tlds: { allow: false } }).max(254).required().messages({ "string.email": "Enter a valid email address.", "string.empty": "Enter your email.", "any.required": "Enter your email." }),
    address: Joi.string().trim().max(500).allow("", null),
    requests: Joi.string().trim().max(1000).allow("", null),
  }).required(),
});

export const roomConfirmSchema = Joi.object({
  bookingId: guid.required(),
  razorpayOrderId: Joi.string().trim().max(64).required(),
  razorpayPaymentId: Joi.string().trim().max(64).required(),
  razorpaySignature: Joi.string().trim().max(256).allow("").default(""),
});

export const roomReleaseSchema = Joi.object({ bookingId: guid.required(), razorpayOrderId: Joi.string().trim().max(64).required() });
