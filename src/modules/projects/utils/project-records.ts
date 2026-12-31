import { prisma } from "../../../config/prisma.js";
import { invoiceDue, invoiceStatus } from "../../accounts/utils/accounts-dues.js";
import { purchaseLabel, quotationLabel } from "../../accounts/utils/accounts-math.js";
import { dayText } from "../../accounts/utils/payment-methods.js";

export type ProjectStockLine = { id: string; stageId: string | null; stageName: string | null; productName: string; variantName: string; unit: string | null; quantity: number; costPaise: number | null; note: string | null; date: string };

export type ProjectRecords = {
  accountsOn: boolean;
  /** Stock from the shop's inventory can be used (E-Commerce installed). */
  shopOn: boolean;
  stock: ProjectStockLine[];
  quotation: { id: string; label: string; totalPaise: number } | null;
  invoices: { id: string; number: string; kind: string; stageId: string | null; stageName: string | null; totalPaise: number; duePaise: number; status: string; date: string }[];
  purchases: { id: string; label: string; supplierName: string; totalPaise: number; date: string }[];
  /** Billed (cancelled bills left out), received, still due, and bought for the project. */
  /** costPaise: purchases; stockCostPaise: stock used, at its cost price. */
  totals: { billedPaise: number; receivedPaise: number; duePaise: number; costPaise: number; stockCostPaise: number };
};

type OrderMoney = { totalPaise: number; accountsPaidPaise: number; status: string; channel: string; paidAt: Date | null };

/** Shop orders keep no "paid so far": they are paid in full or not at all. A returned one counts as cancelled. */
export function orderMoney<T extends OrderMoney>(order: T): T {
  if (order.channel === "ACCOUNTS") return order;
  const gone = order.status === "CANCELLED" || order.status === "RETURNED";
  return { ...order, status: gone ? "CANCELLED" : order.status, accountsPaidPaise: order.paidAt && !gone ? order.totalPaise : 0 };
}

/** A project's money in five figures. Cancelled bills are left out. Used by the project page and the report, so they always agree. */
export function recordTotals(bills: OrderMoney[], purchases: { totalPaise: number }[], stock: { quantity: number; costPaise: number | null }[]): ProjectRecords["totals"] {
  const live = bills.filter((bill) => bill.status !== "CANCELLED");
  return {
    billedPaise: live.reduce((sum, bill) => sum + bill.totalPaise, 0),
    receivedPaise: live.reduce((sum, bill) => sum + bill.accountsPaidPaise, 0),
    duePaise: live.reduce((sum, bill) => sum + Math.max(0, invoiceDue(bill)), 0),
    costPaise: purchases.reduce((sum, purchase) => sum + purchase.totalPaise, 0),
    stockCostPaise: stock.reduce((sum, line) => sum + line.quantity * (line.costPaise ?? 0), 0),
  };
}

/** The project's quotation, bills and purchases from Accounts. */
export async function projectRecords(projectId: string, { accountsOn, shopOn }: { accountsOn: boolean; shopOn: boolean }): Promise<ProjectRecords> {
  const project = await prisma.project.findUniqueOrThrow({
    where: { id: projectId },
    select: {
      quotation: { select: { id: true, number: true, revision: true, totalPaise: true } },
      invoices: {
        orderBy: { createdAt: "asc" },
        select: {
          kind: true,
          stage: { select: { id: true, name: true } },
          invoice: { select: { id: true, invoiceNumber: true, number: true, totalPaise: true, accountsPaidPaise: true, status: true, createdAt: true, channel: true, paidAt: true } },
        },
      },
      stock: { orderBy: { createdAt: "asc" }, include: { stage: { select: { name: true } } } },
      purchases: { orderBy: { createdAt: "asc" }, select: { purchase: { select: { id: true, number: true, supplierName: true, totalPaise: true, returnedPaise: true, purchasedOn: true } } } },
    },
  });
  const links = project.invoices.map((link) => ({ ...link, invoice: orderMoney(link.invoice) }));
  const invoices = links.map(({ kind, stage, invoice }) => ({
    id: invoice.id,
    number: invoice.invoiceNumber ?? String(invoice.number),
    kind,
    stageId: stage?.id ?? null,
    stageName: stage?.name ?? null,
    totalPaise: invoice.totalPaise,
    duePaise: invoiceDue(invoice),
    status: invoiceStatus(invoice),
    date: invoice.createdAt.toISOString(),
  }));
  const purchases = project.purchases.map(({ purchase }) => ({
    id: purchase.id,
    label: purchaseLabel(purchase.number),
    supplierName: purchase.supplierName,
    totalPaise: purchase.totalPaise - purchase.returnedPaise,
    date: dayText(purchase.purchasedOn),
  }));
  const stock = project.stock.map((line) => ({
    id: line.id,
    stageId: line.stageId,
    stageName: line.stage?.name ?? null,
    productName: line.productName,
    variantName: line.variantName,
    unit: line.unit,
    quantity: line.quantity,
    costPaise: line.costPaise,
    note: line.note,
    date: line.createdAt.toISOString(),
  }));
  return {
    accountsOn,
    shopOn,
    stock,
    quotation: project.quotation ? { id: project.quotation.id, label: quotationLabel(project.quotation.number, project.quotation.revision), totalPaise: project.quotation.totalPaise } : null,
    invoices,
    purchases,
    totals: recordTotals(links.map((link) => link.invoice), purchases, stock),
  };
}
