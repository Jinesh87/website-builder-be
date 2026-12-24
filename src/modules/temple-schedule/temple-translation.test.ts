import assert from "node:assert/strict";
import { test } from "node:test";
import { fillTempleFestivals, fillTempleProgrammes } from "./temple-content-render.js";
import { fillTempleSchedule } from "./temple-schedule-render.js";
import { templeTextKinds, templeTextsShownIn, templeTranslatableTexts, withoutTempleSamples, type TempleLanguage } from "./temple-translation.js";

const festivals = [
  { date: "2026-12-26", name: "Mandala Pooja", description: "Close of Mandala", button: "Sponsor ₹5,001", image: "", sponsors: ["Sree Raman family"] },
  { date: "2026-12-01", name: "Past one", description: "Gone", button: "", image: "", sponsors: [] },
];
const words: Record<string, string> = {
  "Mandala Pooja": "മണ്ഡലപൂജ",
  "Close of Mandala": "മണ്ഡലകാല സമാപനം",
  "Sponsor ₹5,001": "സ്പോൺസർ ₹5,001",
  "days to go": "ദിവസം ബാക്കി",
  "Sponsor:": "സ്പോൺസർ:",
  "Annadanam": "അന്നദാനം",
  "meals this month": "ഈ മാസത്തെ ഭക്ഷണം",
  "Daily pooja schedule": "ദൈനംദിന പൂജാക്രമം",
  "Temple opens": "നട തുറക്കൽ",
};
const malayalam: TempleLanguage = { t: (text) => words[text] ?? text, locale: "ml" };

test("festivals are filled in the page's language: cards, countdown and the data the page script recounts from", () => {
  const html = `<div data-wb-festivals><div data-wb-festival><b data-wb-festival-day>1</b><small data-wb-festival-month>Jan</small><h3 data-wb-festival-name>x</h3><p data-wb-festival-desc>x</p><a data-wb-festival-button>x</a></div></div><div data-wb-festival-next><h3 data-wb-festival-name>x</h3><p data-wb-festival-when>x</p><p data-wb-festival-desc>x</p></div>`;
  const out = fillTempleFestivals(html, festivals, "2026-12-08", malayalam);
  for (const text of ["മണ്ഡലപൂജ", "മണ്ഡലകാല സമാപനം", "സ്പോൺസർ ₹5,001", "സ്പോൺസർ: ", "ഡിസം"]) assert.ok(out.includes(text), text);
  assert.match(out, /data-wb-festival-when="">ദിവസം ബാക്കി · /);
  assert.doesNotMatch(out, /Mandala Pooja|days to go|Saturday|December/);
  assert.match(out, /data-wb-festival-locale="ml"/);
  assert.ok(out.includes("&quot;n&quot;:&quot;മണ്ഡലപൂജ&quot;"), "upcoming JSON carries the translated name");
  // Sponsor names are people and businesses: kept as written.
  assert.ok(out.includes("Sree Raman family"));
  // The written-in language is unchanged.
  const english = fillTempleFestivals(html, festivals, "2026-12-08");
  assert.match(english, /days to go · Saturday, 26 December/);
  assert.match(english, /Dec 2026/);
  assert.doesNotMatch(english, /data-wb-festival-locale/);
});

test("schedule and programmes are filled in the page's language; figures keep no English word", () => {
  const schedule = fillTempleSchedule(
    `<div data-wb-schedule><h2 data-wb-schedule-title>x</h2><table><tbody data-wb-schedule-rows><tr><td data-wb-schedule-time>x</td><td data-wb-schedule-name>x</td></tr></tbody></table><p data-wb-schedule-note>x</p></div>`,
    { darshan: "", title: "Daily pooja schedule", note: "", rows: [{ time: "4:30 am", name: "Temple opens" }] },
    malayalam,
  );
  assert.ok(schedule.includes("ദൈനംദിന പൂജാക്രമം") && schedule.includes("നട തുറക്കൽ") && schedule.includes("4:30 am"));
  const programme = { title: "Annadanam", description: "", done: 3200, target: 4000, unit: "meals this month", fundId: "", period: "month" as const, perUnit: 0, offline: {} };
  const html = `<div data-wb-programmes><div data-wb-programme><h3 data-wb-programme-title>x</h3><p data-wb-programme-desc>x</p><i data-wb-programme-bar></i><p data-wb-programme-figure>x</p></div></div>`;
  assert.match(fillTempleProgrammes(html, [programme], malayalam), /അന്നദാനം[\s\S]*3,200 \/ 4,000 ഈ മാസത്തെ ഭക്ഷണം/);
  assert.match(fillTempleProgrammes(html, [programme]), /3,200 of 4,000 meals this month/);
});

test("lists the temple's wording for translating: upcoming festivals and countdown words, not times, sponsors or past festivals", () => {
  const texts = templeTranslatableTexts(
    {
      schedule: { darshan: "Morning 5:30 – 9:10", title: "Daily pooja schedule", note: "", rows: [{ time: "4:30 am", name: "Temple opens" }] },
      festivals,
      programmes: null,
    },
    "2026-12-08",
  );
  for (const text of ["Daily pooja schedule", "Temple opens", "Mandala Pooja", "Close of Mandala", "Sponsor ₹5,001", "days to go", "Sponsor:"]) {
    assert.ok(texts.includes(text), text);
  }
  for (const text of ["4:30 am", "Past one", "Sree Raman family", ""]) assert.ok(!texts.includes(text), text);
});

test("the design's sample festivals, programmes and schedule rows are left out: the live page replaces them", () => {
  const html = `<h2>Festivals &amp; events</h2><div data-wb-festivals><div data-wb-festival><b data-wb-festival-day>26</b><h3 data-wb-festival-name>Sample pooram</h3><p data-wb-festival-desc>Sample text</p><a data-wb-festival-button>Sponsor ₹1</a></div><div data-wb-festival><h3 data-wb-festival-name>Second sample</h3></div></div><table><tbody data-wb-schedule-rows><tr><td data-wb-schedule-name>Sample row</td></tr><tr><td>Row two</td></tr></tbody></table><div data-wb-programmes><div data-wb-programme><h3 data-wb-programme-title>Sample camp</h3></div></div>`;
  const out = withoutTempleSamples(html);
  assert.match(out, /Festivals &amp; events/);
  assert.doesNotMatch(out, /Sample pooram|Sample text|Sponsor ₹1|Second sample|Sample row|Row two|Sample camp/);
  assert.equal(withoutTempleSamples("<p>No marks</p>"), "<p>No marks</p>");
});

test("each spot lists only the wording it shows", () => {
  const kinds = templeTextKinds({ schedule: null, festivals, programmes: null }, "2026-12-08");
  const cards = templeTextsShownIn("<div data-wb-festivals>", kinds);
  const countdown = templeTextsShownIn("<div data-wb-festival-next>", kinds);
  assert.ok(cards.includes("Sponsor ₹5,001") && cards.includes("Sponsor:") && !cards.includes("days to go"));
  assert.ok(countdown.includes("days to go") && countdown.includes("Today") && !countdown.includes("Sponsor ₹5,001") && !countdown.includes("Sponsor:"));
  assert.ok(!cards.includes("Sponsors:"), "only the sponsor label a festival needs");
  assert.deepEqual(templeTextsShownIn("<p>plain</p>", kinds), []);
});
