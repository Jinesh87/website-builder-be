import assert from "node:assert/strict";
import { test } from "node:test";
import { startingStock } from "./shop-starting-stock.js";

test("a new festival sponsorship amount can be sponsored right away", () => {
  assert.equal(startingStock("Festival sevas"), 9999);
  assert.equal(startingStock(" festival Sevas "), 9999);
});

test("every other product still starts at 0", () => {
  for (const name of ["Archana", "Temple store", "", null, undefined]) assert.equal(startingStock(name), 0);
});
