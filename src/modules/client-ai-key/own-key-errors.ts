import { AppError } from "../../common/errors/AppError.js";

/**
 * Keys that belong to a client (not the platform). The OpenAI callers only have the key in hand,
 * so this is how they tell a client's own key apart when OpenAI refuses it.
 */
const clientKeys = new Set<string>();

export function rememberClientKey(key: string): void {
  clientKeys.add(key);
}

export function forgetClientKey(key: string | null | undefined): void {
  if (key) clientKeys.delete(key);
}

export function isClientKey(key: string): boolean {
  return clientKeys.has(key);
}

/**
 * When OpenAI refuses a client's own key, the error the client should see (they have to fix it in their
 * OpenAI account or in Account settings; we never fall back to the platform key). Null for the platform
 * key and for other failures. Codes match the platform-key errors so callers treat them the same way.
 */
export function ownKeyFailure(apiKey: string, status: number, providerMessage = ""): AppError | null {
  if (!clientKeys.has(apiKey)) return null;
  if (status === 401) {
    return new AppError(502, "Your OpenAI key was rejected by OpenAI. Update it in Account settings → AI.", "AI_AUTH_FAILED");
  }
  if (status === 429) {
    const outOfCredit = /quota|billing|credit/i.test(providerMessage);
    return new AppError(
      503,
      outOfCredit
        ? "Your OpenAI account is out of credit. Add credit in your OpenAI billing settings, or update your key in Account settings → AI."
        : "Your OpenAI key hit its rate limit. Try again in a minute.",
      "AI_RATE_LIMITED",
    );
  }
  return null;
}
