/**
 * Google sign-in for the Bytezora service account (OAuth 2.0 JWT bearer flow), without the googleapis package:
 * sign a short JWT with the account's private key and swap it for a 1-hour access token.
 */
import { createSign } from "node:crypto";
import { env } from "../../config/env.js";

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const DEFAULT_TOKEN_URI = "https://oauth2.googleapis.com/token";

export type ServiceAccount = { client_email: string; private_key: string; token_uri?: string };

/** The service account from GSC_SERVICE_ACCOUNT_JSON (raw JSON or base64), or null when not set up. */
export function readServiceAccount(raw = env.GSC_SERVICE_ACCOUNT_JSON): ServiceAccount | null {
  if (!raw) return null;
  const text = raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
  try {
    const parsed = JSON.parse(text) as Partial<ServiceAccount>;
    if (!parsed.client_email || !parsed.private_key) return null;
    return {
      client_email: parsed.client_email,
      private_key: parsed.private_key.replace(/\\n/g, "\n"),
      token_uri: parsed.token_uri,
    };
  } catch {
    return null;
  }
}

const base64url = (value: string | Buffer) => Buffer.from(value).toString("base64url");

/** The signed JWT assertion Google's token endpoint accepts. */
export function signedAssertion(account: ServiceAccount, nowSeconds = Math.floor(Date.now() / 1000)): string {
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({
      iss: account.client_email,
      scope: SCOPE,
      aud: account.token_uri || DEFAULT_TOKEN_URI,
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    }),
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claims}`);
  return `${header}.${claims}.${base64url(signer.sign(account.private_key))}`;
}

let cached: { token: string; expiresAt: number } | null = null;

/** A valid access token, reused until a minute before it expires. */
export async function accessToken(account: ServiceAccount, fetcher: typeof fetch = fetch): Promise<string> {
  if (cached && cached.expiresAt - 60_000 > Date.now()) return cached.token;
  const response = await fetcher(account.token_uri || DEFAULT_TOKEN_URI, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: signedAssertion(account),
    }),
  });
  if (!response.ok) throw new Error(`Google sign-in failed (${response.status})`);
  const data = (await response.json()) as { access_token: string; expires_in?: number };
  cached = { token: data.access_token, expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000 };
  return cached.token;
}

/** Tests only. */
export function resetTokenCache(): void {
  cached = null;
}
