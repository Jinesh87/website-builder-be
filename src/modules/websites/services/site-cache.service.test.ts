import assert from "node:assert/strict";
import { test } from "node:test";
import { SiteCacheService } from "./site-cache.service.js";

test("SiteCacheService L1 in-memory caching and eviction", async () => {
  const cache = new SiteCacheService({ maxL1Entries: 2, defaultTtlSeconds: 10 });

  await cache.setPage("my-site", "/", {
    html: "<h1>Home</h1>",
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  });

  await cache.setPage("my-site", "/about", {
    html: "<h1>About</h1>",
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  });

  const home = await cache.getPage("my-site", "/");
  assert.equal(home?.html, "<h1>Home</h1>");

  // Adding a 3rd entry should evict the oldest un-accessed item (/about)
  await cache.setPage("my-site", "/contact", {
    html: "<h1>Contact</h1>",
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  });

  const contact = await cache.getPage("my-site", "/contact");
  assert.equal(contact?.html, "<h1>Contact</h1>");

  const homeAgain = await cache.getPage("my-site", "/");
  assert.equal(homeAgain?.html, "<h1>Home</h1>");
});

test("SiteCacheService single-flight stampede protection", async () => {
  const cache = new SiteCacheService({ maxL1Entries: 10, defaultTtlSeconds: 60 });
  let renderCount = 0;

  const mockRender = async () => {
    renderCount++;
    await new Promise((resolve) => setTimeout(resolve, 50));
    return {
      html: `<h1>Rendered ${renderCount}</h1>`,
      statusCode: 200,
      contentType: "text/html",
      cachedAt: Date.now(),
    };
  };

  // Launch 10 concurrent requests for the exact same page
  const promises = Array.from({ length: 10 }).map(() =>
    cache.getOrRender("concurrent-site", "/page-1", mockRender),
  );

  const results = await Promise.all(promises);

  // Exactly ONE render must have executed
  assert.equal(renderCount, 1);
  for (const res of results) {
    assert.equal(res.html, "<h1>Rendered 1</h1>");
  }

  // Next subsequent call must serve from cache directly without rendering
  const cachedHit = await cache.getOrRender("concurrent-site", "/page-1", mockRender);
  assert.equal(renderCount, 1);
  assert.equal(cachedHit.html, "<h1>Rendered 1</h1>");
});

test("SiteCacheService purgeSite and purgeWebsite", async () => {
  const cache = new SiteCacheService({ maxL1Entries: 100, defaultTtlSeconds: 60 });

  await cache.setPage("shop", "/", {
    html: "<h1>Shop Home</h1>",
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  });

  await cache.setPage("shop", "/pricing", {
    html: "<h1>Pricing</h1>",
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  });

  await cache.setPage("customshop.com", "/", {
    html: "<h1>Custom Home</h1>",
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  });

  assert.ok(await cache.getPage("shop", "/"));
  assert.ok(await cache.getPage("shop", "/pricing"));
  assert.ok(await cache.getPage("customshop.com", "/"));

  // Purge the site and custom domain
  await cache.purgeWebsite("shop", ["customshop.com"]);

  assert.equal(await cache.getPage("shop", "/"), null);
  assert.equal(await cache.getPage("shop", "/pricing"), null);
  assert.equal(await cache.getPage("customshop.com", "/"), null);
});

test("SiteCacheService never caches transient stand-in pages", async () => {
  const cache = new SiteCacheService({ defaultTtlSeconds: 60 });
  let renders = 0;
  const render = async () => {
    renders += 1;
    return { html: "<p>fallback</p>", statusCode: 200, contentType: "text/html", cachedAt: Date.now(), transient: true };
  };
  await cache.getOrRender("transient-site", "/", render);
  await cache.getOrRender("transient-site", "/", render);
  assert.equal(renders, 2);
  assert.equal(await cache.getPage("transient-site", "/"), null);
});

test("SiteCacheService drops a render that finishes after a purge", async () => {
  const cache = new SiteCacheService({ defaultTtlSeconds: 60 });
  let release!: () => void;
  let markStarted!: () => void;
  const gate = new Promise<void>((resolve) => (release = resolve));
  const started = new Promise<void>((resolve) => (markStarted = resolve));
  const stale = cache.getOrRender("race-site", "/", async () => {
    markStarted();
    await gate;
    return { html: "<p>old</p>", statusCode: 200, contentType: "text/html", cachedAt: Date.now() };
  });
  await started;
  await cache.purgeSite("race-site");
  const fresh = await cache.getOrRender("race-site", "/", async () => ({
    html: "<p>new</p>",
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  }));
  release();
  await stale;
  assert.equal(fresh.html, "<p>new</p>");
  assert.equal((await cache.getPage("race-site", "/"))?.html, "<p>new</p>");
});

test("a page made before the latest deploy is rendered again, once", async () => {
  const cache = new SiteCacheService();
  const page = (version: string) => ({
    html: `<link rel="stylesheet" href="/_wb/site.css?v=${version}" />`,
    statusCode: 200,
    contentType: "text/html",
    cachedAt: Date.now(),
  });
  let renders = 0;
  const render = async () => {
    renders += 1;
    return page("new");
  };
  await cache.setPage("deploy-site", "/", page("old"));
  assert.match((await cache.getOrRender("deploy-site", "/", render, undefined, null)).html, /v=old/);
  assert.match((await cache.getOrRender("deploy-site", "/", render, undefined, "new")).html, /v=new/);
  assert.match((await cache.getOrRender("deploy-site", "/", render, undefined, "new")).html, /v=new/);
  assert.equal(renders, 1);
  await cache.purgeSite("deploy-site");
});

test("the older page is served while a new one can't be made", async () => {
  const cache = new SiteCacheService();
  const old = { html: `<link href="/_wb/site.css?v=old" />`, statusCode: 200, contentType: "text/html", cachedAt: Date.now() };
  await cache.setPage("down-site", "/", old);
  const fallback = await cache.getOrRender("down-site", "/", async () => ({ ...old, html: "plain", transient: true }), undefined, "new");
  assert.equal(fallback.html, old.html);
  const crashed = await cache.getOrRender("down-site", "/", () => Promise.reject(new Error("down")), undefined, "new");
  assert.equal(crashed.html, old.html);
  await cache.purgeSite("down-site");
});
