import type { Prisma } from "../../../generated/prisma/client.js";
import { formatEnquiryReferenceId } from "../../contact/enquiry.service.js";
import type { LeadActivityView, LeadView } from "../types/crm.types.js";

export const LEAD_INCLUDE = {
  website: { select: { name: true } },
  owner: { select: { id: true, fullName: true } },
  createdBy: { select: { id: true, fullName: true } },
} as const satisfies Prisma.WebsiteEnquiryInclude;

export const ACTIVITY_INCLUDE = { actor: { select: { fullName: true } } } as const satisfies Prisma.WebsiteEnquiryActivityInclude;

type LeadRow = Prisma.WebsiteEnquiryGetPayload<{ include: typeof LEAD_INCLUDE }>;
type ActivityRow = Prisma.WebsiteEnquiryActivityGetPayload<{ include: typeof ACTIVITY_INCLUDE }>;

function fieldsOf(value: Prisma.JsonValue): { label: string; value: string }[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    const field = item as { label?: unknown; value?: unknown } | null;
    return field && typeof field.label === "string" && typeof field.value === "string" ? [{ label: field.label, value: field.value }] : [];
  });
}

export function leadView(row: LeadRow): LeadView {
  return {
    id: row.id,
    websiteId: row.websiteId,
    websiteName: row.website.name,
    referenceId: formatEnquiryReferenceId(row.enquiryNumber),
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    subject: row.subject,
    message: row.message,
    fields: fieldsOf(row.fields),
    stage: row.stage,
    source: row.source,
    origin: row.origin,
    priority: row.priority,
    tags: row.tags,
    owner: row.owner,
    createdBy: row.createdBy,
    lostReason: row.lostReason,
    read: row.readAt !== null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    stageChangedAt: row.stageChangedAt?.toISOString() ?? null,
  };
}

export function leadActivityView(row: ActivityRow): LeadActivityView {
  return {
    id: row.id,
    kind: row.kind,
    body: row.body,
    meta: row.meta && typeof row.meta === "object" && !Array.isArray(row.meta) ? (row.meta as Record<string, unknown>) : null,
    actorName: row.actor?.fullName ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}
