/**
 * Changing leads: adding one by hand, editing it, moving it through the stages, giving it to someone, logging
 * calls and meetings, replying by email and deleting. Every change is written to the lead's history with who did it.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { websiteEnquiryService } from "../../website-enquiries/website-enquiry.service.js";
import type { EnquiryReplyInput } from "../../website-enquiries/website-enquiry.types.js";
import type { ActivityInput, CrmActor, LeadInput, LeadUpdate, LeadView } from "../types/crm.types.js";
import { statusForStage } from "../utils/lead-stage.js";
import { assertCompanyTeam, assertCompanyWebsite, assertLeadPerson, assertManager, findLead } from "./crm-access.js";
import { LEAD_INCLUDE, leadView } from "./crm-lead-view.js";
import { notifyLeadGiven, notifyTeamGiven } from "./crm-notify.js";

const NUMBER_RETRIES = 5;

/** Plain words for the history, e.g. "Changed priority, tags". */
const FIELD_LABEL: Record<string, string> = {
  name: "name",
  email: "email",
  phone: "phone",
  company: "company",
  subject: "subject",
  source: "source",
  priority: "priority",
  tags: "tags",
};

const clean = (value: string | null | undefined, max: number) => {
  const text = value?.trim();
  return text ? text.slice(0, max) : null;
};

export function cleanTags(tags: string[] | undefined): string[] {
  const seen = new Map<string, string>();
  for (const tag of tags ?? []) {
    const text = tag.trim().replace(/\s+/g, " ").slice(0, 40);
    if (text && !seen.has(text.toLowerCase())) seen.set(text.toLowerCase(), text);
  }
  return [...seen.values()].slice(0, 20);
}

async function readLead(id: string): Promise<LeadView> {
  return leadView(await prisma.websiteEnquiry.findUniqueOrThrow({ where: { id }, include: LEAD_INCLUDE }));
}

const isNumberClash = (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";

export const crmLeadChangesService = {
  /** A lead from a call, WhatsApp, a walk-in…: numbered like website enquiries. Staff always own what they add. */
  async create(actor: CrmActor, input: LeadInput): Promise<LeadView> {
    await assertCompanyWebsite(actor.clientId, input.websiteId);
    const ownerId = actor.role === "STAFF" ? actor.userId : (input.ownerId ?? null);
    const ownerName = !ownerId ? null : ownerId === actor.userId ? actor.fullName : (await assertLeadPerson(actor.clientId, ownerId)).fullName;
    const team = actor.role !== "STAFF" && input.teamId ? await assertCompanyTeam(actor.clientId, input.teamId) : null;
    const now = new Date();
    const data = {
      websiteId: input.websiteId,
      clientId: actor.clientId,
      name: clean(input.name, 120) ?? "New lead",
      email: clean(input.email?.toLowerCase(), 255),
      phone: clean(input.phone, 50),
      company: clean(input.company, 160),
      subject: clean(input.subject, 200) ?? "Lead",
      message: input.message?.trim().slice(0, 10_000) ?? "",
      fields: [],
      source: input.source,
      origin: "MANUAL" as const,
      priority: input.priority ?? "MEDIUM",
      tags: cleanTags(input.tags),
      ownerId,
      teamId: team?.id ?? null,
      createdById: actor.userId,
      // Added by hand: nothing to email, and the person adding it has seen it.
      emailStatus: "SKIPPED" as const,
      readAt: now,
      activity: {
        create: [
          { kind: "CREATED" as const, body: `Added by hand (${input.source.toLowerCase().replace("_", " ")}).`, actorId: actor.userId },
          ...(ownerId ? [{ kind: "ASSIGNED" as const, body: `Given to ${ownerName}.`, meta: { from: null, to: ownerId }, actorId: actor.userId }] : []),
          ...(team ? [{ kind: "ASSIGNED" as const, body: `Given to team ${team.name}.`, meta: { team: team.id }, actorId: actor.userId }] : []),
        ],
      },
    };
    for (let attempt = 1; ; attempt += 1) {
      const { _max } = await prisma.websiteEnquiry.aggregate({ where: { websiteId: input.websiteId }, _max: { enquiryNumber: true } });
      try {
        const row = await prisma.websiteEnquiry.create({ data: { ...data, enquiryNumber: (_max.enquiryNumber ?? 0) + 1 }, include: LEAD_INCLUDE });
        logger.info({ clientId: actor.clientId, leadId: row.id, actorId: actor.userId }, "Lead added by hand");
        notifyLeadGiven(actor, ownerId, row);
        if (!ownerId) notifyTeamGiven(actor, team, row);
        return leadView(row);
      } catch (error) {
        if (!isNumberClash(error) || attempt >= NUMBER_RETRIES) throw error;
      }
    }
  },

  async update(actor: CrmActor, id: string, input: LeadUpdate): Promise<LeadView> {
    const existing = await findLead(actor, id);
    const data: Prisma.WebsiteEnquiryUpdateInput = {};
    const changed: string[] = [];
    const set = <K extends keyof LeadUpdate>(key: K, value: unknown, current: unknown) => {
      if (value === undefined) return;
      const same = Array.isArray(value) ? JSON.stringify(value) === JSON.stringify(current) : value === current;
      if (same) return;
      (data as Record<string, unknown>)[key] = value;
      changed.push(FIELD_LABEL[key] ?? key);
    };
    if (input.name !== undefined) set("name", clean(input.name, 120) ?? existing.name, existing.name);
    if (input.email !== undefined) set("email", clean(input.email?.toLowerCase(), 255), existing.email);
    if (input.phone !== undefined) set("phone", clean(input.phone, 50), existing.phone);
    if (input.company !== undefined) set("company", clean(input.company, 160), existing.company);
    if (input.subject !== undefined) set("subject", clean(input.subject, 200) ?? existing.subject, existing.subject);
    set("source", input.source, existing.source);
    set("priority", input.priority, existing.priority);
    if (input.tags !== undefined) set("tags", cleanTags(input.tags), existing.tags);

    const activity: Prisma.WebsiteEnquiryActivityCreateWithoutEnquiryInput[] = [];
    if (changed.length) activity.push({ kind: "UPDATED", body: `Changed ${changed.join(", ")}.`, actor: { connect: { id: actor.userId } } });

    const stage = input.stage;
    if (stage && stage !== existing.stage) {
      const reason = stage === "LOST" ? clean(input.lostReason, 300) : null;
      Object.assign(data, { stage, status: statusForStage(stage), stageChangedAt: new Date(), lostReason: reason, readAt: existing.readAt ?? new Date() });
      activity.push({
        kind: "STAGE_CHANGED",
        body: reason ? `Reason: ${reason}` : null,
        meta: { from: existing.stage, to: stage },
        actor: { connect: { id: actor.userId } },
      });
    } else if (input.lostReason !== undefined && existing.stage === "LOST") {
      const reason = clean(input.lostReason, 300);
      if (reason !== existing.lostReason) {
        data.lostReason = reason;
        activity.push({ kind: "UPDATED", body: reason ? `Lost reason: ${reason}` : "Lost reason removed.", actor: { connect: { id: actor.userId } } });
      }
    }
    if (input.read !== undefined) data.readAt = input.read ? (existing.readAt ?? new Date()) : null;

    if (Object.keys(data).length === 0) return readLead(id);
    if (activity.length) data.activity = { create: activity };
    // Marking read or unread alone isn't a change to the lead.
    if (!activity.length) data.updatedAt = existing.updatedAt;
    await prisma.websiteEnquiry.update({ where: { id }, data });
    return readLead(id);
  },

  /** Managers give a lead to someone, or take it back (null). */
  async assign(actor: CrmActor, id: string, ownerId: string | null): Promise<LeadView> {
    assertManager(actor, "assign leads");
    const existing = await findLead(actor, id);
    if (existing.ownerId === ownerId) return readLead(id);
    const person = ownerId ? await assertLeadPerson(actor.clientId, ownerId) : null;
    const from = existing.ownerId ? await prisma.user.findUnique({ where: { id: existing.ownerId }, select: { fullName: true } }) : null;
    // Open follow-ups the old owner had on this lead go with it to the new owner.
    if (existing.ownerId && ownerId) {
      await prisma.leadFollowUp.updateMany({ where: { enquiryId: id, doneAt: null, assigneeId: existing.ownerId }, data: { assigneeId: ownerId } });
    }
    await prisma.websiteEnquiry.update({
      where: { id },
      data: {
        ownerId,
        activity: {
          create: {
            kind: "ASSIGNED",
            body: person ? `Given to ${person.fullName}${from ? ` (was ${from.fullName})` : ""}.` : `Not assigned any more${from ? ` (was ${from.fullName})` : ""}.`,
            meta: { from: existing.ownerId, to: ownerId },
            actorId: actor.userId,
          },
        },
      },
    });
    notifyLeadGiven(actor, ownerId, existing);
    return readLead(id);
  },

  /** Managers give a lead to a sales team, or take it off the team (null). Its members hear about it. */
  async setTeam(actor: CrmActor, id: string, teamId: string | null): Promise<LeadView> {
    assertManager(actor, "give leads to teams");
    const existing = await findLead(actor, id);
    if (existing.teamId === teamId) return readLead(id);
    const team = teamId ? await assertCompanyTeam(actor.clientId, teamId) : null;
    const from = existing.teamId ? await prisma.crmTeam.findUnique({ where: { id: existing.teamId }, select: { name: true } }) : null;
    await prisma.websiteEnquiry.update({
      where: { id },
      data: {
        teamId,
        activity: {
          create: {
            kind: "ASSIGNED",
            body: team ? `Given to team ${team.name}${from ? ` (was ${from.name})` : ""}.` : `Taken off team ${from?.name ?? ""}.`.replace(" .", "."),
            meta: { fromTeam: existing.teamId, toTeam: teamId },
            actorId: actor.userId,
          },
        },
      },
    });
    notifyTeamGiven(actor, team, existing);
    return readLead(id);
  },

  /** Someone in the lead's team makes it theirs. Managers can take any lead. */
  async take(actor: CrmActor, id: string): Promise<LeadView> {
    const existing = await findLead(actor, id);
    if (existing.ownerId === actor.userId) return readLead(id);
    const inTeam = existing.teamId !== null && actor.teamIds.includes(existing.teamId);
    if (actor.role === "STAFF" && (!inTeam || existing.ownerId)) {
      throw new AppError(403, "You can take a lead given to your team that nobody has taken yet.", "CRM_TAKE_NOT_ALLOWED");
    }
    const from = existing.ownerId ? await prisma.user.findUnique({ where: { id: existing.ownerId }, select: { fullName: true } }) : null;
    if (existing.ownerId) {
      await prisma.leadFollowUp.updateMany({ where: { enquiryId: id, doneAt: null, assigneeId: existing.ownerId }, data: { assigneeId: actor.userId } });
    }
    // Only a lead nobody owns can be taken by staff, so two people taking it at once can't both win.
    const { count } = await prisma.websiteEnquiry.updateMany({ where: { id, ownerId: existing.ownerId }, data: { ownerId: actor.userId, updatedAt: new Date() } });
    if (!count) throw new AppError(409, "Someone else just took this lead.", "CRM_TAKEN");
    await prisma.websiteEnquiryActivity.create({
      data: {
        enquiryId: id,
        kind: "ASSIGNED",
        body: `Taken by ${actor.fullName}${from ? ` (was ${from.fullName})` : ""}.`,
        meta: { from: existing.ownerId, to: actor.userId },
        actorId: actor.userId,
      },
    });
    return readLead(id);
  },

  /** A call, meeting, email, WhatsApp message or note. Contacting a New lead moves it to Contacted. */
  async log(actor: CrmActor, id: string, input: ActivityInput): Promise<LeadView> {
    const existing = await findLead(actor, id);
    const contacting = input.kind !== "NOTE" && existing.stage === "NEW";
    await prisma.websiteEnquiry.update({
      where: { id },
      data: {
        readAt: existing.readAt ?? new Date(),
        ...(contacting ? { stage: "CONTACTED", status: statusForStage("CONTACTED"), stageChangedAt: new Date() } : {}),
        activity: {
          create: [
            { kind: input.kind, body: input.body.trim().slice(0, 5000), actorId: actor.userId },
            ...(contacting ? [{ kind: "STAGE_CHANGED" as const, meta: { from: "NEW", to: "CONTACTED" }, actorId: actor.userId }] : []),
          ],
        },
      },
    });
    return readLead(id);
  },

  /** Emails the lead (same as the Enquiries page's reply). */
  async reply(actor: CrmActor, id: string, input: EnquiryReplyInput): Promise<LeadView> {
    const existing = await findLead(actor, id);
    await websiteEnquiryService.reply(existing.websiteId, id, input, actor.userId);
    return readLead(id);
  },

  async remove(actor: CrmActor, id: string): Promise<void> {
    assertManager(actor, "delete leads");
    const existing = await findLead(actor, id);
    await websiteEnquiryService.remove(existing.websiteId, id);
    logger.info({ clientId: actor.clientId, leadId: id, actorId: actor.userId }, "Lead deleted");
  },

  /** A visitor's uploaded file, for download. */
  async file(actor: CrmActor, id: string, fileId: string) {
    await findLead(actor, id);
    const file = await prisma.websiteEnquiryAttachment.findFirst({ where: { id: fileId, enquiryId: id } });
    if (!file) throw new AppError(404, "File not found.", "FILE_NOT_FOUND");
    return file;
  },
};
