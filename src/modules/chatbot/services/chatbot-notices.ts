import { logger } from "../../../config/logger.js";
import { ownKeyStatus } from "../../client-ai-key/own-key-status.js";
import { notificationService } from "../../notifications/services/notification.service.js";
import { chatLimits } from "./chat-limits.js";

const DAY_SECONDS = 24 * 60 * 60;

/** The client's AI Chatbot page, opened on this website. */
const chatbotPage = (websiteId: string) => `/chatbot?website=${websiteId}`;

/** One bell notice per website and kind a day, so a busy site doesn't flood the owner. */
async function noticeOnceADay(
  kind: string,
  websiteId: string,
  clientId: string,
  notice: { title: string; body: string; link: string },
): Promise<void> {
  if (!(await chatLimits.once(`${kind}:${websiteId}`, DAY_SECONDS))) return;
  await notificationService
    .notifyClient(clientId, { kind, ...notice })
    .catch((error: unknown) => logger.warn({ err: error, websiteId, kind }, "Chatbot notice not sent"));
}

/** Out of connects: visitors can't chat until the owner buys more. */
export function noticeOutOfConnects(websiteId: string, clientId: string): Promise<void> {
  return noticeOnceADay("chatbot_no_connects", websiteId, clientId, {
    title: "Your website chatbot is paused",
    body: "You're out of connects, so visitors can't chat with your assistant. Buy connects to turn it back on.",
    link: "/connects",
  });
}

/** OpenAI refused the company's own key: the chat can't reply until they fix it. Also shown on the dashboard. */
export async function noticeOwnKeyProblem(websiteId: string, clientId: string, problem: string): Promise<void> {
  await ownKeyStatus.recordFailure(clientId, problem);
  await noticeOnceADay("chatbot_own_key_failed", websiteId, clientId, {
    title: "Your website chatbot can't reply",
    body: problem,
    link: "/account?tab=ai",
  });
}

/** The day's message limit is used up: visitors are told the chat is busy until tomorrow. */
export function noticeDailyLimit(websiteId: string, clientId: string, limit: number): Promise<void> {
  return noticeOnceADay("chatbot_daily_limit", websiteId, clientId, {
    title: "Your website chatbot reached today's limit",
    body: `All ${limit} visitor messages for today are used, so the chat is paused until tomorrow. You can raise the limit in AI Chatbot → Setup.`,
    link: chatbotPage(websiteId),
  });
}

/** Learning the website failed: the assistant answers from older knowledge, or none. */
export function noticeKnowledgeFailed(websiteId: string, clientId: string, problem: string): Promise<void> {
  return noticeOnceADay("chatbot_knowledge_failed", websiteId, clientId, {
    title: "Your website chatbot couldn't learn your website",
    body: `${problem} Its answers may miss recent changes. Open AI Chatbot → Knowledge to try again.`,
    link: chatbotPage(websiteId),
  });
}
