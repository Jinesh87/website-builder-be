import assert from "node:assert/strict";
import { test } from "node:test";
import { looksLikeSvg, sanitizeSvg } from "./svg-file.js";

const svg = (body: string, attrs = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"') =>
  Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>\n<svg ${attrs}>${body}</svg>`);

test("recognises SVG text, with or without an XML declaration, comment or doctype", () => {
  assert.equal(looksLikeSvg(svg("<rect/>")), true);
  assert.equal(looksLikeSvg(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>')), true);
  assert.equal(looksLikeSvg(Buffer.from('<!-- made with x -->\n<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "x.dtd">\n<svg></svg>')), true);
  assert.equal(looksLikeSvg(Buffer.from("<html><svg></svg></html>")), false);
  assert.equal(looksLikeSvg(Buffer.from("hello")), false);
});

test("keeps the drawing and its styles, and reads the size", () => {
  const result = sanitizeSvg(svg('<style>.a{fill:#f60}</style><defs><linearGradient id="g"/></defs><rect class="a" fill="url(#g)" width="10" height="10"/><use href="#g"/>'))!;
  const text = result.buffer.toString();
  assert.match(text, /<style>\.a\{fill:#f60\}<\/style>/);
  assert.match(text, /fill="url\(#g\)"/);
  assert.match(text, /<use href="#g"\/>/);
  assert.deepEqual(result.detected, { kind: "IMAGE", mimeType: "image/svg+xml", extension: "svg", width: 400, height: 300 });
  assert.deepEqual(sanitizeSvg(svg("", 'width="120px" height="40" viewBox="0 0 1 1"'))!.detected.width, 120);
});

test("removes scripts, event handlers and links leaving the file", () => {
  const text = sanitizeSvg(
    svg(
      '<script>alert(1)</script><foreignObject><iframe src="x"/></foreignObject>' +
        '<rect onload="alert(1)" onclick="x()" width="1"/><a href="javascript:alert(1)"><text>hi</text></a>' +
        '<image href="https://evil.example/track.png"/><image xlink:href="data:image/png;base64,AAAA"/>' +
        '<style>@import url(https://evil.example/x.css); .b{background:url(https://evil.example/p.png)}</style>',
    ),
  )!.buffer.toString();
  assert.doesNotMatch(text, /script|alert|foreignObject|iframe|onload|onclick|javascript|evil\.example|@import/i);
  assert.match(text, /xlink:href="data:image\/png;base64,AAAA"/);
  assert.match(text, /<text>hi<\/text>/);
});

test("non-SVG files are left to the other checks", () => {
  assert.equal(sanitizeSvg(Buffer.from([0x89, 0x50, 0x4e, 0x47])), null);
  assert.equal(sanitizeSvg(Buffer.from("<html></html>")), null);
});
