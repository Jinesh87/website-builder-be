import assert from "node:assert/strict";
import { test } from "node:test";
import { isMyStage, myStagesWhere, remindWho } from "./project-mine.js";

const anu = { email: "anu@example.com", fullName: "Anu", team: "Design" };
const manu = { email: "manu@example.com", fullName: "Manu", team: " design " };
const ravi = { email: "ravi@example.com", fullName: "Ravi", team: "Site" };
const nobody = { email: "x@example.com", fullName: "X", team: null };

test("a stage is mine when it is given to me, or to my team with no person named", () => {
  const me = { id: "u1", team: "Design" };
  assert.equal(isMyStage(me, { owner: { id: "u1" }, ownerTeam: null }), true);
  assert.equal(isMyStage(me, { owner: null, ownerTeam: "design" }), true);
  assert.equal(isMyStage(me, { owner: { id: "u2" }, ownerTeam: "Design" }), false);
  assert.equal(isMyStage(me, { owner: null, ownerTeam: "Site" }), false);
  assert.equal(isMyStage({ id: "u1", team: null }, { owner: null, ownerTeam: null }), false);
  assert.equal(myStagesWhere({ id: "u1", team: null }).OR?.length, 1);
  assert.equal(myStagesWhere(me).OR?.length, 2);
});

test("reminders go to the person, else to the whole team", () => {
  const all = [anu, manu, ravi, nobody];
  assert.deepEqual(remindWho({ owner: ravi, ownerTeam: "Design" }, all).map((who) => who.fullName), ["Ravi"]);
  assert.deepEqual(remindWho({ owner: null, ownerTeam: "Design" }, all).map((who) => who.fullName), ["Anu", "Manu"]);
  assert.deepEqual(remindWho({ owner: null, ownerTeam: null }, all), []);
  assert.deepEqual(remindWho({ owner: null, ownerTeam: "Paint" }, all), []);
});
