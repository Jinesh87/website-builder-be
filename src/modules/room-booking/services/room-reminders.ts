/**
 * The WhatsApp reminder the day before check-in, for guests who asked for updates. Sent once per booking, from
 * 10 am India time the day before, by the room booking worker.
 */
import { prisma } from "../../../config/prisma.js";
import { addDays, dayOf, dayString, todayInIndia } from "../utils/room-dates.js";
import { sendRoomWhatsApp } from "./room-whatsapp.js";

const FROM_HOUR = 10;
const BATCH = 100;

const indiaHour = (now: Date) => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hourCycle: "h23" }).format(now));

/** Sends due reminders; returns how many went out. */
export async function sendCheckInReminders(now = new Date()): Promise<number> {
  if (indiaHour(now) < FROM_HOUR) return 0;
  const tomorrow = addDays(dayOf(todayInIndia(now))!, 1);
  const due = await prisma.roomBooking.findMany({
    where: { status: "CONFIRMED", checkIn: tomorrow, whatsappUpdates: true, reminderSentAt: null, website: { roomSettings: { whatsappEnabled: true } } },
    select: { id: true, websiteId: true, reference: true, guestName: true, guestPhone: true, whatsappUpdates: true, checkIn: true, checkOut: true, website: { select: { name: true, businessName: true } } },
    take: BATCH,
  });
  let sent = 0;
  for (const booking of due) {
    // Marked first, so a slow send never causes a second reminder.
    const claimed = await prisma.roomBooking.updateMany({ where: { id: booking.id, reminderSentAt: null }, data: { reminderSentAt: now } });
    if (!claimed.count) continue;
    const site = { id: booking.websiteId, name: booking.website.businessName || booking.website.name };
    if (await sendRoomWhatsApp("reminder", site, { ...booking, checkIn: dayString(booking.checkIn), checkOut: dayString(booking.checkOut) })) sent += 1;
  }
  return sent;
}
