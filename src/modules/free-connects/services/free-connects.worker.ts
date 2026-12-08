import { logger } from "../../../config/logger.js";
import { redis } from "../../../config/redis.js";
import { freeConnectsService } from "./free-connects.service.js";

const INTERVAL_MS = 60 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 2 * 60 * 1000;
const LOCK_KEY = "free-connects:lock";
const LOCK_TTL_MS = 30 * 60 * 1000;

/** Every hour: removes what's left of expired free connects, and sends "expiring soon" reminders. */
class FreeConnectsWorker {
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

  async tick(): Promise<void> {
    try {
      if ((await redis.set(LOCK_KEY, "1", "PX", LOCK_TTL_MS, "NX")) !== "OK") return;
    } catch {
      // Without Redis two instances may both run; each grant ends only once (status check under the wallet lock).
    }
    try {
      const expired = await freeConnectsService.expireDue();
      const reminded = await freeConnectsService.remindExpiring();
      if (expired || reminded) logger.info({ expired, reminded }, "Free connects worker ran");
    } catch (error) {
      logger.error({ err: error }, "Free connects worker failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => undefined);
    }
  }
}

export const freeConnectsWorker = new FreeConnectsWorker();
