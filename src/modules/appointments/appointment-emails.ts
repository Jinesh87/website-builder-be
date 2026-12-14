/**
 * Emails to the visitor about their booking, and bell notifications to the website owner. Sending never
 * fails the request: a booking is saved even if email is down.
 */
import { logger } from "../../config/logger.js";
import { escapeHtml } from "../email/templates/email.templates.js";
import { emailService } from "../email/services/email.service.js";
import { notificationService } from "../notifications/services/notification.service.js";
import { whenLabel, type BookingSite } from "./appointment-site.js";
import { sendBookingWhatsApp } from "./appointment-whatsapp.js";

export type BookingEmailKind = "requested" | "confirmed" | "cancelled" | "rescheduled" | "reminder" | "completed";

type MailBooking = {
  fullName: string;
  email: string;
  startsAt: Date;
  endsAt: Date;
  cancelReason?: string | null;
  status?: string;
  /** With these, the visitor also gets the update on WhatsApp when they asked for it. */
  id?: string;
  phone?: string | null;
  whatsappUpdates?: boolean;
};

const COPY: Record<BookingEmailKind, { subject: string; heading: string; body: string }> = {
  requested: {
    subject: "Appointment request received – {site}",
    heading: "We got your appointment request",
    body: "Thanks for booking with {site}. Your request is waiting for confirmation; we'll email you as soon as it's confirmed.",
  },
  confirmed: { subject: "Appointment confirmed – {site}", heading: "Your appointment is confirmed", body: "See you then! Your appointment with {site} is confirmed." },
  cancelled: { subject: "Appointment cancelled – {site}", heading: "Your appointment is cancelled", body: "Your appointment with {site} has been cancelled." },
  rescheduled: { subject: "Appointment moved – {site}", heading: "Your appointment has a new time", body: "Your appointment with {site} has been moved to the new time below." },
  reminder: { subject: "Reminder: your appointment with {site}", heading: "Your appointment is coming up", body: "This is a friendly reminder of your appointment with {site}." },
  completed: { subject: "Thanks for visiting {site}", heading: "Thanks for coming", body: "Your appointment with {site} is marked as completed. We hope to see you again." },
};

function render(kind: BookingEmailKind, site: BookingSite, booking: MailBooking) {
  const fill = (text: string) => text.replaceAll("{site}", site.name);
  const copy = COPY[kind];
  const when = whenLabel(booking.startsAt, booking.endsAt);
  const manageUrl = `${site.baseUrl}/account`;
  const reason = kind === "cancelled" && booking.cancelReason?.trim() ? `Reason: ${booking.cancelReason.trim()}` : "";
  const showManage = kind !== "cancelled" && kind !== "completed";
  const lines = [`Hi ${booking.fullName || "there"},`, fill(copy.body), `When: ${when} (India time)`, reason, showManage ? `View, reschedule or cancel: ${manageUrl}` : ""].filter(Boolean);
  const p = (text: string) => `<p style="margin:0 0 14px;line-height:1.55;">${text}</p>`;
  const html = `<div style="font-family:Arial,sans-serif;color:#1f2430;max-width:560px;margin:0 auto;padding:24px;">
<p style="margin:0 0 18px;font-weight:bold;font-size:16px;">${escapeHtml(site.name)}</p>
<h1 style="margin:0 0 16px;font-size:20px;">${escapeHtml(copy.heading)}</h1>
${p(escapeHtml(`Hi ${booking.fullName || "there"},`))}${p(escapeHtml(fill(copy.body)))}
<p style="margin:0 0 14px;padding:12px 14px;background:#f3f5f9;border-radius:8px;"><b>When:</b> ${escapeHtml(when)} <span style="color:#7a8090;">(India time)</span></p>
${reason ? p(escapeHtml(reason)) : ""}${showManage ? p(`<a href="${escapeHtml(manageUrl)}" style="color:#2563eb;">View, reschedule or cancel your appointment</a>`) : ""}
</div>`;
  return { subject: fill(copy.subject), html, text: lines.join("\n\n") };
}

/** Emails the visitor, and sends the same update on WhatsApp in the background when they asked for it. */
export async function sendBookingEmail(kind: BookingEmailKind, site: BookingSite, booking: MailBooking): Promise<boolean> {
  if (booking.id && booking.whatsappUpdates) {
    void sendBookingWhatsApp(kind, site, { id: booking.id, fullName: booking.fullName, phone: booking.phone ?? null, whatsappUpdates: true, startsAt: booking.startsAt, endsAt: booking.endsAt });
  }
  try {
    await emailService.sendRendered({ to: booking.email, ...render(kind, site, booking) });
    return true;
  } catch (error) {
    logger.warn({ err: error, kind, websiteId: site.id }, "Appointment email not sent");
    return false;
  }
}

/** Bell notification for the website owner when a visitor books, cancels or moves a booking. */
export function notifyOwner(site: BookingSite, event: "booked" | "cancelled" | "rescheduled", booking: MailBooking): void {
  const when = whenLabel(booking.startsAt, booking.endsAt);
  const title = { booked: "New appointment", cancelled: "Appointment cancelled", rescheduled: "Appointment moved" }[event];
  const body = `${booking.fullName} · ${when} · ${site.name}`;
  void notificationService
    .notifyClient(site.clientId, { kind: `appointment_${event}`, title, body, link: `/websites/${site.id}?tab=appointments` })
    .catch((error: unknown) => logger.warn({ err: error, websiteId: site.id }, "Appointment notification not saved"));
}
