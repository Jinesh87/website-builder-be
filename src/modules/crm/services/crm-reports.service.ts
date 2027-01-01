/**
 * CRM reports for managers and the owner: of the leads that came in during the chosen days, where they came
 * from, where they are now, how many were won or lost (and why), and how each person is doing.
 */
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import type { CrmActor, CrmReport, ReportQuery } from "../types/crm.types.js";
import { LEAD_SOURCES, LEAD_STAGES, OPEN_STAGES } from "../utils/lead-stage.js";
import { reportRange, trendBuckets } from "../utils/report-range.js";
import { assertCompanyWebsite, assertManager, leadPeople } from "./crm-access.js";

const TOP_REASONS = 8;
const NO_REASON = "No reason given";

export const crmReportsService = {
  async report(actor: CrmActor, query: ReportQuery): Promise<CrmReport> {
    assertManager(actor, "see reports");
    if (query.websiteId) await assertCompanyWebsite(actor.clientId, query.websiteId);
    const range = reportRange(query.from, query.to);
    const where: Prisma.WebsiteEnquiryWhereInput = {
      clientId: actor.clientId,
      createdAt: { gte: range.start, lt: range.end },
      ...(query.websiteId ? { websiteId: query.websiteId } : {}),
    };
    const real = { ...where, stage: { not: "SPAM" as const } };
    const unit = range.byMonth ? "month" : "day";
    const siteSql = query.websiteId ? Prisma.sql`AND "websiteId" = ${query.websiteId}::uuid` : Prisma.empty;

    const [byStage, bySource, wonBySource, reasons, byOwner, converted, quotations, overdue, trend, people] = await Promise.all([
      prisma.websiteEnquiry.groupBy({ by: ["stage"], where, _count: { _all: true } }),
      prisma.websiteEnquiry.groupBy({ by: ["source"], where: real, _count: { _all: true } }),
      prisma.websiteEnquiry.groupBy({ by: ["source"], where: { ...where, stage: "WON" }, _count: { _all: true } }),
      prisma.websiteEnquiry.groupBy({ by: ["lostReason"], where: { ...where, stage: "LOST" }, _count: { _all: true } }),
      prisma.websiteEnquiry.groupBy({ by: ["ownerId", "stage"], where: real, _count: { _all: true } }),
      prisma.websiteEnquiry.count({ where: { ...real, partyId: { not: null } } }),
      prisma.accountsQuotation.count({ where: { lead: real } }),
      prisma.leadFollowUp.groupBy({
        by: ["assigneeId"],
        where: {
          clientId: actor.clientId,
          doneAt: null,
          dueAt: { lt: new Date() },
          enquiry: { stage: { in: OPEN_STAGES }, ...(query.websiteId ? { websiteId: query.websiteId } : {}) },
        },
        _count: { _all: true },
      }),
      prisma.$queryRaw<{ bucket: string; count: bigint }[]>`
        SELECT to_char(date_trunc(${unit}, "createdAt" AT TIME ZONE 'Asia/Kolkata'), ${range.byMonth ? "YYYY-MM" : "YYYY-MM-DD"}) AS bucket,
               count(*) AS count
        FROM website_enquiries
        WHERE "clientId" = ${actor.clientId}::uuid AND stage <> 'SPAM'
          AND "createdAt" >= ${range.start} AND "createdAt" < ${range.end} ${siteSql}
        GROUP BY 1`,
      leadPeople(actor.clientId),
    ]);

    const stageCount = new Map(byStage.map((row) => [row.stage, row._count._all]));
    const won = stageCount.get("WON") ?? 0;
    const lost = stageCount.get("LOST") ?? 0;
    const spam = stageCount.get("SPAM") ?? 0;
    const leads = byStage.reduce((sum, row) => sum + row._count._all, 0) - spam;
    const open = OPEN_STAGES.reduce((sum, stage) => sum + (stageCount.get(stage) ?? 0), 0);

    const sourceCount = new Map(bySource.map((row) => [row.source, row._count._all]));
    const sourceWon = new Map(wonBySource.map((row) => [row.source, row._count._all]));

    const reasonCount = new Map<string, number>();
    for (const row of reasons) {
      const reason = row.lostReason?.trim() || NO_REASON;
      reasonCount.set(reason, (reasonCount.get(reason) ?? 0) + row._count._all);
    }

    const overdueBy = new Map(overdue.map((row) => [row.assigneeId, row._count._all]));
    const person = (id: string | null, name: string) => {
      const rows = byOwner.filter((row) => row.ownerId === id);
      const count = (stages: readonly string[]) => rows.filter((row) => stages.includes(row.stage)).reduce((sum, row) => sum + row._count._all, 0);
      return { id, name, leads: rows.reduce((sum, row) => sum + row._count._all, 0), open: count(OPEN_STAGES), won: count(["WON"]), lost: count(["LOST"]), overdue: id ? (overdueBy.get(id) ?? 0) : 0 };
    };
    const known = new Set(people.map((item) => item.id));
    // People who left the company but still own leads in these days.
    const gone = [...new Set(byOwner.flatMap((row) => (row.ownerId && !known.has(row.ownerId) ? [row.ownerId] : [])))];
    const goneNames = gone.length ? await prisma.user.findMany({ where: { id: { in: gone } }, select: { id: true, fullName: true } }) : [];

    const trendCount = new Map(trend.map((row) => [row.bucket, Number(row.count)]));
    return {
      from: range.from,
      to: range.to,
      byMonth: range.byMonth,
      totals: { leads, open, won, lost, spam, converted, quotations, winRate: won + lost ? Math.round((won / (won + lost)) * 100) : null },
      byStage: LEAD_STAGES.map((stage) => ({ stage, count: stageCount.get(stage) ?? 0 })),
      bySource: LEAD_SOURCES.map((source) => ({ source, count: sourceCount.get(source) ?? 0, won: sourceWon.get(source) ?? 0 })),
      lostReasons: [...reasonCount.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, TOP_REASONS)
        .map(([reason, count]) => ({ reason, count })),
      people: [
        ...people.map((item) => person(item.id, item.fullName)),
        ...goneNames.map((item) => person(item.id, item.fullName)),
        person(null, "Not assigned"),
      ].filter((row) => row.leads > 0 || row.overdue > 0 || known.has(row.id ?? "")),
      trend: trendBuckets(range).map((bucket) => ({ bucket, count: trendCount.get(bucket) ?? 0 })),
    };
  },
};
