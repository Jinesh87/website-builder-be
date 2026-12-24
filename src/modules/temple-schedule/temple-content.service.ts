import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { translationSyncService } from "../site-languages/services/translation-sync.service.js";
import { scopeFor } from "../websites/services/website.service.js";
import { readTempleFestivals, readTempleProgrammes, type TempleFestival, type TempleProgramme, festivalEnd } from "./temple-content.types.js";
import { programmeProgress, type ProgrammeProgress } from "./temple-programme-progress.js";
import { programmeReport, type ProgrammeReport } from "./temple-programme-report.js";

/** A donation product a programme can be linked to. */
export type ProgrammeFund = { id: string; name: string };

/** Products of the Donations group (the Donate page's purposes); every product when the site has none. */
async function donationFunds(websiteId: string): Promise<ProgrammeFund[]> {
  const select = { id: true, name: true } as const;
  const donations = await prisma.product.findMany({
    where: { websiteId, category: { group: { equals: "Donations", mode: "insensitive" } } },
    select,
    orderBy: { name: "asc" },
  });
  return donations.length > 0 ? donations : prisma.product.findMany({ where: { websiteId, isService: false }, select, orderBy: { name: "asc" }, take: 200 });
}

/** The temple website (with its stored lists) the actor may manage; 404 for non-temple websites. */
async function load(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, templeSchedule: true, templeFestivals: true, templeProgrammes: true },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (website.templeSchedule == null) throw new AppError(404, "This is not a temple website", "TEMPLE_SITE_NOT_FOUND");
  return website;
}

const json = (value: unknown) => value as Prisma.InputJsonValue;

/** Festival calendar and community programmes (Temple Connect). Saving shows on the live site straight away. */
export const templeContentService = {
  async festivals(websiteId: string, actor: AuthUser): Promise<TempleFestival[]> {
    return readTempleFestivals((await load(websiteId, actor)).templeFestivals) ?? [];
  },

  async saveFestivals(websiteId: string, actor: AuthUser, input: TempleFestival[]): Promise<TempleFestival[]> {
    await load(websiteId, actor);
    const festivals = input
      .map((f) => ({
        date: f.date,
        endDate: festivalEnd(f.date, f.endDate ?? ""),
        name: f.name.trim(),
        description: f.description.trim(),
        button: f.button.trim(),
        product: (f.product ?? "").trim(),
        image: (f.image ?? "").trim(),
        sponsors: (f.sponsors ?? []).map((s) => s.trim()).filter(Boolean),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
    await prisma.website.update({ where: { id: websiteId }, data: { templeFestivals: json(festivals) } });
    purgeWebsitePages(websiteId, "temple festivals");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return festivals;
  },

  async programmes(websiteId: string, actor: AuthUser): Promise<TempleProgramme[]> {
    return readTempleProgrammes((await load(websiteId, actor)).templeProgrammes) ?? [];
  },

  /** What the admin panel needs besides the list: the live progress of linked programmes and the funds to link. */
  async programmesOverview(
    websiteId: string,
    actor: AuthUser,
  ): Promise<{ programmes: TempleProgramme[]; progress: (ProgrammeProgress | null)[]; funds: ProgrammeFund[] }> {
    const programmes = await this.programmes(websiteId, actor);
    const [progress, funds] = await Promise.all([programmeProgress(websiteId, programmes), donationFunds(websiteId)]);
    return { programmes, progress, funds };
  },

  async programmeReport(websiteId: string, actor: AuthUser, months: number): Promise<ProgrammeReport[]> {
    return programmeReport(websiteId, await this.programmes(websiteId, actor), months);
  },

  async saveProgrammes(websiteId: string, actor: AuthUser, input: TempleProgramme[]): Promise<TempleProgramme[]> {
    await load(websiteId, actor);
    const programmes = input.map((p) => ({
      title: p.title.trim(),
      description: p.description.trim(),
      done: p.done,
      target: p.target,
      unit: p.unit.trim(),
      fundId: p.fundId ?? "",
      period: p.period ?? "month",
      perUnit: p.perUnit ?? 0,
      offline: p.offline ?? {},
    }));
    await prisma.website.update({ where: { id: websiteId }, data: { templeProgrammes: json(programmes) } });
    purgeWebsitePages(websiteId, "temple programmes");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return programmes;
  },
};
