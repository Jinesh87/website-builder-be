/**
 * Follow-ups: the next step planned on a lead ("call back Monday 10am"). Each has a due time and the person who
 * should do it. Open ones past their time are overdue. Adding, finishing and removing one goes in the lead's history.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { CrmActor, FollowUpInput, FollowUpRangeQuery, FollowUpUpdate, FollowUpView, FollowUpWithLead } from "../types/crm.types.js";
import { indiaDay, indiaTodayRange } from "../utils/india-day.js";
import { assertLeadPerson, canManage, findLead, visibleLeads } from "./crm-access.js";
import { notifyFollowUpGiven } from "./crm-notify.js";
import { FOLLOW_UP_INCLUDE, FOLLOW_UP_WITH_LEAD_INCLUDE, followUpView, followUpWithLeadView } from "./crm-follow-up-view.js";

const FOLLOW_UP_NOT_FOUND = () => new AppError(404, "Follow-up not found", "FOLLOW_UP_NOT_FOUND");
/** The calendar asks for one month at a time; this is a safe ceiling. */
const MAX_IN_RANGE = 1000;
const MAX_RANGE_DAYS = 62;

const when = (date: Date) =>
  date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

/** Staff plan follow-ups for themselves; managers may give one to anyone with lead access. */
async function assigneeFor(actor: CrmActor, requested: string | null | undefined, leadOwnerId: string | null): Promise<string> {
  if (!canManage(actor)) return actor.userId;
  const id = requested ?? leadOwnerId ?? actor.userId;
  if (id !== actor.userId) await assertLeadPerson(actor.clientId, id);
  return id;
}

async function findFollowUp(actor: CrmActor, id: string) {
  const row = await prisma.leadFollowUp.findFirst({ where: { id, clientId: actor.clientId, enquiry: visibleLeads(actor) } });
  if (!row) throw FOLLOW_UP_NOT_FOUND();
  return row;
}

async function readFollowUp(id: string): Promise<FollowUpView> {
  return followUpView(await prisma.leadFollowUp.findUniqueOrThrow({ where: { id }, include: FOLLOW_UP_INCLUDE }));
}

export const crmFollowUpsService = {
  /** Open ones first (soonest first), then the last finished ones. */
  async forLead(leadId: string): Promise<FollowUpView[]> {
    const [open, done] = await Promise.all([
      prisma.leadFollowUp.findMany({ where: { enquiryId: leadId, doneAt: null }, include: FOLLOW_UP_INCLUDE, orderBy: { dueAt: "asc" } }),
      prisma.leadFollowUp.findMany({ where: { enquiryId: leadId, doneAt: { not: null } }, include: FOLLOW_UP_INCLUDE, orderBy: { doneAt: "desc" }, take: 10 }),
    ]);
    const now = new Date();
    return [...open, ...done].map((row) => followUpView(row, now));
  },

  async add(actor: CrmActor, leadId: string, input: FollowUpInput): Promise<FollowUpView> {
    const lead = await findLead(actor, leadId);
    const assigneeId = await assigneeFor(actor, input.assigneeId, lead.ownerId);
    const dueAt = new Date(input.dueAt);
    const note = input.note.trim().slice(0, 500);
    const row = await prisma.$transaction(async (tx) => {
      const created = await tx.leadFollowUp.create({
        data: { clientId: actor.clientId, enquiryId: leadId, dueAt, note, assigneeId, createdById: actor.userId },
      });
      await tx.websiteEnquiryActivity.create({
        data: { enquiryId: leadId, kind: "FOLLOW_UP_SET", body: `${when(dueAt)}: ${note}`, meta: { followUpId: created.id, assigneeId }, actorId: actor.userId },
      });
      await tx.websiteEnquiry.update({ where: { id: leadId }, data: { readAt: lead.readAt ?? new Date() } });
      return created;
    });
    notifyFollowUpGiven(actor, assigneeId, lead, note, when(dueAt));
    return readFollowUp(row.id);
  },

  /** Move it, change the note or person, or mark it done (with what came of it). */
  async update(actor: CrmActor, id: string, input: FollowUpUpdate): Promise<FollowUpView> {
    const existing = await findFollowUp(actor, id);
    const lead = await findLead(actor, existing.enquiryId);
    const data: Prisma.LeadFollowUpUncheckedUpdateInput = {};
    const history: string[] = [];
    if (input.dueAt !== undefined) {
      const dueAt = new Date(input.dueAt);
      if (dueAt.getTime() !== existing.dueAt.getTime()) {
        data.dueAt = dueAt;
        // A new time gets its own "due" alert.
        data.remindedAt = null;
        history.push(`Moved to ${when(dueAt)}`);
      }
    }
    if (input.note !== undefined && input.note.trim() !== existing.note) data.note = input.note.trim().slice(0, 500);
    if (input.assigneeId !== undefined && input.assigneeId !== existing.assigneeId) {
      data.assigneeId = await assigneeFor(actor, input.assigneeId, lead.ownerId);
    }
    if (input.outcome !== undefined) data.outcome = input.outcome?.trim().slice(0, 1000) || null;
    const finishing = input.done === true && !existing.doneAt;
    const reopening = input.done === false && existing.doneAt;
    if (finishing) data.doneAt = new Date();
    if (reopening) Object.assign(data, { doneAt: null, remindedAt: null });

    if (Object.keys(data).length === 0) return readFollowUp(id);
    await prisma.$transaction(async (tx) => {
      await tx.leadFollowUp.update({ where: { id }, data });
      const note = (data.note as string | undefined) ?? existing.note;
      if (finishing) {
        const outcome = (data.outcome as string | null | undefined) ?? existing.outcome;
        await tx.websiteEnquiryActivity.create({
          data: { enquiryId: existing.enquiryId, kind: "FOLLOW_UP_DONE", body: outcome ? `${note} → ${outcome}` : note, meta: { followUpId: id }, actorId: actor.userId },
        });
      } else if (history.length || reopening) {
        await tx.websiteEnquiryActivity.create({
          data: {
            enquiryId: existing.enquiryId,
            kind: "FOLLOW_UP_SET",
            body: `${reopening ? "Opened again. " : ""}${history.join(". ")}${history.length ? ": " : ""}${note}`,
            meta: { followUpId: id },
            actorId: actor.userId,
          },
        });
      }
    });
    if (typeof data.assigneeId === "string") {
      notifyFollowUpGiven(actor, data.assigneeId, lead, (data.note as string | undefined) ?? existing.note, when((data.dueAt as Date | undefined) ?? existing.dueAt));
    }
    return readFollowUp(id);
  },

  async remove(actor: CrmActor, id: string): Promise<void> {
    const existing = await findFollowUp(actor, id);
    await prisma.$transaction([
      prisma.leadFollowUp.delete({ where: { id } }),
      prisma.websiteEnquiryActivity.create({
        data: { enquiryId: existing.enquiryId, kind: "FOLLOW_UP_REMOVED", body: `${when(existing.dueAt)}: ${existing.note}`, meta: { followUpId: id }, actorId: actor.userId },
      }),
    ]);
  },

  /** Calendar: follow-ups due between two India days (inclusive), on leads this person may see. */
  async inRange(actor: CrmActor, query: FollowUpRangeQuery): Promise<FollowUpWithLead[]> {
    const start = indiaDay(query.from);
    const end = indiaDay(query.to, 1);
    if (end <= start || end.getTime() - start.getTime() > MAX_RANGE_DAYS * 86_400_000) {
      throw new AppError(400, "Pick a range of at most two months.", "FOLLOW_UP_RANGE");
    }
    const assignee = query.assignee === "me" ? actor.userId : query.assignee;
    const rows = await prisma.leadFollowUp.findMany({
      where: {
        clientId: actor.clientId,
        enquiry: visibleLeads(actor),
        dueAt: { gte: start, lt: end },
        ...(assignee ? { assigneeId: assignee } : {}),
      },
      include: FOLLOW_UP_WITH_LEAD_INCLUDE,
      orderBy: { dueAt: "asc" },
      take: MAX_IN_RANGE,
    });
    const now = new Date();
    return rows.map((row) => followUpWithLeadView(row, now));
  },

  /** Every open follow-up that is overdue or due today, soonest first: the "to do" list. */
  async dueNow(actor: CrmActor, assignee?: string): Promise<FollowUpWithLead[]> {
    const { end } = indiaTodayRange();
    const who = assignee === "me" ? actor.userId : assignee;
    const rows = await prisma.leadFollowUp.findMany({
      where: { clientId: actor.clientId, enquiry: visibleLeads(actor), doneAt: null, dueAt: { lt: end }, ...(who ? { assigneeId: who } : {}) },
      include: FOLLOW_UP_WITH_LEAD_INCLUDE,
      orderBy: { dueAt: "asc" },
      take: MAX_IN_RANGE,
    });
    const now = new Date();
    return rows.map((row) => followUpWithLeadView(row, now));
  },
};
