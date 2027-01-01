import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { requireModule } from "../client-modules/services/require-module.js";
import { roomAdminController as admin } from "./controllers/room-admin.controller.js";
import { roomGuestController as guest } from "./controllers/room-guest.controller.js";
import { roomNumbersController as numbers } from "./controllers/room-numbers.controller.js";
import { roomPayController as pay } from "./controllers/room-pay.controller.js";
import { roomPricesController as prices } from "./controllers/room-prices.controller.js";
import { roomReportsController as reports } from "./controllers/room-reports.controller.js";
import { roomWhatsAppController as whatsapp } from "./controllers/room-whatsapp.controller.js";
import { ROOMS_MODULE } from "./services/room-site.js";
import {
  roomAssignSchema,
  roomDeskQuoteSchema,
  roomExtraSchema,
  roomPricingParamsSchema,
  roomPromotionSchema,
  roomQuoteSchema,
  roomReportDownloadSchema,
  roomReportSchema,
  roomWhatsAppSchema,
  roomRateSchema,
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
import { ROOM_RULES } from "../team/rules/booking-rules.js";
import { staffGate } from "../team/staff-gate.js";

const MINUTE = 60;

/** Website owner: /api/websites/:id/rooms — Rooms page (room types, settings, bookings). */
export const roomAdminRouter = Router({ mergeParams: true });
roomAdminRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(ROOM_RULES));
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
roomAdminRouter.get("/bookings/:bookingId/receipt", validate(roomBookingParamsSchema, "params"), rateLimit({ name: "rooms-receipt-staff", max: 30, windowSeconds: MINUTE }), admin.receipt);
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
roomAdminRouter.get("/room-chart", validate(roomCalendarSchema, "query"), numbers.chart);
roomAdminRouter.get("/bookings/:bookingId/rooms", validate(roomBookingParamsSchema, "params"), numbers.choices);
roomAdminRouter.put("/bookings/:bookingId/rooms", validate(roomBookingParamsSchema, "params"), validate(roomAssignSchema), numbers.set);
roomAdminRouter.post("/bookings/:bookingId/rooms/auto", validate(roomBookingParamsSchema, "params"), numbers.auto);
roomAdminRouter.get("/pricing", prices.list);
roomAdminRouter.post("/quote", validate(roomDeskQuoteSchema), prices.quote);
const item = validate(roomPricingParamsSchema, "params");
roomAdminRouter.post("/rates", validate(roomRateSchema), prices.saveRate);
roomAdminRouter.put("/rates/:itemId", item, validate(roomRateSchema), prices.saveRate);
roomAdminRouter.delete("/rates/:itemId", item, prices.removeRate);
roomAdminRouter.post("/offers", validate(roomPromotionSchema), prices.savePromotion);
roomAdminRouter.put("/offers/:itemId", item, validate(roomPromotionSchema), prices.savePromotion);
roomAdminRouter.delete("/offers/:itemId", item, prices.removePromotion);
roomAdminRouter.post("/extras", validate(roomExtraSchema), prices.saveExtra);
roomAdminRouter.put("/extras/:itemId", item, validate(roomExtraSchema), prices.saveExtra);
roomAdminRouter.delete("/extras/:itemId", item, prices.removeExtra);
// Reports are the owner's: ROOM_RULES leaves them out, so staff are turned away.
roomAdminRouter.get("/reports", validate(roomReportSchema, "query"), reports.report);
// Each PDF is printed by a browser, so downloads are slowed down.
// Guest updates on WhatsApp are the owner's too.
roomAdminRouter.get("/whatsapp", whatsapp.get);
roomAdminRouter.put("/whatsapp", validate(roomWhatsAppSchema), whatsapp.setEnabled);
roomAdminRouter.post("/whatsapp/templates", rateLimit({ name: "rooms-whatsapp-templates", max: 10, windowSeconds: 60 * MINUTE }), whatsapp.submitTemplates);
roomAdminRouter.get("/reports/download", rateLimit({ name: "rooms-report-download", max: 10, windowSeconds: MINUTE }), validate(roomReportDownloadSchema, "query"), reports.download);

/** Live site: /api/shop/:websiteId/rooms — guests search, book and pay without an account. */
export const roomGuestRouter = Router({ mergeParams: true });
roomGuestRouter.use(validate(roomGuestParamsSchema.unknown(true), "params"));
roomGuestRouter.get("/", rateLimit({ name: "rooms-catalog", max: 120, windowSeconds: MINUTE }), guest.catalog);
roomGuestRouter.get("/availability", rateLimit({ name: "rooms-availability", max: 60, windowSeconds: MINUTE }), validate(roomStaySchema, "query"), guest.availability);
roomGuestRouter.post("/quote", rateLimit({ name: "rooms-quote", max: 90, windowSeconds: MINUTE }), validate(roomQuoteSchema), guest.quote);
// Each attempt holds rooms for a while, so starting is slowed down hard.
roomGuestRouter.post("/bookings", rateLimit({ name: "rooms-book", max: 8, windowSeconds: 10 * MINUTE }), validate(roomStartSchema), guest.start);
roomGuestRouter.post("/bookings/confirm", rateLimit({ name: "rooms-confirm", max: 30, windowSeconds: MINUTE }), validate(roomConfirmSchema), guest.confirm);
roomGuestRouter.post("/bookings/release", rateLimit({ name: "rooms-release", max: 30, windowSeconds: MINUTE }), validate(roomReleaseSchema), guest.release);
// The guest's "pay balance" link from their email: a small page of its own, so it works whatever the site looks like.
const payLimit = rateLimit({ name: "rooms-pay", max: 30, windowSeconds: MINUTE });
roomGuestRouter.get("/pay/:token", payLimit, validate(roomPayTokenParamsSchema, "params"), pay.page);
roomGuestRouter.get("/pay/:token/state", payLimit, validate(roomPayTokenParamsSchema, "params"), pay.state);
roomGuestRouter.post("/pay/:token/start", payLimit, validate(roomPayTokenParamsSchema, "params"), pay.start);
// Each receipt is printed by a browser, so downloads are slowed down.
roomGuestRouter.get("/receipt/:token", rateLimit({ name: "rooms-receipt", max: 10, windowSeconds: MINUTE }), validate(roomPayTokenParamsSchema, "params"), pay.receipt);
roomGuestRouter.post("/pay/:token/confirm", payLimit, validate(roomPayTokenParamsSchema, "params"), validate(roomBalanceConfirmSchema), pay.confirm);
