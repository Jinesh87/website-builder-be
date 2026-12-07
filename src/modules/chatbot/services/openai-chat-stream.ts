import { isReasoningModel } from "../../../common/constants/ai-models.js";
import type { ChatMessage } from "../../websites/services/openai-json.client.js";

const ENDPOINT = "https://api.openai.com/v1/chat/completions";
/** Time allowed until the first byte; a stalled stream is cut by the caller's signal. */
const CONNECT_TIMEOUT_MS = 30_000;

export type StreamUsage = { model: string; promptTokens: number; completionTokens: number; totalTokens: number };

export class ChatStreamError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

type StreamChunk = {
  model?: string;
  choices?: Array<{ delta?: { content?: string | null } }>;
  usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number } | null;
  error?: { message?: string };
};

/**
 * Streams a plain-text chat completion, calling `onText` with each piece as it arrives.
 * Resolves with the token usage OpenAI reports at the end of the stream.
 */
export async function streamChatCompletion(options: {
  apiKey: string;
  model: string;
  messages: ChatMessage[];
  maxTokens: number;
  temperature: number;
  signal: AbortSignal;
  onText: (text: string) => void;
}): Promise<StreamUsage> {
  const reasoning = isReasoningModel(options.model);
  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${options.apiKey}` },
      body: JSON.stringify({
        model: options.model,
        messages: options.messages,
        stream: true,
        stream_options: { include_usage: true },
        // Reasoning tokens count against the completion budget.
        max_completion_tokens: reasoning ? options.maxTokens * 4 : options.maxTokens,
        ...(reasoning ? {} : { temperature: options.temperature }),
      }),
      signal: AbortSignal.any([options.signal, AbortSignal.timeout(CONNECT_TIMEOUT_MS)]),
    });
  } catch (error) {
    if (options.signal.aborted) throw new ChatStreamError(499, "Cancelled");
    throw new ChatStreamError(0, error instanceof Error ? error.message : "Could not reach the AI provider.");
  }
  if (!response.ok || !response.body) {
    const body = (await response.json().catch(() => ({}))) as StreamChunk;
    throw new ChatStreamError(response.status, body.error?.message ?? `AI provider returned status ${response.status}`);
  }

  const usage: StreamUsage = { model: options.model, promptTokens: 0, completionTokens: 0, totalTokens: 0 };
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (value) buffer += value;
    const lines = buffer.split("\n");
    buffer = done ? "" : (lines.pop() ?? "");
    for (const raw of lines) {
      const line = raw.trim();
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (data === "[DONE]") continue;
      let chunk: StreamChunk;
      try {
        chunk = JSON.parse(data) as StreamChunk;
      } catch {
        continue;
      }
      if (chunk.error) throw new ChatStreamError(502, chunk.error.message ?? "AI provider error");
      if (chunk.model) usage.model = chunk.model;
      const text = chunk.choices?.[0]?.delta?.content;
      if (text) options.onText(text);
      if (chunk.usage) {
        usage.promptTokens = chunk.usage.prompt_tokens ?? 0;
        usage.completionTokens = chunk.usage.completion_tokens ?? 0;
        usage.totalTokens = chunk.usage.total_tokens ?? usage.promptTokens + usage.completionTokens;
      }
    }
    if (done) return usage;
  }
}
