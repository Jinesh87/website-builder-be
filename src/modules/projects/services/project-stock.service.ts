import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { currentVariant, logStockChange } from "../../accounts/services/stock-movements.js";
import { purgeShopPages } from "../../shop/services/shop-cache.js";
import type { ProjectDetail } from "../types/project-run.types.js";
import { projectCode } from "../utils/project-view.js";
import { openProjects } from "./projects-access.js";
import { PROJECT_NOT_FOUND, projectsService } from "./projects.service.js";

export type StockTakeInput = { variantId: string; quantity: number; stageId?: string | null; note?: string | null };
export type StockChoice = { variantId: string; productName: string; variantName: string; unit: string | null; inStock: number; costPaise: number | null };

const NO_SHOP = () => new AppError(403, "Install E-Commerce under Apps to use stock in projects.", "SHOP_NOT_ALLOWED");
const label = (item: { productName: string; variantName: string }) => (item.variantName && item.variantName !== "Default" ? `${item.productName} (${item.variantName})` : item.productName);

async function openProject(websiteId: string, projectId: string, actor: AuthUser) {
  const website = await openProjects(websiteId, actor);
  if (!website.shopOn) throw NO_SHOP();
  const project = await prisma.project.findFirst({ where: { id: projectId, websiteId }, select: { id: true, number: true, name: true, status: true } });
  if (!project) throw PROJECT_NOT_FOUND();
  return { website, project, tag: `${projectCode(project.number)} ${project.name}` };
}

/** Stock taken from the shop's inventory for a project, and given back. Uses the same stock and stock history as the shop. */
export class ProjectStockService {
  /** Items with stock, for the picker. Services have no stock, so they're left out. */
  async choices(websiteId: string, search: string | undefined, actor: AuthUser): Promise<StockChoice[]> {
    const website = await openProjects(websiteId, actor);
    if (!website.shopOn) return [];
    const text = search?.trim();
    const rows = await prisma.productVariant.findMany({
      where: {
        quantity: { gt: 0 },
        product: { websiteId, isService: false, ...(text ? { name: { contains: text, mode: "insensitive" } } : {}) },
      },
      orderBy: [{ product: { name: "asc" } }, { sortOrder: "asc" }],
      take: 40,
      select: { id: true, name: true, quantity: true, costPaise: true, product: { select: { name: true, unit: true } } },
    });
    return rows.map((row) => ({ variantId: row.id, productName: row.product.name, variantName: row.name, unit: row.product.unit, inStock: row.quantity, costPaise: row.costPaise }));
  }

  async take(websiteId: string, projectId: string, input: StockTakeInput, actor: AuthUser): Promise<ProjectDetail> {
    const { website, project, tag } = await openProject(websiteId, projectId, actor);
    if (project.status === "CANCELLED" || project.status === "COMPLETED") throw new AppError(409, "Stock can be taken only for a running project.", "PROJECT_CLOSED");
    if (input.stageId && !(await prisma.projectStage.count({ where: { id: input.stageId, projectId } }))) throw new AppError(400, "That stage isn't in this project.", "STAGE_NOT_FOUND");
    await prisma.$transaction(async (tx) => {
      const variant = await tx.productVariant.findFirst({
        where: { id: input.variantId, product: { websiteId } },
        select: { id: true, name: true, quantity: true, costPaise: true, product: { select: { id: true, name: true, unit: true, isService: true } } },
      });
      if (!variant || variant.product.isService) throw new AppError(404, "Item not found.", "VARIANT_NOT_FOUND");
      const taken = await tx.productVariant.updateMany({ where: { id: variant.id, quantity: { gte: input.quantity } }, data: { quantity: { decrement: input.quantity } } });
      if (taken.count === 0) throw new AppError(409, `Only ${variant.quantity} of ${label({ productName: variant.product.name, variantName: variant.name })} in stock.`, "INSUFFICIENT_STOCK");
      const after = await tx.productVariant.findUniqueOrThrow({ where: { id: variant.id }, select: { quantity: true } });
      const note = input.note?.trim() || null;
      await logStockChange(tx, website, variant, { delta: -input.quantity, quantityAfter: after.quantity, note: [`Used for project ${tag}`, note].filter(Boolean).join(": "), userId: actor.id });
      await tx.projectStockItem.create({
        data: {
          projectId,
          stageId: input.stageId ?? null,
          productId: variant.product.id,
          variantId: variant.id,
          productName: variant.product.name,
          variantName: variant.name,
          unit: variant.product.unit,
          quantity: input.quantity,
          costPaise: variant.costPaise,
          note,
          createdById: actor.id,
        },
      });
    });
    purgeShopPages(websiteId);
    return projectsService.detail(websiteId, projectId);
  }

  /** Puts unused stock back into the shop. Returning all of it removes the line. */
  async giveBack(websiteId: string, projectId: string, itemId: string, quantity: number, actor: AuthUser): Promise<ProjectDetail> {
    const { website, tag } = await openProject(websiteId, projectId, actor);
    await prisma.$transaction(async (tx) => {
      const item = await tx.projectStockItem.findFirst({ where: { id: itemId, projectId } });
      if (!item) throw new AppError(404, "Stock line not found.", "STOCK_LINE_NOT_FOUND");
      if (quantity > item.quantity) throw new AppError(400, `Only ${item.quantity} of ${label(item)} is with this project.`, "RETURN_TOO_MANY");
      const variant = await currentVariant(tx, websiteId, item);
      if (!variant) throw new AppError(409, `${label(item)} was deleted from the shop, so its stock can't go back.`, "VARIANT_NOT_FOUND");
      const after = await tx.productVariant.update({ where: { id: variant.id }, data: { quantity: { increment: quantity } }, select: { quantity: true } });
      await logStockChange(tx, website, variant, { delta: quantity, quantityAfter: after.quantity, note: `Returned from project ${tag}`, userId: actor.id });
      if (quantity === item.quantity) await tx.projectStockItem.delete({ where: { id: item.id } });
      else await tx.projectStockItem.update({ where: { id: item.id }, data: { quantity: { decrement: quantity }, variantId: variant.id } });
    });
    purgeShopPages(websiteId);
    return projectsService.detail(websiteId, projectId);
  }
}

export const projectStockService = new ProjectStockService();
