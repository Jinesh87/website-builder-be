import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { chatbotProblems, hasEnoughForAi, type ChatbotFacts } from "./chatbot-problems.js";

const healthy: ChatbotFacts = {
  live: true,
  connectsEnough: true,
  ownKeyInUse: false,
  ownKeyFailure: null,
  today: 3,
  dailyLimit: 500,
  knowledgeStatus: "READY",
  knowledgeError: null,
};

const codes = (facts: Partial<ChatbotFacts>) => chatbotProblems({ ...healthy, ...facts }).map((problem) => problem.code);

describe("chatbotProblems", () => {
  it("is empty for a working chatbot", () => {
    assert.deepEqual(codes({}), []);
  });

  it("ignores a chatbot that is off or not live", () => {
    assert.deepEqual(codes({ live: false, connectsEnough: false, today: 999 }), []);
  });

  it("lists every reason the chat is down", () => {
    assert.deepEqual(codes({ connectsEnough: false, today: 500, knowledgeStatus: "FAILED" }), [
      "NO_CONNECTS",
      "DAILY_LIMIT",
      "KNOWLEDGE_FAILED",
    ]);
  });

  it("reports an own-key refusal only while the own key is in use", () => {
    assert.deepEqual(codes({ ownKeyInUse: true, ownKeyFailure: "OpenAI rejected the key." }), ["OWN_KEY_FAILED"]);
    assert.deepEqual(codes({ ownKeyInUse: false, ownKeyFailure: "OpenAI rejected the key." }), []);
  });
});

describe("hasEnoughForAi", () => {
  it("needs a positive balance at or above the minimum, unless the own key is used", () => {
    assert.equal(hasEnoughForAi(0, 0, false), false);
    assert.equal(hasEnoughForAi(5, 10, false), false);
    assert.equal(hasEnoughForAi(10, 10, false), true);
    assert.equal(hasEnoughForAi(0, 10, true), true);
  });
});
