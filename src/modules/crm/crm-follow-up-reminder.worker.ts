/**
 * Every 5 minutes: tells the person a follow-up is for when its time comes (bell), once per follow-up.
 * Moving it to a new time or opening it again lets it remind again. The Redis lock keeps two API instances from
 * sending twice.
 */
import { UserRole } from "../../common/constants/roles.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { redis } from "../../config/redis.js";
import { moduleActive, moduleStateSelect } from "../client-modules/utils/module-state.js";
import { notificationService } from "../notifications/services/notification.service.js";
import { CRM_MODULE } from "./services/crm-access.js";
import { leadLink } from "./services/crm-notify.js";

const INTERVAL_MS = 5 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 60 * 1000;
const LOCK_KEY = "crm-follow-up-reminders:lock";
const LOCK_TTL_MS = 4 * 60 * 1000;
const BATCH = 500;

/** Reminds every follow-up that has come due; returns how many. */
export async function sendFollowUpReminders(now = new Date()): Promise<number> {
  const due = await prisma.leadFollowUp.findMany({
    where: { doneAt: null, remindedAt: null, dueAt: { lte: now } },
    orderBy: { dueAt: "asc" },
    take: BATCH,
    include: {
      enquiry: { select: { id: true, name: true, stage: true, ownerId: true, teamId: true, website: { select: { client: { select: moduleStateSelect } } } } },
      assignee: { select: { role: true, staffMember: { select: { crmAccess: true } }, crmTeams: { select: { teamId: true } } } },
    },
  });
  if (!due.length) return 0;
  // Mark first, so a failure never sends the same reminder twice.
  await prisma.leadFollowUp.updateMany({ where: { id: { in: due.map((item) => item.id) } }, data: { remindedAt: now } });
  let sent = 0;
  for (const item of due) {
    const { enquiry } = item;
    // Not while the app is off, and not for leads that are already closed.
    if (!moduleActive(enquiry.website.client, CRM_MODULE) || ["WON", "LOST", "SPAM"].includes(enquiry.stage)) continue;
    const input = { kind: "crm_follow_up_due", title: `Follow-up due: ${enquiry.name}`, body: item.note, link: leadLink(enquiry.id) };
    // Staff only see leads they own: if this one isn't theirs (any more), the owner's bell gets it instead.
    const staff = item.assignee?.role === UserRole.STAFF;
    const inTeam = enquiry.teamId !== null && item.assignee?.crmTeams.some((member) => member.teamId === enquiry.teamId);
    const canOpen = item.assignee && (!staff || item.assignee.staffMember?.crmAccess === "MANAGER" || enquiry.ownerId === item.assigneeId || inTeam);
    const saved = canOpen && item.assigneeId ? notificationService.notifyUser(item.clientId, item.assigneeId, input) : notificationService.notifyClient(item.clientId, input);
    await saved.then(
      () => (sent += 1),
      (error: unknown) => logger.warn({ err: error, followUpId: item.id }, "Follow-up reminder not saved"),
    );
  }
  return sent;
}

class FollowUpReminderWorker {
  private timer: NodeJS.Timeout | null = null;
  private firstRun: NodeJS.Timeout | null = null;

  start(): void {
    if (this.timer) return;
    this.firstRun = setTimeout(() => void this.tick(), FIRST_RUN_DELAY_MS);
    this.firstRun.unref();
    this.timer = setInterval(() => void this.tick(), INTERVAL_MS);
    this.timer.unref();
  }

  stop(): void {
    if (this.firstRun) clearTimeout(this.firstRun);
    if (this.timer) clearInterval(this.timer);
    this.firstRun = null;
    this.timer = null;
  }

  private async tick(): Promise<void> {
    try {
      if ((await redis.set(LOCK_KEY, "1", "PX", LOCK_TTL_MS, "NX")) !== "OK") return;
    } catch (error) {
      logger.warn({ err: error }, "Follow-up reminders skipped: lock unavailable");
      return;
    }
    try {
      const sent = await sendFollowUpReminders();
      if (sent) logger.info({ sent }, "Follow-up reminders sent");
    } catch (error) {
      logger.error({ err: error }, "Follow-up reminder pass failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => undefined);
    }
  }
}

export const followUpReminderWorker = new FollowUpReminderWorker();
