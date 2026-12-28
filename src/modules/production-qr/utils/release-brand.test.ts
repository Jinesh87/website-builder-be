import { test } from "node:test";
import assert from "node:assert/strict";
import { hexColor, releaseBrand } from "./release-brand.js";

test("uses the website's main colour, with readable text on it", () => {
  assert.equal(hexColor("#0F7B6C"), "#0f7b6c");
  assert.equal(hexColor("#abc"), "#aabbcc");
  assert.equal(hexColor("red; background:url(x)"), null);
  const dark = releaseBrand({ name: "Site", businessName: "Vaathil", theme: { colors: { primary: "#2f2119" } }, logoUrl: null });
  assert.deepEqual([dark.business, dark.color, dark.onColor], ["Vaathil", "#2f2119", "#ffffff"]);
  assert.equal(releaseBrand({ name: "Site", theme: { colors: { primary: "#ffd54f" } }, logoUrl: null }).onColor, "#111827");
  assert.equal(releaseBrand({ name: "Site", theme: null, logoUrl: null }).color, "#1f2937");
  // Yellow is darkened for text on white; a dark colour stays as it is.
  const yellow = releaseBrand({ name: "Site", theme: { colors: { primary: "#ffc832" } }, logoUrl: null }).textColor;
  assert.notEqual(yellow, "#ffc832");
  assert.equal(dark.textColor, "#2f2119");
});
