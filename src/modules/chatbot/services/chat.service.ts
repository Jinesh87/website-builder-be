import { createHash, randomBytes } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { aiSettingsService } from "../../admin-settings/services/ai-settings.service.js";
import { notificationService } from "../../notifications/services/notification.service.js";
import { aiBillingService } from "../../wallet/services/ai-billing.service.js";
import { CHATBOT_LIMITS, type ChatbotTone, type ChatErrorCode, type ChatStreamEvent } from "../chatbot.types.js";
import { chatLimits } from "./chat-limits.js";
import { buildMessages, buildSystemPrompt } from "./chat-prompt.js";
import { searchKnowledge, type FoundPiece } from "./knowledge-search.js";
import { knowledgeSyncService } from "./knowledge-sync.service.js";
import { embedTexts } from "./openai-embeddings.js";
import { ChatStreamError, streamChatCompletion } from "./openai-chat-stream.js";
import { ownKeyFailure } from "../../client-ai-key/own-key-errors.js";

export type ChatRequest = {
  websiteId: string;
  /** The visitor's conversation token; missing or stale starts a new conversation. */
  token: string | null;
  message: string;
  pageUrl: string | null;
  ip: string;
  /** Set for the owner's test chat in the dashboard: no daily cap, billed to (or waived for) this user. */
  testUserId?: string;
  signal: AbortSignal;
  emit: (event: ChatStreamEvent) => void;
};

const MESSAGES: Record<ChatErrorCode, string> = {
  BUSY: "The chat is busy right now. Please try again tomorrow or use the contact page.",
  SLOW_DOWN: "You're sending messages too fast. Please wait a moment.",
  CHAT_FULL: "This chat has reached its limit. Please contact us directly for more help.",
  UNAVAILABLE: "Chat is unavailable right now. Please use the contact page.",
  INVALID: "Please type a shorter message.",
  FAILED: "Sorry, something went wrong. Please try again.",
};

class ChatFailure extends Error {
  constructor(readonly code: ChatErrorCode) {
    super(MESSAGES[code]);
  }
}

const IDLE_MS = CHATBOT_LIMITS.idleMinutes * 60 * 1000;
/** Always the cheap, fast model for visitor chats, whatever model the client picked for other AI features. */
const CHATBOT_MODEL = "gpt-4o-mini";

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

function newToken(): string {
  return randomBytes(24).toString("base64url");
}

function isIdle(lastMessageAt: Date): boolean {
  return Date.now() - lastMessageAt.getTime() > IDLE_MS;
}

/** The conversation behind a token, while it is still active. */
export async function findActiveSession(websiteId: string, token: string | null, isTest: boolean) {
  if (!token || token.length > 100) return null;
  const session = await prisma.chatbotSession.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!session || session.websiteId !== websiteId || session.isTest !== isTest || isIdle(session.lastMessageAt)) return null;
  return session;
}

async function loadBot(websiteId: string) {
  return prisma.website.findUnique({
    where: { id: websiteId },
    select: {
      id: true,
      clientId: true,
      name: true,
      businessName: true,
      liveVersionId: true,
      client: { select: { chatbotFeatureEnabled: true } },
      chatbot: true,
    },
  });
}

async function noticeOutOfConnects(websiteId: string, clientId: string): Promise<void> {
  if (!(await chatLimits.once(`noconnects:${websiteId}`, 24 * 60 * 60))) return;
  await notificationService
    .notifyClient(clientId, {
      kind: "chatbot_no_connects",
      title: "Your website chatbot is paused",
      body: "You're out of connects, so visitors can't chat with your assistant. Buy connects to turn it back on.",
      link: "/connects",
    })
    .catch((error: unknown) => logger.warn({ err: error, websiteId }, "Chatbot connects notice not sent"));
}

/** The company's own OpenAI key was refused: the chat can't reply until they fix it, so tell them (once a day). */
async function noticeOwnKeyProblem(websiteId: string, clientId: string, problem: string): Promise<void> {
  if (!(await chatLimits.once(`ownkey:${websiteId}`, 24 * 60 * 60))) return;
  await notificationService
    .notifyClient(clientId, {
      kind: "chatbot_own_key_failed",
      title: "Your website chatbot can't reply",
      body: problem,
      link: "/account?tab=ai",
    })
    .catch((error: unknown) => logger.warn({ err: error, websiteId }, "Chatbot own-key notice not sent"));
}

/** Answers one visitor message, streaming the reply through `emit`. Never throws. */
export async function answerMessage(request: ChatRequest): Promise<void> {
  try {
    await answer(request);
  } catch (error) {
    const code = error instanceof ChatFailure ? error.code : "FAILED";
    if (!(error instanceof ChatFailure)) logger.error({ err: error, websiteId: request.websiteId }, "Chatbot reply failed");
    request.emit({ type: "error", code, message: MESSAGES[code] });
  }
}

async function answer(request: ChatRequest): Promise<void> {
  const isTest = Boolean(request.testUserId);
  const question = request.message.trim();
  if (!question || question.length > CHATBOT_LIMITS.messageChars) throw new ChatFailure("INVALID");

  const website = await loadBot(request.websiteId);
  const config = website?.chatbot;
  if (!website || !config || !website.client.chatbotFeatureEnabled || (!config.enabled && !isTest)) {
    throw new ChatFailure("UNAVAILABLE");
  }

  let session = await findActiveSession(website.id, request.token, isTest);
  if (session && session.messageCount >= CHATBOT_LIMITS.messagesPerConversation) throw new ChatFailure("CHAT_FULL");
  if (!session && !isTest && (await chatLimits.newChat(request.ip)) > CHATBOT_LIMITS.newChatsPerHourPerIp) {
    throw new ChatFailure("SLOW_DOWN");
  }
  if (session && (await chatLimits.perMinute(session.id)) > CHATBOT_LIMITS.messagesPerMinute) throw new ChatFailure("SLOW_DOWN");
  if (!isTest && (await chatLimits.daily(website.id)) > config.dailyMessageLimit) throw new ChatFailure("BUSY");

  let credentials: { apiKey: string };
  try {
    credentials = await aiSettingsService.getCredentials(website.clientId, request.testUserId ?? null);
  } catch (error) {
    if (error instanceof AppError && error.code === "INSUFFICIENT_BALANCE") {
      if (!isTest) await noticeOutOfConnects(website.id, website.clientId);
      throw new ChatFailure("UNAVAILABLE");
    }
    throw error;
  }
  if (!credentials.apiKey) throw new ChatFailure("UNAVAILABLE");

  // A publish or restore since the last rebuild: refresh in the background and answer with what's there.
  if (config.knowledgeVersionId !== website.liveVersionId && config.knowledgeStatus !== "FAILED" && !knowledgeSyncService.isRunning(website.id)) {
    knowledgeSyncService.schedule(website.id, null);
  }

  if (!session) {
    const token = newToken();
    session = await prisma.chatbotSession.create({
      data: {
        websiteId: website.id,
        clientId: website.clientId,
        tokenHash: hashToken(token),
        pageUrl: request.pageUrl?.slice(0, 500) ?? null,
        isTest,
      },
    });
    await chatLimits.perMinute(session.id);
    request.emit({ type: "session", token });
  }

  const scope = isTest ? "chatbot_test" : "chatbot";
  const billing = { apiKey: credentials.apiKey, clientId: website.clientId, websiteId: website.id, userId: request.testUserId ?? null };
  let knowledge: FoundPiece[] = [];
  if (config.knowledgeSyncedAt) {
    const [vector] = await embedTexts({ ...billing, scope }, [question]);
    knowledge = await searchKnowledge(website.id, config.knowledgeSyncedAt.toISOString(), vector);
  }

  const history = await prisma.chatbotMessage.findMany({
    where: { sessionId: session.id },
    orderBy: { createdAt: "desc" },
    take: CHATBOT_LIMITS.historyMessages,
    select: { role: true, content: true },
  });
  await prisma.$transaction([
    prisma.chatbotMessage.create({ data: { sessionId: session.id, role: "user", content: question } }),
    prisma.chatbotSession.update({
      where: { id: session.id },
      data: { messageCount: { increment: 1 }, lastMessageAt: new Date() },
    }),
  ]);

  const system = buildSystemPrompt(
    {
      botName: config.botName,
      businessName: website.businessName || website.name,
      tone: config.tone as ChatbotTone,
      language: config.language,
      instructions: config.instructions,
    },
    knowledge,
  );
  let reply = "";
  const startedAt = Date.now();
  try {
    const usage = await streamChatCompletion({
      apiKey: credentials.apiKey,
      model: CHATBOT_MODEL,
      messages: buildMessages(system, history.reverse(), question),
      maxTokens: CHATBOT_LIMITS.replyTokens,
      temperature: 0.4,
      signal: request.signal,
      onText: (text) => {
        reply += text;
        request.emit({ type: "delta", text });
      },
    });
    await aiBillingService.recordUsage({
      ...billing,
      model: usage.model,
      scope,
      promptTokens: usage.promptTokens,
      completionTokens: usage.completionTokens,
      totalTokens: usage.totalTokens,
      durationMs: Date.now() - startedAt,
    });
    await prisma.chatbotMessage.create({
      data: {
        sessionId: session.id,
        role: "assistant",
        content: reply.slice(0, 4000) || "…",
        promptTokens: usage.promptTokens,
        completionTokens: usage.completionTokens,
      },
    });
    request.emit({ type: "done" });
  } catch (error) {
    if (reply) {
      await prisma.chatbotMessage
        .create({ data: { sessionId: session.id, role: "assistant", content: reply.slice(0, 4000) } })
        .catch(() => undefined);
    }
    if (error instanceof ChatStreamError && error.status === 499) return;
    const ownKey = error instanceof ChatStreamError ? ownKeyFailure(credentials.apiKey, error.status, error.message) : null;
    if (ownKey) {
      await noticeOwnKeyProblem(website.id, website.clientId, ownKey.message);
      throw new ChatFailure("UNAVAILABLE");
    }
    logger.warn({ err: error, websiteId: website.id }, "Chatbot AI stream failed");
    throw new ChatFailure("FAILED");
  }
}

/** Messages of an active conversation, for restoring the chat after a reload. */
export async function conversationHistory(websiteId: string, token: string | null, isTest = false) {
  const session = await findActiveSession(websiteId, token, isTest);
  if (!session) return { active: false, messages: [] as { role: string; content: string }[] };
  const messages = await prisma.chatbotMessage.findMany({
    where: { sessionId: session.id },
    orderBy: { createdAt: "asc" },
    take: CHATBOT_LIMITS.messagesPerConversation * 2,
    select: { role: true, content: true },
  });
  return { active: true, messages };
}
