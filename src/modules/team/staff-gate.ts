import type { NextFunction, Request, Response } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { NO_ACCESS } from "../../common/constants/staff-permissions.js";
import { neededFor, type GateRule } from "./rules/rule.js";
import { staffPermissions } from "./services/staff-access.js";

/**
 * Put after `authenticate`, on a module's router: staff get through only for the requests in `rules` the owner
 * allowed them (Team page). Everyone else passes. The company check stays where it was, in each service.
 */
export function staffGate(rules: readonly GateRule[]) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const user = req.user!;
    if (user.role !== UserRole.STAFF) return next();
    const needs = neededFor(rules, req.method, req.path, req.body);
    if (!needs || !user.clientId) throw NO_ACCESS();
    const permissions = await staffPermissions(user);
    if (!needs.some((permission) => permissions.has(permission))) throw NO_ACCESS();
    next();
  };
}
