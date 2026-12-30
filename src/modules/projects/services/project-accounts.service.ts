import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { purchaseLabel } from "../../accounts/utils/accounts-math.js";
import { dayText } from "../../accounts/utils/payment-methods.js";
import type { ProjectDetail } from "../types/project-run.types.js";
import { openProjects } from "./projects-access.js";
import { PROJECT_NOT_FOUND, projectsService } from "./projects.service.js";

/** Purchases of this website not yet counted against any project, newest first. */
export async function purchasesToLink(websiteId: string, search: string | undefined, actor: AuthUser) {
  const website = await openProjects(websiteId, actor);
  if (!website.accountsOn) return [];
  const text = search?.trim();
  const rows = await prisma.purchase.findMany({
    where: { websiteId, project: null, ...(text ? { OR: [{ supplierName: { contains: text, mode: "insensitive" } }, { billNumber: { contains: text, mode: "insensitive" } }] } : {}) },
    orderBy: [{ purchasedOn: "desc" }, { number: "desc" }],
    take: 30,
    select: { id: true, number: true, supplierName: true, totalPaise: true, purchasedOn: true },
  });
  return rows.map((row) => ({ id: row.id, label: purchaseLabel(row.number), supplierName: row.supplierName, totalPaise: row.totalPaise, date: dayText(row.purchasedOn) }));
}

export async function setPurchase(websiteId: string, projectId: string, purchaseId: string, linked: boolean, actor: AuthUser): Promise<ProjectDetail> {
  const website = await openProjects(websiteId, actor);
  if (!website.accountsOn) throw new AppError(403, "Install Accounts under Apps to add purchases.", "ACCOUNTS_NOT_ALLOWED");
  const project = await prisma.project.findFirst({ where: { id: projectId, websiteId }, select: { id: true } });
  if (!project) throw PROJECT_NOT_FOUND();
  if (linked) {
    const purchase = await prisma.purchase.findFirst({ where: { id: purchaseId, websiteId }, select: { id: true, project: { select: { projectId: true } } } });
    if (!purchase) throw new AppError(404, "Purchase not found.", "PURCHASE_NOT_FOUND");
    if (purchase.project && purchase.project.projectId !== projectId) throw new AppError(409, "This purchase is counted in another project.", "PURCHASE_TAKEN");
    if (!purchase.project) await prisma.projectPurchase.create({ data: { projectId, purchaseId } });
  } else {
    await prisma.projectPurchase.deleteMany({ where: { projectId, purchaseId } });
  }
  return projectsService.detail(websiteId, projectId);
}
