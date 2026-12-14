/**
 * Every 10 minutes: emails a reminder for confirmed appointments that start within the website's reminder
 * window (default 24 hours), once each. The Redis lock keeps two API instances from sending twice.
 */
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { redis } from "../../config/redis.js";
import { sendBookingEmail } from "./appointment-emails.js";
import { DEFAULT_RULES, openBookingSite } from "./appointment-site.js";

const INTERVAL_MS = 10 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 60 * 1000;
const LOCK_KEY = "appointment-reminders:lock";
const LOCK_TTL_MS = 9 * 60 * 1000;
/** Longest reminder window a website can choose, in hours. */
export const MAX_REMINDER_HOURS = 72;
const BATCH = 200;

/** Sends due reminders; returns how many were sent. */
export async function sendDueReminders(now = new Date()): Promise<number> {
  const due = await prisma.appointmentBooking.findMany({
    where: { status: "CONFIRMED", reminderSentAt: null, startsAt: { gt: now, lte: new Date(now.getTime() + MAX_REMINDER_HOURS * 3_600_000) } },
    orderBy: { startsAt: "asc" },
    take: BATCH,
    select: { id: true, websiteId: true, fullName: true, email: true, phone: true, whatsappUpdates: true, startsAt: true, endsAt: true, website: { select: { appointmentSettings: { select: { reminderHours: true } } } } },
  });
  let sent = 0;
  for (const booking of due) {
    const hours = booking.website.appointmentSettings?.reminderHours ?? DEFAULT_RULES.reminderHours;
    if (hours <= 0 || booking.startsAt.getTime() - now.getTime() > hours * 3_600_000) continue;
    const site = await openBookingSite(booking.websiteId).catch(() => null);
    // Mark first, so a slow email never causes a second reminder.
    await prisma.appointmentBooking.update({ where: { id: booking.id }, data: { reminderSentAt: now } });
    if (site && (await sendBookingEmail("reminder", site, booking))) sent += 1;
  }
  return sent;
}

class AppointmentReminderWorker {
  private timer: NodeJS.Timeout | null = null;
  private firstRun: NodeJS.Timeout | null = null;

  start(): void {
    if (this.timer) return;
    this.firstRun = setTimeout(() => void this.tick(), FIRST_RUN_DELAY_MS);
    this.firstRun.unref();
    this.timer = setInterval(() => void this.tick(), INTERVAL_MS);
    this.timer.unref();
  }

  stop(): void {
    if (this.firstRun) clearTimeout(this.firstRun);
    if (this.timer) clearInterval(this.timer);
    this.firstRun = null;
    this.timer = null;
  }

  private async tick(): Promise<void> {
    try {
      if ((await redis.set(LOCK_KEY, "1", "PX", LOCK_TTL_MS, "NX")) !== "OK") return;
    } catch (error) {
      logger.warn({ err: error }, "Appointment reminders skipped: lock unavailable");
      return;
    }
    try {
      const sent = await sendDueReminders();
      if (sent) logger.info({ sent }, "Appointment reminders sent");
    } catch (error) {
      logger.error({ err: error }, "Appointment reminder pass failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => undefined);
    }
  }
}

export const appointmentReminderWorker = new AppointmentReminderWorker();
