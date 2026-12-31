import assert from "node:assert/strict";
import test from "node:test";
import { lateStages, NOBODY, reportCounts, reportMoney, workByPerson, type ReportStage } from "./project-report-math.js";
import type { ReportProject } from "../types/project-report.types.js";
import { recordTotals } from "./project-records.js";

const TODAY = "2026-12-31";
const stage = (change: Partial<ReportStage>): ReportStage => ({ projectId: "p", code: "P-1", projectName: "Kitchen", active: true, open: true, name: "Design", who: "Anu", status: "IN_PROGRESS", dueOn: null, doneOn: null, ...change });

test("late: past the due day in a running project; today isn't late", () => {
  const rows = lateStages(
    [
      stage({ name: "a", dueOn: "2026-12-30" }),
      stage({ name: "b", dueOn: "2026-12-21" }),
      stage({ name: "today", dueOn: TODAY }),
      stage({ name: "held", dueOn: "2026-12-01", active: false }),
      stage({ name: "done", dueOn: "2026-12-01", status: "DONE", doneOn: "2026-12-05" }),
    ],
    TODAY,
  );
  assert.deepEqual(rows.map((row) => [row.stage, row.daysLate]), [["b", 10], ["a", 1]]);
});

test("work by person: now, late, to come, done and done late; nobody comes last", () => {
  const rows = workByPerson(
    [
      stage({ who: null }),
      stage({ dueOn: "2026-12-30" }),
      stage({ status: "WAITING" }),
      stage({ status: "DONE", dueOn: "2026-12-10", doneOn: "2026-12-12", open: false, active: false }),
      stage({ status: "DONE", dueOn: "2026-12-10", doneOn: "2026-12-10" }),
      stage({ who: "Site team", status: "AWAITING_APPROVAL" }),
    ],
    TODAY,
  );
  assert.deepEqual(rows, [
    { who: "Anu", working: 1, late: 1, waiting: 1, done: 2, doneLate: 1 },
    { who: "Site team", working: 1, late: 0, waiting: 0, done: 0, doneLate: 0 },
    { who: NOBODY, working: 1, late: 0, waiting: 0, done: 0, doneLate: 0 },
  ]);
});

test("a cancelled bill isn't counted, and totals add up", () => {
  const bill = { totalPaise: 1000, accountsPaidPaise: 400, status: "DELIVERED", channel: "ACCOUNTS", paidAt: null };
  const totals = recordTotals([bill, { ...bill, status: "CANCELLED" }], [{ totalPaise: 300 }], [{ quantity: 2, costPaise: 50 }, { quantity: 1, costPaise: null }]);
  assert.deepEqual(totals, { billedPaise: 1000, receivedPaise: 400, duePaise: 600, costPaise: 300, stockCostPaise: 100 });
  const project = (change: Partial<ReportProject>) => ({ status: "ACTIVE", late: false, valuePaise: null, money: null, ...change }) as ReportProject;
  const list = [
    project({ valuePaise: 5000, money: { billedPaise: 1000, receivedPaise: 400, duePaise: 600, costPaise: 1400, profitPaise: -400 }, late: true }),
    project({ status: "COMPLETED", valuePaise: 100, money: { billedPaise: 100, receivedPaise: 100, duePaise: 0, costPaise: 0, profitPaise: 100 } }),
    project({ status: "ON_HOLD" }),
  ];
  assert.deepEqual(reportCounts(list), { total: 3, running: 1, onHold: 1, completed: 1, late: 1 });
  assert.deepEqual(reportMoney(list), { valuePaise: 5100, billedPaise: 1100, receivedPaise: 500, duePaise: 600, costPaise: 1400, profitPaise: -300 });
});
