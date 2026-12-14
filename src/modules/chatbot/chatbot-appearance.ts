import { CHAT_POSITIONS, DEFAULT_APPEARANCE, LAUNCHER_STYLES, type ChatbotAppearance } from "./chatbot.types.js";

const HEX = /^#[0-9a-f]{6}$/i;

/** Stored appearance with defaults filled in and anything unexpected dropped. */
export function readAppearance(value: unknown): ChatbotAppearance {
  const stored = (value && typeof value === "object" ? value : {}) as Partial<ChatbotAppearance>;
  return {
    launcherStyle: LAUNCHER_STYLES.includes(stored.launcherStyle as never) ? stored.launcherStyle! : DEFAULT_APPEARANCE.launcherStyle,
    position: CHAT_POSITIONS.includes(stored.position as never) ? stored.position! : DEFAULT_APPEARANCE.position,
    primaryColor: typeof stored.primaryColor === "string" && HEX.test(stored.primaryColor) ? stored.primaryColor : DEFAULT_APPEARANCE.primaryColor,
    buttonLabel: typeof stored.buttonLabel === "string" ? stored.buttonLabel : DEFAULT_APPEARANCE.buttonLabel,
    subtitle: typeof stored.subtitle === "string" ? stored.subtitle : DEFAULT_APPEARANCE.subtitle,
    avatarUrl: typeof stored.avatarUrl === "string" ? stored.avatarUrl : "",
    suggestions: Array.isArray(stored.suggestions) ? stored.suggestions.filter((item): item is string => typeof item === "string") : [],
    hideOnMobile: stored.hideOnMobile === true,
    voiceInput: stored.voiceInput !== false,
  };
}
