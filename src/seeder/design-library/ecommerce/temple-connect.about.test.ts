import assert from "node:assert/strict";
import { test } from "node:test";
import { fourAdministrators, trimHeritage, upgradeAboutSections } from "./temple-connect.about.js";
import { TEMPLE_DESIGN } from "./temple-connect.design.js";
import { upgradeSnapshotAbout } from "../../upgrade-temple-websites.js";

const about = TEMPLE_DESIGN.blocks.about;
const html = (s: { data?: unknown }) => (s.data as { html: string }).html;

test("heritage loses the customs list and the timings box, and reads in one column", () => {
  const out = trimHeritage(html(about[1]!));
  assert.ok(!out.includes("Temple customs"));
  assert.ok(!out.includes("data-wb-schedule"));
  assert.ok(!out.includes('class="wrap two"'));
  assert.ok(out.includes("Heritage and history") && out.includes("The presiding deity"));
  assert.equal(trimHeritage(out), out);
});

test("administration has four cards: the sample trust card becomes President, plus Secretary", () => {
  const out = fourAdministrators(html(about[2]!));
  assert.equal(out.match(/<div class="card">/g)?.length, 4);
  assert.ok(out.includes(">President<") && out.includes(">Secretary<") && !out.includes("Temple trust"));
  assert.equal(fourAdministrators(out), out);
  const edited = html(about[2]!).replace("Temple trust / committee", "Devaswom board");
  const kept = fourAdministrators(edited);
  assert.ok(kept.includes("Devaswom board") && kept.includes(">Committee member<"));
});

test("About gets Our history after the title once; a second run changes nothing", () => {
  const once = upgradeAboutSections(about, "https://x.test/a")!;
  assert.equal(once.length, about.length + 2);
  assert.equal((once[1]!.data as { scope: string }).scope, "wbi-templehistory");
  assert.equal(upgradeAboutSections(once, "https://x.test/a"), null);
});

test("the live snapshot's About page is upgraded and other pages are kept", () => {
  const home = { slug: "/", sections: [{ data: { html: "<p>home</p>" } }] };
  const snap = { theme: {}, pages: [home, { slug: "/about", sections: about }] };
  const out = upgradeSnapshotAbout(snap, "https://x.test/a") as typeof snap;
  assert.equal(out.pages[0], home);
  assert.equal(out.pages[1]!.sections.length, about.length + 2);
  assert.equal(upgradeSnapshotAbout(out, "https://x.test/a"), null);
});

test("the editor's text list follows: removed texts go, President and the new card are editable", () => {
  const once = upgradeAboutSections(about, "https://x.test/a")!;
  const texts = (i: number) => (once[i]!.data as { texts: { id: string; value: string }[] }).texts;
  const heritage = texts(2).map((t) => t.value).join(" | ");
  assert.ok(!heritage.includes("Temple customs") && heritage.includes("The presiding deity"));
  const admin = texts(4);
  assert.equal(admin.find((t) => t.id === "t5")?.value, "President");
  assert.equal(admin.find((t) => t.id === "t7")?.value, "Secretary");
  assert.equal(admin.find((t) => t.id === "t8")?.value, "Name — to be added");
});

test("the added history block gets an id when the page's sections have ids", () => {
  const sections = about.map((s, i) => ({ ...s, id: `s${i}` }));
  const next = upgradeAboutSections(sections, "http://x")!;
  assert.ok(next.every((s) => typeof s.id === "string" && s.id.length > 0));
});

test("the first history design (self-scrolling box) is replaced by picture-beside-text rows, keeping its id", () => {
  const withNew = upgradeAboutSections(about.map((s, i) => ({ ...s, id: `s${i}` })), "http://x")!;
  const old = withNew.map((s, i) =>
    i === 1 ? { ...s, data: { ...(s.data as object), html: '<div data-wb-scroll-up="18">old</div>' } } : s,
  );
  const next = upgradeAboutSections(old, "http://x")!;
  assert.equal(next[1]!.id, "s1".replace("s1", old[1]!.id!));
  assert.ok(!html(next[1]!).includes("data-wb-scroll-up"));
  assert.equal((html(next[1]!).match(/class="step"/g) ?? []).length, 5);
  assert.equal(upgradeAboutSections(next, "http://x"), null);
});

test("every administration card gets its own editable photo, once", () => {
  const next = upgradeAboutSections(about, "http://x")!;
  const admin = next.find((s) => html(s).includes('class="pill3"'))!;
  const photos = [...html(admin).matchAll(/<img class="person"[^>]*data-wb-media-key="(m\d+)"/g)].map((m) => m[1]);
  assert.equal(photos.length, 4);
  assert.equal(new Set(photos).size, 4);
  const slots = ((admin.data as { mediaSlots?: { key: string }[] }).mediaSlots ?? []).map((m) => m.key);
  for (const key of photos) assert.ok(slots.includes(key!));
  assert.equal(upgradeAboutSections(next, "http://x"), null);
});

test("customs and pooja timings come back as their own hidden section after the heritage block, once", () => {
  const next = upgradeAboutSections(about.map((s, i) => ({ ...s, id: `s${i}` })), "http://x")!;
  const at = next.findIndex((s) => (s.data as { title?: string }).title === "Temple customs & pooja timings");
  assert.ok(at > 0);
  const customs = next[at]! as { hidden?: boolean; id?: string; data?: unknown };
  assert.equal(customs.hidden, true);
  assert.ok(customs.id);
  assert.ok(html(next[at - 1]!).includes("Heritage and history"));
  assert.ok(html(customs).includes(">Temple customs<") && html(customs).includes('data-wb-schedule=""'));
  const ids = [...html(customs).matchAll(/data-wb-text-id="(t\d+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, ["t0", "t1", "t2", "t3"]);
  assert.ok(!html(next[at - 1]!).includes(">Temple customs<"));
  assert.equal(upgradeAboutSections(next, "http://x"), null);
});

test("administration photos are square above the name; the first round ones become square, once", () => {
  const next = upgradeAboutSections(about, "http://x")!;
  const at = next.findIndex((s) => html(s).includes('class="pill3"'));
  const css = (s: { data?: unknown }) => (s.data as { css: string }).css;
  assert.match(css(next[at]!), /\.person\{[^}]*aspect-ratio:1\/1/);
  const round = css(next[at]!).replace(/(\.pill3 \.person)\{[^}]*\}/, "$1{display:block;width:88px;height:88px;border-radius:50%;object-fit:cover;margin:0 0 14px;border:2px solid #e7dac3;background:#f3e9d8}");
  const old = next.map((s, i) => (i === at ? { ...s, data: { ...(s.data as object), css: round } } : s));
  const fixed = upgradeAboutSections(old, "http://x")!;
  assert.ok(!css(fixed[at]!).includes("border-radius:50%") && css(fixed[at]!).includes("aspect-ratio:1/1"));
  assert.equal(upgradeAboutSections(fixed, "http://x"), null);
});
