/** What visitors and website owners see of a booking. Dates and times are in Indian time. */
import type { AppointmentStatus } from "../../generated/prisma/client.js";
import { istDateOf, istTimeOf } from "./appointment-site.js";

export type BookingStatusLabel = "pending" | "confirmed" | "completed" | "cancelled";

export type AppointmentBookingView = {
  id: string;
  status: BookingStatusLabel;
  startsAt: string;
  endsAt: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM, 24-hour */
  startTime: string;
  endTime: string;
  fullName: string;
  email: string;
  phone: string | null;
  /** The visitor asked for updates on WhatsApp. */
  whatsappUpdates: boolean;
  note: string | null;
  cancelledBy: "customer" | "admin" | null;
  cancelReason: string | null;
  createdAt: string;
  /** Visitor side: whether Cancel / Reschedule are still allowed (before the cut-off). */
  canChange?: boolean;
};

export const bookingSelect = {
  id: true,
  status: true,
  startsAt: true,
  endsAt: true,
  fullName: true,
  email: true,
  phone: true,
  whatsappUpdates: true,
  note: true,
  cancelledBy: true,
  cancelReason: true,
  createdAt: true,
} as const;

export type BookingRow = {
  id: string;
  status: AppointmentStatus;
  startsAt: Date;
  endsAt: Date;
  fullName: string;
  email: string;
  phone: string | null;
  whatsappUpdates: boolean;
  note: string | null;
  cancelledBy: string | null;
  cancelReason: string | null;
  createdAt: Date;
};

export const STATUS_FROM_LABEL: Record<BookingStatusLabel, AppointmentStatus> = {
  pending: "PENDING",
  confirmed: "CONFIRMED",
  completed: "COMPLETED",
  cancelled: "CANCELLED",
};

export function toBookingView(row: BookingRow): AppointmentBookingView {
  return {
    id: row.id,
    status: row.status.toLowerCase() as BookingStatusLabel,
    startsAt: row.startsAt.toISOString(),
    endsAt: row.endsAt.toISOString(),
    date: istDateOf(row.startsAt),
    startTime: istTimeOf(row.startsAt),
    endTime: istTimeOf(row.endsAt),
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    whatsappUpdates: row.whatsappUpdates,
    note: row.note,
    cancelledBy: row.cancelledBy === "customer" || row.cancelledBy === "admin" ? row.cancelledBy : null,
    cancelReason: row.cancelReason,
    createdAt: row.createdAt.toISOString(),
  };
}

/** True while the visitor may still cancel or reschedule. */
export function canChange(row: { status: AppointmentStatus; startsAt: Date }, cutoffHours: number, now = new Date()): boolean {
  if (row.status !== "PENDING" && row.status !== "CONFIRMED") return false;
  return row.startsAt.getTime() - now.getTime() > cutoffHours * 60 * 60 * 1000;
}
