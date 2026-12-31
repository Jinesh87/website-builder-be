import type { StaffPermission } from "../../../common/constants/staff-permissions.js";

/**
 * What a staff member needs for each request under /api/websites/:id/projects.
 * `ownStage`: also allowed with only "projects.own", when the stage (or a stage of the project) is theirs.
 * `openStage`: …and only while that stage isn't finished or waiting for approval.
 * A request that isn't listed is refused, so a new route stays closed to staff until it is added here.
 */
export type StaffRule = { permission: StaffPermission; ownStage?: boolean; openStage?: boolean };
type Rule = StaffRule & { method: string; path: RegExp };

const ID = "([0-9a-fA-F-]{36})";
const PROJECT = `/list/${ID}`;
const STAGE = `${PROJECT}/stages/${ID}`;
const rule = (method: string, path: string, permission: StaffPermission, extra: Partial<StaffRule> = {}): Rule => ({
  method,
  path: new RegExp(`^${path}/?$`),
  permission,
  ...extra,
});
const own = { ownStage: true };
const ownOpen = { ownStage: true, openStage: true };

const RULES: Rule[] = [
  // Seeing projects. With "own" only, the answer holds just their projects and stages.
  rule("GET", "/list", "projects.own"),
  rule("GET", PROJECT, "projects.view", own),
  rule("GET", "/report", "projects.reports"),
  rule("GET", "/report/file/(?:csv|pdf)", "projects.reports"),
  // Working on a stage.
  rule("POST", `${STAGE}/tasks`, "projects.edit", ownOpen),
  rule("PATCH", `${STAGE}/tasks/[^/]+`, "projects.edit", ownOpen),
  rule("POST", `${STAGE}/upload`, "projects.edit", ownOpen),
  rule("DELETE", `${STAGE}/files/${ID}`, "projects.edit", ownOpen),
  rule("POST", `${STAGE}/complete`, "projects.edit", own),
  // Setting up projects and workflows.
  rule("GET", "/people", "projects.edit"),
  rule("GET", "/workflows", "projects.edit"),
  rule("GET", `/workflows/${ID}`, "projects.edit"),
  rule("POST", "/workflows", "projects.edit"),
  rule("PUT", `/workflows/${ID}`, "projects.edit"),
  rule("POST", "/list", "projects.edit"),
  rule("PUT", PROJECT, "projects.edit"),
  rule("POST", `${PROJECT}/status`, "projects.edit"),
  rule("PUT", `${PROJECT}/stages`, "projects.edit"),
  rule("PATCH", STAGE, "projects.edit"),
  // Removing a task would skip it, so that isn't for the person doing the stage.
  rule("DELETE", `${STAGE}/tasks/[^/]+`, "projects.edit"),
  // Approving.
  rule("POST", `${STAGE}/approve`, "projects.approve"),
  rule("POST", `${STAGE}/send-back`, "projects.approve"),
  rule("POST", `${PROJECT}/close`, "projects.approve"),
  // Deleting.
  rule("DELETE", PROJECT, "projects.delete"),
  rule("DELETE", `/workflows/${ID}`, "projects.delete"),
  // Money: quotations, orders, bills, purchases, stock.
  rule("GET", "/(?:quotations|orders|purchases|stock-items)", "projects.money"),
  rule("POST", `${PROJECT}/purchases`, "projects.money"),
  rule("DELETE", `${PROJECT}/purchases/${ID}`, "projects.money"),
  rule("POST", `${PROJECT}/stock`, "projects.money"),
  rule("POST", `${PROJECT}/stock/${ID}/return`, "projects.money"),
  rule("POST", `${STAGE}/bill`, "projects.money"),
  rule("POST", `${STAGE}/claims`, "projects.money"),
  rule("DELETE", `${STAGE}/claims/${ID}`, "projects.money"),
];

export type MatchedRule = StaffRule & { projectId: string | null; stageId: string | null };

/** The rule for a request, with the project and stage it is about; null = never allowed for staff. */
export function staffRule(method: string, path: string): MatchedRule | null {
  // Express answers HEAD with the GET route.
  const wanted = method === "HEAD" ? "GET" : method;
  const found = RULES.find((item) => item.method === wanted && item.path.test(path));
  if (!found) return null;
  const about = new RegExp(`^${PROJECT}(?:/stages/${ID})?(?:/|$)`).exec(path);
  return { permission: found.permission, ownStage: found.ownStage, openStage: found.openStage, projectId: about?.[1] ?? null, stageId: about?.[2] ?? null };
}
