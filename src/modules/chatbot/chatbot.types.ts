export const LAUNCHER_STYLES = ["bubble", "pill", "bar", "minimal"] as const;
export type LauncherStyle = (typeof LAUNCHER_STYLES)[number];

/** Where the chat button sits: a bottom corner, or halfway down the left/right edge. */
export const CHAT_POSITIONS = ["right", "left", "middle-right", "middle-left"] as const;
export type ChatPosition = (typeof CHAT_POSITIONS)[number];

export const CHATBOT_TONES = ["friendly", "professional", "casual"] as const;
export type ChatbotTone = (typeof CHATBOT_TONES)[number];

export type ChatbotAppearance = {
  launcherStyle: LauncherStyle;
  position: ChatPosition;
  /** #rrggbb */
  primaryColor: string;
  /** Text on the pill and bar launchers. */
  buttonLabel: string;
  /** Second line of the bar launcher and the chat header. */
  subtitle: string;
  /** Empty = a chat icon. */
  avatarUrl: string;
  /** Questions offered before the visitor types, at most MAX_SUGGESTIONS. */
  suggestions: string[];
  hideOnMobile: boolean;
  /** Mic button: visitors can speak a message (turned into text they check before sending). */
  voiceInput: boolean;
};

export type ChatbotFaq = { question: string; answer: string };

export const DEFAULT_APPEARANCE: ChatbotAppearance = {
  launcherStyle: "bubble",
  position: "right",
  primaryColor: "#2563eb",
  buttonLabel: "Chat with us",
  subtitle: "We usually reply instantly",
  avatarUrl: "",
  suggestions: [],
  hideOnMobile: false,
  voiceInput: true,
};

export const CHATBOT_LIMITS = {
  /** Characters in one visitor message. */
  messageChars: 4000,
  /** Longest voice message in seconds (about 600 words, so the text fits messageChars). */
  voiceSeconds: 240,
  /** Voice messages one IP address can turn into text per hour. */
  voicePerHourPerIp: 30,
  /** Visitor messages per conversation. */
  messagesPerConversation: 50,
  /** Visitor messages per conversation per minute. */
  messagesPerMinute: 10,
  /** New conversations per IP address per hour. */
  newChatsPerHourPerIp: 20,
  /** A conversation with no messages for this long is over; the next message starts a new one. */
  idleMinutes: 30,
  /** Earlier messages sent to the AI with each question. */
  historyMessages: 10,
  /** Reply length cap in tokens (about 300 words). */
  replyTokens: 400,
  /** Owner-set daily cap range. */
  dailyMin: 10,
  dailyMax: 10_000,
  /** Conversations are deleted after this many days. */
  retentionDays: 90,
  extraKnowledgeChars: 20_000,
  faqs: 50,
  suggestions: 4,
} as const;

export type KnowledgeStatus = "IDLE" | "SYNCING" | "READY" | "FAILED";

/** What the dashboard's AI Chatbot tab shows and edits. */
export type ChatbotSettingsView = {
  enabled: boolean;
  botName: string;
  welcomeMessage: string;
  instructions: string;
  tone: ChatbotTone;
  language: string;
  extraKnowledge: string;
  faqs: ChatbotFaq[];
  appearance: ChatbotAppearance;
  hiddenOnSlugs: string[];
  dailyMessageLimit: number;
};

export type ChatbotOverview = {
  settings: ChatbotSettingsView;
  published: boolean;
  pages: { name: string; slug: string }[];
  knowledge: {
    status: KnowledgeStatus;
    error: string | null;
    syncedAt: string | null;
    /** The knowledge has the pages of the current live version. */
    upToDate: boolean;
    chunks: number;
    pagesLearned: number;
  };
  usage: { today: number; limit: number };
  /** The company's connects: visitor replies and knowledge updates are paid with them. */
  connects: {
    balance: number;
    /** Platform minimum needed before any AI runs. */
    minimum: number;
    /** False when the balance is too low: the chat is paused for visitors and knowledge can't update. */
    enough: boolean;
    /** AI runs on the company's own OpenAI key: no connects used. */
    ownKey: boolean;
    /** Super Admin lets the company use its own OpenAI key (saved or not): the tab links to the key settings. */
    ownKeyAvailable: boolean;
  };
  /** Why visitors can't chat right now (or get poorer answers); empty when the chatbot works. */
  problems: ChatbotProblem[];
};

export type ChatbotProblemCode = "NO_CONNECTS" | "OWN_KEY_FAILED" | "DAILY_LIMIT" | "KNOWLEDGE_FAILED";

export type ChatbotProblem = { code: ChatbotProblemCode; message: string };

/** Dashboard: a live chatbot that has problems. */
export type WebsiteChatbotProblems = { websiteId: string; websiteName: string; problems: ChatbotProblem[] };

export type ChatbotSessionSummary = {
  id: string;
  pageUrl: string | null;
  messageCount: number;
  isTest: boolean;
  firstMessage: string;
  lastMessageAt: string;
  createdAt: string;
};

export type ChatbotTranscriptMessage = { role: "user" | "assistant"; content: string; createdAt: string };

/** Events of a streamed reply, one JSON object per line. */
export type ChatStreamEvent =
  | { type: "session"; token: string }
  | { type: "delta"; text: string }
  | { type: "done" }
  | { type: "error"; code: ChatErrorCode; message: string };

export type ChatErrorCode = "BUSY" | "SLOW_DOWN" | "CHAT_FULL" | "UNAVAILABLE" | "INVALID" | "FAILED";
