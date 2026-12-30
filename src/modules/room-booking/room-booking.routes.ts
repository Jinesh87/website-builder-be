import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { requireModule } from "../client-modules/services/require-module.js";
import { roomAdminController as admin } from "./controllers/room-admin.controller.js";
import { roomGuestController as guest } from "./controllers/room-guest.controller.js";
import { roomPayController as pay } from "./controllers/room-pay.controller.js";
import { ROOMS_MODULE } from "./services/room-site.js";
import {
  roomBalanceConfirmSchema,
  roomBlockParamsSchema,
  roomBlockSchema,
  roomBookingCancelSchema,
  roomBookingEditSchema,
  roomDeskAvailabilitySchema,
  roomDeskBookingSchema,
  roomRefundParamsSchema,
  roomRefundSchema,
  roomCalendarSchema,
  roomHotelPaymentSchema,
  roomNightSchema,
  roomPayTokenParamsSchema,
  roomBookingListSchema,
  roomBookingParamsSchema,
  roomConfirmSchema,
  roomGuestParamsSchema,
  roomReleaseSchema,
  roomSettingsSchema,
  roomSiteParamsSchema,
  roomStartSchema,
  roomStaySchema,
  roomTypeParamsSchema,
  roomTypeSchema,
} from "./validators/room-booking.validator.js";

const MINUTE = 60;

/** Website owner: /api/websites/:id/rooms — Rooms page (room types, settings, bookings). */
export const roomAdminRouter = Router({ mergeParams: true });
roomAdminRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));
roomAdminRouter.use(validate(roomSiteParamsSchema.unknown(true), "params"), requireModule(ROOMS_MODULE));
roomAdminRouter.get("/", admin.overview);
roomAdminRouter.post("/types", validate(roomTypeSchema), admin.createType);
roomAdminRouter.put("/types/:roomTypeId", validate(roomTypeParamsSchema, "params"), validate(roomTypeSchema), admin.updateType);
roomAdminRouter.delete("/types/:roomTypeId", validate(roomTypeParamsSchema, "params"), admin.removeType);
roomAdminRouter.patch("/settings", validate(roomSettingsSchema), admin.saveSettings);
roomAdminRouter.get("/bookings", validate(roomBookingListSchema, "query"), admin.bookings);
roomAdminRouter.post("/bookings", validate(roomDeskBookingSchema), admin.createBooking);
roomAdminRouter.get("/today", admin.today);
roomAdminRouter.get("/desk-availability", validate(roomDeskAvailabilitySchema, "query"), admin.deskAvailability);
roomAdminRouter.get("/bookings/:bookingId", validate(roomBookingParamsSchema, "params"), admin.booking);
roomAdminRouter.post("/bookings/:bookingId/cancel", validate(roomBookingParamsSchema, "params"), validate(roomBookingCancelSchema), admin.cancel);
roomAdminRouter.patch("/bookings/:bookingId", validate(roomBookingParamsSchema, "params"), validate(roomBookingEditSchema), admin.editBooking);
roomAdminRouter.post("/bookings/:bookingId/refunds", validate(roomBookingParamsSchema, "params"), validate(roomRefundSchema), admin.refund);
roomAdminRouter.post("/bookings/:bookingId/refunds/:refundId/done", validate(roomRefundParamsSchema, "params"), admin.refundDone);
roomAdminRouter.post("/bookings/:bookingId/check-in", validate(roomBookingParamsSchema, "params"), admin.checkIn);
roomAdminRouter.post("/bookings/:bookingId/undo-check-in", validate(roomBookingParamsSchema, "params"), admin.undoCheckIn);
roomAdminRouter.post("/bookings/:bookingId/check-out", validate(roomBookingParamsSchema, "params"), admin.checkOut);
roomAdminRouter.post("/bookings/:bookingId/payments", validate(roomBookingParamsSchema, "params"), validate(roomHotelPaymentSchema), admin.recordPayment);
roomAdminRouter.post("/bookings/:bookingId/pay-link-email", validate(roomBookingParamsSchema, "params"), admin.emailPayLink);
roomAdminRouter.get("/calendar", validate(roomCalendarSchema, "query"), admin.calendar);
roomAdminRouter.get("/calendar/night", validate(roomNightSchema, "query"), admin.night);
roomAdminRouter.get("/blocks", admin.blocks);
roomAdminRouter.post("/blocks", validate(roomBlockSchema), admin.block);
roomAdminRouter.delete("/blocks/:blockId", validate(roomBlockParamsSchema, "params"), admin.unblock);

/** Live site: /api/shop/:websiteId/rooms — guests search, book and pay without an account. */
export const roomGuestRouter = Router({ mergeParams: true });
roomGuestRouter.use(validate(roomGuestParamsSchema.unknown(true), "params"));
roomGuestRouter.get("/", rateLimit({ name: "rooms-catalog", max: 120, windowSeconds: MINUTE }), guest.catalog);
roomGuestRouter.get("/availability", rateLimit({ name: "rooms-availability", max: 60, windowSeconds: MINUTE }), validate(roomStaySchema, "query"), guest.availability);
// Each attempt holds rooms for a while, so starting is slowed down hard.
roomGuestRouter.post("/bookings", rateLimit({ name: "rooms-book", max: 8, windowSeconds: 10 * MINUTE }), validate(roomStartSchema), guest.start);
roomGuestRouter.post("/bookings/confirm", rateLimit({ name: "rooms-confirm", max: 30, windowSeconds: MINUTE }), validate(roomConfirmSchema), guest.confirm);
roomGuestRouter.post("/bookings/release", rateLimit({ name: "rooms-release", max: 30, windowSeconds: MINUTE }), validate(roomReleaseSchema), guest.release);
// The guest's "pay balance" link from their email: a small page of its own, so it works whatever the site looks like.
const payLimit = rateLimit({ name: "rooms-pay", max: 30, windowSeconds: MINUTE });
roomGuestRouter.get("/pay/:token", payLimit, validate(roomPayTokenParamsSchema, "params"), pay.page);
roomGuestRouter.get("/pay/:token/state", payLimit, validate(roomPayTokenParamsSchema, "params"), pay.state);
roomGuestRouter.post("/pay/:token/start", payLimit, validate(roomPayTokenParamsSchema, "params"), pay.start);
roomGuestRouter.post("/pay/:token/confirm", payLimit, validate(roomPayTokenParamsSchema, "params"), validate(roomBalanceConfirmSchema), pay.confirm);
