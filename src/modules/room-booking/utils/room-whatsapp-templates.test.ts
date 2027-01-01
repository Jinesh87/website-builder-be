import assert from "node:assert/strict";
import { test } from "node:test";
import { ROOM_TEMPLATE_SET, ROOM_WHATSAPP_KINDS, stayLabel } from "./room-whatsapp-templates.js";

test("every room template uses only the four known values and has a unique name", () => {
  const names = new Set<string>();
  for (const kind of ROOM_WHATSAPP_KINDS) {
    const template = ROOM_TEMPLATE_SET.templates[kind];
    const used = new Set([...template.body.matchAll(/\{\{(\d+)\}\}/g)].map((match) => Number(match[1])));
    assert.ok([...used].every((n) => n >= 1 && n <= ROOM_TEMPLATE_SET.example.length), kind);
    assert.ok(/^[a-z0-9_]+$/.test(template.name), template.name);
    names.add(template.name);
  }
  assert.equal(names.size, ROOM_WHATSAPP_KINDS.length);
});

test("the stay reads as two days", () => {
  assert.equal(stayLabel("2027-01-14", "2027-01-16"), "Thu, 14 Jan, 2027 to Sat, 16 Jan, 2027");
});
