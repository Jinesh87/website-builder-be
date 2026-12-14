import Joi from "joi";
import { CHAT_POSITIONS, CHATBOT_LIMITS, CHATBOT_TONES, LAUNCHER_STYLES } from "./chatbot.types.js";

const text = (max: number) => Joi.string().trim().allow("").max(max);

export const chatbotSettingsSchema = Joi.object({
  enabled: Joi.boolean(),
  botName: Joi.string().trim().min(1).max(60),
  welcomeMessage: Joi.string().trim().min(1).max(300),
  instructions: text(2000),
  tone: Joi.string().valid(...CHATBOT_TONES),
  language: Joi.string().trim().min(2).max(40),
  extraKnowledge: text(CHATBOT_LIMITS.extraKnowledgeChars),
  faqs: Joi.array()
    .max(CHATBOT_LIMITS.faqs)
    .items(
      Joi.object({
        question: Joi.string().trim().min(1).max(300).required(),
        answer: Joi.string().trim().min(1).max(2000).required(),
      }),
    ),
  appearance: Joi.object({
    launcherStyle: Joi.string().valid(...LAUNCHER_STYLES),
    position: Joi.string().valid(...CHAT_POSITIONS),
    primaryColor: Joi.string().pattern(/^#[0-9a-fA-F]{6}$/).message("Use a colour like #2563eb"),
    buttonLabel: text(40),
    subtitle: text(80),
    avatarUrl: Joi.alternatives().try(
      Joi.string().valid(""),
      Joi.string().uri({ scheme: ["https", "http"] }).max(1000),
      Joi.string().pattern(/^\/[^\s]*$/).max(1000),
    ),
    suggestions: Joi.array().max(CHATBOT_LIMITS.suggestions).items(Joi.string().trim().min(1).max(80)),
    hideOnMobile: Joi.boolean(),
    voiceInput: Joi.boolean(),
  }),
  hiddenOnSlugs: Joi.array().max(200).items(Joi.string().trim().max(160)),
  dailyMessageLimit: Joi.number().integer().min(CHATBOT_LIMITS.dailyMin).max(CHATBOT_LIMITS.dailyMax),
}).min(1);

export const chatMessageSchema = Joi.object({
  token: Joi.string().max(100).allow(null, ""),
  // Length is checked by the chat service so the widget gets its friendly message.
  message: Joi.string().allow("").max(5000).required(),
  page: Joi.string().max(500).allow(null, ""),
});

export const chatHistorySchema = Joi.object({
  token: Joi.string().max(100).allow(null, ""),
});
