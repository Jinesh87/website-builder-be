import assert from "node:assert/strict";
import { test } from "node:test";
import { definesOwnContainers, viewportWidthToContainer } from "./html-import-css-units.js";
import { prepareStylesheet, serializeCss } from "./html-import-css.js";

test("turns vw lengths into cqw", () => {
  assert.equal(viewportWidthToContainer("padding: max(4vw, 16px); width: 100dvw"), "padding: max(4cqw, 16px); width: 100cqw");
  assert.equal(viewportWidthToContainer("font-size: clamp(34px, 5vw, 58px)"), "font-size: clamp(34px, 5cqw, 58px)");
  assert.equal(viewportWidthToContainer("margin: -.5vw"), "margin: -.5cqw");
});

test("leaves urls, strings, vh and other words alone", () => {
  const css = 'background: url(img/10vw.png); content: "5vw"; height: 100vh; --x: a5vw';
  assert.equal(viewportWidthToContainer(css), css);
});

test("detects stylesheets with their own containers", () => {
  assert.equal(definesOwnContainers(".card { container-type: inline-size; }"), true);
  assert.equal(definesOwnContainers(".a{container: x / size}"), true);
  assert.equal(definesOwnContainers(".wrap { max-width: 4vw; } .container { color: red }"), false);
});

test("prepareStylesheet converts vw in rules and keyframes, but not when the CSS sets up containers", () => {
  const out = serializeCss(prepareStylesheet(":root{--pad:max(4vw,16px)} .a{gap:5vw} @keyframes s{to{transform:translateX(100vw)}}", "k").nodes);
  assert.match(out, /--pad:max\(4cqw,16px\)/);
  assert.match(out, /gap:5cqw/);
  assert.match(out, /translateX\(100cqw\)/);
  assert.doesNotMatch(out, /\dvw/);

  const own = serializeCss(prepareStylesheet(".a{gap:5vw} .b{container-type:inline-size}", "k").nodes);
  assert.match(own, /gap:5vw/);
});
