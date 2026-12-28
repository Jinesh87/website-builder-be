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

const KEEP_MENU = { translateMenu: false };

test("header menu off: builder menu links keep their words; the rest of the header is translated", () => {
  const snapshot = site();
  (snapshot.header as unknown as Record<string, unknown>).announcement = "Open today";
  const map = new Map([["About us", "हमारे बारे में"], ["Open today", "आज खुला"], ["Book now", "अभी बुक करें"]]);
  const translated = applyTranslations(snapshot, map, KEEP_MENU);
  const header = translated.header as unknown as Record<string, unknown>;
  assert.deepEqual(header.menu, [{ label: "About us", link: { href: "/about" } }]);
  assert.equal(header.announcement, "आज खुला");
  assert.equal((translated.pages[0].sections[0].data as { button: { label: string } }).button.label, "अभी बुक करें");
  assert.ok(!collectTranslatable(snapshot, KEEP_MENU).includes("About us"));
  assert.ok(collectTranslatable(snapshot, KEEP_MENU).includes("Open today"));
  // On by default: the menu is translated as before.
  assert.deepEqual((applyTranslations(snapshot, map).header as unknown as { menu: { label: string }[] }).menu[0].label, "हमारे बारे में");
});

test("header menu off: an imported header keeps the text in its <nav>, or its <ul> lists without a nav", () => {
  const withNav =
    '<header><a class="brand">Ayush</a><nav><ul><li><a href="/">Start</a></li><li><a href="/about">About Us</a></li></ul></nav><a class="btn">Book now</a></header>';
  const noNav = '<header><span>Call us</span><ul><li><a href="/">Start</a></li></ul></header>';
  const map = new Map([["Ayush", "आयुष"], ["Start", "होम"], ["About Us", "हमारे बारे में"], ["Book now", "अभी बुक करें"], ["Call us", "कॉल करें"]]);
  for (const [html, kept, changed] of [
    [withNav, ["Start", "About Us"], ["आयुष", "अभी बुक करें"]],
    [noNav, ["Start"], ["कॉल करें"]],
  ] as const) {
    const snapshot = site();
    snapshot.header = { menu: [], imported: { html, texts: [{ id: "t1", label: "x", value: "Start" }] } } as unknown as PublishSnapshot["header"];
    const out = (applyTranslations(snapshot, map, KEEP_MENU).header as unknown as { imported: { html: string; texts: unknown } }).imported;
    for (const word of kept) assert.ok(out.html.includes(`>${word}<`), word);
    for (const word of changed) assert.ok(out.html.includes(word), word);
    assert.deepEqual(out.texts, [{ id: "t1", label: "x", value: "Start" }]);
    const collected = collectTranslatable(snapshot, KEEP_MENU);
    for (const word of kept) assert.ok(!collected.includes(word), word);
    // With the menu on, the same header is translated in full.
    const full = (applyTranslations(snapshot, map).header as unknown as { imported: { html: string } }).imported.html;
    assert.ok(full.includes(">होम<"));
  }
});

test("header menu off: a menu word also used on a page is still translated on the page", () => {
  const snapshot = site();
  snapshot.header = { menu: [{ label: "Book now", link: { href: "/book" } }] } as unknown as PublishSnapshot["header"];
  const translated = applyTranslations(snapshot, new Map([["Book now", "अभी बुक करें"]]), KEEP_MENU);
  assert.equal((translated.header as unknown as { menu: { label: string }[] }).menu[0].label, "Book now");
  assert.equal((translated.pages[0].sections[0].data as { button: { label: string } }).button.label, "अभी बुक करें");
  assert.ok(collectTranslatable(snapshot, KEEP_MENU).includes("Book now"));
});

const KEEP_FOOTER = { translateMenu: true, translateFooter: false };

test("footer off: the builder footer keeps its words; header and pages are translated", () => {
  const snapshot = site();
  const map = new Map([["All rights reserved", "सर्वाधिकार सुरक्षित"], ["About us", "हमारे बारे में"], ["Book now", "अभी बुक करें"]]);
  const translated = applyTranslations(snapshot, map, KEEP_FOOTER);
  assert.deepEqual(translated.footer, { copyright: "All rights reserved" });
  assert.equal((translated.header as unknown as { menu: { label: string }[] }).menu[0].label, "हमारे बारे में");
  assert.equal((translated.pages[0].sections[0].data as { button: { label: string } }).button.label, "अभी बुक करें");
  assert.ok(!collectTranslatable(snapshot, KEEP_FOOTER).includes("All rights reserved"));
  // On by default: the footer is translated as before.
  assert.deepEqual(applyTranslations(snapshot, map).footer, { copyright: "सर्वाधिकार सुरक्षित" });
});

test("footer off: an imported footer keeps its markup as written", () => {
  const snapshot = site();
  const html = "<footer><p>Visit us</p><a href=\"/contact\">Contact</a></footer>";
  snapshot.footer = { imported: { html, texts: [] } } as unknown as PublishSnapshot["footer"];
  const map = new Map([["Visit us", "हमसे मिलें"], ["Contact", "संपर्क"]]);
  const kept = (applyTranslations(snapshot, map, KEEP_FOOTER).footer as unknown as { imported: { html: string } }).imported.html;
  assert.equal(kept, html);
  assert.deepEqual(collectTranslatable(snapshot, KEEP_FOOTER).filter((t) => map.has(t)), []);
  const full = (applyTranslations(snapshot, map).footer as unknown as { imported: { html: string } }).imported.html;
  assert.ok(full.includes("हमसे मिलें") && full.includes("संपर्क"));
});
