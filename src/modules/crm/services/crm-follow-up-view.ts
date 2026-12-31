import type { Prisma } from "../../../generated/prisma/client.js";
import { formatEnquiryReferenceId } from "../../contact/enquiry.service.js";
import type { FollowUpView, FollowUpWithLead } from "../types/crm.types.js";

export const FOLLOW_UP_INCLUDE = {
  assignee: { select: { id: true, fullName: true } },
  createdBy: { select: { id: true, fullName: true } },
} as const satisfies Prisma.LeadFollowUpInclude;

export const FOLLOW_UP_WITH_LEAD_INCLUDE = {
  ...FOLLOW_UP_INCLUDE,
  enquiry: { select: { id: true, enquiryNumber: true, name: true, company: true, stage: true, phone: true } },
} as const satisfies Prisma.LeadFollowUpInclude;

type FollowUpRow = Prisma.LeadFollowUpGetPayload<{ include: typeof FOLLOW_UP_INCLUDE }>;
type FollowUpLeadRow = Prisma.LeadFollowUpGetPayload<{ include: typeof FOLLOW_UP_WITH_LEAD_INCLUDE }>;

export function followUpView(row: FollowUpRow, now = new Date()): FollowUpView {
  return {
    id: row.id,
    leadId: row.enquiryId,
    dueAt: row.dueAt.toISOString(),
    note: row.note,
    assignee: row.assignee,
    createdBy: row.createdBy,
    doneAt: row.doneAt?.toISOString() ?? null,
    outcome: row.outcome,
    overdue: !row.doneAt && row.dueAt < now,
  };
}

export function followUpWithLeadView(row: FollowUpLeadRow, now = new Date()): FollowUpWithLead {
  const { enquiry } = row;
  return {
    ...followUpView(row, now),
    lead: {
      id: enquiry.id,
      referenceId: formatEnquiryReferenceId(enquiry.enquiryNumber),
      name: enquiry.name,
      company: enquiry.company,
      stage: enquiry.stage,
      phone: enquiry.phone,
    },
  };
}
