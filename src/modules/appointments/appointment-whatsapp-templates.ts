/**
 * The WhatsApp templates for booking updates. Each website's own WhatsApp account (the same connection the
 * shop uses for offers) needs them approved by Meta once; the owner submits them from Appointments → WhatsApp.
 * Utility category, English, a body and a footer, no buttons, so one set works for every website on the account.
 */
import { graph, listTemplates, type CloudCredentials } from "../whatsapp/services/whatsapp-cloud.client.js";
import type { BookingEmailKind } from "./appointment-emails.js";

export type BookingTemplateStatus = "NOT_SUBMITTED" | "APPROVED" | "PENDING" | "REJECTED" | "PAUSED" | "DISABLED" | "UNKNOWN";

export type BookingTemplateView = {
  kind: BookingEmailKind;
  label: string;
  name: string;
  body: string;
  status: BookingTemplateStatus;
  rejectedReason: string | null;
};

export const BOOKING_TEMPLATE_LANGUAGE = "en";
const FOOTER = "Reply STOP to stop these messages";
/** {{1}} name, {{2}} business, {{3}} date and time. */
const EXAMPLE = ["Priya", "Lotus Clinic", "Tue, 15 Dec 2026, 10:30 am – 11:00 am"];

export const BOOKING_TEMPLATES: Record<BookingEmailKind, { name: string; label: string; body: string }> = {
  requested: {
    name: "appointment_requested_v1",
    label: "Request received",
    body: "Hi {{1}}, we received your appointment request with {{2}} for {{3}} (India time). We will message you once it is confirmed.",
  },
  confirmed: {
    name: "appointment_confirmed_v1",
    label: "Confirmed",
    body: "Hi {{1}}, your appointment with {{2}} is confirmed for {{3}} (India time). See you then.",
  },
  rescheduled: {
    name: "appointment_rescheduled_v1",
    label: "Moved to a new time",
    body: "Hi {{1}}, your appointment with {{2}} has been moved to {{3}} (India time).",
  },
  cancelled: {
    name: "appointment_cancelled_v1",
    label: "Cancelled",
    body: "Hi {{1}}, your appointment with {{2}} on {{3}} (India time) has been cancelled.",
  },
  reminder: {
    name: "appointment_reminder_v1",
    label: "Reminder",
    body: "Hi {{1}}, this is a reminder of your appointment with {{2}} on {{3}} (India time).",
  },
  completed: {
    name: "appointment_completed_v1",
    label: "Thank you",
    body: "Hi {{1}}, thank you for visiting {{2}}. Your appointment on {{3}} is marked as completed.",
  },
};

const KINDS = Object.keys(BOOKING_TEMPLATES) as BookingEmailKind[];
const KNOWN = new Set<BookingTemplateStatus>(["APPROVED", "PENDING", "REJECTED", "PAUSED", "DISABLED"]);

/** Meta's review status of each booking template on this WhatsApp account. */
export async function bookingTemplateStatuses(creds: CloudCredentials): Promise<BookingTemplateView[]> {
  const onMeta = await listTemplates(creds);
  return KINDS.map((kind) => {
    const template = BOOKING_TEMPLATES[kind];
    const found = onMeta.find((item) => item.name === template.name && item.language === BOOKING_TEMPLATE_LANGUAGE);
    const status: BookingTemplateStatus = !found ? "NOT_SUBMITTED" : KNOWN.has(found.status as BookingTemplateStatus) ? (found.status as BookingTemplateStatus) : "UNKNOWN";
    return { kind, label: template.label, name: template.name, body: template.body, status, rejectedReason: found?.rejected_reason && found.rejected_reason !== "NONE" ? found.rejected_reason : null };
  });
}

/** Submits every booking template Meta doesn't have yet; returns how many were sent for review. */
export async function submitMissingBookingTemplates(creds: CloudCredentials): Promise<number> {
  const current = await bookingTemplateStatuses(creds);
  let submitted = 0;
  for (const template of current.filter((item) => item.status === "NOT_SUBMITTED")) {
    await graph(`/${creds.businessAccountId}/message_templates`, creds.accessToken, {
      method: "POST",
      body: {
        name: template.name,
        language: BOOKING_TEMPLATE_LANGUAGE,
        category: "UTILITY",
        components: [
          { type: "BODY", text: template.body, example: { body_text: [EXAMPLE] } },
          { type: "FOOTER", text: FOOTER },
        ],
      },
    });
    submitted += 1;
  }
  return submitted;
}
