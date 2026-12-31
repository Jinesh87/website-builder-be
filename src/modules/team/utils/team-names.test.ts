import assert from "node:assert/strict";
import { test } from "node:test";
import { distinctTeams } from "./team-names.js";

test("team names are listed once, trimmed and sorted", () => {
  assert.deepEqual(distinctTeams(["Site", " Design ", "design", null, "", undefined]), ["Design", "Site"]);
  assert.deepEqual(distinctTeams([]), []);
});
