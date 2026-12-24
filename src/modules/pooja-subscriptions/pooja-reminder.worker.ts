import { logger } from "../../config/logger.js";
import { redis } from "../../config/redis.js";
import { checkPoojaPayLinks, sendPoojaReminders } from "./pooja-reminders.js";

const INTERVAL_MS = 60 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 3 * 60 * 1000;
const LOCK_KEY = "pooja-reminders:lock";
const LOCK_TTL_MS = 20 * 60 * 1000;

/** Hourly: monthly pooja payment reminders, then checks which payment links were paid. One instance at a time. */
class PoojaReminderWorker {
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
      logger.warn({ err: error }, "Monthly pooja reminders skipped: lock unavailable");
      return;
    }
    try {
      const reminded = await sendPoojaReminders();
      const paid = await checkPoojaPayLinks();
      if (reminded || paid) logger.info({ reminded, paid }, "Monthly pooja reminders done");
    } catch (error) {
      logger.error({ err: error }, "Monthly pooja reminder pass failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => undefined);
    }
  }
}

export const poojaReminderWorker = new PoojaReminderWorker();
