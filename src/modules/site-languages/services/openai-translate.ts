import { createOpenAiJsonCompletion } from "../../websites/services/openai-json.client.js";

/** Site translations always use this model: cheap, fast and good at Indian languages. */
export const TRANSLATION_MODEL = "gpt-4o-mini";

/** Source characters per request; keeps each reply well under the model's output limit. */
const BATCH_CHARS = 3000;
const BATCH_TEXTS = 60;

export type TranslateContext = {
  apiKey: string;
  clientId: string;
  websiteId: string;
  userId: string | null;
  from: string;
  to: string;
  businessName: string;
};

function batches(texts: string[]): string[][] {
  const out: string[][] = [];
  let current: string[] = [];
  let size = 0;
  for (const text of texts) {
    if (current.length && (size + text.length > BATCH_CHARS || current.length >= BATCH_TEXTS)) {
      out.push(current);
      current = [];
      size = 0;
    }
    current.push(text);
    size += text.length;
  }
  if (current.length) out.push(current);
  return out;
}

function systemPrompt(context: TranslateContext): string {
  return [
    `You translate website text from ${context.from} to ${context.to}.`,
    "You get a JSON object of numbered texts. Reply with a JSON object with exactly the same keys, each value the translation.",
    "Rules:",
    "- Write natural, friendly website language a local reader would use, not word-for-word translation.",
    "- Keep HTML tags and their attributes exactly as they are; translate only the words between them.",
    `- Keep the business name "${context.businessName}", brand and product names, people's names, email addresses, phone numbers, web addresses, prices, numbers and units unchanged.`,
    "- Keep emojis, symbols and punctuation style. Keep the same capitalisation style where the language has it.",
    "- If a text should not be translated (a name, a code), return it unchanged.",
  ].join("\n");
}

/**
 * Translates texts with GPT, in batches; each request is billed to the client's connects.
 * Calls `onBatch` after each batch so finished work is saved even if a later batch fails.
 */
export async function translateTexts(
  context: TranslateContext,
  texts: string[],
  onBatch: (translated: Map<string, string>) => Promise<void>,
): Promise<void> {
  const complete = createOpenAiJsonCompletion({
    apiKey: context.apiKey,
    model: TRANSLATION_MODEL,
    clientId: context.clientId,
    websiteId: context.websiteId,
    userId: context.userId,
  });
  for (const batch of batches(texts)) {
    const input = Object.fromEntries(batch.map((text, index) => [String(index + 1), text]));
    const chars = batch.reduce((sum, text) => sum + text.length, 0);
    const reply = (await complete({
      messages: [
        { role: "system", content: systemPrompt(context) },
        { role: "user", content: JSON.stringify(input) },
      ],
      // Indian scripts take several tokens per character.
      maxTokens: Math.min(16_000, 1000 + chars * 3),
      temperature: 0.2,
      scope: "site_translation",
    })) as Record<string, unknown>;
    const translated = new Map<string, string>();
    batch.forEach((text, index) => {
      const value = reply?.[String(index + 1)];
      if (typeof value === "string" && value.trim()) translated.set(text, value.trim());
    });
    await onBatch(translated);
  }
}
