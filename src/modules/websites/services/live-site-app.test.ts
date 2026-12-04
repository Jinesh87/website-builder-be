import assert from "node:assert/strict";
import { test } from "node:test";
import { themeSchema } from "../validators/site-content.validator.js";
import { APP_REMOVER_WORKER, appFiles, appHeadTags } from "./live-site-app.js";

const colors = { primary: "#1F4D3A", secondary: "#E0663A", background: "#FFFFFF", surface: "#F3F6F2", text: "#16231D", muted: "#5E6B64" };
const site = { name: "ara", businessName: "ARA Fresh Market", logo: null };
const theme = (app?: Record<string, unknown>) => ({ colors, ...(app ? { app } : {}) });

test("app off or not asked: no head tags, no manifest, worker removes itself", async () => {
  for (const value of [theme(), theme({ enabled: false })]) {
    assert.equal(await appHeadTags(value as never, site), "");
    const files = await appFiles(value as never, site);
    assert.equal(files.manifest, null);
    assert.equal(files.worker, APP_REMOVER_WORKER);
  }
});

test("app on: manifest uses names, colours and the icon; short name is whole words, max 12", async () => {
  const value = theme({ enabled: true, icon: { url: "https://cdn.example.com/icon.png", alt: "" } });
  const { manifest, worker } = await appFiles(value as never, site);
  assert.equal(manifest?.name, "ARA Fresh Market");
  assert.equal(manifest?.short_name, "ARA Fresh");
  assert.equal(manifest?.theme_color, "#1F4D3A");
  assert.equal(manifest?.display, "standalone");
  assert.deepEqual(
    (manifest?.icons as { src: string; sizes: string; type: string }[]).map((icon) => [icon.src, icon.sizes, icon.type]),
    [
      ["https://cdn.example.com/icon.png", "192x192", "image/png"],
      ["https://cdn.example.com/icon.png", "512x512", "image/png"],
    ],
  );
  assert.match(worker, /mode !== "navigate"/);
  assert.doesNotMatch(worker, /caches\./, "the worker must never store pages, cart or prices");
});

test("app on in preview: files and start page sit under /live/<subdomain>", async () => {
  const value = theme({ enabled: true, name: "ARA", shortName: "ARA", themeColor: "#000000", installButton: false });
  const tags = await appHeadTags(value as never, site, "/live/ara");
  assert.match(tags, /<link rel="manifest" href="\/live\/ara\/manifest.webmanifest" \/>/);
  assert.match(tags, /<meta name="theme-color" content="#000000" \/>/);
  assert.match(tags, /"sw":"\/live\/ara\/sw.js","scope":"\/live\/ara\/","button":false/);
  const { manifest } = await appFiles(value as never, site, "/live/ara");
  assert.equal(manifest?.start_url, "/live/ara/");
  assert.equal(manifest?.scope, "/live/ara/");
});

test("names can't break out of the inline script", async () => {
  const tags = await appHeadTags(theme({ enabled: true, name: "</script><b>x" }) as never, site);
  assert.doesNotMatch(tags, /<\/script><b>/);
});

test("theme validator keeps the app setting and rejects bad values", () => {
  const base = {
    colors,
    fonts: { heading: "inter", body: "inter" },
    buttonStyle: "filled",
    cardStyle: "border",
    radius: "lg",
    containerWidth: 1200,
    sectionSpacing: "normal",
  };
  const ok = themeSchema.validate({ ...base, app: { enabled: true, shortName: "ARA", themeColor: "" } }, { stripUnknown: true });
  assert.equal(ok.error, undefined);
  assert.deepEqual(ok.value.app, { enabled: true, shortName: "ARA", themeColor: "" });
  assert.ok(themeSchema.validate({ ...base, app: { enabled: true, shortName: "Way too long name" } }).error);
  assert.ok(themeSchema.validate({ ...base, app: { name: "No switch" } }).error);
});
