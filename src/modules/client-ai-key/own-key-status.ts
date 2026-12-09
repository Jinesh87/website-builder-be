import { logger } from "../../config/logger.js";
import { redis } from "../../config/redis.js";

/** A refusal is shown for a week at most; a working reply or a new key clears it sooner. */
const KEEP_SECONDS = 7 * 24 * 60 * 60;

const key = (clientId: string) => `aikey:failed:${clientId}`;

/**
 * The last time OpenAI refused a company's own key, so the dashboard and the AI Chatbot tab can say
 * the chat is down. Kept in Redis; when Redis is down nothing is shown (the bell notice still goes out).
 */
export const ownKeyStatus = {
  async recordFailure(clientId: string, message: string): Promise<void> {
    await redis.set(key(clientId), message, "EX", KEEP_SECONDS).catch((error: unknown) => {
      logger.warn({ err: error, clientId }, "Own OpenAI key failure not recorded");
    });
  },

  async failure(clientId: string): Promise<string | null> {
    return redis.get(key(clientId)).catch(() => null);
  },

  async clear(clientId: string): Promise<void> {
    await redis.del(key(clientId)).catch(() => undefined);
  },
};
