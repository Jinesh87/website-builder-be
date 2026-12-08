import { AppError } from "../../../common/errors/AppError.js";
import { aiBillingService } from "../../wallet/services/ai-billing.service.js";
import { ownKeyFailure } from "../../client-ai-key/own-key-errors.js";

export const EMBEDDING_MODEL = "text-embedding-3-small";

const ENDPOINT = "https://api.openai.com/v1/embeddings";
const TIMEOUT_MS = 60_000;
/** OpenAI accepts up to 2048 inputs per call; smaller batches keep each request quick. */
const BATCH_SIZE = 96;

export type EmbeddingContext = {
  apiKey: string;
  clientId: string;
  websiteId: string;
  userId: string | null;
  /** Usage log scope, e.g. "chatbot_knowledge". */
  scope: string;
};

type EmbeddingResponse = {
  data?: Array<{ index: number; embedding: number[] }>;
  usage?: { prompt_tokens?: number; total_tokens?: number };
  error?: { message?: string };
};

async function embedBatch(context: EmbeddingContext, inputs: string[]): Promise<number[][]> {
  const startedAt = Date.now();
  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${context.apiKey}` },
      body: JSON.stringify({ model: EMBEDDING_MODEL, input: inputs }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new AppError(502, "Could not reach the AI provider.", "AI_PROVIDER_ERROR");
  }
  const body = (await response.json().catch(() => ({}))) as EmbeddingResponse;
  if (!response.ok || !body.data) {
    const ownKey = ownKeyFailure(context.apiKey, response.status, body.error?.message);
    if (ownKey) throw ownKey;
    const reason = body.error?.message?.slice(0, 200) ?? `status ${response.status}`;
    throw new AppError(502, `AI embedding failed: ${reason}`, "AI_PROVIDER_ERROR");
  }
  const tokens = body.usage?.prompt_tokens ?? body.usage?.total_tokens ?? 0;
  await aiBillingService.recordUsage({
    clientId: context.clientId,
    websiteId: context.websiteId,
    userId: context.userId,
    model: EMBEDDING_MODEL,
    scope: context.scope,
    promptTokens: tokens,
    completionTokens: 0,
    totalTokens: tokens,
    durationMs: Date.now() - startedAt,
  });
  return [...body.data].sort((a, b) => a.index - b.index).map((item) => item.embedding);
}

/** Embeds the texts in order, billing each request to the client. */
export async function embedTexts(context: EmbeddingContext, texts: string[]): Promise<number[][]> {
  const vectors: number[][] = [];
  for (let start = 0; start < texts.length; start += BATCH_SIZE) {
    vectors.push(...(await embedBatch(context, texts.slice(start, start + BATCH_SIZE))));
  }
  return vectors;
}
