import { Router, type NextFunction, type Request, type Response } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { authenticateShopCustomer } from "../shop/middleware/authenticate-shop-customer.js";
import { appointmentAdminService, type BookingListQuery } from "./appointment-admin.service.js";
import { openSlots } from "./appointment-availability.js";
import { appointmentBookingService, type BookInput } from "./appointment-booking.service.js";
import type { BookingStatusLabel } from "./appointment-booking.view.js";
import { openBookingSite, type BookingRules } from "./appointment-site.js";
import {
  adminBookingParamsSchema,
  adminParamsSchema,
  bookSchema,
  cancelSchema,
  listBookingsQuerySchema,
  openSlotsQuerySchema,
  rescheduleSchema,
  rulesSchema,
  setStatusSchema,
  siteBookingParamsSchema,
  siteParamsSchema,
} from "./appointment-booking.validator.js";
import { APPOINTMENT_RULES } from "../team/rules/booking-rules.js";
import { staffGate } from "../team/staff-gate.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);
const site = (req: Request) => String(req.params.websiteId);
const customer = (req: Request) => req.shopCustomer!.id;

/** Visitors on the live site: /api/shop/:websiteId/appointments */
export const siteAppointmentsRouter = Router({ mergeParams: true });

siteAppointmentsRouter.get(
  "/slots",
  validate(siteParamsSchema, "params"),
  validate(openSlotsQuerySchema, "query"),
  handle(async (req, res) => {
    await openBookingSite(site(req));
    res.json({ slots: await openSlots(site(req), req.query as { from?: string; to?: string }) });
  }),
);

siteAppointmentsRouter.get(
  "/mine",
  validate(siteParamsSchema, "params"),
  authenticateShopCustomer,
  handle(async (req, res) => {
    const [appointments, whatsapp] = await Promise.all([
      appointmentBookingService.listMine(site(req), customer(req)),
      appointmentBookingService.whatsappOffer(site(req), customer(req)),
    ]);
    res.json({ appointments, whatsapp });
  }),
);

siteAppointmentsRouter.post(
  "/",
  validate(siteParamsSchema, "params"),
  authenticateShopCustomer,
  rateLimit({ name: "appointment-book", max: 20, windowSeconds: 3600 }),
  validate(bookSchema),
  handle(async (req, res) => {
    res.status(201).json({ appointment: await appointmentBookingService.book(site(req), customer(req), req.body as BookInput) });
  }),
);

siteAppointmentsRouter.post(
  "/:bookingId/cancel",
  validate(siteBookingParamsSchema, "params"),
  authenticateShopCustomer,
  validate(cancelSchema),
  handle(async (req, res) => {
    const body = req.body as { reason?: string };
    res.json({ appointment: await appointmentBookingService.cancel(site(req), customer(req), String(req.params.bookingId), body.reason) });
  }),
);

siteAppointmentsRouter.post(
  "/:bookingId/reschedule",
  validate(siteBookingParamsSchema, "params"),
  authenticateShopCustomer,
  validate(rescheduleSchema),
  handle(async (req, res) => {
    const { slotId } = req.body as { slotId: string };
    res.json({ appointment: await appointmentBookingService.reschedule(site(req), customer(req), String(req.params.bookingId), slotId) });
  }),
);

/** Website owner: /api/websites/:id/appointments (bookings and rules; slots have their own router). */
export const adminAppointmentsRouter = Router({ mergeParams: true });
adminAppointmentsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(APPOINTMENT_RULES));
const websiteId = (req: Request) => String(req.params.id);

adminAppointmentsRouter.get(
  "/bookings",
  validate(adminParamsSchema, "params"),
  validate(listBookingsQuerySchema, "query"),
  handle(async (req, res) => {
    res.json(await appointmentAdminService.list(websiteId(req), req.user!, req.query as BookingListQuery));
  }),
);

adminAppointmentsRouter.patch(
  "/bookings/:bookingId",
  validate(adminBookingParamsSchema, "params"),
  validate(setStatusSchema),
  handle(async (req, res) => {
    const body = req.body as { status: BookingStatusLabel; reason?: string };
    res.json({ appointment: await appointmentAdminService.setStatus(websiteId(req), String(req.params.bookingId), req.user!, body.status, body.reason) });
  }),
);

adminAppointmentsRouter.get(
  "/settings",
  validate(adminParamsSchema, "params"),
  handle(async (req, res) => {
    res.json({ settings: await appointmentAdminService.getRules(websiteId(req), req.user!) });
  }),
);

adminAppointmentsRouter.put(
  "/settings",
  validate(adminParamsSchema, "params"),
  validate(rulesSchema),
  handle(async (req, res) => {
    res.json({ settings: await appointmentAdminService.saveRules(websiteId(req), req.user!, req.body as Partial<BookingRules>) });
  }),
);
