import { AppError } from "../../common/errors/AppError.js";
import { maskApiKey } from "../../common/utils/mask-api-key.js";
import { decryptSecret, encryptSecret } from "../../common/utils/secret-box.js";
import { prisma } from "../../config/prisma.js";
import { forgetClientKey, rememberClientKey } from "./own-key-errors.js";
import { ownKeyStatus } from "./own-key-status.js";

export type ClientAiKeyView = {
  /** Super Admin switch: the company may use its own OpenAI key. */
  available: boolean;
  hasKey: boolean;
  /** e.g. "sk-••••••••3f9a"; the full key is never returned. */
  maskedKey: string | null;
  updatedAt: string | null;
  /** True when AI for this company runs on its own key (switch on and a key saved): no connects charged. */
  inUse: boolean;
};

const CHECK_URL = "https://api.openai.com/v1/models";

const SELECT = { ownAiKeyFeatureEnabled: true, openaiApiKeyCipher: true, openaiApiKeyUpdatedAt: true } as const;
type KeyRow = { ownAiKeyFeatureEnabled: boolean; openaiApiKeyCipher: string | null; openaiApiKeyUpdatedAt: Date | null };

function decrypt(row: KeyRow | null): string | null {
  return row?.openaiApiKeyCipher ? decryptSecret(row.openaiApiKeyCipher) : null;
}

function toView(row: KeyRow): ClientAiKeyView {
  const key = decrypt(row);
  return {
    available: row.ownAiKeyFeatureEnabled,
    hasKey: Boolean(key),
    maskedKey: key ? maskApiKey(key) : null,
    updatedAt: key ? (row.openaiApiKeyUpdatedAt?.toISOString() ?? null) : null,
    inUse: row.ownAiKeyFeatureEnabled && Boolean(key),
  };
}

/** Asks OpenAI whether the key works (listing models is free). */
async function checkWithOpenAi(key: string): Promise<void> {
  let response: Response;
  try {
    response = await fetch(CHECK_URL, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(15_000) });
  } catch {
    throw new AppError(502, "Couldn't reach OpenAI to check the key. Try again in a moment.", "AI_PROVIDER_ERROR");
  }
  if (response.ok) return;
  if (response.status === 401) {
    throw new AppError(400, "OpenAI rejected this key. Check that you copied the whole key and that it hasn't been deleted.", "VALIDATION_ERROR", [
      { message: "OpenAI rejected this key", path: ["apiKey"] },
    ]);
  }
  throw new AppError(502, `OpenAI couldn't check the key right now (status ${response.status}). Try again in a moment.`, "AI_PROVIDER_ERROR");
}

/** A company's own OpenAI key: used for all its AI instead of the platform key, with no connects charged. */
export class ClientAiKeyService {
  private async row(clientId: string): Promise<KeyRow> {
    const row = await prisma.client.findUnique({ where: { id: clientId }, select: SELECT });
    if (!row) throw new AppError(404, "Client not found");
    return row;
  }

  async view(clientId: string): Promise<ClientAiKeyView> {
    return toView(await this.row(clientId));
  }

  /** Checks the key with OpenAI, then stores it encrypted. Only while the Super Admin switch is on. */
  async save(clientId: string, apiKey: string): Promise<ClientAiKeyView> {
    const current = await this.row(clientId);
    if (!current.ownAiKeyFeatureEnabled) {
      throw new AppError(403, "Using your own OpenAI key isn't turned on for this account.", "FEATURE_DISABLED");
    }
    const key = apiKey.trim();
    await checkWithOpenAi(key);
    forgetClientKey(decrypt(current));
    const row = await prisma.client.update({
      where: { id: clientId },
      data: { openaiApiKeyCipher: encryptSecret(key), openaiApiKeyUpdatedAt: new Date() },
      select: SELECT,
    });
    await ownKeyStatus.clear(clientId);
    return toView(row);
  }

  async remove(clientId: string): Promise<ClientAiKeyView> {
    forgetClientKey(decrypt(await this.row(clientId)));
    const row = await prisma.client.update({
      where: { id: clientId },
      data: { openaiApiKeyCipher: null, openaiApiKeyUpdatedAt: null },
      select: SELECT,
    });
    await ownKeyStatus.clear(clientId);
    return toView(row);
  }

  /** Super Admin switch. Turning it off keeps a saved key but stops using it (AI goes back to the platform key and connects). */
  async setAvailable(clientId: string, available: boolean): Promise<ClientAiKeyView> {
    await this.row(clientId);
    const row = await prisma.client.update({ where: { id: clientId }, data: { ownAiKeyFeatureEnabled: available }, select: SELECT });
    await ownKeyStatus.clear(clientId);
    return toView(row);
  }

  /** The key AI for this company should use, or null for the platform key. */
  async keyFor(clientId: string): Promise<string | null> {
    const row = await prisma.client.findUnique({ where: { id: clientId }, select: SELECT });
    if (!row?.ownAiKeyFeatureEnabled) return null;
    const key = decrypt(row);
    if (key) rememberClientKey(key);
    return key;
  }

  async usesOwnKey(clientId: string): Promise<boolean> {
    return (await this.keyFor(clientId)) !== null;
  }
}

export const clientAiKeyService = new ClientAiKeyService();
