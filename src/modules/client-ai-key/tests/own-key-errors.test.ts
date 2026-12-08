import assert from "node:assert/strict";
import { test } from "node:test";
import { forgetClientKey, ownKeyFailure, rememberClientKey } from "../own-key-errors.js";

test("platform key failures are left to the normal errors", () => {
  assert.equal(ownKeyFailure("sk-platform", 401), null);
  assert.equal(ownKeyFailure("sk-platform", 429, "You exceeded your current quota"), null);
});

test("a client's own key: rejected, out of credit and rate limited each get their own message", () => {
  rememberClientKey("sk-client-1");
  const rejected = ownKeyFailure("sk-client-1", 401);
  assert.equal(rejected?.code, "AI_AUTH_FAILED");
  assert.match(rejected!.message, /Your OpenAI key was rejected/);

  const noCredit = ownKeyFailure("sk-client-1", 429, "You exceeded your current quota, please check your plan and billing details.");
  assert.equal(noCredit?.code, "AI_RATE_LIMITED");
  assert.match(noCredit!.message, /out of credit/);

  assert.match(ownKeyFailure("sk-client-1", 429, "Rate limit reached for requests")!.message, /rate limit/);
  // Other failures (bad request, server errors) keep the normal handling.
  assert.equal(ownKeyFailure("sk-client-1", 500), null);
});

test("a removed key is no longer treated as the client's", () => {
  rememberClientKey("sk-client-2");
  forgetClientKey("sk-client-2");
  assert.equal(ownKeyFailure("sk-client-2", 401), null);
});
