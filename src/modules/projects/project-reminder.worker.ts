/**
 * Every hour: reminds the person or team responsible for a running stage when it is due soon or late (bell + email),
 * at most once a day per stage. The Redis lock keeps two API instances from sending twice.
 */
import { UserStatus } from "../../common/constants/roles.js";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { redis } from "../../config/redis.js";
import { moduleActive, moduleStateSelect } from "../client-modules/utils/module-state.js";
import { emailService } from "../email/services/email.service.js";
import { escapeHtml } from "../email/templates/email.templates.js";
import { notificationService } from "../notifications/services/notification.service.js";
import { dayDate } from "../accounts/utils/payment-methods.js";
import { shopToday } from "../shop/utils/shop-day.js";
import { remindWho, type TeamMember } from "./utils/project-mine.js";
import { reminderFor, reminderText } from "./utils/project-reminders.js";
import { projectCode } from "./utils/project-view.js";

const INTERVAL_MS = 60 * 60 * 1000;
const FIRST_RUN_DELAY_MS = 90 * 1000;
const LOCK_KEY = "project-reminders:lock";
const LOCK_TTL_MS = 50 * 60 * 1000;
const BATCH = 300;

/** The company's staff who can sign in and open Projects, with their teams. */
async function teamMembers(clientId: string): Promise<TeamMember[]> {
  const rows = await prisma.staffMember.findMany({
    where: { clientId, team: { not: null }, permissions: { has: "projects.own" }, user: { status: UserStatus.ACTIVE } },
    select: { team: true, user: { select: { email: true, fullName: true } } },
  });
  return rows.map(({ team, user }) => ({ team, ...user }));
}

/** Sends today's reminders; returns how many stages were reminded. */
export async function sendProjectReminders(today = shopToday()): Promise<number> {
  const stages = await prisma.projectStage.findMany({
    where: {
      status: { in: ["IN_PROGRESS", "AWAITING_APPROVAL"] },
      dueOn: { not: null },
      OR: [{ remindedOn: null }, { remindedOn: { lt: dayDate(today) } }],
      project: { status: "ACTIVE" },
    },
    take: BATCH,
    include: {
      owner: { select: { email: true, fullName: true } },
      project: { select: { id: true, number: true, name: true, websiteId: true, clientId: true, website: { select: { name: true, client: { select: moduleStateSelect } } } } },
    },
  });
  let sent = 0;
  for (const stage of stages) {
    const dueOn = shopToday(stage.dueOn!);
    const kind = reminderFor({ ...stage, dueOn, remindedOn: stage.remindedOn ? shopToday(stage.remindedOn) : null }, today);
    if (!kind || !moduleActive(stage.project.website.client, "projects")) continue;
    // Mark first, so a slow email never causes a second reminder.
    await prisma.projectStage.update({ where: { id: stage.id }, data: { remindedOn: dayDate(today) } });
    const { project } = stage;
    const text = reminderText(kind, { name: stage.name, dueOn }, { code: projectCode(project.number), name: project.name }, today);
    const link = `/projects?section=projects&website=${project.websiteId}&project=${project.id}`;
    const who = stage.owner?.fullName ?? stage.ownerTeam;
    await notificationService
      .notifyClient(project.clientId, { kind: `project_${kind}`, title: text.title, body: who ? `${who}: ${text.body}` : text.body, link })
      .catch((error) => logger.warn({ err: error }, "Project reminder notice failed"));
    const url = `${env.FRONTEND_URL}${link}`;
    const members = stage.owner || !stage.ownerTeam ? [] : await teamMembers(project.clientId);
    for (const { email: to, fullName } of remindWho(stage, members)) {
      await emailService
        .sendRendered({
          to,
          subject: text.title,
          text: `Hi ${fullName},\n\n${text.body}\n\n${url}\n\n${project.website.name}`,
          html: `<p>Hi ${escapeHtml(fullName)},</p><p>${escapeHtml(text.body)}</p><p><a href="${escapeHtml(url)}">Open the project</a></p><p style="color:#666">${escapeHtml(project.website.name)}</p>`,
        })
        .catch((error) => logger.warn({ err: error }, "Project reminder email failed"));
    }
    sent += 1;
  }
  return sent;
}

class ProjectReminderWorker {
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
      logger.warn({ err: error }, "Project reminders skipped: lock unavailable");
      return;
    }
    try {
      const sent = await sendProjectReminders();
      if (sent) logger.info({ sent }, "Project reminders sent");
    } catch (error) {
      logger.error({ err: error }, "Project reminder pass failed");
    } finally {
      await redis.del(LOCK_KEY).catch(() => undefined);
    }
  }
}

export const projectReminderWorker = new ProjectReminderWorker();
