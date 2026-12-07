import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { redis } from "../../../config/redis.js";
import { CHATBOT_LIMITS } from "../chatbot.types.js";

const INTERVAL_MS = 24 * 60 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 10 * 60 * 1000;
const LOCK_KEY = "chatbot-cleanup:lock";
const LOCK_TTL_MS = 30 * 60 * 1000;

/** Deletes chatbot conversations older than the retention period, once a day. */
class ChatCleanupWorker {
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
    } catch {
      // Without Redis two instances may both run; deleting twice is harmless.
    }
    try {
      const cutoff = new Date(Date.now() - CHATBOT_LIMITS.retentionDays * 24 * 60 * 60 * 1000);
      const { count } = await prisma.chatbotSession.deleteMany({ where: { lastMessageAt: { lt: cutoff } } });
      if (count) logger.info({ count }, "Old chatbot conversations deleted");
    } catch (error) {
      logger.error({ err: error }, "Chatbot conversation cleanup failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => undefined);
    }
  }
}

export const chatCleanupWorker = new ChatCleanupWorker();
