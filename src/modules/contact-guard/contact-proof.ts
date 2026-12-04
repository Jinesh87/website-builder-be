/**
 * Proof-of-work check for contact forms (the ALTCHA idea, no outside service).
 *
 * The form asks for a challenge: a random salt and the SHA-256 of `salt + n` for a secret random n.
 * The visitor's browser finds n by trying 0, 1, 2, … (well under a second), and sends it with the form.
 * Checking takes one hash. The challenge is signed, so it can't be forged; it names the website and
 * when it was issued, so it can't be used elsewhere, kept for days, or sent back in under a few seconds;
 * and each one is accepted once.
 */
import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import { redis } from "../../config/redis.js";

/** Highest secret number: about 50,000 tries on average, a fraction of a second in a browser. */
export const PROOF_MAX_NUMBER = 100_000;
/** A form left open longer than this needs a new challenge (the browser fetches one itself). */
export const PROOF_MAX_AGE_MS = 2 * 60 * 60 * 1000;
/** Nobody fills a form in less; faster sends are scripts. */
export const PROOF_MIN_FILL_MS = 2_500;

const USED_PREFIX = "contact-proof:used:";

export type ContactChallenge = {
  algorithm: "SHA-256";
  salt: string;
  challenge: string;
  maxnumber: number;
  signature: string;
  expiresAt: number;
};

/** Why a submission didn't pass. `missing`, `expired` and `too-fast` can be people; the rest are not. */
export type ProofFailure = "missing" | "malformed" | "forged" | "other-site" | "expired" | "too-fast" | "reused";

export type ProofResult = { ok: true } | { ok: false; reason: ProofFailure };

const signingKey = createHmac("sha256", env.APP_ENCRYPTION_KEY).update("contact-proof-v1").digest();

function sha256(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

function sign(salt: string, challenge: string): string {
  return createHmac("sha256", signingKey).update(`${salt}:${challenge}`).digest("hex");
}

function sameHex(a: string, b: string): boolean {
  const left = Buffer.from(a, "hex");
  const right = Buffer.from(b, "hex");
  return left.length === right.length && left.length > 0 && timingSafeEqual(left, right);
}

/** A new challenge for one website's forms. `now` is for tests. */
export function createChallenge(scope: string, now = Date.now()): ContactChallenge {
  const salt = `${randomBytes(12).toString("hex")}.${scope}.${now}`;
  const challenge = sha256(`${salt}${randomInt(0, PROOF_MAX_NUMBER + 1)}`);
  return {
    algorithm: "SHA-256",
    salt,
    challenge,
    maxnumber: PROOF_MAX_NUMBER,
    signature: sign(salt, challenge),
    expiresAt: now + PROOF_MAX_AGE_MS,
  };
}

type Proof = { salt: string; number: number; signature: string };

function parseProof(raw: unknown): Proof | null {
  if (typeof raw !== "string" || raw.length > 1000) return null;
  try {
    const value = JSON.parse(Buffer.from(raw, "base64").toString("utf8")) as Partial<Proof>;
    if (typeof value.salt !== "string" || typeof value.signature !== "string" || !Number.isInteger(value.number)) return null;
    return value as Proof;
  } catch {
    return null;
  }
}

/** Checks the answer without marking it used. `now` is for tests. */
export function checkProof(raw: unknown, scope: string, now = Date.now()): ProofResult {
  if (raw === undefined || raw === null || raw === "") return { ok: false, reason: "missing" };
  const proof = parseProof(raw);
  if (!proof || proof.number < 0 || proof.number > PROOF_MAX_NUMBER) return { ok: false, reason: "malformed" };
  if (!sameHex(sign(proof.salt, sha256(`${proof.salt}${proof.number}`)), proof.signature)) return { ok: false, reason: "forged" };

  const [, proofScope, issued] = proof.salt.split(".");
  if (proofScope !== scope) return { ok: false, reason: "other-site" };
  const age = now - Number(issued);
  if (!Number.isFinite(age) || age > PROOF_MAX_AGE_MS) return { ok: false, reason: "expired" };
  if (age < PROOF_MIN_FILL_MS) return { ok: false, reason: "too-fast" };
  return { ok: true };
}

/** Checks the answer and accepts each one once. If Redis is down the one-use rule is skipped, not the form. */
export async function verifyProof(raw: unknown, scope: string): Promise<ProofResult> {
  const result = checkProof(raw, scope);
  if (!result.ok) return result;
  const { signature } = parseProof(raw)!;
  try {
    const first = await redis.set(`${USED_PREFIX}${signature}`, "1", "PX", PROOF_MAX_AGE_MS, "NX");
    if (first !== "OK") return { ok: false, reason: "reused" };
  } catch (error) {
    logger.warn({ err: error }, "Contact proof one-use check skipped: Redis unavailable");
  }
  return { ok: true };
}
