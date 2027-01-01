/**
 * Emails about a room booking: to the guest (confirmed, cancelled, rooms gone after a late payment) and to the
 * hotel (new booking). Sending never fails the request: the booking is saved even when email is down.
 */
import { logger } from "../../../config/logger.js";
import { escapeHtml } from "../../email/templates/email.templates.js";
import { emailService } from "../../email/services/email.service.js";
import { notificationService } from "../../notifications/services/notification.service.js";
import type { RoomBookingView, RoomSettingsView } from "../types/room-booking.types.js";
import { clockLabel, dayLabel } from "../utils/room-dates.js";
import { occupancyLabel, rupees } from "./room-views.js";
import { roomReceiptService } from "./room-receipt.service.js";
import type { RoomSite } from "./room-site.js";
import { sendRoomWhatsApp } from "./room-whatsapp.js";
import type { RoomWhatsAppKind } from "../utils/room-whatsapp-templates.js";

export type GuestEmailKind = "confirmed" | "cancelled" | "refunded" | "balance-due" | "balance-paid" | "refund" | "updated";

const COPY: Record<GuestEmailKind, { subject: string; heading: string; body: string }> = {
  confirmed: {
    subject: "Booking confirmed {ref} – {site}",
    heading: "Your booking is confirmed",
    body: "Thank you for booking with {site}. Your payment is received and your rooms are reserved.",
  },
  cancelled: {
    subject: "Booking cancelled {ref} – {site}",
    heading: "Your booking is cancelled",
    body: "Your booking with {site} has been cancelled. If you paid and are due a refund, {site} will contact you.",
  },
  refund: {
    subject: "Refund for booking {ref} – {site}",
    heading: "Your refund is on its way",
    body: "{site} has refunded money for your booking.",
  },
  updated: {
    subject: "Booking updated {ref} – {site}",
    heading: "Your booking has been updated",
    body: "{site} has updated your booking. Here are the new details.",
  },
  "balance-due": {
    subject: "Balance due for booking {ref} – {site}",
    heading: "Pay the balance for your stay",
    body: "Thank you for booking with {site}. Part of your booking is still to be paid. You can pay it online with the button below, or at the hotel when you arrive.",
  },
  "balance-paid": {
    subject: "Payment received {ref} – {site}",
    heading: "Payment received",
    body: "Thank you. We've received your payment for your booking with {site}.",
  },
  refunded: {
    subject: "Payment refunded {ref} – {site}",
    heading: "Sorry, the rooms were no longer free",
    body: "Your payment to {site} came in after your hold ran out, and the rooms had been booked by someone else in the meantime. Your payment has been refunded in full; banks usually show it in 5–7 working days.",
  },
};

/** Emails that carry the receipt: as a PDF attachment and a download link. */
const WITH_RECEIPT: GuestEmailKind[] = ["confirmed", "balance-paid", "updated", "refund"];

const p = (html: string) => `<p style="margin:0 0 14px;line-height:1.55;">${html}</p>`;
const row = (label: string, value: string) =>
  `<tr><td style="padding:6px 0;color:#6b7280;">${escapeHtml(label)}</td><td style="padding:6px 0;text-align:right;">${escapeHtml(value)}</td></tr>`;

function moneyFacts(booking: RoomBookingView): [string, string][] {
  const refunded = booking.paidPaise - booking.netPaidPaise;
  if (booking.balancePaise === 0 && refunded === 0 && booking.paidPaise === booking.totalPaise) return [["Total paid", rupees(booking.totalPaise)]];
  return [
    ["Total", rupees(booking.totalPaise)],
    ["Paid", rupees(booking.paidPaise)],
    ...(refunded > 0 ? ([["Refunded", rupees(refunded)]] as [string, string][]) : []),
    ...(booking.balancePaise > 0 ? ([["Balance due", rupees(booking.balancePaise)]] as [string, string][]) : []),
  ];
}

/** The stay and money table shared by every email. */
function stayLines(booking: RoomBookingView, settings: Pick<RoomSettingsView, "checkInTime" | "checkOutTime">) {
  const rooms = booking.lines.map((line) => `${line.rooms} × ${line.roomName} (${occupancyLabel(line.occupancy)})`);
  const guests = `${booking.adults} adult${booking.adults === 1 ? "" : "s"}${booking.children ? `, ${booking.children} child${booking.children === 1 ? "" : "ren"}` : ""}`;
  const facts: [string, string][] = [
    ["Booking ID", booking.reference],
    ["Check-in", `${dayLabel(booking.checkIn)}, from ${clockLabel(settings.checkInTime)}`],
    ["Check-out", `${dayLabel(booking.checkOut)}, by ${clockLabel(settings.checkOutTime)}`],
    ["Nights", String(booking.nights)],
    ["Rooms", rooms.join(", ")],
    ...(booking.assignedRooms.length ? ([["Room numbers", booking.assignedRooms.map((room) => room.number).join(", ")]] as [string, string][]) : []),
    ["Guests", guests],
    ["Room charges", rupees(booking.roomsPaise)],
    ...booking.extras.map((extra): [string, string] => [extra.name, rupees(extra.amountPaise)]),
    ...(booking.discountPaise ? ([[booking.promotionName ? `Offer: ${booking.promotionName}` : "Offer", `− ${rupees(booking.discountPaise)}`]] as [string, string][]) : []),
    ...(booking.taxPaise ? ([[`Tax (${booking.taxBps / 100}%)`, rupees(booking.taxPaise)]] as [string, string][]) : []),
    ...moneyFacts(booking),
  ];
  return facts;
}

function render(kind: GuestEmailKind, site: RoomSite, booking: RoomBookingView, settings: RoomSettingsView, note?: string) {
  const fill = (text: string) => text.replaceAll("{site}", site.name).replaceAll("{ref}", booking.reference);
  // A booking made at the desk may have nothing paid yet: it is reserved, not paid.
  const copy = kind === "confirmed" && booking.paidPaise === 0 ? { ...COPY.confirmed, body: "Thank you for booking with {site}. Your rooms are reserved." } : COPY[kind];
  const facts = stayLines(booking, settings);
  const reason = kind === "cancelled" && booking.cancelReason ? `Reason: ${booking.cancelReason}` : "";
  const policy = kind === "confirmed" && settings.policy ? settings.policy : "";
  const payLink = (kind === "confirmed" || kind === "balance-due") && booking.payLink ? booking.payLink : "";
  const payNote = payLink ? `Balance due: ${rupees(booking.balancePaise)}. Pay it online, or at the hotel when you arrive.` : "";
  const payButton = payLink
    ? `${p(escapeHtml(payNote))}<p style="margin:0 0 18px;"><a href="${escapeHtml(payLink)}" style="display:inline-block;background:#1f6feb;color:#fff;text-decoration:none;padding:11px 20px;border-radius:8px;font-weight:bold;">Pay ${escapeHtml(rupees(booking.balancePaise))} online</a></p>`
    : "";
  const receiptLink = WITH_RECEIPT.includes(kind) && booking.receiptLink ? booking.receiptLink : "";
  const receipt = receiptLink ? p(`<a href="${escapeHtml(receiptLink)}" style="color:#1f6feb;">Download your receipt (PDF)</a>`) : "";
  const html = `<div style="font-family:Arial,sans-serif;color:#1f2430;max-width:560px;margin:0 auto;padding:24px;">
<p style="margin:0 0 18px;font-weight:bold;font-size:16px;">${escapeHtml(site.name)}</p>
<h1 style="margin:0 0 16px;font-size:20px;">${escapeHtml(copy.heading)}</h1>
${p(escapeHtml(`Hi ${booking.guestName || "there"},`))}${p(escapeHtml(fill(copy.body)))}${note ? p(escapeHtml(note)) : ""}${reason ? p(escapeHtml(reason)) : ""}
<table style="width:100%;border-collapse:collapse;margin:0 0 16px;padding:12px 14px;background:#f3f5f9;border-radius:8px;font-size:14px;">${facts.map(([label, value]) => row(label, value)).join("")}</table>
${payButton}${receipt}${policy ? p(`<b>Booking policy:</b> ${escapeHtml(policy)}`) : ""}${p(`Please quote your booking ID <b>${escapeHtml(booking.reference)}</b> when you contact us or check in.`)}
</div>`;
  const text = [
    `Hi ${booking.guestName || "there"},`,
    fill(copy.body),
    note ?? "",
    reason,
    facts.map(([label, value]) => `${label}: ${value}`).join("\n"),
    payLink ? `${payNote}\nPay online: ${payLink}` : "",
    receiptLink ? `Your receipt: ${receiptLink}` : "",
    policy ? `Booking policy: ${policy}` : "",
    `Please quote your booking ID ${booking.reference} when you contact us or check in.`,
  ]
    .filter(Boolean)
    .join("\n\n");
  return { subject: fill(copy.subject), html, text };
}

/** The WhatsApp update that goes with each email, for guests who asked for them. */
const WHATSAPP_KIND: Partial<Record<GuestEmailKind, RoomWhatsAppKind>> = {
  confirmed: "confirmed",
  "balance-paid": "balance-paid",
  updated: "updated",
  cancelled: "cancelled",
  refund: "refund",
  refunded: "refund",
};

export async function sendGuestEmail(kind: GuestEmailKind, site: RoomSite, booking: RoomBookingView, settings: RoomSettingsView, note?: string): Promise<boolean> {
  const whatsapp = WHATSAPP_KIND[kind];
  if (whatsapp) void sendRoomWhatsApp(whatsapp, site, booking);
  // Walk-in guests may have no email.
  if (!booking.guestEmail) return false;
  const to = booking.guestEmail;
  const send = async () => {
    try {
      const receipt = WITH_RECEIPT.includes(kind) ? await roomReceiptService.attachment(site.id, booking) : null;
      await emailService.sendRendered({ to, ...render(kind, site, booking, settings, note), ...(receipt ? { attachments: [receipt] } : {}) });
      return true;
    } catch (error) {
      logger.warn({ err: error, kind, websiteId: site.id, bookingId: booking.id }, "Room booking email not sent");
      return false;
    }
  };
  // Printing the receipt takes a browser a moment: those emails go out in the background.
  if (WITH_RECEIPT.includes(kind)) {
    void send();
    return true;
  }
  return send();
}

/** Bell notification for the hotel, and an email when they set one under Rooms → Settings. */
export function notifyHotel(site: RoomSite, booking: RoomBookingView, settings: RoomSettingsView, event: "booked" | "late-refund" | "late-paid" | "balance-paid"): void {
  const title = { booked: "New room booking", "late-refund": "Late payment refunded", "late-paid": "Room booking needs attention", "balance-paid": "Balance paid online" }[event];
  const money = booking.balancePaise > 0 ? `${rupees(booking.paidPaise)} paid of ${rupees(booking.totalPaise)}` : rupees(booking.totalPaise);
  const body = `${booking.reference} · ${booking.guestName} · ${dayLabel(booking.checkIn)} → ${dayLabel(booking.checkOut)} · ${money}`;
  void notificationService
    .notifyClient(site.clientId, { kind: `room_${event.replaceAll("-", "_")}`, title, body, link: "/rooms" })
    .catch((error: unknown) => logger.warn({ err: error, websiteId: site.id }, "Room booking notification not saved"));
  if (!settings.notifyEmail) return;
  const facts = stayLines(booking, settings);
  const contact = `${booking.guestName} · ${booking.guestPhone} · ${booking.guestEmail}`;
  const note = booking.staffNote ? p(escapeHtml(booking.staffNote)) : "";
  const html = `<div style="font-family:Arial,sans-serif;color:#1f2430;max-width:560px;margin:0 auto;padding:24px;">
<h1 style="margin:0 0 16px;font-size:20px;">${escapeHtml(title)}</h1>${note}
${p(escapeHtml(contact))}${booking.requests ? p(`<b>Requests:</b> ${escapeHtml(booking.requests)}`) : ""}
<table style="width:100%;border-collapse:collapse;font-size:14px;">${facts.map(([label, value]) => row(label, value)).join("")}</table>
</div>`;
  const text = [title, booking.staffNote ?? "", contact, booking.requests ? `Requests: ${booking.requests}` : "", facts.map(([l, v]) => `${l}: ${v}`).join("\n")]
    .filter(Boolean)
    .join("\n\n");
  void emailService
    .sendRendered({ to: settings.notifyEmail, subject: `${title} ${booking.reference} – ${site.name}`, html, text })
    .catch((error: unknown) => logger.warn({ err: error, websiteId: site.id }, "Room booking alert email not sent"));
}
