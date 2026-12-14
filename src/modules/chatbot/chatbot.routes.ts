import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { openChatStream } from "./chat-stream-response.js";
import { chatbotSettingsSchema, chatHistorySchema, chatMessageSchema } from "./chatbot.validator.js";
import { answerMessage, conversationHistory } from "./services/chat.service.js";
import { chatbotSettingsService, type ChatbotSettingsInput } from "./services/chatbot-settings.service.js";
import { chatbotProblemsFor } from "./services/chatbot-health.js";
import { receiveVoice } from "./chatbot-voice-public.js";
import { transcribeVoiceMessage, type VoiceFile } from "./services/voice-message.service.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const websiteId = (req: Request) => String(req.params.id);

/** Website owner: /api/websites/:id/chatbot — settings, knowledge, conversations and a test chat. */
const chatbotRouter = Router({ mergeParams: true });
chatbotRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER), websiteParams);

chatbotRouter.get(
  "/",
  handle(async (req, res) => {
    res.json(await chatbotSettingsService.overview(websiteId(req), req.user!));
  }),
);

chatbotRouter.put(
  "/",
  validate(chatbotSettingsSchema),
  handle(async (req, res) => {
    res.json(await chatbotSettingsService.update(websiteId(req), req.user!, req.body as ChatbotSettingsInput));
  }),
);

chatbotRouter.post(
  "/knowledge/rebuild",
  rateLimit({ name: "chatbot-rebuild", max: 10, windowSeconds: 60 * 60, perUser: true }),
  handle(async (req, res) => {
    res.json(await chatbotSettingsService.rebuildKnowledge(websiteId(req), req.user!));
  }),
);

chatbotRouter.get(
  "/conversations",
  validate(Joi.object({ before: Joi.date().iso() }), "query"),
  handle(async (req, res) => {
    const before = typeof req.query.before === "string" ? req.query.before : undefined;
    res.json(await chatbotSettingsService.conversations(websiteId(req), req.user!, before));
  }),
);

chatbotRouter.get(
  "/conversations/:sessionId",
  validate(Joi.object({ id: Joi.string().guid().required(), sessionId: Joi.string().guid().required() }), "params"),
  handle(async (req, res) => {
    res.json({ messages: await chatbotSettingsService.transcript(websiteId(req), String(req.params.sessionId), req.user!) });
  }),
);

/** The owner's test chat: a voice message turned into text, billed like a visitor's. */
chatbotRouter.post(
  "/test/voice",
  rateLimit({ name: "chatbot-test-voice", max: 20, windowSeconds: 60, perUser: true }),
  receiveVoice,
  handle(async (req, res) => {
    await chatbotSettingsService.openForOwner(websiteId(req), req.user!);
    const file = req.file as VoiceFile | undefined;
    res.json(await transcribeVoiceMessage({ websiteId: websiteId(req), ip: req.ip ?? "unknown", file, testUserId: req.user!.id }));
  }),
);

/** The owner's test chat: same assistant, no daily cap, kept apart from visitor conversations. */
chatbotRouter.post(
  "/test/message",
  rateLimit({ name: "chatbot-test", max: 30, windowSeconds: 60, perUser: true }),
  validate(chatMessageSchema),
  handle(async (req, res) => {
    await chatbotSettingsService.openForOwner(websiteId(req), req.user!);
    const body = req.body as { token?: string | null; message: string };
    const stream = openChatStream(res);
    await answerMessage({
      websiteId: websiteId(req),
      token: body.token || null,
      message: body.message,
      pageUrl: null,
      ip: req.ip ?? "unknown",
      testUserId: req.user!.id,
      signal: stream.signal,
      emit: stream.emit,
    });
    stream.end();
  }),
);

chatbotRouter.post(
  "/test/history",
  validate(chatHistorySchema),
  handle(async (req, res) => {
    await chatbotSettingsService.openForOwner(websiteId(req), req.user!);
    res.json(await conversationHistory(websiteId(req), (req.body as { token?: string | null }).token || null, true));
  }),
);

export default chatbotRouter;

/** /api/chatbot/problems — the dashboard's warning for live chatbots that can't reply. */
export const chatbotStatusRouter = Router();
chatbotStatusRouter.get(
  "/problems",
  authenticate,
  authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT),
  handle(async (req, res) => {
    res.json({ items: await chatbotProblemsFor(req.user!) });
  }),
);
