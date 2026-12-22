import assert from "node:assert/strict";
import { test } from "node:test";
import type { AccountsDues, AccountsReport } from "../types/accounts-books.types.js";
import { reportTables } from "./accounts-report-tables.js";
import { parseReportParts } from "./report-parts.js";

test("parseReportParts keeps report order and drops repeats", () => {
  assert.deepEqual(parseReportParts("gst, sales,gst"), ["sales", "gst"]);
  assert.deepEqual(parseReportParts("suppliers"), ["suppliers"]);
});

test("parseReportParts refuses unknown or empty lists", () => {
  assert.equal(parseReportParts("sales,profit"), null);
  assert.equal(parseReportParts(" , "), null);
  assert.equal(parseReportParts(""), null);
});

const channel = { count: 0, salesPaise: 0, gstPaise: 0 };
const report: AccountsReport = {
  from: "2026-12-01",
  to: "2026-12-31",
  hasShop: false,
  sales: { website: channel, pos: channel, accounts: channel, total: channel },
  unpaidInvoices: { count: 0, duePaise: 0 },
  costPaise: 0,
  uncostedUnits: 0,
  expenses: { totalPaise: 0, byCategory: [] },
  profitPaise: 0,
  purchases: { count: 0, costPaise: 0 },
  gst: { collectedPaise: 0, onPurchasesPaise: 0, onExpensesPaise: 0, balancePaise: 0 },
};
const dues: AccountsDues = { customers: [], suppliers: [], customersPaise: 0, suppliersPaise: 0 };
const titles = (parts?: Parameters<typeof reportTables>[2]) => reportTables(report, dues, parts).map((table) => table.title);

test("reportTables gives every part by default", () => {
  assert.deepEqual(titles(), ["Sales", "Expenses without GST", "Purchases", "GST", "Customers who owe you (today)", "Suppliers you owe (today)"]);
});

test("reportTables gives only the chosen parts", () => {
  assert.deepEqual(titles(["gst"]), ["GST"]);
  assert.deepEqual(titles(["expenses"]), ["Expenses without GST", "Purchases"]);
  assert.deepEqual(titles(["sales", "suppliers"]), ["Sales", "Suppliers you owe (today)"]);
});
