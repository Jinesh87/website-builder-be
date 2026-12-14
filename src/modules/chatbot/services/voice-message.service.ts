/**
 * Chatbot voice messages: a visitor's short recording becomes text they check before sending.
 * The audio is never stored; the text only becomes a chat message when the visitor sends it.
 * Billed to the client's connects like chat replies (scope chatbot_voice).
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { aiSettingsService } from "../../admin-settings/services/ai-settings.service.js";
import { ownKeyFailure } from "../../client-ai-key/own-key-errors.js";
import { aiBillingService } from "../../wallet/services/ai-billing.service.js";
import { readAppearance } from "../chatbot-appearance.js";
import { CHATBOT_LIMITS } from "../chatbot.types.js";
import { chatLimits } from "./chat-limits.js";
import { noticeOutOfConnects, noticeOwnKeyProblem } from "./chatbot-notices.js";
import { TranscribeError, transcribeAudio } from "./openai-transcribe.js";

/** Largest recording accepted: 4 minutes is about 1 MB as WebM/Opus and up to ~4 MB as Safari's MP4. */
export const VOICE_MAX_BYTES = 10 * 1024 * 1024;

const UNAVAILABLE = () => new AppError(503, "Voice messages aren't available right now. Please type your message.", "VOICE_UNAVAILABLE");
const TOO_MANY = () => new AppError(429, "You've sent a lot of voice messages. Please type your message for now.", "VOICE_LIMIT");
const NOT_HEARD = () => new AppError(422, "We couldn't hear anything. Please try again, a little closer to the mic.", "VOICE_EMPTY");
const FAILED = () => new AppError(502, "We couldn't turn that into text. Please try again or type your message.", "VOICE_FAILED");

/** Fits text into `max` characters, cutting at the last full sentence (or word) instead of mid-word. */
export function fitMessage(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd();
}

export type VoiceFile = { buffer: Buffer; mimetype: string; originalname: string };

/** Recorders send audio/webm, audio/mp4 (Safari) or audio/ogg; anything else isn't a recording. */
function assertAudio(file: VoiceFile | undefined): asserts file is VoiceFile {
  if (!file || !file.buffer.length) throw new AppError(400, "No recording was received.", "VOICE_MISSING");
  if (!/^audio\//.test(file.mimetype) && file.mimetype !== "video/webm") {
    throw new AppError(400, "That recording format isn't supported.", "VOICE_FORMAT");
  }
}

export async function transcribeVoiceMessage(request: {
  websiteId: string;
  ip: string;
  file: VoiceFile | undefined;
  /** The owner's test chat: allowed while the chatbot is off, no per-IP cap, billed to this user. */
  testUserId?: string;
}): Promise<{ text: string }> {
  const isTest = Boolean(request.testUserId);
  assertAudio(request.file);

  const website = await prisma.website.findUnique({
    where: { id: request.websiteId },
    select: {
      clientId: true,
      name: true,
      businessName: true,
      client: { select: { chatbotFeatureEnabled: true } },
      chatbot: { select: { enabled: true, appearance: true } },
    },
  });
  const config = website?.chatbot;
  if (!website || !config || !website.client.chatbotFeatureEnabled || (!config.enabled && !isTest)) throw UNAVAILABLE();
  if (!readAppearance(config.appearance).voiceInput) throw UNAVAILABLE();
  if (!isTest && (await chatLimits.voice(request.ip)) > CHATBOT_LIMITS.voicePerHourPerIp) throw TOO_MANY();

  let apiKey: string;
  try {
    apiKey = (await aiSettingsService.getCredentials(website.clientId, request.testUserId ?? null)).apiKey;
  } catch (error) {
    if (error instanceof AppError && error.code === "INSUFFICIENT_BALANCE") {
      if (!isTest) await noticeOutOfConnects(request.websiteId, website.clientId);
      throw UNAVAILABLE();
    }
    throw error;
  }
  if (!apiKey) throw UNAVAILABLE();

  const startedAt = Date.now();
  try {
    const businessName = website.businessName || website.name;
    const result = await transcribeAudio({
      apiKey,
      audio: request.file.buffer,
      mimeType: request.file.mimetype,
      fileName: request.file.originalname || "voice.webm",
      prompt: `A website visitor asking ${businessName} a question.`,
    });
    await aiBillingService.recordUsage({
      clientId: website.clientId,
      websiteId: request.websiteId,
      userId: request.testUserId ?? null,
      model: result.model,
      scope: isTest ? "chatbot_test_voice" : "chatbot_voice",
      promptTokens: result.inputTokens,
      completionTokens: result.outputTokens,
      totalTokens: result.inputTokens + result.outputTokens,
      durationMs: Date.now() - startedAt,
    });
    if (!result.text) throw NOT_HEARD();
    return { text: fitMessage(result.text, CHATBOT_LIMITS.messageChars) };
  } catch (error) {
    if (error instanceof AppError) throw error;
    const ownKey = error instanceof TranscribeError ? ownKeyFailure(apiKey, error.status, error.message) : null;
    if (ownKey) {
      await noticeOwnKeyProblem(request.websiteId, website.clientId, ownKey.message);
      throw UNAVAILABLE();
    }
    logger.warn({ err: error, websiteId: request.websiteId }, "Chatbot voice transcription failed");
    throw FAILED();
  }
}
