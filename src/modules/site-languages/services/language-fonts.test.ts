import assert from "node:assert/strict";
import { test } from "node:test";
import { scriptFaceFromCss } from "./google-font-faces.js";
import { languageFontSettingsOf, resolveLanguageFonts, textStyleOf } from "./language-fonts.js";

test("defaults for a language with its own letters; none for English", () => {
  assert.equal(resolveLanguageFonts("en", undefined), null);
  const fonts = resolveLanguageFonts("ml", undefined);
  assert.equal(fonts?.family, "Noto Sans Malayalam");
  assert.equal(fonts?.subset, "malayalam");
  assert.deepEqual(fonts?.kinds, {
    heading: { size: 100, weight: 600 },
    text: { size: 100, weight: 400 },
    menu: { size: 100, weight: 500 },
    button: { size: 100, weight: 500 },
  });
  // Hindi and Marathi share Devanagari.
  assert.equal(resolveLanguageFonts("mr", undefined)?.subset, "devanagari");
});

test("one font for every kind; weights move to ones the font has, sizes stay in range", () => {
  const fonts = resolveLanguageFonts("ml", { family: "Manjari", heading: { size: 150, weight: 600 }, menu: { size: 85 } });
  assert.equal(fonts?.family, "Manjari");
  assert.deepEqual(fonts?.kinds.heading, { size: 130, weight: 700 });
  assert.deepEqual(fonts?.kinds.menu, { size: 85, weight: 400 });
  assert.deepEqual(fonts?.kinds.text, { size: 100, weight: 400 });
  // A font the language doesn't offer falls back to the default.
  assert.equal(resolveLanguageFonts("ml", { family: "Comic Sans" })?.family, "Noto Sans Malayalam");
});

test("stored settings keep only languages with their own letters", () => {
  assert.deepEqual(languageFontSettingsOf({ en: { family: "x" }, ml: { text: { size: 90 } }, xx: {} }), { ml: { text: { size: 90 } } });
  assert.deepEqual(languageFontSettingsOf(null), {});
  assert.deepEqual(languageFontSettingsOf([1]), {});
});

test("a text's own style: size in range, weight in hundreds, nothing set is null", () => {
  assert.deepEqual(textStyleOf({ size: 200, weight: 650 }), { size: 140, weight: 700 });
  assert.deepEqual(textStyleOf({ size: 85 }), { size: 85 });
  assert.equal(textStyleOf({}), null);
  assert.equal(textStyleOf(null), null);
});

test("reads the script's block from Google's CSS, leaving the rupee sign to the design font", () => {
  const css = `/* malayalam */
@font-face {
  font-family: 'Noto Sans Malayalam';
  src: url(https://fonts.gstatic.com/s/x/ml.woff2) format('woff2');
  unicode-range: U+0307, U+0D00-0D7F, U+20B9, U+25CC;
}
/* latin */
@font-face {
  src: url(https://fonts.gstatic.com/s/x/latin.woff2) format('woff2');
  unicode-range: U+0000-00FF;
}`;
  assert.deepEqual(scriptFaceFromCss(css, "malayalam"), {
    src: "url(https://fonts.gstatic.com/s/x/ml.woff2) format('woff2')",
    unicodeRange: "U+0307, U+0D00-0D7F, U+25CC",
  });
  assert.equal(scriptFaceFromCss(css, "tamil"), null);
  assert.equal(scriptFaceFromCss(css.replace("https://fonts.gstatic.com", "https://evil.example"), "malayalam"), null);
});
