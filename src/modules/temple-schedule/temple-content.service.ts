import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { scopeFor } from "../websites/services/website.service.js";
import { readTempleFestivals, readTempleProgrammes, type TempleFestival, type TempleProgramme } from "./temple-content.types.js";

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
      .map((f) => ({ date: f.date, name: f.name.trim(), description: f.description.trim(), button: f.button.trim() }))
      .sort((a, b) => a.date.localeCompare(b.date));
    await prisma.website.update({ where: { id: websiteId }, data: { templeFestivals: json(festivals) } });
    purgeWebsitePages(websiteId, "temple festivals");
    return festivals;
  },

  async programmes(websiteId: string, actor: AuthUser): Promise<TempleProgramme[]> {
    return readTempleProgrammes((await load(websiteId, actor)).templeProgrammes) ?? [];
  },

  async saveProgrammes(websiteId: string, actor: AuthUser, input: TempleProgramme[]): Promise<TempleProgramme[]> {
    await load(websiteId, actor);
    const programmes = input.map((p) => ({
      title: p.title.trim(),
      description: p.description.trim(),
      done: p.done,
      target: p.target,
      unit: p.unit.trim(),
    }));
    await prisma.website.update({ where: { id: websiteId }, data: { templeProgrammes: json(programmes) } });
    purgeWebsitePages(websiteId, "temple programmes");
    return programmes;
  },
};
