/** Masks an API key for display, e.g. "sk-••••••••3f9a". The full key is never shown again. */
export function maskApiKey(key: string): string {
  const prefix = key.startsWith("sk-") ? "sk-" : "";
  return `${prefix}••••••••${key.slice(-4)}`;
}
