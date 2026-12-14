/** Visitor side: book a slot, see My Appointments, cancel, reschedule. The visitor must be signed in. */
import { AppError } from "../../common/errors/AppError.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { claimSlot } from "./appointment-availability.js";
import { bookingSelect, canChange, toBookingView, type AppointmentBookingView } from "./appointment-booking.view.js";
import { notifyOwner, sendBookingEmail } from "./appointment-emails.js";
import { bookingRules, openBookingSite } from "./appointment-site.js";
import { toWhatsAppNumber } from "../whatsapp/services/whatsapp-phone.js";
import { bookingWhatsAppOpen } from "./appointment-whatsapp.js";

export type BookInput = { slotId: string; note?: string; phone?: string; whatsappUpdates?: boolean };

/** Shown with My Appointments: whether to offer "Send me updates on WhatsApp", and the number to prefill. */
export type BookingWhatsAppOffer = { available: boolean; phone: string | null };

/** Past bookings shown in My Appointments. */
const PAST_LIMIT = 30;

async function ownBooking(websiteId: string, customerId: string, bookingId: string) {
  const booking = await prisma.appointmentBooking.findFirst({ where: { id: bookingId, websiteId, customerId }, select: { ...bookingSelect, slotId: true } });
  if (!booking) throw new AppError(404, "Appointment not found.", "APPOINTMENT_NOT_FOUND");
  return booking;
}

function tooLate(cutoffHours: number): AppError {
  const when = cutoffHours > 0 ? `less than ${cutoffHours} hour${cutoffHours === 1 ? "" : "s"} before it starts` : "after it has started";
  return new AppError(409, `This appointment can't be changed ${when}. Please contact us instead.`, "APPOINTMENT_LOCKED");
}

export class AppointmentBookingService {
  async book(websiteId: string, customerId: string, input: BookInput): Promise<AppointmentBookingView> {
    const site = await openBookingSite(websiteId);
    const rules = await bookingRules(websiteId);
    const customer = await prisma.shopCustomer.findFirst({ where: { id: customerId, websiteId }, select: { fullName: true, email: true, phone: true } });
    if (!customer) throw new AppError(401, "Please sign in again.", "UNAUTHORIZED");
    const phone = input.phone?.trim() || customer.phone;
    const whatsappUpdates = Boolean(input.whatsappUpdates) && (await bookingWhatsAppOpen(websiteId));
    if (whatsappUpdates && !toWhatsAppNumber(phone)) {
      throw new AppError(400, "Enter your WhatsApp number.", "VALIDATION_ERROR", [{ path: ["phone"], message: "Enter your WhatsApp number, e.g. 98765 43210" }]);
    }

    const booking = await prisma.$transaction(async (tx) => {
      const slot = await claimSlot(tx, websiteId, input.slotId);
      const dup = await tx.appointmentBooking.findFirst({ where: { slotId: slot.id, customerId, status: { in: ["PENDING", "CONFIRMED"] } }, select: { id: true } });
      if (dup) throw new AppError(409, "You have already booked this time.", "ALREADY_BOOKED");
      return tx.appointmentBooking.create({
        data: {
          websiteId,
          clientId: site.clientId,
          slotId: slot.id,
          customerId,
          startsAt: slot.startsAt,
          endsAt: slot.endsAt,
          status: rules.autoConfirm ? "CONFIRMED" : "PENDING",
          confirmedAt: rules.autoConfirm ? new Date() : null,
          fullName: customer.fullName,
          email: customer.email,
          phone,
          whatsappUpdates,
          note: input.note?.trim() || null,
        },
        select: bookingSelect,
      });
    });
    logger.info({ websiteId, bookingId: booking.id }, "Appointment booked");
    await sendBookingEmail(rules.autoConfirm ? "confirmed" : "requested", site, booking);
    notifyOwner(site, "booked", booking);
    return { ...toBookingView(booking), canChange: canChange(booking, rules.changeCutoffHours) };
  }

  async whatsappOffer(websiteId: string, customerId: string): Promise<BookingWhatsAppOffer> {
    if (!(await bookingWhatsAppOpen(websiteId))) return { available: false, phone: null };
    const customer = await prisma.shopCustomer.findFirst({ where: { id: customerId, websiteId }, select: { phone: true } });
    return { available: true, phone: customer?.phone ?? null };
  }

  /** Upcoming bookings (soonest first), then recent past and cancelled ones. */
  async listMine(websiteId: string, customerId: string): Promise<AppointmentBookingView[]> {
    await openBookingSite(websiteId);
    const rules = await bookingRules(websiteId);
    const now = new Date();
    const [upcoming, past] = await Promise.all([
      prisma.appointmentBooking.findMany({ where: { websiteId, customerId, endsAt: { gte: now } }, orderBy: { startsAt: "asc" }, select: bookingSelect }),
      prisma.appointmentBooking.findMany({ where: { websiteId, customerId, endsAt: { lt: now } }, orderBy: { startsAt: "desc" }, take: PAST_LIMIT, select: bookingSelect }),
    ]);
    return [...upcoming, ...past].map((row) => ({ ...toBookingView(row), canChange: canChange(row, rules.changeCutoffHours, now) }));
  }

  async cancel(websiteId: string, customerId: string, bookingId: string, reason?: string): Promise<AppointmentBookingView> {
    const site = await openBookingSite(websiteId);
    const rules = await bookingRules(websiteId);
    const current = await ownBooking(websiteId, customerId, bookingId);
    if (current.status === "CANCELLED") return toBookingView(current);
    if (!canChange(current, rules.changeCutoffHours)) throw tooLate(rules.changeCutoffHours);
    const booking = await prisma.appointmentBooking.update({
      where: { id: bookingId },
      data: { status: "CANCELLED", cancelledBy: "customer", cancelReason: reason?.trim() || null, cancelledAt: new Date() },
      select: bookingSelect,
    });
    await sendBookingEmail("cancelled", site, booking);
    notifyOwner(site, "cancelled", booking);
    return { ...toBookingView(booking), canChange: false };
  }

  /** Moves the booking to another slot; the old place opens up for others at once. */
  async reschedule(websiteId: string, customerId: string, bookingId: string, slotId: string): Promise<AppointmentBookingView> {
    const site = await openBookingSite(websiteId);
    const rules = await bookingRules(websiteId);
    const current = await ownBooking(websiteId, customerId, bookingId);
    if (!canChange(current, rules.changeCutoffHours)) throw tooLate(rules.changeCutoffHours);
    if (current.slotId === slotId) throw new AppError(400, "Pick a different time.", "VALIDATION_ERROR");

    const booking = await prisma.$transaction(async (tx) => {
      const slot = await claimSlot(tx, websiteId, slotId);
      return tx.appointmentBooking.update({
        where: { id: bookingId },
        data: {
          slotId: slot.id,
          startsAt: slot.startsAt,
          endsAt: slot.endsAt,
          status: rules.autoConfirm ? "CONFIRMED" : "PENDING",
          confirmedAt: rules.autoConfirm ? new Date() : null,
          reminderSentAt: null,
        },
        select: bookingSelect,
      });
    });
    await sendBookingEmail(rules.autoConfirm ? "rescheduled" : "requested", site, booking);
    notifyOwner(site, "rescheduled", booking);
    return { ...toBookingView(booking), canChange: canChange(booking, rules.changeCutoffHours) };
  }
}

export const appointmentBookingService = new AppointmentBookingService();
