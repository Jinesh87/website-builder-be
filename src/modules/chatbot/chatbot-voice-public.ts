import type { NextFunction, Request, Response } from "express";
import { receiveFile } from "../../common/middleware/receive-file.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { transcribeVoiceMessage, VOICE_MAX_BYTES, type VoiceFile } from "./services/voice-message.service.js";

/** Live sites: POST {basePath}/_wb/chat/voice with the recording in the form field "file". */
export const VOICE_PATH = "/_wb/chat/voice";

/** Backstop per IP; the voice service also caps recordings per hour. */
const voiceLimit = rateLimit({ name: "site-chat-voice", max: 10, windowSeconds: 60 });

export const receiveVoice = receiveFile({
  maxBytes: VOICE_MAX_BYTES,
  fields: 2,
  tooLarge: () => ({ message: "That recording is too long. Please keep voice messages short.", code: "VOICE_TOO_LARGE" }),
});

/** Turns a visitor's recording into text for the site `websiteId` (already resolved and published). */
export function handleVoiceRequest(websiteId: string, req: Request, res: Response, next: NextFunction): void {
  voiceLimit(req, res, (limitError?: unknown) => {
    if (limitError) return next(limitError);
    receiveVoice(req, res, (uploadError?: unknown) => {
      if (uploadError) return next(uploadError);
      transcribeVoiceMessage({ websiteId, ip: req.ip ?? "unknown", file: req.file as VoiceFile | undefined })
        .then((result) => {
          res.setHeader("Cache-Control", "no-store");
          res.json(result);
        })
        .catch(next);
    });
  });
}
