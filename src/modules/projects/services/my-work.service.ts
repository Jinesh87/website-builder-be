import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { dayText } from "../../accounts/utils/payment-methods.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { staffPermissions } from "../../team/services/staff-access.js";
import type { ProjectStageStatus, StageTask } from "../types/project-run.types.js";
import { myStagesWhere } from "../utils/project-mine.js";
import { projectCode } from "../utils/project-view.js";

export type MyStage = {
  id: string;
  name: string;
  status: ProjectStageStatus;
  dueOn: string | null;
  late: boolean;
  tasks: number;
  tasksDone: number;
  project: { id: string; code: string; name: string; customerName: string | null };
  website: { id: string; name: string };
};
/** websites: where this staff member can open Projects (empty when they can't). */
export type MyWork = { websites: { id: string; name: string }[]; stages: MyStage[] };

const NOTHING: MyWork = { websites: [], stages: [] };
/** What needs doing first: working on it, then waiting for approval, then not started. */
const ORDER: Record<ProjectStageStatus, number> = { IN_PROGRESS: 0, AWAITING_APPROVAL: 1, WAITING: 2, DONE: 3 };

/** A staff member's own page: the open stages given to them or their team, in every website of the company. */
export async function myWork(user: AuthUser): Promise<MyWork> {
  const permissions = await staffPermissions(user);
  if (!user.clientId || !permissions.has("projects.own")) return NOTHING;
  const client = await prisma.client.findUnique({ where: { id: user.clientId }, select: moduleStateSelect });
  if (!client || !moduleActive(client, "projects")) return NOTHING;
  const [websites, rows] = await Promise.all([
    prisma.website.findMany({ where: { clientId: user.clientId }, select: { id: true, name: true }, orderBy: { createdAt: "desc" } }),
    prisma.projectStage.findMany({
      where: { ...myStagesWhere(user), status: { not: "DONE" }, project: { clientId: user.clientId, status: "ACTIVE" } },
      include: { project: { select: { id: true, number: true, name: true, customerName: true, website: { select: { id: true, name: true } } } } },
      take: 200,
    }),
  ]);
  const today = shopToday();
  const stages = rows.map(({ project, ...stage }): MyStage => {
    const dueOn = stage.dueOn ? dayText(stage.dueOn) : null;
    const tasks = stage.tasks as StageTask[];
    return {
      id: stage.id,
      name: stage.name,
      status: stage.status,
      dueOn,
      late: dueOn !== null && dueOn < today,
      tasks: tasks.length,
      tasksDone: tasks.filter((task) => task.done).length,
      project: { id: project.id, code: projectCode(project.number), name: project.name, customerName: project.customerName },
      website: project.website,
    };
  });
  stages.sort((a, b) => ORDER[a.status] - ORDER[b.status] || (a.dueOn ?? "9999").localeCompare(b.dueOn ?? "9999"));
  return { websites, stages };
}
