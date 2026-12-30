import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isShortMapLink, openMapLink } from "./google-map-link.js";

const redirects = (to: string | null) => {
  const asked: string[] = [];
  const fetcher = (async (url: URL) => {
    asked.push(String(url));
    return new Response(null, to ? { status: 302, headers: { location: to } } : { status: 404 });
  }) as unknown as typeof fetch;
  return { asked, fetcher };
};

describe("Google Maps share links", () => {
  it("reads the full address behind a share link", async () => {
    const full = "https://www.google.com/maps/place/Temple/@10.1,76.2,17z";
    const { asked, fetcher } = redirects(full);
    assert.equal(await openMapLink("https://maps.app.goo.gl/abc", fetcher), full);
    assert.deepEqual(asked, ["https://maps.app.goo.gl/abc"]);
  });

  it("never requests any other address", async () => {
    for (const link of ["http://maps.app.goo.gl/a", "https://goo.gl/x", "https://localhost/maps", "https://maps.app.goo.gl.evil.com/a", "https://maps.app.goo.gl:8443/a", "nonsense"]) {
      const { asked, fetcher } = redirects("https://www.google.com/maps");
      await assert.rejects(openMapLink(link, fetcher));
      assert.deepEqual(asked, [], link);
    }
    assert.equal(isShortMapLink(new URL("https://goo.gl/maps/x")), true);
  });

  it("refuses a share link that leads away from Google Maps or nowhere", async () => {
    await assert.rejects(openMapLink("https://maps.app.goo.gl/a", redirects("http://169.254.169.254/").fetcher));
    await assert.rejects(openMapLink("https://maps.app.goo.gl/a", redirects(null).fetcher));
  });
});
