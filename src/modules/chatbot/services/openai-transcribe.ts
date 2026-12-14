/** OpenAI speech-to-text for chatbot voice messages: audio in, plain text out. */

const ENDPOINT = "https://api.openai.com/v1/audio/transcriptions";
/** Cheap and accurate with Indian accents and mixed languages; billed per audio token. */
export const TRANSCRIBE_MODEL = "gpt-4o-mini-transcribe";
/** A 4-minute recording can take a while to transcribe. */
const TIMEOUT_MS = 90_000;

export class TranscribeError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export type Transcript = { text: string; model: string; inputTokens: number; outputTokens: number };

type TranscribeResponse = {
  text?: string;
  usage?: { type?: string; input_tokens?: number; output_tokens?: number } | null;
  error?: { message?: string };
};

export async function transcribeAudio(options: {
  apiKey: string;
  audio: Buffer;
  mimeType: string;
  fileName: string;
  /** Short context so names and products are spelled right. */
  prompt: string;
}): Promise<Transcript> {
  const form = new FormData();
  form.append("file", new Blob([new Uint8Array(options.audio)], { type: options.mimeType }), options.fileName);
  form.append("model", TRANSCRIBE_MODEL);
  form.append("response_format", "json");
  if (options.prompt) form.append("prompt", options.prompt.slice(0, 500));

  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${options.apiKey}` },
      body: form,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    throw new TranscribeError(0, error instanceof Error ? error.message : "Could not reach the AI provider.");
  }
  const body = (await response.json().catch(() => ({}))) as TranscribeResponse;
  if (!response.ok) throw new TranscribeError(response.status, body.error?.message ?? `HTTP ${response.status}`);
  return {
    text: (body.text ?? "").trim(),
    model: TRANSCRIBE_MODEL,
    inputTokens: body.usage?.input_tokens ?? 0,
    outputTokens: body.usage?.output_tokens ?? 0,
  };
}
