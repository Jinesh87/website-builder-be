import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { translationSyncService } from "../site-languages/services/translation-sync.service.js";
import { scopeFor } from "../websites/services/website.service.js";
import { readTempleSchedule, type TempleSchedule } from "./temple-schedule.types.js";

/** The temple schedule of a website the actor may manage. 404 for websites without one (not a temple site). */
async function load(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, templeSchedule: true },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  const schedule = readTempleSchedule(website.templeSchedule);
  if (!schedule) throw new AppError(404, "This website has no temple schedule", "TEMPLE_SCHEDULE_NOT_FOUND");
  return schedule;
}

export const templeScheduleService = {
  get: load,

  /** Saves the schedule; the live site shows it straight away (no publish needed). */
  async update(websiteId: string, actor: AuthUser, input: TempleSchedule): Promise<TempleSchedule> {
    await load(websiteId, actor);
    const schedule: TempleSchedule = {
      darshan: input.darshan.trim(),
      title: input.title.trim(),
      note: input.note.trim(),
      rows: input.rows.map((row) => ({ time: row.time.trim(), name: row.name.trim() })),
    };
    await prisma.website.update({
      where: { id: websiteId },
      data: { templeSchedule: schedule as unknown as Prisma.InputJsonValue },
    });
    purgeWebsitePages(websiteId, "temple schedule");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return schedule;
  },
};
