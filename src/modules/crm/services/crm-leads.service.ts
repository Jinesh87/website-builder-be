/**
 * Reading leads: the Leads page list with its filters and stage counts, one lead with its history and files, and
 * what the page needs once (people, websites, tags in use).
 */
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { enquiryFiles } from "../../website-enquiries/enquiry-attachments.js";
import type { CrmActor, CrmMeta, LeadDetail, LeadListQuery, LeadListResult, LeadStage } from "../types/crm.types.js";
import { LEAD_STAGES } from "../utils/lead-stage.js";
import { LEAD_NOT_FOUND, leadPeople, visibleLeads } from "./crm-access.js";
import { ACTIVITY_INCLUDE, LEAD_INCLUDE, leadActivityView, leadView } from "./crm-lead-view.js";

const MAX_TAGS_LISTED = 200;

/** Start of a day in India, as dates are picked there. */
const indiaDay = (day: string, plusDays = 0) => new Date(new Date(`${day}T00:00:00+05:30`).getTime() + plusDays * 86_400_000);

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
      query.owner !== undefined && query.owner !== "" ? { ownerId: owner } : {},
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
    const [people, websites, tagRows] = await Promise.all([
      leadPeople(actor.clientId),
      prisma.website.findMany({ where: { clientId: actor.clientId }, select: { id: true, name: true }, orderBy: { createdAt: "asc" } }),
      prisma.$queryRaw<{ tag: string }[]>`
        SELECT DISTINCT unnest("tags") AS tag FROM "website_enquiries" WHERE "clientId" = ${actor.clientId}::uuid ORDER BY tag LIMIT ${MAX_TAGS_LISTED}`,
    ]);
    return {
      role: actor.role,
      me: { id: actor.userId, fullName: actor.fullName },
      people,
      websites,
      tags: tagRows.map((row) => row.tag),
    };
  },

  async list(actor: CrmActor, query: LeadListQuery): Promise<LeadListResult> {
    const base = filterWhere(actor, query);
    const where: Prisma.WebsiteEnquiryWhereInput = { AND: [base, stageWhere(query.stage)] };
    const [total, rows, grouped] = await Promise.all([
      prisma.websiteEnquiry.count({ where }),
      prisma.websiteEnquiry.findMany({
        where,
        include: LEAD_INCLUDE,
        orderBy: orderOf(query.sort),
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      prisma.websiteEnquiry.groupBy({ by: ["stage"], where: base, _count: { _all: true } }),
    ]);
    const counts = Object.fromEntries([...LEAD_STAGES, "ALL"].map((stage) => [stage, 0])) as Record<LeadStage | "ALL", number>;
    for (const group of grouped) {
      counts[group.stage] = group._count._all;
      if (group.stage !== "SPAM") counts.ALL += group._count._all;
    }
    return { items: rows.map(leadView), total, page: query.page, pageSize: query.pageSize, counts };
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
    return { lead: { ...leadView(lead), read: true }, activity: activity.map(leadActivityView), files: await enquiryFiles(id) };
  },
};
