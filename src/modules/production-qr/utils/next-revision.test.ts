import { test } from "node:test";
import assert from "node:assert/strict";
import { nextRevision } from "./next-revision.js";

test("a new job starts at R01; later ones follow the highest number with its prefix and padding", () => {
  assert.equal(nextRevision([]), "R01");
  assert.equal(nextRevision(["R01", "R02"]), "R03");
  assert.equal(nextRevision(["R04", "R01"]), "R05");
  assert.equal(nextRevision(["R09"]), "R10");
  assert.equal(nextRevision(["rev-7"]), "rev-8");
  assert.equal(nextRevision(["A", "B"]), "R03");
});
