import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { csvRow, csvRupees } from "../../../common/utils/csv.js";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import { accountsReportHtml, reportTables, type ReportTable } from "../utils/accounts-report-tables.js";
import { openAccounts } from "./accounts-access.js";
import { accountsReportsService } from "./accounts-reports.service.js";
import { sellerName } from "./document-email.js";

type Query = { from?: string; to?: string };

/** The Accounts report as a file: the same tables in a spreadsheet or on paper. */
export class AccountsReportExportService {
  private async load(websiteId: string, query: Query, actor: AuthUser) {
    const website = await openAccounts(websiteId, actor);
    const [report, dues] = await Promise.all([
      accountsReportsService.report(websiteId, query, actor),
      accountsReportsService.dues(websiteId, actor),
    ]);
    const period = report.from === report.to ? report.from : `${report.from} to ${report.to}`;
    return { business: sellerName(website), period, tables: reportTables(report, dues), filename: `accounts-${period.replace(/ /g, "-")}` };
  }

  async csv(websiteId: string, query: Query, actor: AuthUser): Promise<{ content: string; filename: string }> {
    const { business, period, tables, filename } = await this.load(websiteId, query, actor);
    const cell = (value: ReportTable["rows"][number]["cells"][number]) => (typeof value === "object" ? csvRupees(value.paise) : value);
    const lines = [csvRow(["Business report", business]), csvRow(["Period", period]), csvRow(["Amounts", "INR"])];
    for (const table of tables) {
      lines.push("", csvRow([table.title]), csvRow(table.columns), ...table.rows.map((row) => csvRow(row.cells.map(cell))));
      if (table.note) lines.push(csvRow([table.note]));
    }
    return { content: lines.join("\r\n"), filename: `${filename}.csv` };
  }

  async pdf(websiteId: string, query: Query, actor: AuthUser): Promise<{ content: Buffer; filename: string }> {
    const { business, period, tables, filename } = await this.load(websiteId, query, actor);
    return { content: await htmlToPdf(accountsReportHtml(business, period, tables)), filename: `${filename}.pdf` };
  }
}

export const accountsReportExportService = new AccountsReportExportService();
