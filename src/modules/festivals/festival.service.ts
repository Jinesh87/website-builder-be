import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { scopeFor } from "../websites/services/website.service.js";
import { festivalPreviewPage, type FestivalPreviewInput } from "./live-site-festival.js";

export type FestivalStatus = "scheduled" | "live" | "ended" | "paused";

export type FestivalInput = {
  occasion: string;
  greeting: string;
  message: string | null;
  showGreeting: boolean;
  ribbon: string;
  effect: string;
  decoration: string;
  color: string;
  accent: string;
  startsAt: Date;
  endsAt: Date;
  paused: boolean;
};

export type FestivalView = Omit<FestivalInput, "startsAt" | "endsAt"> & {
  id: string;
  startsAt: string;
  endsAt: string;
  status: FestivalStatus;
  updatedAt: string;
};

const MAX_FESTIVALS = 60;
/** Longest a festival look can stay up. */
const MAX_LENGTH_MS = 62 * 24 * 60 * 60 * 1000;

const festivalSelect = {
  id: true,
  occasion: true,
  greeting: true,
  message: true,
  showGreeting: true,
  ribbon: true,
  effect: true,
  decoration: true,
  color: true,
  accent: true,
  startsAt: true,
  endsAt: true,
  paused: true,
  updatedAt: true,
} as const;

type FestivalRow = Prisma.WebsiteFestivalGetPayload<{ select: typeof festivalSelect }>;

export function festivalStatus(festival: { startsAt: Date; endsAt: Date; paused: boolean }, now = new Date()): FestivalStatus {
  if (festival.endsAt <= now) return "ended";
  if (festival.paused) return "paused";
  return festival.startsAt > now ? "scheduled" : "live";
}

function toView(row: FestivalRow, now: Date): FestivalView {
  return {
    ...row,
    startsAt: row.startsAt.toISOString(),
    endsAt: row.endsAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    status: festivalStatus(row, now),
  };
}

function checkInput(input: FestivalInput): void {
  if (input.endsAt <= input.startsAt) throw new AppError(400, "The festival must end after it starts.", "FESTIVAL_TIMES");
  if (input.endsAt.getTime() - input.startsAt.getTime() > MAX_LENGTH_MS) {
    throw new AppError(400, "A festival look can stay up for up to two months.", "FESTIVAL_TIMES");
  }
  if (!input.showGreeting && input.effect === "none" && input.decoration === "none") {
    throw new AppError(400, "Turn on the greeting, a decoration or an effect.", "FESTIVAL_EMPTY");
  }
}

export class FestivalService {
  private async website(websiteId: string, actor: AuthUser): Promise<void> {
    const website = await prisma.website.findFirst({ where: { id: websiteId, ...scopeFor(actor) }, select: { id: true } });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  }

  private async owned(websiteId: string, festivalId: string): Promise<void> {
    const found = await prisma.websiteFestival.findFirst({ where: { id: festivalId, websiteId }, select: { id: true } });
    if (!found) throw new AppError(404, "Festival not found", "FESTIVAL_NOT_FOUND");
  }

  /** The page the form shows while the owner picks a look. */
  async preview(websiteId: string, actor: AuthUser, input: FestivalPreviewInput): Promise<{ html: string }> {
    await this.website(websiteId, actor);
    return { html: festivalPreviewPage(input) };
  }

  /** Live and scheduled festivals first (by start), then ended ones (latest first). */
  async list(websiteId: string, actor: AuthUser): Promise<FestivalView[]> {
    await this.website(websiteId, actor);
    const now = new Date();
    const rows = await prisma.websiteFestival.findMany({ where: { websiteId }, orderBy: { startsAt: "asc" }, select: festivalSelect });
    const views = rows.map((row) => toView(row, now));
    const ended = views.filter((view) => view.status === "ended").sort((a, b) => b.endsAt.localeCompare(a.endsAt));
    return [...views.filter((view) => view.status !== "ended"), ...ended];
  }

  async create(websiteId: string, actor: AuthUser, input: FestivalInput): Promise<FestivalView> {
    await this.website(websiteId, actor);
    checkInput(input);
    if ((await prisma.websiteFestival.count({ where: { websiteId } })) >= MAX_FESTIVALS) {
      throw new AppError(400, `A website can keep up to ${MAX_FESTIVALS} festivals. Delete old ones first.`, "FESTIVAL_LIMIT");
    }
    const row = await prisma.websiteFestival.create({ data: { websiteId, ...input }, select: festivalSelect });
    purgeWebsitePages(websiteId, "festivals");
    return toView(row, new Date());
  }

  async update(websiteId: string, festivalId: string, actor: AuthUser, input: FestivalInput): Promise<FestivalView> {
    await this.website(websiteId, actor);
    await this.owned(websiteId, festivalId);
    checkInput(input);
    const row = await prisma.websiteFestival.update({ where: { id: festivalId }, data: input, select: festivalSelect });
    purgeWebsitePages(websiteId, "festivals");
    return toView(row, new Date());
  }

  async setPaused(websiteId: string, festivalId: string, actor: AuthUser, paused: boolean): Promise<FestivalView> {
    await this.website(websiteId, actor);
    await this.owned(websiteId, festivalId);
    const row = await prisma.websiteFestival.update({ where: { id: festivalId }, data: { paused }, select: festivalSelect });
    purgeWebsitePages(websiteId, "festivals");
    return toView(row, new Date());
  }

  async remove(websiteId: string, festivalId: string, actor: AuthUser): Promise<void> {
    await this.website(websiteId, actor);
    await this.owned(websiteId, festivalId);
    await prisma.websiteFestival.delete({ where: { id: festivalId } });
    purgeWebsitePages(websiteId, "festivals");
  }
}

export const festivalService = new FestivalService();
