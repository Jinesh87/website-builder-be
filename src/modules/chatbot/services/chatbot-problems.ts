import type { ChatbotProblem } from "../chatbot.types.js";

/** Same rule as aiBillingService.assertCanUseAi; their own OpenAI key needs no connects. */
export function hasEnoughForAi(balance: number, minimum: number, ownKey: boolean): boolean {
  return ownKey || (balance > 0 && balance >= minimum);
}

export type ChatbotFacts = {
  /** The owner turned the chatbot on and the website is live: visitors should be able to chat. */
  live: boolean;
  connectsEnough: boolean;
  ownKeyInUse: boolean;
  /** OpenAI's last refusal of the company's own key, if not fixed since. */
  ownKeyFailure: string | null;
  today: number;
  dailyLimit: number;
  knowledgeStatus: string;
  knowledgeError: string | null;
};

/** Why visitors can't use a live chatbot right now (or get poorer answers); empty when all is well. */
export function chatbotProblems(facts: ChatbotFacts): ChatbotProblem[] {
  if (!facts.live) return [];
  const problems: ChatbotProblem[] = [];
  if (!facts.connectsEnough) {
    problems.push({ code: "NO_CONNECTS", message: "Out of connects. Visitors can't chat until you top up." });
  }
  if (facts.ownKeyInUse && facts.ownKeyFailure) {
    problems.push({ code: "OWN_KEY_FAILED", message: `${facts.ownKeyFailure} Visitors can't chat until it's fixed.` });
  }
  if (facts.today >= facts.dailyLimit) {
    problems.push({
      code: "DAILY_LIMIT",
      message: `Today's ${facts.dailyLimit} messages are used up. The chat is paused until tomorrow.`,
    });
  }
  if (facts.knowledgeStatus === "FAILED") {
    problems.push({
      code: "KNOWLEDGE_FAILED",
      message: `Couldn't learn your website${facts.knowledgeError ? `: ${facts.knowledgeError}` : "."} Answers may miss recent changes.`,
    });
  }
  return problems;
}
