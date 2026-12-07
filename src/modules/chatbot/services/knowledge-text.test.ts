import assert from "node:assert/strict";
import { test } from "node:test";
import type { PublishSnapshot } from "../../websites/types/website.types.js";
import { buildMessages, buildSystemPrompt } from "./chat-prompt.js";
import { cosine } from "./knowledge-search.js";
import { businessPiece, chunkText, collectText, faqPieces, notesPieces, snapshotPieces } from "./knowledge-text.js";

test("collectText keeps visitor text and skips links, media and setting values", () => {
  const text = collectText({
    heading: "Fresh bread <strong>every</strong> morning",
    image: { src: "https://cdn.example.com/a.jpg", alt: "x" },
    ctaUrl: "/contact",
    variant: "split",
    layout: "grid-3",
    background: "#ffffff",
    items: [
      { title: "Sourdough", description: "Baked at 5am", icon: "bread" },
      { title: "Croissants", href: "/menu" },
    ],
  });
  assert.deepEqual(text, ["Fresh bread every morning", "Sourdough", "Baked at 5am", "Croissants"]);
});

test("collectText strips imported HTML markup", () => {
  const [text] = collectText({ html: "<div><h2>Hours</h2><script>x()</script><p>Mon&nbsp;-&nbsp;Fri 9&amp;5</p></div>" });
  assert.equal(text, "Hours\nMon - Fri 9&5");
});

test("chunkText splits long text with overlap and keeps short text whole", () => {
  assert.deepEqual(chunkText("Short."), ["Short."]);
  assert.deepEqual(chunkText("   "), []);
  const long = Array.from({ length: 60 }, (_, index) => `Sentence number ${index} is here.`).join(" ");
  const chunks = chunkText(long, 300, 50);
  assert.ok(chunks.length > 3);
  assert.ok(chunks.every((chunk) => chunk.length <= 300));
  // Every sentence survives the split.
  for (let index = 0; index < 60; index += 1) {
    assert.ok(chunks.some((chunk) => chunk.includes(`Sentence number ${index} is`)), `sentence ${index}`);
  }
});

test("snapshotPieces reads visible sections of every page and the footer", () => {
  const snapshot = {
    schemaVersion: 1,
    theme: {},
    header: {},
    footer: { design: "simple", siteName: "Acme Bakery", tagline: "Open daily 7am to 7pm" },
    pages: [
      {
        id: "p1",
        name: "Home",
        slug: "/",
        pageType: "HOME",
        showInNav: true,
        seoTitle: null,
        seoDescription: "Family bakery in Kochi",
        sections: [
          { id: "s1", type: "hero", hidden: false, settings: {}, data: { heading: "Welcome to Acme" } },
          { id: "s2", type: "hero", hidden: true, settings: {}, data: { heading: "Secret draft" } },
        ],
      },
    ],
  } as unknown as PublishSnapshot;
  const pieces = snapshotPieces(snapshot);
  const home = pieces.find((piece) => piece.url === "/");
  assert.ok(home);
  assert.match(home.content, /Family bakery in Kochi/);
  assert.match(home.content, /Welcome to Acme/);
  assert.doesNotMatch(home.content, /Secret draft/);
  assert.ok(pieces.some((piece) => piece.title === "Footer" && /Open daily 7am/.test(piece.content)));
  assert.deepEqual(snapshotPieces(null), []);
});

test("business, notes and FAQ pieces have stable hashes", () => {
  const business = businessPiece(
    { name: "Acme", description: null, email: "hi@acme.test", phone: null, address: null, siteUrl: "https://acme.test" },
    [{ name: "Contact", slug: "/contact" }],
  );
  assert.match(business.content, /Email: hi@acme.test/);
  assert.match(business.content, /Contact \(\/contact\)/);
  assert.doesNotMatch(business.content, /Phone:/);
  assert.equal(notesPieces("Closed on Sundays.")[0].contentHash, notesPieces("Closed on Sundays.")[0].contentHash);
  assert.equal(faqPieces([{ question: "Refunds?", answer: " " }, { question: "Delivery?", answer: "Yes" }]).length, 1);
});

test("system prompt carries rules, owner instructions and numbered knowledge", () => {
  const prompt = buildSystemPrompt(
    { botName: "Maya", businessName: "Acme", tone: "professional", language: "auto", instructions: "Mention free parking." },
    [{ source: "FAQ", title: "FAQ", url: null, content: "Q: Parking?\nA: Free", score: 0.8 }],
  );
  assert.match(prompt, /You are Maya, the AI assistant on the website of Acme/);
  assert.match(prompt, /Never invent prices/);
  assert.match(prompt, /Mention free parking\./);
  assert.match(prompt, /\[1\] Q: Parking\?/);
  assert.match(prompt, /language the visitor writes in/);
  const empty = buildSystemPrompt({ botName: "Maya", businessName: "Acme", tone: "casual", language: "Hindi", instructions: "" }, []);
  assert.match(empty, /Always reply in Hindi/);
  assert.match(empty, /Nothing relevant was found/);
  assert.doesNotMatch(empty, /Instructions from the business owner/);
});

test("buildMessages orders system, history and the new question once", () => {
  const messages = buildMessages("rules", [{ role: "user", content: "hi" }, { role: "assistant", content: "hello" }], "hours?");
  assert.deepEqual(
    messages.map((message) => message.role),
    ["system", "user", "assistant", "user"],
  );
  assert.equal(messages.filter((message) => message.content === "hours?").length, 1);
});

test("cosine similarity", () => {
  assert.equal(cosine([1, 0], 1, [1, 0], 1), 1);
  assert.equal(cosine([1, 0], 1, [0, 1], 1), 0);
});
