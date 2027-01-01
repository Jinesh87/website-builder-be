/**
 * Reading leads: the Leads page list with its filters and stage counts, one lead with its history and files, and
 * what the page needs once (people, websites, tags in use).
 */
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { enquiryFiles } from "../../website-enquiries/enquiry-attachments.js";
import { leadQuotations } from "./crm-lead-quotations.js";
import type { CrmActor, CrmMeta, LeadBoard, LeadDetail, LeadListQuery, LeadListResult, LeadStage } from "../types/crm.types.js";
import { indiaDay, indiaTodayRange } from "../utils/india-day.js";
import { LEAD_STAGES, OPEN_STAGES } from "../utils/lead-stage.js";
import { LEAD_NOT_FOUND, leadPeople, visibleLeads } from "./crm-access.js";
import { listTeams } from "./crm-teams.service.js";
import { crmFollowUpsService } from "./crm-follow-ups.service.js";
import { ACTIVITY_INCLUDE, LEAD_INCLUDE, leadActivityView, leadView } from "./crm-lead-view.js";

const MAX_TAGS_LISTED = 200;
/** Cards shown per Kanban column; the column header still shows the full count. */
const BOARD_PER_STAGE = 30;
const BOARD_STAGES: LeadStage[] = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "NEGOTIATION", "ON_HOLD", "WON", "LOST"];

function followUpWhere(followUp: LeadListQuery["followUp"]): Prisma.WebsiteEnquiryWhereInput {
  if (!followUp) return {};
  const now = new Date();
  if (followUp === "OVERDUE") return { followUps: { some: { doneAt: null, dueAt: { lt: now } } } };
  if (followUp === "TODAY") {
    const { start, end } = indiaTodayRange(now);
    return { followUps: { some: { doneAt: null, dueAt: { gte: start, lt: end } } } };
  }
  return { stage: { in: OPEN_STAGES }, followUps: { none: { doneAt: null } } };
}


function searchWhere(search: string): Prisma.WebsiteEnquiryWhereInput {
  const number = search.match(/^ENQ-?(\d+)$/i) ?? search.match(/^(\d+)$/);
  const parsed = number ? Number.parseInt(number[1], 10) : NaN;
  return {
    OR: [
      ...(Number.isSafeInteger(parsed) && parsed > 0 && parsed <= 2_147_483_647 ? [{ enquiryNumber: parsed }] : []),
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { phone: { contains: search.replace(/\s+/g, "") } },
      { phone: { contains: search } },
      { company: { contains: search, mode: "insensitive" } },
      { subject: { contains: search, mode: "insensitive" } },
      { message: { contains: search, mode: "insensitive" } },
    ],
  };
}

function stageWhere(stage: LeadListQuery["stage"]): Prisma.WebsiteEnquiryWhereInput {
  if (!stage || stage === "ALL") return { stage: { not: "SPAM" } };
  if (stage === "OPEN") return { stage: { notIn: ["WON", "LOST", "SPAM"] } };
  return { stage };
}

/** Every filter except the stage, so the stage tabs can count what the other filters leave. */
function filterWhere(actor: CrmActor, query: LeadListQuery): Prisma.WebsiteEnquiryWhereInput {
  const search = query.search?.trim();
  const owner = query.owner === "me" ? actor.userId : query.owner === "none" ? null : query.owner;
  return {
    AND: [
      visibleLeads(actor),
      query.websiteId ? { websiteId: query.websiteId } : {},
      query.source ? { source: query.source } : {},
      query.origin ? { origin: query.origin } : {},
      query.priority ? { priority: query.priority } : {},
      query.tag ? { tags: { has: query.tag } } : {},
      followUpWhere(query.followUp),
      query.owner !== undefined && query.owner !== "" ? { ownerId: owner } : {},
      query.team ? { teamId: query.team === "none" ? null : query.team } : {},
      query.from ? { createdAt: { gte: indiaDay(query.from) } } : {},
      query.to ? { createdAt: { lt: indiaDay(query.to, 1) } } : {},
      search ? searchWhere(search) : {},
    ],
  };
}

function orderOf(sort: LeadListQuery["sort"]): Prisma.WebsiteEnquiryOrderByWithRelationInput[] {
  switch (sort) {
    case "oldest":
      return [{ createdAt: "asc" }];
    case "updated":
      return [{ updatedAt: "desc" }];
    // HIGH, MEDIUM, LOW is the enum's order.
    case "priority":
      return [{ priority: "asc" }, { createdAt: "desc" }];
    case "name":
      return [{ name: "asc" }, { createdAt: "desc" }];
    default:
      return [{ createdAt: "desc" }];
  }
}

export const crmLeadsService = {
  async meta(actor: CrmActor): Promise<CrmMeta> {
    const [people, websites, tagRows, teams] = await Promise.all([
      leadPeople(actor.clientId),
      prisma.website.findMany({ where: { clientId: actor.clientId }, select: { id: true, name: true }, orderBy: { createdAt: "asc" } }),
      prisma.$queryRaw<{ tag: string }[]>`
        SELECT DISTINCT unnest("tags") AS tag FROM "website_enquiries" WHERE "clientId" = ${actor.clientId}::uuid ORDER BY tag LIMIT ${MAX_TAGS_LISTED}`,
      listTeams(actor.clientId),
    ]);
    return {
      role: actor.role,
      me: { id: actor.userId, fullName: actor.fullName },
      people,
      websites,
      tags: tagRows.map((row) => row.tag),
      teams,
    };
  },

  async list(actor: CrmActor, query: LeadListQuery): Promise<LeadListResult> {
    const base = filterWhere(actor, query);
    const where: Prisma.WebsiteEnquiryWhereInput = { AND: [base, stageWhere(query.stage)] };
    const now = new Date();
    const today = indiaTodayRange(now);
    const openFollowUps = { clientId: actor.clientId, enquiry: visibleLeads(actor), doneAt: null };
    const [total, rows, grouped, overdue, dueToday] = await Promise.all([
      prisma.websiteEnquiry.count({ where }),
      prisma.websiteEnquiry.findMany({
        where,
        include: LEAD_INCLUDE,
        orderBy: orderOf(query.sort),
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      prisma.websiteEnquiry.groupBy({ by: ["stage"], where: base, _count: { _all: true } }),
      prisma.leadFollowUp.count({ where: { ...openFollowUps, dueAt: { lt: now } } }),
      prisma.leadFollowUp.count({ where: { ...openFollowUps, dueAt: { gte: today.start, lt: today.end } } }),
    ]);
    const counts = Object.fromEntries([...LEAD_STAGES, "ALL"].map((stage) => [stage, 0])) as Record<LeadStage | "ALL", number>;
    for (const group of grouped) {
      counts[group.stage] = group._count._all;
      if (group.stage !== "SPAM") counts.ALL += group._count._all;
    }
    return { items: rows.map(leadView), total, page: query.page, pageSize: query.pageSize, counts, followUps: { overdue, today: dueToday } };
  },

  /** Kanban: each stage's newest-changed leads (Spam left out), with the same filters as the list. */
  async board(actor: CrmActor, query: LeadListQuery): Promise<LeadBoard> {
    const base = filterWhere(actor, query);
    const [grouped, ...columns] = await Promise.all([
      prisma.websiteEnquiry.groupBy({ by: ["stage"], where: base, _count: { _all: true } }),
      ...BOARD_STAGES.map((stage) =>
        prisma.websiteEnquiry.findMany({
          where: { AND: [base, { stage }] },
          include: LEAD_INCLUDE,
          orderBy: [...orderOf(query.sort)],
          take: BOARD_PER_STAGE,
        }),
      ),
    ]);
    const totals = new Map(grouped.map((group) => [group.stage, group._count._all]));
    return { columns: BOARD_STAGES.map((stage, index) => ({ stage, total: totals.get(stage) ?? 0, items: columns[index].map(leadView) })) };
  },

  /** Opening a lead marks it read. */
  async detail(actor: CrmActor, id: string): Promise<LeadDetail> {
    const row = await prisma.websiteEnquiry.findFirst({
      where: { AND: [{ id }, visibleLeads(actor)] },
      include: { ...LEAD_INCLUDE, activity: { include: ACTIVITY_INCLUDE, orderBy: { createdAt: "desc" } } },
    });
    if (!row) throw LEAD_NOT_FOUND();
    if (!row.readAt) await prisma.websiteEnquiry.update({ where: { id }, data: { readAt: new Date(), updatedAt: row.updatedAt } });
    const { activity, ...lead } = row;
    const [files, followUps, quotations] = await Promise.all([enquiryFiles(id), crmFollowUpsService.forLead(id), leadQuotations(id)]);
    return {
      lead: { ...leadView(lead), read: true },
      activity: activity.map(leadActivityView),
      files: files.map(({ createdAt, uploadedBy, ...file }) => ({ ...file, addedAt: createdAt.toISOString(), addedBy: uploadedBy })),
      followUps,
      quotations,
    };
  },
};
