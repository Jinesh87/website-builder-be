import assert from "node:assert/strict";
import { describe, it } from "node:test";
import vm from "node:vm";
import { FESTIVAL_SCRIPT } from "../live-site-festival-assets.js";
import { FESTIVAL_FALL_SCRIPT } from "../live-site-festival-fall.js";
import { decorationLayers, festivalPreviewPage, festivalTagsFor, inkFor } from "../live-site-festival.js";
import { festivalStatus } from "../festival.service.js";
import { createFestivalSchema, previewFestivalSchema } from "../festival.validator.js";

const now = new Date("2026-12-24T06:30:00Z");
const hours = (n: number) => new Date(now.getTime() + n * 3_600_000);

const festival = {
  id: "8f9d1c2e-1111-4a2b-9c3d-000000000002",
  greeting: "Merry <b>Christmas</b>",
  message: "Season's greetings",
  showGreeting: true,
  ribbon: "classic",
  effect: "snow",
  decoration: "lights",
  color: "#b91c1c",
  accent: "#15803d",
  startsAt: hours(-1),
  endsAt: hours(48),
};

describe("festivalStatus", () => {
  it("follows the dates and the pause switch", () => {
    assert.equal(festivalStatus({ startsAt: hours(2), endsAt: hours(5), paused: false }, now), "scheduled");
    assert.equal(festivalStatus({ startsAt: hours(-2), endsAt: hours(5), paused: false }, now), "live");
    assert.equal(festivalStatus({ startsAt: hours(-2), endsAt: hours(5), paused: true }, now), "paused");
    assert.equal(festivalStatus({ startsAt: hours(-5), endsAt: hours(-1), paused: true }, now), "ended");
  });
});

describe("festivalTagsFor", () => {
  it("is empty without festivals", () => {
    assert.equal(festivalTagsFor([]), "");
  });

  it("escapes the greeting and carries the dates, colours and effect", () => {
    const html = festivalTagsFor([festival]);
    assert.ok(html.includes("Merry &lt;b&gt;Christmas&lt;/b&gt;"));
    assert.ok(!html.includes("<b>Christmas"));
    assert.ok(html.includes(`data-start="${festival.startsAt.getTime()}"`));
    assert.ok(html.includes('data-effect="snow"'));
    assert.ok(html.includes("--wbf-c:#b91c1c"));
    assert.ok(html.includes("wbfFall"));
  });

  it("leaves out the ribbon, canvas and fall script when they are off", () => {
    const html = festivalTagsFor([{ ...festival, showGreeting: false, effect: "none", decoration: "marigold" }]);
    assert.ok(!html.includes(`class="wbf-ribbon"`));
    assert.ok(!html.includes("<canvas"));
    assert.ok(!html.includes("window.wbfFall="));
    assert.ok(html.includes("wbf-deco"));
  });

  it("falls back to safe colours", () => {
    const html = festivalTagsFor([{ ...festival, color: "red;x:1", accent: "#zzz" }]);
    assert.ok(html.includes("--wbf-c:#b45309"));
    assert.ok(!html.includes("red;x"));
  });
});

describe("decorations and text colour", () => {
  it("gives lights a blinking second layer", () => {
    assert.equal(decorationLayers("lights", "#b91c1c", "#15803d").length, 2);
    assert.equal(decorationLayers("marigold", "#b91c1c", "#15803d").length, 1);
    assert.equal(decorationLayers("none", "#b91c1c", "#15803d").length, 0);
    assert.ok(!decorationLayers("bunting", "#b91c1c", "#15803d")[0].slice(5, -2).includes("'"));
  });

  it("uses dark text on light colours", () => {
    assert.equal(inkFor("#ffd400"), "#111827");
    assert.equal(inkFor("#7f1d1d"), "#ffffff");
  });
});

describe("scripts", () => {
  it("parse as plain JavaScript", () => {
    assert.doesNotThrow(() => new vm.Script(FESTIVAL_SCRIPT));
    assert.doesNotThrow(() => new vm.Script(FESTIVAL_FALL_SCRIPT));
  });
});

describe("createFestivalSchema", () => {
  it("accepts a preset and rejects unknown effects and bad colours", () => {
    const base = { occasion: "onam", greeting: "Happy Onam!", color: "#f59e0b", accent: "#16a34a", startsAt: hours(0).toISOString(), endsAt: hours(72).toISOString() };
    const ok = createFestivalSchema.validate({ ...base, effect: "petals", decoration: "marigold" });
    assert.equal(ok.error, undefined);
    assert.equal(ok.value.showGreeting, true);
    assert.ok(createFestivalSchema.validate({ ...base, effect: "volcano" }).error);
    assert.ok(createFestivalSchema.validate({ ...base, color: "orange" }).error);
  });
});

describe("festival form preview", () => {
  const look = { greeting: "Happy <b>Onam</b>", message: null, showGreeting: true, ribbon: "gradient", effect: "petals", decoration: "marigold", color: "#b45309", accent: "#fbbf24" };

  it("shows the festival live on a sample page, with the greeting escaped", () => {
    const html = festivalPreviewPage(look, now);
    assert.match(html, /Happy &lt;b&gt;Onam&lt;\/b&gt;/);
    assert.match(html, /wbf-fall/);
    assert.match(html, new RegExp(`data-start="${now.getTime() - 3_600_000}"`));
  });

  it("accepts a half-filled form but not unknown looks", () => {
    assert.ifError(previewFestivalSchema.validate({ ...look, greeting: "" }).error);
    assert.ok(previewFestivalSchema.validate({ ...look, ribbon: "neon" }).error);
  });
});
