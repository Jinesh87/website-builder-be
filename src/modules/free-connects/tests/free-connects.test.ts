import assert from "node:assert/strict";
import { test } from "node:test";
import { endOfIndiaDay } from "../services/free-connects.service.js";
import { planFreeSpend } from "../services/free-connects.spend.js";

test("a debit is taken from the soonest-expiring free connects first, then the next", () => {
  const grants = [
    { id: "soon", remaining: 100 },
    { id: "later", remaining: 500 },
  ];
  assert.deepEqual(planFreeSpend(grants, 40), [{ id: "soon", spent: 40, remaining: 60 }]);
  assert.deepEqual(planFreeSpend(grants, 250), [
    { id: "soon", spent: 100, remaining: 0 },
    { id: "later", spent: 150, remaining: 350 },
  ]);
});

test("a debit bigger than all free connects uses them all; the rest comes from paid connects", () => {
  assert.deepEqual(planFreeSpend([{ id: "a", remaining: 30 }], 1000), [{ id: "a", spent: 30, remaining: 0 }]);
  assert.deepEqual(planFreeSpend([], 10), []);
});

test("thousandths of a connect stay exact", () => {
  const [step] = planFreeSpend([{ id: "a", remaining: 1.5 }], 0.123);
  assert.equal(step.spent, 0.123);
  assert.equal(step.remaining, 1.377);
});

test("free connects last until the end of the chosen day in India", () => {
  assert.equal(endOfIndiaDay("2027-01-07").toISOString(), "2027-01-07T18:29:59.999Z");
});
