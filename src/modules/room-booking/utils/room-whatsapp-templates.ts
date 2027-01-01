/**
 * The WhatsApp templates for room booking updates, sent from the website's own number (the shop WhatsApp
 * connection). Meta approves them once per WhatsApp account; the owner submits them from Rooms → Settings.
 * {{1}} guest name, {{2}} hotel, {{3}} booking ID, {{4}} the stay.
 */
import type { TemplateSet } from "../../whatsapp/services/whatsapp-template-set.js";
import { dayLabel } from "./room-dates.js";

export const ROOM_WHATSAPP_KINDS = ["confirmed", "balance-paid", "updated", "cancelled", "refund", "reminder"] as const;
export type RoomWhatsAppKind = (typeof ROOM_WHATSAPP_KINDS)[number];

export const ROOM_TEMPLATE_SET: TemplateSet<RoomWhatsAppKind> = {
  language: "en",
  footer: "Reply STOP to stop these messages",
  example: ["Priya", "JK Business Center", "RB-7K2M9Q", "Thu, 14 Jan 2027 to Sat, 16 Jan 2027"],
  templates: {
    confirmed: {
      name: "room_booking_confirmed_v1",
      label: "Booking confirmed",
      body: "Hi {{1}}, your booking {{3}} at {{2}} is confirmed for {{4}}. Please show this booking ID when you check in.",
    },
    "balance-paid": {
      name: "room_balance_paid_v1",
      label: "Payment received",
      body: "Hi {{1}}, {{2}} has received your payment for booking {{3}} ({{4}}). Thank you.",
    },
    updated: {
      name: "room_booking_updated_v1",
      label: "Booking changed",
      body: "Hi {{1}}, {{2}} has updated your booking {{3}}. Your stay is now {{4}}. The new details are in your email.",
    },
    cancelled: {
      name: "room_booking_cancelled_v1",
      label: "Booking cancelled",
      body: "Hi {{1}}, your booking {{3}} at {{2}} for {{4}} has been cancelled.",
    },
    refund: {
      name: "room_booking_refund_v1",
      label: "Refund",
      body: "Hi {{1}}, {{2}} has refunded money for your booking {{3}} ({{4}}). Banks usually show it in 5 to 7 working days.",
    },
    reminder: {
      name: "room_checkin_reminder_v1",
      label: "Reminder the day before",
      body: "Hi {{1}}, a reminder that your stay at {{2}} starts tomorrow: {{4}}. Your booking ID is {{3}}.",
    },
  },
};

/** "Thu, 14 Jan 2027 to Sat, 16 Jan 2027". */
export const stayLabel = (checkIn: string, checkOut: string) => `${dayLabel(checkIn)} to ${dayLabel(checkOut)}`;
