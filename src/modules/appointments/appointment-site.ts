/** The website a visitor books on, its booking rules, and how times are shown (always Indian time). */
import { AppError } from "../../common/errors/AppError.js";
import { env } from "../../config/env.js";
import { prisma } from "../../config/prisma.js";
import { DomainStatus } from "../../generated/prisma/client.js";

/**
 * Temporary: appointment bookings are not released yet. While false, live appointment websites stay as before
 * (no added sign-in / account pages); the frontend has the matching APPOINTMENT_BOOKINGS_ENABLED switch.
 */
export const APPOINTMENT_BOOKINGS_ENABLED = false;

export type BookingSite = { id: string; clientId: string; name: string; baseUrl: string };

export type BookingRules = { autoConfirm: boolean; reminderHours: number; changeCutoffHours: number };

export const DEFAULT_RULES: BookingRules = { autoConfirm: false, reminderHours: 24, changeCutoffHours: 2 };

/** A website that takes appointments right now; anything else is "not found" for visitors. */
export async function openBookingSite(websiteId: string): Promise<BookingSite> {
  const website = await prisma.website.findUnique({
    where: { id: websiteId },
    select: {
      id: true,
      clientId: true,
      name: true,
      subdomain: true,
      appointmentsEnabled: true,
      client: { select: { appointmentsFeatureEnabled: true } },
      domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
    },
  });
  if (!website?.appointmentsEnabled || !website.client.appointmentsFeatureEnabled) {
    throw new AppError(404, "Appointments are not available on this website.", "APPOINTMENTS_OFF");
  }
  const host = website.domains[0]?.hostname;
  const baseUrl = host ? `https://${host}` : `${env.API_PUBLIC_URL}/live/${website.subdomain}`;
  return { id: website.id, clientId: website.clientId, name: website.name, baseUrl };
}

export async function bookingRules(websiteId: string): Promise<BookingRules> {
  const row = await prisma.appointmentSettings.findUnique({ where: { websiteId } });
  return row ? { autoConfirm: row.autoConfirm, reminderHours: row.reminderHours, changeCutoffHours: row.changeCutoffHours } : DEFAULT_RULES;
}

const IST = "Asia/Kolkata";
const dateFmt = new Intl.DateTimeFormat("en-CA", { timeZone: IST });
const timeFmt = new Intl.DateTimeFormat("en-GB", { timeZone: IST, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const longFmt = new Intl.DateTimeFormat("en-IN", { timeZone: IST, weekday: "short", day: "numeric", month: "short", year: "numeric" });
const clockFmt = new Intl.DateTimeFormat("en-IN", { timeZone: IST, hour: "numeric", minute: "2-digit", hour12: true });

/** YYYY-MM-DD in Indian time. */
export const istDateOf = (at: Date): string => dateFmt.format(at);
/** HH:MM (24-hour) in Indian time. */
export const istTimeOf = (at: Date): string => timeFmt.format(at);

/** "Tue, 8 Dec 2026, 10:30 am – 11:00 am" for emails. */
export function whenLabel(startsAt: Date, endsAt: Date): string {
  return `${longFmt.format(startsAt)}, ${clockFmt.format(startsAt)} – ${clockFmt.format(endsAt)}`;
}

/** Statuses that hold a place in the slot. */
export const ACTIVE_STATUSES = ["PENDING", "CONFIRMED"] as const;
