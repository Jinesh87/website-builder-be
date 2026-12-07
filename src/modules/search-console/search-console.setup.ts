/**
 * Where the Google key comes from: Super Admin → Settings → Google Search (stored encrypted), else the
 * GSC_SERVICE_ACCOUNT_JSON / GSC_PLATFORM_PROPERTY environment values. Re-read at most once a minute.
 */
import { AppError } from "../../common/errors/AppError.js";
import { decryptSecret, encryptSecret } from "../../common/utils/secret-box.js";
import { env } from "../../config/env.js";
import { prisma } from "../../config/prisma.js";
import { readServiceAccount, resetTokenCache } from "./google-token.js";
import { GscAccessError, SearchConsoleClient } from "./search-console.client.js";

const CONFIG_ID = "default";
const TTL_MS = 60_000;

export type GscSetup = { client: SearchConsoleClient; property: string | null; source: "settings" | "env" | null; sampleData: boolean };

export type SearchConsoleSettingsView = {
  configured: boolean;
  /** settings = saved by the Super Admin; env = from the server's .env file. */
  source: GscSetup["source"];
  /** The robot email to add as a user in Search Console (not a secret). */
  clientEmail: string | null;
  platformProperty: string | null;
  /** Show labelled sample numbers until a website has real Google data. */
  sampleDataEnabled: boolean;
  updatedAt: string | null;
};

let cache: { at: number; setup: GscSetup; updatedAt: string | null } | null = null;

async function load() {
  if (cache && Date.now() - cache.at < TTL_MS) return cache;
  const row = await prisma.searchConsoleConfig.findUnique({ where: { id: CONFIG_ID } }).catch(() => null);
  const saved = row?.serviceAccountCipher ? readServiceAccount(decryptSecret(row.serviceAccountCipher) ?? "") : null;
  const account = saved ?? readServiceAccount(env.GSC_SERVICE_ACCOUNT_JSON);
  const source = saved ? "settings" : account ? "env" : null;
  const property = row?.platformProperty || env.GSC_PLATFORM_PROPERTY || null;
  cache = { at: Date.now(), setup: { client: new SearchConsoleClient(account), property, source, sampleData: row?.sampleDataEnabled ?? false }, updatedAt: row?.updatedAt.toISOString() ?? null };
  return cache;
}

/** The client and platform property to use right now. */
export async function currentSetup(): Promise<GscSetup> {
  return (await load()).setup;
}

/** After the key changes: drop the cached client and Google sign-in token. */
export function forgetSetup(): void {
  cache = null;
  resetTokenCache();
}

export async function settingsView(): Promise<SearchConsoleSettingsView> {
  const { setup, updatedAt } = await load();
  return {
    configured: setup.client.configured,
    source: setup.source,
    clientEmail: setup.client.email,
    platformProperty: setup.property,
    sampleDataEnabled: setup.sampleData,
    updatedAt,
  };
}

/** Save a new key (optional: keep the current one) and property; the key is checked with Google first. */
export async function saveSettings(input: { serviceAccountJson?: string; platformProperty?: string; sampleDataEnabled?: boolean }) {
  const raw = input.serviceAccountJson?.trim();
  const data: { serviceAccountCipher?: string; platformProperty: string | null; sampleDataEnabled?: boolean } = {
    platformProperty: input.platformProperty?.trim() || null,
    ...(input.sampleDataEnabled !== undefined ? { sampleDataEnabled: input.sampleDataEnabled } : {}),
  };
  if (raw) {
    const account = readServiceAccount(raw);
    if (!account) throw new AppError(400, "That isn't a Google service account key. Upload the .json file from Google Cloud → Keys.", "VALIDATION_ERROR");
    resetTokenCache();
    try {
      await new SearchConsoleClient(account).listSites();
    } catch (error) {
      resetTokenCache();
      const reason = error instanceof GscAccessError ? "Search Console refused it" : "Google didn't accept it";
      throw new AppError(400, `${reason}. Check the key is active and the Search Console API is turned on.`, "VALIDATION_ERROR");
    }
    data.serviceAccountCipher = encryptSecret(raw);
  }
  await prisma.searchConsoleConfig.upsert({ where: { id: CONFIG_ID }, create: { id: CONFIG_ID, ...data }, update: data });
  forgetSetup();
  return settingsView();
}

/** Remove the saved key (the .env key, if any, is used again). */
export async function clearSettings() {
  await prisma.searchConsoleConfig.deleteMany({ where: { id: CONFIG_ID } });
  forgetSetup();
  return settingsView();
}

/** Properties the current key can read, e.g. ["sc-domain:bytezoraai.com"]; empty when not set up. */
export async function readableProperties(): Promise<string[]> {
  const { client } = await currentSetup();
  return client.configured ? client.listSites().catch(() => []) : [];
}
