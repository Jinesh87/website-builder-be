import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { describe, it } from "node:test";
import { checkProof, createChallenge, PROOF_MAX_AGE_MS, PROOF_MIN_FILL_MS, type ContactChallenge } from "./contact-proof.js";
import { linkCount, spamVerdict } from "./contact-spam.js";

const SITE = "11111111-1111-4111-8111-111111111111";

function solve(challenge: ContactChallenge, signature = challenge.signature): string {
  let n = 0;
  while (createHash("sha256").update(`${challenge.salt}${n}`).digest("hex") !== challenge.challenge) n += 1;
  return Buffer.from(JSON.stringify({ salt: challenge.salt, number: n, signature })).toString("base64");
}

describe("contact proof", () => {
  const issued = 1_700_000_000_000;
  const challenge = createChallenge(SITE, issued);
  const proof = solve(challenge);

  it("accepts a solved challenge sent after the minimum fill time", () => {
    assert.deepEqual(checkProof(proof, SITE, issued + PROOF_MIN_FILL_MS + 1), { ok: true });
  });

  it("rejects missing, garbled and forged answers", () => {
    assert.deepEqual(checkProof(undefined, SITE, issued + 10_000), { ok: false, reason: "missing" });
    assert.deepEqual(checkProof("not-base64-json", SITE, issued + 10_000), { ok: false, reason: "malformed" });
    assert.deepEqual(checkProof(solve(challenge, "ab".repeat(32)), SITE, issued + 10_000), { ok: false, reason: "forged" });
  });

  it("rejects a wrong number", () => {
    const decoded = JSON.parse(Buffer.from(proof, "base64").toString()) as { number: number };
    const wrong = Buffer.from(JSON.stringify({ ...decoded, salt: challenge.salt, signature: challenge.signature, number: decoded.number + 1 })).toString("base64");
    assert.deepEqual(checkProof(wrong, SITE, issued + 10_000), { ok: false, reason: "forged" });
  });

  it("only works on the website it was issued for, within its time window", () => {
    assert.deepEqual(checkProof(proof, "22222222-2222-4222-8222-222222222222", issued + 10_000), { ok: false, reason: "other-site" });
    assert.deepEqual(checkProof(proof, SITE, issued + 500), { ok: false, reason: "too-fast" });
    assert.deepEqual(checkProof(proof, SITE, issued + PROOF_MAX_AGE_MS + 1), { ok: false, reason: "expired" });
  });
});

describe("spam verdict", () => {
  it("files possibly-human failures as spam and drops impossible ones", () => {
    assert.equal(spamVerdict({ ok: false, reason: "missing" }, "hi").action, "spam");
    assert.equal(spamVerdict({ ok: false, reason: "too-fast" }, "hi").action, "spam");
    assert.equal(spamVerdict({ ok: false, reason: "forged" }, "hi").action, "drop");
    assert.equal(spamVerdict({ ok: false, reason: "reused" }, "hi").action, "drop");
  });

  it("files link-stuffed messages as spam", () => {
    assert.equal(linkCount("see https://a.com and www.b.com"), 2);
    assert.equal(spamVerdict({ ok: true }, "see https://a.com and www.b.com").action, "accept");
    assert.equal(spamVerdict({ ok: true }, "https://a.com https://b.com [url=c]").action, "spam");
  });
});
