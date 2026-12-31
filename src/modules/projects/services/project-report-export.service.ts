import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { csvRow, csvRupees } from "../../../common/utils/csv.js";
import { prisma } from "../../../config/prisma.js";
import { accountsReportHtml, type ReportTable } from "../../accounts/utils/accounts-report-tables.js";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { ProjectReport, ProjectReportQuery } from "../types/project-report.types.js";
import { projectReportService } from "./project-report.service.js";

const STATUS = { ACTIVE: "In progress", ON_HOLD: "On hold", COMPLETED: "Completed", CANCELLED: "Cancelled" } as const;
const SHOWN = { all: "All projects", open: "Running and on hold", completed: "Completed" } as const;
const money = (paise: number) => ({ paise });

/** The report's figures as tables, for the spreadsheet and the PDF. Money tables only when the person may see money. */
export function projectReportTables(report: ProjectReport): ReportTable[] {
  const { counts, money: total } = report;
  const tables: ReportTable[] = [
    {
      title: "Summary",
      columns: ["Projects", "Running", "On hold", "Completed", "Late"],
      rows: [{ cells: [counts.total, counts.running, counts.onHold, counts.completed, counts.late] }],
    },
    {
      title: "Projects",
      columns: ["No.", "Project", "Customer", "Status", "Done %", "Stage now", "Responsible", "Started", "Finish", "Late"],
      rows: report.projects.map((row) => ({
        cells: [row.code, row.name, row.customerName ?? "", STATUS[row.status], row.progress, row.current.join(", "), row.responsible.join(", "), row.startDate, row.finish, row.late ? "Yes" : ""],
      })),
    },
  ];
  if (total) {
    tables.push({
      title: "Money",
      columns: ["No.", "Project", "Agreed price", "Billed", "Received", "Still due", "Costs", "Billed less costs"],
      rows: [
        ...report.projects.map((row) => ({
          cells: [row.code, row.name, money(row.valuePaise ?? 0), ...[row.money!.billedPaise, row.money!.receivedPaise, row.money!.duePaise, row.money!.costPaise, row.money!.profitPaise].map(money)],
        })),
        { cells: ["Total", "", ...[total.valuePaise, total.billedPaise, total.receivedPaise, total.duePaise, total.costPaise, total.profitPaise].map(money)], strong: true },
      ],
      note: "Costs are the purchases and stock counted in each project.",
    });
  }
  tables.push(
    {
      title: "Late stages",
      columns: ["No.", "Project", "Stage", "Responsible", "Due", "Days late"],
      rows: report.lateStages.map((row) => ({ cells: [row.code, row.projectName, row.stage, row.who ?? "", row.dueOn, row.daysLate] })),
      ...(report.lateStages.length ? {} : { note: "Nothing is late." }),
    },
    {
      title: "Work by person",
      columns: ["Person or team", "Working on", "Late", "Still to come", "Done", "Done late"],
      rows: report.people.map((row) => ({ cells: [row.who, row.working, row.late, row.waiting, row.done, row.doneLate] })),
    },
  );
  return tables;
}

async function load(websiteId: string, query: ProjectReportQuery, actor: AuthUser) {
  const report = await projectReportService.report(websiteId, query, actor);
  const { name } = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: { name: true } });
  const started = query.from || query.to ? `, started ${query.from ? `from ${query.from}` : ""}${query.from && query.to ? " " : ""}${query.to ? `up to ${query.to}` : ""}` : "";
  return { name, period: `${SHOWN[query.show ?? "all"]}${started}`, tables: projectReportTables(report), filename: `projects-${shopToday()}` };
}

/** The project report as a file. */
export const projectReportExportService = {
  async csv(websiteId: string, query: ProjectReportQuery, actor: AuthUser) {
    const { name, period, tables, filename } = await load(websiteId, query, actor);
    const lines = [csvRow(["Project report", name]), csvRow(["Showing", period]), csvRow(["Amounts", "INR"])];
    for (const table of tables) {
      lines.push("", csvRow([table.title]), csvRow(table.columns), ...table.rows.map((row) => csvRow(row.cells.map((value) => (typeof value === "object" ? csvRupees(value.paise) : value)))));
      if (table.note) lines.push(csvRow([table.note]));
    }
    // The mark at the start makes Excel read rupee signs and names correctly.
    return { content: `\uFEFF${lines.join("\r\n")}`, filename: `${filename}.csv` };
  },
  async pdf(websiteId: string, query: ProjectReportQuery, actor: AuthUser) {
    const { name, period, tables, filename } = await load(websiteId, query, actor);
    return { content: await htmlToPdf(accountsReportHtml(name, period, tables, "Project report")), filename: `${filename}.pdf` };
  },
};
