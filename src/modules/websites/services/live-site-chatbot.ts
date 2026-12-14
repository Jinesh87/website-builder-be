import { prisma } from "../../../config/prisma.js";
import { readAppearance } from "../../chatbot/chatbot-appearance.js";

/** What the widget script reads from the page (`#wb-chat-config`). */
export type ChatWidgetConfig = {
  botName: string;
  welcomeMessage: string;
  appearance: ReturnType<typeof readAppearance>;
  /** Prefix for links the assistant writes to site pages, e.g. "/live/acme" in previews. */
  basePath: string;
  messageUrl: string;
  historyUrl: string;
  /** Where the mic button sends recordings; absent when voice messages are off. */
  voiceUrl?: string;
  /** localStorage key for the visitor's conversation token. */
  storageKey: string;
};

/** JSON that is safe inside a <script> element. */
function scriptJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * The chatbot widget tags for the end of <body>, or "" when the chatbot is off for this website or page.
 * Read at render time (not from the publish snapshot), so saving the settings only needs a cache purge.
 */
export async function chatbotBodyTags(websiteId: string, pageSlug: string, basePath: string, assetsVersion: string | null): Promise<string> {
  const config = await prisma.chatbotConfig.findUnique({
    where: { websiteId },
    select: {
      enabled: true,
      botName: true,
      welcomeMessage: true,
      appearance: true,
      hiddenOnSlugs: true,
      website: { select: { client: { select: { chatbotFeatureEnabled: true } } } },
    },
  });
  if (!config?.enabled || !config.website.client.chatbotFeatureEnabled || config.hiddenOnSlugs.includes(pageSlug)) return "";
  const appearance = readAppearance(config.appearance);
  const widget: ChatWidgetConfig = {
    botName: config.botName,
    welcomeMessage: config.welcomeMessage,
    appearance,
    basePath,
    messageUrl: `${basePath}/_wb/chat/message`,
    historyUrl: `${basePath}/_wb/chat/history`,
    ...(appearance.voiceInput ? { voiceUrl: `${basePath}/_wb/chat/voice` } : {}),
    storageKey: `wb-chat:${websiteId}`,
  };
  const query = assetsVersion ? `?v=${encodeURIComponent(assetsVersion)}` : "";
  return `<script type="application/json" id="wb-chat-config">${scriptJson(widget)}</script>
    <script src="/_wb/chat.js${query}" defer></script>`;
}
