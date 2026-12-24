import assert from "node:assert/strict";
import { test } from "node:test";
import { daysBetween, fillTempleFestivals, fillTempleProgrammes, whenLine } from "./temple-content-render.js";
import { readTempleFestivals } from "./temple-content.types.js";

const plain = { image: "", sponsors: [] as string[] };
const festivals = [
  { date: "2027-01-14", name: "Makaravilakku", description: "Lamps", button: "", ...plain },
  { date: "2026-12-01", name: "Past one", description: "Gone", button: "Sponsor", ...plain },
  { date: "2026-12-26", name: "Mandala Pooja", description: "Close of Mandala", button: "Sponsor ₹5,001", ...plain },
];

test("festival list shows only upcoming festivals, earliest first, from the first card's design", () => {
  const html = `<div data-wb-festivals><div class="card ev" data-wb-festival><div class="d"><b data-wb-festival-day data-wb-text-id="t1">1</b><small data-wb-festival-month>Jan</small></div><h3 data-wb-festival-name>Old</h3><p data-wb-festival-desc>Old</p><a data-wb-festival-button>Sponsor</a></div><div class="card ev" data-wb-festival><h3 data-wb-festival-name>Old 2</h3></div></div>`;
  const out = fillTempleFestivals(html, festivals, "2026-12-08");
  assert.equal((out.match(/class="card ev"/g) ?? []).length, 2);
  assert.ok(out.indexOf("Mandala Pooja") < out.indexOf("Makaravilakku"));
  assert.doesNotMatch(out, /Past one|Old/);
  assert.match(out, /data-wb-festival-date="2026-12-26"/);
  assert.match(out, /<b data-wb-festival-day="">26<\/b><small data-wb-festival-month="">Dec 2026<\/small>/);
  assert.match(out, /<a data-wb-festival-button="" hidden="">/);
  assert.doesNotMatch(out, /data-wb-text-id/);
});

test("next festival countdown counts the days and hides when nothing is coming", () => {
  const html = `<div data-wb-festival-next><h3 data-wb-festival-name>x</h3><div data-wb-festival-days>0</div><p data-wb-festival-when>x</p><p data-wb-festival-desc>x</p></div>`;
  const out = fillTempleFestivals(html, festivals, "2026-12-08");
  assert.match(out, /<h3 data-wb-festival-name="">Mandala Pooja<\/h3><div data-wb-festival-days="">18<\/div><p data-wb-festival-when="">days to go · Saturday, 26 December<\/p>/);
  assert.match(fillTempleFestivals(html, festivals, "2027-02-01"), /data-wb-festival-next="" data-wb-festival-upcoming="\[\]" hidden=""/);
  assert.equal(daysBetween("2026-12-31", "2027-01-01"), 1);
  assert.equal(whenLine("2026-12-08", "2026-12-08"), "Today · Tuesday, 8 December");
});

test("programmes fill title, bar width and figures", () => {
  const html = `<div data-wb-programmes><div class="card" data-wb-programme><h3 data-wb-programme-title>x</h3><p data-wb-programme-desc>x</p><div class="bar"><i style="width:80%" data-wb-programme-bar></i></div><small data-wb-programme-figure>x</small></div></div>`;
  const out = fillTempleProgrammes(html, [
    { title: "Annadanam", description: "Meals", done: 3200, target: 4000, unit: "meals this month" },
    { title: "Over", description: "", done: 9, target: 5, unit: "" },
  ]);
  assert.match(out, /<i style="width:80%" data-wb-programme-bar=""><\/i><\/div><small data-wb-programme-figure="">3,200 of 4,000 meals this month<\/small>/);
  assert.match(out, /<i style="width:100%" data-wb-programme-bar=""><\/i><\/div><small data-wb-programme-figure="">9 of 5<\/small>/);
});

test("readTempleFestivals keeps only dated entries and is null for non-temple sites", () => {
  assert.equal(readTempleFestivals(null), null);
  assert.deepEqual(readTempleFestivals([{ date: "bad", name: "x" }, { date: "2027-01-01", name: "New year" }]), [
    { date: "2027-01-01", moreDays: [], name: "New year", description: "", button: "", product: "", image: "", sponsors: [] },
  ]);
});

test("a festival's photo goes above its name and its sponsors under the description, escaped", () => {
  const html = `<div data-wb-festivals><div data-wb-festival><h3 data-wb-festival-name>x</h3><p data-wb-festival-desc>x</p></div></div>`;
  const out = fillTempleFestivals(
    html,
    [{ date: "2027-02-12", name: "Utsavam", description: "Eight days", button: "", image: "/media/utsavam.jpg", sponsors: ["Day 1 – Raman <b>& family</b>", " ", "Day 2 – Sreedevi"] }],
    "2027-01-01",
  );
  assert.match(out, /<img data-wb-festival-photo="" src="\/media\/utsavam.jpg" alt="Utsavam" loading="lazy"[^>]*><h3 data-wb-festival-name="">Utsavam<\/h3>/);
  assert.match(out, /<p data-wb-festival-desc="">Eight days<\/p><p data-wb-festival-sponsors=""[^>]*><b>Sponsors: <\/b><span>Day 1 – Raman &lt;b&gt;&amp; family&lt;\/b&gt; · Day 2 – Sreedevi<\/span><\/p>/);
  const none = fillTempleFestivals(html, [{ date: "2027-02-12", name: "Plain", description: "d", button: "", image: "", sponsors: [] }], "2027-01-01");
  assert.doesNotMatch(none, /data-wb-festival-photo|data-wb-festival-sponsors/);
});
