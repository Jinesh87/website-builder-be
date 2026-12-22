import type { AccountsDues, AccountsReport, DueRow, ReportChannel } from "../types/accounts-books.types.js";
import { expenseCategoryLabel } from "./expense-categories.js";
import { rupees } from "./payment-methods.js";

type Cell = string | number | { paise: number };
export type ReportTable = {
  title: string;
  columns: string[];
  rows: { cells: Cell[]; strong?: boolean }[];
  note?: string;
};

const money = (paise: number) => ({ paise });

/** Customers' bills can be overdue; purchases have no due date, so suppliers get no Overdue column. */
function dueTable(title: string, rows: DueRow[], totalPaise: number, withOverdue: boolean): ReportTable {
  const overdue = (paise: number) => (withOverdue ? [money(paise)] : []);
  const bills = rows.reduce((sum, row) => sum + row.bills, 0);
  const overduePaise = rows.reduce((sum, row) => sum + row.overduePaise, 0);
  return {
    title,
    columns: ["Name", "Phone", "Bills", "Oldest bill", "Due", ...(withOverdue ? ["Overdue"] : [])],
    rows: [
      ...rows.map((row) => ({ cells: [row.name, row.phone ?? "", row.bills, row.oldest, money(row.duePaise), ...overdue(row.overduePaise)] })),
      { cells: ["Total", "", bills, "", money(totalPaise), ...overdue(overduePaise)], strong: true },
    ],
  };
}

/** The report's figures as tables, for the CSV and the PDF. */
export function reportTables(report: AccountsReport, dues: AccountsDues): ReportTable[] {
  const { sales, gst } = report;
  const channel = (label: string, row: ReportChannel, strong = false) => ({ cells: [label, row.count, money(row.salesPaise), money(row.gstPaise)], strong });
  return [
    {
      title: "Sales",
      columns: ["Where", "Bills", "Sales without GST", "GST"],
      rows: [
        ...(report.hasShop ? [channel("Website orders", sales.website), channel("POS sales", sales.pos)] : []),
        channel("Accounts invoices", sales.accounts),
        channel("Total", sales.total, true),
      ],
      note:
        report.unpaidInvoices.count > 0
          ? `Includes ${report.unpaidInvoices.count} invoice(s) not fully paid yet, with ${rupees(report.unpaidInvoices.duePaise)} still due.`
          : undefined,
    },
    {
      title: "Profit",
      columns: ["", "Amount"],
      rows: [
        { cells: ["Sales without GST", money(sales.total.salesPaise)] },
        { cells: ["Cost of goods sold", money(-report.costPaise)] },
        { cells: ["Expenses", money(-report.expenses.totalPaise)] },
        { cells: [report.profitPaise < 0 ? "Loss" : "Profit", money(report.profitPaise)], strong: true },
      ],
      note: report.uncostedUnits > 0 ? `${report.uncostedUnits} unit(s) sold have no cost price, so the real profit is lower.` : undefined,
    },
    {
      title: "Expenses without GST",
      columns: ["For", "Amount"],
      rows: [
        ...report.expenses.byCategory.map((row) => ({ cells: [expenseCategoryLabel(row.category), money(row.amountPaise)] })),
        { cells: ["Total", money(report.expenses.totalPaise)], strong: true },
      ],
    },
    {
      title: "Purchases",
      columns: ["", "Amount"],
      rows: [{ cells: [`${report.purchases.count} purchase(s), without GST, less goods returned`, money(report.purchases.costPaise)] }],
    },
    {
      title: "GST",
      columns: ["", "Amount"],
      rows: [
        { cells: ["Collected on sales", money(gst.collectedPaise)] },
        { cells: ["Paid on purchases", money(-gst.onPurchasesPaise)] },
        { cells: ["Paid on expenses", money(-gst.onExpensesPaise)] },
        { cells: ["Difference", money(gst.balancePaise)], strong: true },
      ],
      note: "A guide only. Check with your accountant before filing.",
    },
    dueTable("Customers who owe you (today)", dues.customers, dues.customersPaise, true),
    dueTable("Suppliers you owe (today)", dues.suppliers, dues.suppliersPaise, false),
  ];
}

const esc = (value: string | number) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const STYLE = `
* { box-sizing: border-box; }
body { margin: 0; font-family: "Inter", "Segoe UI", system-ui, sans-serif; color: #1f2937; font-size: 12px; }
h1 { font-size: 20px; margin: 0; color: #111827; }
h2 { font-size: 13px; margin: 0 0 6px; color: #111827; }
.head { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #111827; padding-bottom: 10px; margin-bottom: 18px; }
.muted { color: #6b7280; }
section { margin-bottom: 20px; break-inside: avoid; }
section.long { break-inside: auto; }
table { width: 100%; border-collapse: collapse; }
th { text-align: left; font-weight: 600; color: #6b7280; font-size: 10px; border-bottom: 1px solid #d1d5db; padding: 4px 6px; }
td { border-bottom: 1px solid #f1f5f9; padding: 5px 6px; }
tr { break-inside: avoid; }
.num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.strong td { font-weight: 600; color: #111827; border-top: 1px solid #d1d5db; }
.note { margin-top: 5px; color: #6b7280; font-size: 10.5px; }
`;

/** The report as a printable A4 page. */
export function accountsReportHtml(business: string, period: string, tables: ReportTable[]): string {
  const cell = (value: Cell) =>
    typeof value === "object"
      ? `<td class="num">${value.paise < 0 ? "−" : ""}${esc(rupees(Math.abs(value.paise)))}</td>`
      : `<td${typeof value === "number" ? ' class="num"' : ""}>${esc(value)}</td>`;
  const sections = tables.map((table) => {
    const numeric = (index: number) => typeof table.rows[0]?.cells[index] !== "string";
    const head = table.columns.map((column, index) => `<th${numeric(index) ? ' class="num"' : ""}>${esc(column)}</th>`).join("");
    const rows = table.rows.map((row) => `<tr${row.strong ? ' class="strong"' : ""}>${row.cells.map(cell).join("")}</tr>`).join("");
    return `<section${table.rows.length > 15 ? ' class="long"' : ""}><h2>${esc(table.title)}</h2><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>${table.note ? `<div class="note">${esc(table.note)}</div>` : ""}</section>`;
  });
  return `<!doctype html><html><head><meta charset="utf-8"/><title>Business report ${esc(period)}</title><style>${STYLE}</style></head><body>
  <div class="head"><div><h1>Business report</h1><div class="muted">${esc(business)}</div></div><div class="muted">${esc(period)}, India time</div></div>
  ${sections.join("\n")}
</body></html>`;
}
