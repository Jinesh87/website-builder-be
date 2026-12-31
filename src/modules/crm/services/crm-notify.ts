/**
 * Bell alerts for one person: a lead or a follow-up someone else gave them. Never fails the change that caused it.
 * Nobody is told about something they did themselves.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { notificationService } from "../../notifications/services/notification.service.js";
import type { CrmActor } from "../types/crm.types.js";

/** Opens the lead on the Leads page. */
export const leadLink = (leadId: string) => `/leads?lead=${leadId}`;

type LeadInfo = { id: string; name: string; subject?: string | null };

function send(clientId: string, userId: string, input: { kind: string; title: string; body: string; link: string }): void {
  void notificationService.notifyUser(clientId, userId, input).catch((error: unknown) => logger.warn({ err: error, kind: input.kind }, "CRM alert not saved"));
}

export function notifyLeadGiven(actor: CrmActor, toUserId: string | null, lead: LeadInfo): void {
  if (!toUserId || toUserId === actor.userId) return;
  send(actor.clientId, toUserId, {
    kind: "crm_lead_assigned",
    title: `New lead for you: ${lead.name}`,
    body: `${actor.fullName} gave you this lead${lead.subject ? ` (${lead.subject})` : ""}.`,
    link: leadLink(lead.id),
  });
}

export function notifyFollowUpGiven(actor: CrmActor, toUserId: string | null, lead: LeadInfo, note: string, when: string): void {
  if (!toUserId || toUserId === actor.userId) return;
  send(actor.clientId, toUserId, {
    kind: "crm_follow_up_assigned",
    title: `Follow-up for you: ${lead.name}`,
    body: `${actor.fullName} asked you to: ${note} (${when}).`,
    link: leadLink(lead.id),
  });
}

/** Everyone in the team (but the person who gave it) hears about a lead given to their team. */
export function notifyTeamGiven(actor: CrmActor, team: { id: string; name: string } | null, lead: LeadInfo): void {
  if (!team) return;
  void prisma.crmTeamMember
    .findMany({ where: { teamId: team.id, userId: { not: actor.userId } }, select: { userId: true } })
    .then((members) => {
      for (const member of members) {
        send(actor.clientId, member.userId, {
          kind: "crm_lead_team",
          title: `New lead for ${team.name}: ${lead.name}`,
          body: `${actor.fullName} gave this lead to your team. Open it and take it if it's yours.`,
          link: leadLink(lead.id),
        });
      }
    })
    .catch((error: unknown) => logger.warn({ err: error }, "CRM team alert not saved"));
}
