import { allow } from "./rule.js";

/** /api/websites/:id/appointments (bookings) and /appointments/slots. Booking rules and WhatsApp are the owner's. */
export const APPOINTMENT_RULES = allow("appointments.manage", "GET /bookings", "PATCH /bookings/:id", "GET /settings");
export const SLOT_RULES = allow("appointments.manage", "GET /", "POST /", "POST /delete", "PATCH /:id");

/** /api/websites/:id/rooms: the front desk. Room types, prices, settings and refunds are the owner's. */
export const ROOM_RULES = [
  ...allow(
    "rooms.manage",
    "GET /",
    "GET /bookings",
    "POST /bookings",
    "GET /today",
    "GET /desk-availability",
    "GET /bookings/:id",
    "GET /bookings/:id/receipt",
    "PATCH /bookings/:id",
    "POST /bookings/:id/check-in",
    "POST /bookings/:id/undo-check-in",
    "POST /bookings/:id/check-out",
    "POST /bookings/:id/payments",
    "POST /bookings/:id/pay-link-email",
    "GET /calendar",
    "GET /calendar/night",
    "GET /blocks",
    "POST /blocks",
    "DELETE /blocks/:id",
    "GET /room-chart",
    "GET /bookings/:id/rooms",
    "PUT /bookings/:id/rooms",
    "POST /bookings/:id/rooms/auto",
    "GET /pricing",
    "POST /quote",
  ),
  // Cancelling can also refund: allowed only without one.
  ...allow("rooms.manage", "POST /bookings/:id/cancel").map((rule) => ({
    ...rule,
    needsFor: (body: unknown) => ((body as { refundPaise?: unknown } | undefined)?.refundPaise ? [] : rule.needs),
  })),
];

/** /api/websites/:id/newsletter. */
export const NEWSLETTER_RULES = allow(
  "newsletter.manage",
  "GET /",
  "GET /subscribers",
  "GET /campaigns",
  "POST /campaigns",
  "POST /campaigns/preview",
  "GET /campaigns/:id",
  "PUT /campaigns/:id",
  "DELETE /campaigns/:id",
  "POST /campaigns/:id/duplicate",
  "POST /campaigns/:id/test",
  "POST /campaigns/:id/send",
  "POST /campaigns/:id/schedule",
  "POST /campaigns/:id/unschedule",
  "GET /templates",
  "POST /templates",
  "DELETE /templates/:id",
);
