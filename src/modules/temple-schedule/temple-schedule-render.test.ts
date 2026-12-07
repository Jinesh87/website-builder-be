import assert from "node:assert/strict";
import { test } from "node:test";
import { fillTempleSchedule } from "./temple-schedule-render.js";
import { readTempleSchedule } from "./temple-schedule.types.js";

const schedule = {
  darshan: "6:00 am – 12:00 pm",
  title: "Pooja timings",
  note: "",
  rows: [
    { time: "6:00 am", name: "Nada opens" },
    { time: "7:00 pm", name: "Deeparadhana & <lamps>" },
  ],
};

test("fillTempleSchedule writes the darshan hours, heading and one row per line", () => {
  const html = `<div class="top">Darshan today: <b data-wb-schedule-darshan data-wb-text-id="t1">5 am</b></div>
    <div data-wb-schedule><h3 data-wb-schedule-title>Daily</h3><table><tbody data-wb-schedule-rows>
    <tr><td class="t" data-wb-schedule-time data-wb-text-id="t2">4:30 am</td><td data-wb-schedule-name data-wb-text-id="t3">Opens</td></tr>
    <tr><td class="t" data-wb-schedule-time>5:00 am</td><td data-wb-schedule-name>Old</td></tr>
    </tbody></table><p data-wb-schedule-note>Old note</p></div>`;
  const out = fillTempleSchedule(html, schedule);
  assert.match(out, /<b data-wb-schedule-darshan[^>]*>6:00 am – 12:00 pm<\/b>/);
  assert.match(out, /<h3 data-wb-schedule-title="">Pooja timings<\/h3>/);
  assert.equal((out.match(/<tr>/g) ?? []).length, 2);
  assert.match(out, /<td class="t" data-wb-schedule-time="">7:00 pm<\/td><td data-wb-schedule-name="">Deeparadhana &amp; &lt;lamps&gt;<\/td>/);
  assert.doesNotMatch(out, /data-wb-text-id="t[23]"/);
  assert.doesNotMatch(out, /Old/);
  assert.match(out, /<p data-wb-schedule-note="" hidden="">/);
});

test("fillTempleSchedule leaves blocks without the marks alone", () => {
  const html = "<p>Nothing to fill</p>";
  assert.equal(fillTempleSchedule(html, schedule), html);
});

test("readTempleSchedule is null for websites without a schedule", () => {
  assert.equal(readTempleSchedule(null), null);
  assert.equal(readTempleSchedule([]), null);
  assert.deepEqual(readTempleSchedule({ darshan: "x", rows: [{ time: "1", name: "a" }, null] }), {
    darshan: "x",
    title: "",
    note: "",
    rows: [{ time: "1", name: "a" }],
  });
});
