import assert from "node:assert/strict";
import { test } from "node:test";
import type { PublishSnapshot } from "../../websites/types/website.types.js";
import { mergeScopes, textsInScope } from "./translate-scope.js";
import { applyTranslations, collectTranslatable, collectTranslatableGroups, HEADER_FOOTER_KEY } from "./translatable-text.js";

function site(): PublishSnapshot {
  return {
    schemaVersion: 1,
    theme: { colors: { primary: "#123456" } },
    header: { menu: [{ label: "About us", link: { href: "/about" } }] },
    footer: { copyright: "All rights reserved" },
    pages: [
      {
        id: "p1",
        name: "Home",
        slug: "/",
        pageType: "HOME",
        showInNav: true,
        seoTitle: "Fresh bakes daily",
        seoDescription: null,
        sections: [
          {
            id: "s1",
            type: "hero",
            settings: { align: "center" },
            data: {
              heading: "Welcome to <strong>Rock</strong>",
              variant: "split",
              image: { url: "https://cdn.example.com/a.jpg", alt: "Our shop front" },
              button: { label: "Book now", href: "/contact" },
            },
          },
          {
            id: "s2",
            type: "imported_html",
            data: {
              html: "<style>p{}</style><div data-wb-text-id='t1'> Hello there </div><p>Tea &amp; cakes<br>x</p>",
              css: ".x{color:red}",
              texts: [{ id: "t1", label: "Heading text", value: "Hello there" }],
            },
          },
        ],
      },
    ],
  } as unknown as PublishSnapshot;
}

test("collects visible text, not links, settings, markup or editor labels", () => {
  const texts = collectTranslatable(site());
  assert.deepEqual(texts.sort(), [
    "About us",
    "All rights reserved",
    "Book now",
    "Fresh bakes daily",
    "Hello there",
    "Home",
    "Tea & cakes",
    "Welcome to <strong>Rock</strong>",
  ]);
});

test("collects each string once", () => {
  const snapshot = site();
  snapshot.pages.push({ ...snapshot.pages[0], id: "p2", slug: "/again" });
  assert.equal(collectTranslatable(snapshot).filter((text) => text === "Book now").length, 1);
});

test("replaces translated strings and keeps the rest", () => {
  const translated = applyTranslations(
    site(),
    new Map([
      ["Book now", "अभी बुक करें"],
      ["Hello there", "नमस्ते"],
      ["Tea & cakes", "चाय & केक"],
      ["Home", "होम"],
    ]),
  );
  const page = translated.pages[0];
  const hero = page.sections[0].data as { button: { label: string; href: string }; heading: string; variant: string };
  assert.equal(hero.button.label, "अभी बुक करें");
  assert.equal(hero.button.href, "/contact");
  assert.equal(hero.variant, "split");
  assert.equal(hero.heading, "Welcome to <strong>Rock</strong>");
  assert.equal(page.name, "होम");
  assert.equal(page.slug, "/");
  const imported = page.sections[1].data as { html: string; texts: { label: string; value: string }[] };
  assert.equal(imported.html, "<style>p{}</style><div data-wb-text-id='t1'> नमस्ते </div><p>चाय &amp; केक<br>x</p>");
});

test("leaves the original snapshot untouched", () => {
  const original = site();
  applyTranslations(original, new Map([["Book now", "x"]]));
  assert.equal((original.pages[0].sections[0].data as { button: { label: string } }).button.label, "Book now");
});

test("groups text by page, with the header and footer last", () => {
  const snapshot = site();
  snapshot.pages.push({ ...snapshot.pages[0], id: "p2", name: "Contact", seoTitle: null, sections: [] });
  const groups = collectTranslatableGroups(snapshot);
  assert.deepEqual(
    groups.map((group) => group.key),
    ["p1", "p2", HEADER_FOOTER_KEY],
  );
  assert.ok(groups[0].texts.includes("Book now"));
  assert.deepEqual(groups[1].texts, ["Contact"]);
  assert.deepEqual(groups[2].texts.sort(), ["About us", "All rights reserved"]);
});

test("picks only the chosen pages' text", () => {
  const groups = collectTranslatableGroups(site());
  assert.deepEqual(textsInScope(groups, [HEADER_FOOTER_KEY]).sort(), ["About us", "All rights reserved"]);
  assert.equal(textsInScope(groups, "all").length, collectTranslatable(site()).length);
  assert.deepEqual(textsInScope(groups, ["missing-page"]), []);
});

test("combines waiting runs", () => {
  assert.deepEqual(mergeScopes(["a"], ["b", "a"]), ["a", "b"]);
  assert.equal(mergeScopes(["a"], "all"), "all");
});
