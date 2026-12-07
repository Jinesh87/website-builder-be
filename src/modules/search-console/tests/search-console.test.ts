import assert from "node:assert/strict";
import { createVerify, generateKeyPairSync } from "node:crypto";
import { test } from "node:test";
import { readServiceAccount, resetTokenCache, signedAssertion } from "../google-token.js";
import { SearchConsoleClient, hostPattern, livePathPattern } from "../search-console.client.js";
import { buildReport, datesBetween } from "../search-console.report.js";
import { sampleReport } from "../search-console.sample.js";
import { rangeQuerySchema } from "../search-console.routes.js";
import { SearchConsoleService, platformCandidates } from "../search-console.service.js";
import { searchConsoleSettingsSchema } from "../search-console-settings.routes.js";

const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const account = { client_email: "reports@bytezora.iam.gserviceaccount.com", private_key: privateKey.export({ type: "pkcs8", format: "pem" }).toString() };

test("reads the key as raw JSON or base64, and refuses junk", () => {
  const json = JSON.stringify(account);
  assert.equal(readServiceAccount(json)?.client_email, account.client_email);
  assert.equal(readServiceAccount(Buffer.from(json).toString("base64"))?.client_email, account.client_email);
  assert.equal(readServiceAccount(""), null);
  assert.equal(readServiceAccount("{not json"), null);
});

test("the sign-in token is a valid RS256 JWT for read-only Search Console", () => {
  const [header, claims, signature] = signedAssertion(account, 1_000).split(".");
  const verifier = createVerify("RSA-SHA256");
  verifier.update(`${header}.${claims}`);
  assert.ok(verifier.verify(publicKey, Buffer.from(signature!, "base64url")));
  const body = JSON.parse(Buffer.from(claims!, "base64url").toString());
  assert.equal(body.scope, "https://www.googleapis.com/auth/webmasters.readonly");
  assert.equal(body.exp - body.iat, 3600);
});

test("live path filter matches only that site's pages under /live/<subdomain>", () => {
  const regex = new RegExp(livePathPattern("api.bytezoraai.com", "ayush-kameeya"));
  assert.ok(regex.test("https://api.bytezoraai.com/live/ayush-kameeya"));
  assert.ok(regex.test("https://api.bytezoraai.com/live/ayush-kameeya/treatments"));
  assert.ok(regex.test("https://api.bytezoraai.com/live/ayush-kameeya?x=1"));
  assert.ok(!regex.test("https://api.bytezoraai.com/live/ayush-kameeya-2/"));
  assert.ok(!regex.test("https://api.bytezoraai.com/live/other/"));
});

test("host filter matches only that site, with or without www", () => {
  const regex = new RegExp(hostPattern("www.ara.bytezora.site"));
  assert.ok(regex.test("https://ara.bytezora.site/shop"));
  assert.ok(regex.test("https://www.ara.bytezora.site/"));
  assert.ok(!regex.test("https://ara.bytezora.site.evil.com/"));
  assert.ok(!regex.test("https://xara.bytezora.site/"));
});

test("report fills empty days with zeros and sorts keywords by clicks", () => {
  const range = { from: "2026-11-01", to: "2026-11-03" };
  assert.deepEqual(datesBetween(range), ["2026-11-01", "2026-11-02", "2026-11-03"]);
  const report = buildReport("ara.bytezora.site", range, {
    totals: [{ clicks: 12, impressions: 300, ctr: 0.04, position: 7.345 }],
    daily: [{ keys: ["2026-11-02"], clicks: 12, impressions: 300, ctr: 0.04, position: 7.3 }],
    queries: [
      { keys: ["chicken"], clicks: 2, impressions: 50, ctr: 0.04, position: 9 },
      { keys: ["ara fresh"], clicks: 10, impressions: 20, ctr: 0.5, position: 1.2 },
    ],
    pages: [],
  });
  assert.equal(report.totals.position, 7.3);
  assert.deepEqual(report.daily.map((day) => day.clicks), [0, 12, 0]);
  assert.deepEqual(report.queries.map((row) => row.query), ["ara fresh", "chicken"]);
});

test("date range: from before to, within 16 months", () => {
  const today = new Date().toISOString().slice(0, 10);
  assert.equal(rangeQuerySchema.validate({ from: "2026-11-01", to: "2026-11-28" }).error, undefined);
  assert.ok(rangeQuerySchema.validate({ from: "2026-11-28", to: "2026-11-01" }).error);
  assert.ok(rangeQuerySchema.validate({ from: "2020-01-01", to: today }).error);
  assert.ok(rangeQuerySchema.validate({ from: "yesterday", to: today }).error);
});

/** Fake Google: token endpoint, property list, and one Search Analytics answer. */
function fakeGoogle(properties: string[]) {
  const calls: { url: string; body?: string }[] = [];
  const fetcher = (async (url: string | URL, init?: RequestInit) => {
    calls.push({ url: String(url), body: init?.body ? String(init.body) : undefined });
    const json = (value: unknown) => new Response(JSON.stringify(value), { status: 200 });
    if (String(url).includes("oauth2")) return json({ access_token: "t", expires_in: 3600 });
    if (String(url).endsWith("/sites")) return json({ siteEntry: properties.map((siteUrl) => ({ siteUrl, permissionLevel: "siteFullUser" })) });
    return json({ rows: [{ keys: ["x"], clicks: 1, impressions: 2, ctr: 0.5, position: 3 }] });
  }) as typeof fetch;
  return { fetcher, calls };
}

test("picks the site's own domain property first, else the platform property filtered to its subdomain", async () => {
  resetTokenCache();
  const google = fakeGoogle(["sc-domain:bytezora.site", "sc-domain:arafresh.in"]);
  const service = new SearchConsoleService(new SearchConsoleClient(account, google.fetcher));
  const own = await service.targetFor({ id: "1", name: "ARA", subdomain: "ara", domains: [{ hostname: "www.arafresh.in" }] });
  assert.equal(own?.property, "sc-domain:arafresh.in");
  assert.equal(own?.host, "www.arafresh.in");
  const sub = await service.targetFor({ id: "2", name: "Gym", subdomain: "gym", domains: [{ hostname: "gymfit.com" }] });
  assert.equal(sub?.property, "sc-domain:bytezora.site");
  assert.match(sub!.host, /\/live\/gym$/);
  const pattern = new RegExp(sub!.pagePattern);
  assert.ok(pattern.test(`http://${sub!.host}/about`), "matches /live/gym pages");
  assert.ok(pattern.test("https://gym.bytezora.site/"), "also matches the subdomain address");
  assert.ok(!pattern.test(`http://${sub!.host.replace("gym", "gym2")}/`));
});

test("no access to any property → null (dashboard shows 'not connected yet')", async () => {
  resetTokenCache();
  const service = new SearchConsoleService(new SearchConsoleClient(account, fakeGoogle([]).fetcher));
  assert.equal(await service.targetFor({ id: "3", name: "New", subdomain: "new", domains: [] }), null);
});

test("queries send dates, dimensions and the page filter to Google", async () => {
  resetTokenCache();
  const google = fakeGoogle([]);
  const client = new SearchConsoleClient(account, google.fetcher);
  const rows = await client.query("sc-domain:bytezora.site", { startDate: "2026-11-01", endDate: "2026-11-28", dimensions: ["query"], pagePattern: hostPattern("ara.bytezora.site") });
  assert.equal(rows.length, 1);
  const call = google.calls.find((entry) => entry.url.includes("searchAnalytics"))!;
  assert.ok(call.url.includes(encodeURIComponent("sc-domain:bytezora.site")));
  const body = JSON.parse(call.body!);
  assert.deepEqual(body.dimensions, ["query"]);
  assert.equal(body.dimensionFilterGroups[0].filters[0].dimension, "page");
});

test("the connect email is the service account email, and empty when no key is set", () => {
  assert.equal(new SearchConsoleClient(account, fakeGoogle([]).fetcher).email, account.client_email);
  assert.equal(new SearchConsoleClient(null, fakeGoogle([]).fetcher).email, null);
});

test("settings form: property must look like sc-domain:… or https://…/, key may be left empty", () => {
  assert.equal(searchConsoleSettingsSchema.validate({ serviceAccountJson: "", platformProperty: "sc-domain:bytezoraai.com" }).error, undefined);
  assert.equal(searchConsoleSettingsSchema.validate({ platformProperty: "https://api.bytezoraai.com/" }).error, undefined);
  assert.ok(searchConsoleSettingsSchema.validate({ platformProperty: "bytezoraai.com" }).error);
});

test("the property saved in Settings is tried first", () => {
  assert.equal(platformCandidates("sc-domain:saved.com")[0], "sc-domain:saved.com");
});

test("sample data: labelled, same numbers for the same site, one row per day, totals add up", () => {
  const range = { from: "2026-11-01", to: "2026-11-28" };
  const site = { id: "b4216778-dc02-46d9-9291-ec83200c9132", name: "Ayush Kameeya" };
  const first = sampleReport(site, "api.bytezoraai.com/live/ayush", range);
  assert.equal(first.sample, true);
  assert.deepEqual(sampleReport(site, "api.bytezoraai.com/live/ayush", range), first);
  assert.equal(first.daily.length, 28);
  assert.equal(first.totals.clicks, first.daily.reduce((sum, day) => sum + day.clicks, 0));
  assert.ok(first.totals.impressions > first.totals.clicks && first.totals.clicks > 0);
  assert.equal(first.queries[0]?.query, "ayush kameeya");
  assert.notDeepEqual(sampleReport({ ...site, id: "other" }, null, range).totals, first.totals);
});
