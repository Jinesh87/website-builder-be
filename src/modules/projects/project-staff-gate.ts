import type { NextFunction, Request, Response } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { NO_ACCESS } from "../../common/constants/staff-permissions.js";
import { prisma } from "../../config/prisma.js";
import { staffPermissions } from "../team/services/staff-access.js";
import { myStagesWhere } from "./utils/project-mine.js";
import { staffRule } from "./utils/project-staff-rules.js";

/** Lets staff through only for what the owner allowed (Team page). The owner and Super Admin pass. */
export async function projectStaffGate(req: Request<{ id?: string }>, _res: Response, next: NextFunction): Promise<void> {
  const user = req.user!;
  if (user.role !== UserRole.STAFF) return next();
  const rule = staffRule(req.method, req.path);
  if (!rule || !user.clientId) throw NO_ACCESS();
  const permissions = await staffPermissions(user);
  if (permissions.has(rule.permission)) return next();
  if (!rule.ownStage || !rule.projectId || !permissions.has("projects.own")) throw NO_ACCESS();
  const mine = await prisma.projectStage.count({
    where: {
      ...myStagesWhere(user),
      projectId: rule.projectId,
      project: { clientId: user.clientId },
      ...(rule.stageId ? { id: rule.stageId } : {}),
      ...(rule.openStage ? { status: { in: ["WAITING", "IN_PROGRESS"] } } : {}),
    },
  });
  if (!mine) throw NO_ACCESS();
  next();
}
