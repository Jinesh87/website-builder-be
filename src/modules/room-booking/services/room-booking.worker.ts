/**
 * Every 2 minutes: room holds that ran out are checked with Razorpay (a guest may have paid and closed the browser
 * before we heard) and then confirmed or let go; refunds are settled and the day-before WhatsApp reminders go out.
 * The Redis lock keeps two API servers from sweeping at once.
 */
import { logger } from "../../../config/logger.js";
import { redis } from "../../../config/redis.js";
import { roomPaymentService } from "./room-payment.service.js";
import { roomRefundService } from "./room-refund.service.js";
import { sendCheckInReminders } from "./room-reminders.js";

const INTERVAL_MS = 2 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 45 * 1000;
const LOCK_KEY = "room-booking:sweep-lock";
const LOCK_TTL_MS = 90 * 1000;

async function runOnce(): Promise<void> {
  const locked = await redis.set(LOCK_KEY, "1", "PX", LOCK_TTL_MS, "NX").catch(() => null);
  if (!locked) return;
  try {
    const { confirmed, expired } = await roomPaymentService.sweep();
    if (confirmed || expired) logger.info({ confirmed, expired }, "Room booking holds swept");
    const refunds = await roomRefundService.sweep();
    if (refunds) logger.info({ refunds }, "Room booking refunds settled");
    const reminders = await sendCheckInReminders();
    if (reminders) logger.info({ reminders }, "Room check-in reminders sent on WhatsApp");
  } catch (error) {
    logger.error({ err: error }, "Room booking sweep failed");
  } finally {
    await redis.del(LOCK_KEY).catch(() => undefined);
  }
}

let timer: NodeJS.Timeout | null = null;

export const roomBookingWorker = {
  start(): void {
    if (timer) return;
    timer = setTimeout(function tick() {
      void runOnce().finally(() => {
        timer = setTimeout(tick, INTERVAL_MS);
      });
    }, FIRST_RUN_DELAY_MS);
    timer.unref?.();
  },
  stop(): void {
    if (timer) clearTimeout(timer);
    timer = null;
  },
};
