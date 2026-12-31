import type { StaffPermission } from "../../../common/constants/staff-permissions.js";

/** One request staff may make, and what they need for it (any one of `needs`). */
export type GateRule = { method: string; path: RegExp; needs: readonly StaffPermission[]; needsFor?: (body: unknown) => readonly StaffPermission[] };
type Needs = StaffPermission | readonly StaffPermission[];

/** "/orders/:id" style paths, as the module's router sees them. */
export function allow(needs: Needs, ...requests: `${"GET" | "POST" | "PUT" | "PATCH" | "DELETE"} /${string}`[]): GateRule[] {
  return requests.map((request) => {
    const [method, path] = request.split(" ");
    const pattern = path.replace(/[.]/g, "\\.").replace(/:[a-zA-Z]+/g, "[^/]+").replace(/\/$/, "");
    return { method, path: new RegExp(`^${pattern}/?$`), needs: typeof needs === "string" ? [needs] : needs };
  });
}

/** What a request needs. Null = never for staff, so a new route stays closed until it is listed. */
export function neededFor(rules: readonly GateRule[], method: string, path: string, body?: unknown): readonly StaffPermission[] | null {
  // Express answers HEAD with the GET route.
  const wanted = method === "HEAD" ? "GET" : method;
  const rule = rules.find((item) => item.method === wanted && item.path.test(path));
  return rule ? (rule.needsFor?.(body) ?? rule.needs) : null;
}
