import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { releaseRequest } from "./production-public.js";

const token = "abcdefghijklmnopqrstuvwxyzABCDEF";

describe("production release links", () => {
  it("finds the secret, folder and file", () => {
    assert.deepEqual(releaseRequest(`/production/${token}/QR_Test-R04/index.html`), { token, folder: "QR_Test-R04", file: "index.html" });
    assert.deepEqual(releaseRequest(`/production/${token}/QR_Test-R04/`), { token, folder: "QR_Test-R04", file: "index.html" });
    assert.deepEqual(releaseRequest(`/production/${token}/QR_Test-R04`), { token, folder: "QR_Test-R04", file: null });
    assert.deepEqual(releaseRequest(`/production/${token}/F/models/a%20b.glb`), { token, folder: "F", file: "models/a b.glb" });
  });

  it("refuses short secrets and paths that leave the folder", () => {
    assert.equal(releaseRequest("/production/short/F/index.html"), null);
    assert.equal(releaseRequest(`/production/${token}/F/..%2F..%2Fx`), null);
    assert.equal(releaseRequest(`/production/${token}/F/%E0%A4%A`), null);
    assert.equal(releaseRequest("/production/"), null);
  });
});
