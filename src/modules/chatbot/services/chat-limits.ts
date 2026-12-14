import { logger } from "../../../config/logger.js";
import { redis } from "../../../config/redis.js";
import { shopToday } from "../../shop/utils/shop-day.js";

/** Adds one to a counter that resets after `windowSeconds`. Returns 0 (allow) when Redis is down. */
async function hit(key: string, windowSeconds: number): Promise<number> {
  try {
    const count = await redis.incr(key);
    if (count === 1) await redis.expire(key, windowSeconds);
    return count;
  } catch (error) {
    logger.warn({ err: error, key }, "Chatbot limit counter unavailable");
    return 0;
  }
}

const dayKey = (websiteId: string) => `chatbot:day:${websiteId}:${shopToday()}`;

export const chatLimits = {
  /** New conversations started from one IP address this hour. */
  newChat: (ip: string) => hit(`chatbot:new:${ip}`, 60 * 60),
  /** Voice messages turned into text for one IP address this hour. */
  voice: (ip: string) => hit(`chatbot:voice:${ip}`, 60 * 60),
  /** Messages in one conversation this minute. */
  perMinute: (sessionId: string) => hit(`chatbot:min:${sessionId}`, 60),
  /** Visitor messages on a website today (Indian time). */
  daily: (websiteId: string) => hit(dayKey(websiteId), 2 * 24 * 60 * 60),

  async dailyCount(websiteId: string): Promise<number> {
    try {
      return Number((await redis.get(dayKey(websiteId))) ?? 0);
    } catch {
      return 0;
    }
  },

  /** True the first time it's called for this key in `seconds`; used to send one notice a day. */
  async once(key: string, seconds: number): Promise<boolean> {
    try {
      return (await redis.set(`chatbot:once:${key}`, "1", "EX", seconds, "NX")) === "OK";
    } catch {
      return false;
    }
  },
};
