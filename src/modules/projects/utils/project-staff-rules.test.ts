import assert from "node:assert/strict";
import test from "node:test";
import { cleanPermissions } from "../../../common/constants/staff-permissions.js";
import { projectsRouter } from "../projects.routes.js";
import { staffRule } from "./project-staff-rules.js";

const ID = "3f2504e0-4f89-41d3-9a0c-0305e82c3301";
type Layer = { route?: { path: string; methods: Record<string, boolean> } };
const routes = (projectsRouter as unknown as { stack: Layer[] }).stack.flatMap(({ route }) =>
  route ? Object.keys(route.methods).map((method) => ({ method: method.toUpperCase(), path: route.path })) : [],
);
const sample = (path: string) => path.replace(":format", "pdf").replace(/:\w+/g, ID);

/** Every route and what staff need for it. A new route must be added here on purpose; until then staff are refused. */
const EXPECTED: Record<string, string | null> = {
  "GET /people": "projects.edit",
  "GET /workflows": "projects.edit",
  "POST /workflows": "projects.edit",
  "GET /workflows/:recordId": "projects.edit",
  "PUT /workflows/:recordId": "projects.edit",
  "DELETE /workflows/:recordId": "projects.delete",
  "GET /list": "projects.own",
  "POST /list": "projects.edit",
  "GET /list/:recordId": "projects.view own",
  "PUT /list/:recordId": "projects.edit",
  "POST /list/:recordId/status": "projects.edit",
  "PUT /list/:recordId/stages": "projects.edit",
  "POST /list/:recordId/close": "projects.approve",
  "DELETE /list/:recordId": "projects.delete",
  "PATCH /list/:recordId/stages/:stageId": "projects.edit",
  "POST /list/:recordId/stages/:stageId/tasks": "projects.edit own open",
  "PATCH /list/:recordId/stages/:stageId/tasks/:taskId": "projects.edit own open",
  "DELETE /list/:recordId/stages/:stageId/tasks/:taskId": "projects.edit",
  // The media library's files: staff send theirs with /upload.
  "POST /list/:recordId/stages/:stageId/files": null,
  "POST /list/:recordId/stages/:stageId/upload": "projects.edit own open",
  "DELETE /list/:recordId/stages/:stageId/files/:mediaId": "projects.edit own open",
  "POST /list/:recordId/stages/:stageId/complete": "projects.edit own",
  "POST /list/:recordId/stages/:stageId/approve": "projects.approve",
  "POST /list/:recordId/stages/:stageId/send-back": "projects.approve",
  "GET /report": "projects.reports",
  "GET /report/file/:format": "projects.reports",
  "GET /quotations": "projects.money",
  "GET /orders": "projects.money",
  "GET /purchases": "projects.money",
  "POST /list/:recordId/purchases": "projects.money",
  "DELETE /list/:recordId/purchases/:purchaseId": "projects.money",
  "POST /list/:recordId/stages/:stageId/bill": "projects.money",
  "POST /list/:recordId/stages/:stageId/claims": "projects.money",
  "DELETE /list/:recordId/stages/:stageId/claims/:lineId": "projects.money",
  "GET /stock-items": "projects.money",
  "POST /list/:recordId/stock": "projects.money",
  "POST /list/:recordId/stock/:itemId/return": "projects.money",
};

test("every Projects route has the staff rule it should", () => {
  const actual = Object.fromEntries(
    routes.map(({ method, path }) => {
      const rule = staffRule(method, sample(path));
      return [`${method} ${path}`, rule && [rule.permission, rule.ownStage && "own", rule.openStage && "open"].filter(Boolean).join(" ")];
    }),
  );
  assert.deepEqual(actual, EXPECTED);
});

test("anything not listed is refused", () => {
  assert.equal(staffRule("GET", "/something-new"), null);
  assert.equal(staffRule("DELETE", "/list"), null);
  assert.equal(staffRule("GET", "/LIST"), null);
  assert.equal(staffRule("GET", `/list/${ID}/extra`), null);
  assert.equal(staffRule("GET", "/list/not-an-id"), null);
});

test("a rule knows which project and stage it is about", () => {
  const rule = staffRule("POST", `/list/${ID}/stages/${ID.replace("3f", "4f")}/complete`);
  assert.equal(rule?.projectId, ID);
  assert.equal(rule?.stageId, ID.replace("3f", "4f"));
  assert.equal(staffRule("GET", `/list/${ID}`)?.stageId, null);
});

test("permissions bring what they can't work without, and unknown ones are dropped", () => {
  assert.deepEqual(cleanPermissions(["projects.approve"]), ["projects.own", "projects.view", "projects.approve"]);
  assert.deepEqual(cleanPermissions(["projects.own", "accounts.everything"]), ["projects.own"]);
  assert.deepEqual(cleanPermissions(["support.tickets"]), ["support.tickets"]);
  assert.deepEqual(cleanPermissions([]), []);
});
