import type { NextFunction, Request, Response } from "express";
import { DomainStatus, WebsiteStatus } from "../../common/constants/website.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { prisma } from "../../config/prisma.js";
import { openChatStream } from "./chat-stream-response.js";
import { chatHistorySchema, chatMessageSchema } from "./chatbot.validator.js";
import { handleVoiceRequest, VOICE_PATH } from "./chatbot-voice-public.js";
import { answerMessage, conversationHistory } from "./services/chat.service.js";

/** Chat API paths on a live site's own host (and under /live/:subdomain for previews). */
const MESSAGE_PATH = "/_wb/chat/message";
const HISTORY_PATH = "/_wb/chat/history";

/** Backstop per IP across all conversations; the chat service has the finer limits. */
const messageLimit = rateLimit({ name: "site-chat", max: 30, windowSeconds: 60 });
const historyLimit = rateLimit({ name: "site-chat-history", max: 60, windowSeconds: 60 });

export function isChatRequest(req: Request): boolean {
  return req.method === "POST" && (req.path === MESSAGE_PATH || req.path === HISTORY_PATH || req.path === VOICE_PATH);
}

async function publishedWebsiteId(identifier: string): Promise<string | null> {
  const clean = identifier.toLowerCase().trim();
  if (!clean) return null;
  const website = await prisma.website.findFirst({
    where: {
      OR: [{ subdomain: clean }, { domains: { some: { hostname: clean, status: DomainStatus.ACTIVE } } }],
      status: WebsiteStatus.PUBLISHED,
      liveVersionId: { not: null },
    },
    select: { id: true },
  });
  return website?.id ?? null;
}

/** Handles a chat request for the site `identifier` (subdomain or custom domain). */
export function handleChatRequest(identifier: string, req: Request, res: Response, next: NextFunction): void {
  if (req.path === VOICE_PATH) {
    publishedWebsiteId(identifier)
      .then((websiteId) => {
        if (!websiteId) {
          res.status(404).json({ error: { code: "NOT_FOUND", message: "Website not found" } });
          return;
        }
        handleVoiceRequest(websiteId, req, res, next);
      })
      .catch(next);
    return;
  }
  const isMessage = req.path === MESSAGE_PATH;
  (isMessage ? messageLimit : historyLimit)(req, res, (limitError?: unknown) => {
    if (limitError) return next(limitError);
    void (async () => {
      const { value, error } = (isMessage ? chatMessageSchema : chatHistorySchema).validate(req.body ?? {});
      if (error) {
        res.status(400).json({ error: { code: "VALIDATION_ERROR", message: error.message } });
        return;
      }
      const websiteId = await publishedWebsiteId(identifier);
      if (!websiteId) {
        res.status(404).json({ error: { code: "NOT_FOUND", message: "Website not found" } });
        return;
      }
      const body = value as { token?: string | null; message?: string; page?: string | null };
      if (!isMessage) {
        res.setHeader("Cache-Control", "no-store");
        res.json(await conversationHistory(websiteId, body.token || null));
        return;
      }
      const stream = openChatStream(res);
      await answerMessage({
        websiteId,
        token: body.token || null,
        message: body.message ?? "",
        pageUrl: body.page || null,
        ip: req.ip ?? "unknown",
        signal: stream.signal,
        emit: stream.emit,
      });
      stream.end();
    })().catch(next);
  });
}
