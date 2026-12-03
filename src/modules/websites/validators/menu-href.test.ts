import assert from "node:assert/strict";
import { test } from "node:test";
import { headerSchema, pageFileToPath } from "./site-content.validator.js";

test("page file names left by an import become site paths", () => {
  assert.equal(pageFileToPath("treatments.html"), "/treatments");
  assert.equal(pageFileToPath("./About-Us.htm#team"), "/about-us#team");
  assert.equal(pageFileToPath("services/index.html"), "/services");
  assert.equal(pageFileToPath("index.html"), "/");
  for (const kept of ["/contact", "https://x.com/a.html", "#top", "mailto:a@b.co", "javascript:alert(1).html"]) {
    assert.equal(pageFileToPath(kept), kept);
  }
});

test("a header menu with treatments.html saves as /treatments", () => {
  const { error, value } = headerSchema.validate({ menu: [{ label: "Treatments", href: "treatments.html" }] }, { stripUnknown: true });
  assert.equal(error, undefined);
  assert.equal(value.menu[0].href, "/treatments");
  assert.ok(headerSchema.validate({ menu: [{ label: "x", href: "javascript:alert(1)" }] }).error);
});
