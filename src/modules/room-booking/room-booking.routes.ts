import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { requireModule } from "../client-modules/services/require-module.js";
import { roomAdminController as admin } from "./controllers/room-admin.controller.js";
import { roomGuestController as guest } from "./controllers/room-guest.controller.js";
import { ROOMS_MODULE } from "./services/room-site.js";
import {
  roomBookingCancelSchema,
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
roomAdminRouter.get("/bookings/:bookingId", validate(roomBookingParamsSchema, "params"), admin.booking);
roomAdminRouter.post("/bookings/:bookingId/cancel", validate(roomBookingParamsSchema, "params"), validate(roomBookingCancelSchema), admin.cancel);

/** Live site: /api/shop/:websiteId/rooms — guests search, book and pay without an account. */
export const roomGuestRouter = Router({ mergeParams: true });
roomGuestRouter.use(validate(roomGuestParamsSchema.unknown(true), "params"));
roomGuestRouter.get("/", rateLimit({ name: "rooms-catalog", max: 120, windowSeconds: MINUTE }), guest.catalog);
roomGuestRouter.get("/availability", rateLimit({ name: "rooms-availability", max: 60, windowSeconds: MINUTE }), validate(roomStaySchema, "query"), guest.availability);
// Each attempt holds rooms for a while, so starting is slowed down hard.
roomGuestRouter.post("/bookings", rateLimit({ name: "rooms-book", max: 8, windowSeconds: 10 * MINUTE }), validate(roomStartSchema), guest.start);
roomGuestRouter.post("/bookings/confirm", rateLimit({ name: "rooms-confirm", max: 30, windowSeconds: MINUTE }), validate(roomConfirmSchema), guest.confirm);
roomGuestRouter.post("/bookings/release", rateLimit({ name: "rooms-release", max: 30, windowSeconds: MINUTE }), validate(roomReleaseSchema), guest.release);
