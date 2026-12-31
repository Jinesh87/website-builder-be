import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { mayDo } from "../../team/services/staff-access.js";
import type { ProjectDetail } from "../types/project-run.types.js";
import { isMyStage } from "./project-mine.js";

const NO_MONEY: ProjectDetail["accounts"] = {
  accountsOn: false,
  shopOn: false,
  stock: [],
  quotation: null,
  invoices: [],
  purchases: [],
  totals: { billedPaise: 0, receivedPaise: 0, duePaise: 0, costPaise: 0, stockCostPaise: 0 },
};

/** The project as this user may see it: staff without "all projects" get only their own stages, and without "money" no amounts. */
export function projectFor(user: AuthUser, project: ProjectDetail): ProjectDetail {
  const all = mayDo(user, "projects.view");
  const money = mayDo(user, "projects.money");
  if (all && money) return project;
  const stages = all ? project.stages : project.stages.filter((stage) => isMyStage(user, stage));
  if (money) return { ...project, stages };
  return {
    ...project,
    valuePaise: null,
    budgetPaise: null,
    accounts: NO_MONEY,
    stages: stages.map((stage) => ({ ...stage, billPaise: null, billedPaise: 0, claimLines: [] })),
  };
}
