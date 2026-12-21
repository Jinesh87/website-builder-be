import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { prisma } from "../../config/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { scopeFor } from "../websites/services/website.service.js";
import { offerPreviewPage } from "./live-site-offers.js";
import { readOfferDesign, type OfferDesign } from "./offer-design.js";
import { checkDiscount } from "./offer-discount-check.js";

export type OfferDisplay = "bar" | "popup";
export type OfferStatus = "scheduled" | "live" | "ended" | "paused";
export type OfferAppliesTo = "all" | "categories" | "products";

export type OfferInput = {
  title: string;
  message: string | null;
  display: OfferDisplay;
  buttonLabel: string | null;
  buttonLink: string | null;
  /** Percent off product prices while live; null = an announcement only. */
  discountPercent: number | null;
  appliesTo: OfferAppliesTo;
  categoryIds: string[];
  productIds: string[];
  imageUrl: string | null;
  /** Null = the standard look. */
  design: OfferDesign | null;
  startsAt: Date;
  endsAt: Date;
  paused: boolean;
};

export type OfferView = Omit<OfferInput, "startsAt" | "endsAt" | "design"> & {
  design: OfferDesign;
  id: string;
  startsAt: string;
  endsAt: string;
  status: OfferStatus;
  updatedAt: string;
};

/** How many offers a website can keep (live, scheduled and ended together). */
const MAX_OFFERS = 100;
/** Longest an offer can run. */
const MAX_LENGTH_MS = 366 * 24 * 60 * 60 * 1000;

const offerSelect = {
  id: true,
  title: true,
  message: true,
  display: true,
  buttonLabel: true,
  buttonLink: true,
  discountPercent: true,
  appliesTo: true,
  categoryIds: true,
  productIds: true,
  imageUrl: true,
  design: true,
  startsAt: true,
  endsAt: true,
  paused: true,
  updatedAt: true,
} as const;

type OfferRow = Prisma.WebsiteOfferGetPayload<{ select: typeof offerSelect }>;

export function offerStatus(offer: { startsAt: Date; endsAt: Date; paused: boolean }, now = new Date()): OfferStatus {
  if (offer.endsAt <= now) return "ended";
  if (offer.paused) return "paused";
  return offer.startsAt > now ? "scheduled" : "live";
}

function toView(row: OfferRow, now: Date): OfferView {
  return {
    ...row,
    display: row.display === "popup" ? "popup" : "bar",
    design: readOfferDesign(row.design, row.display),
    appliesTo: row.appliesTo === "categories" || row.appliesTo === "products" ? row.appliesTo : "all",
    startsAt: row.startsAt.toISOString(),
    endsAt: row.endsAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    status: offerStatus(row, now),
  };
}

function checkTimes(input: OfferInput): void {
  if (input.endsAt <= input.startsAt) throw new AppError(400, "The offer must end after it starts.", "OFFER_TIMES");
  if (input.endsAt.getTime() - input.startsAt.getTime() > MAX_LENGTH_MS) {
    throw new AppError(400, "An offer can run for up to one year.", "OFFER_TIMES");
  }
  if (input.buttonLink && !input.buttonLabel) throw new AppError(400, "Add the button text for the link.", "OFFER_BUTTON");
}

/** Prisma stores an empty JSON column as DbNull. */
const stored = (input: OfferInput) => ({ ...input, design: input.design ?? Prisma.DbNull });

export type OfferPreviewInput = Pick<OfferInput, "title" | "message" | "display" | "buttonLabel" | "discountPercent" | "imageUrl" | "design">;

export class OfferService {
  private async website(websiteId: string, actor: AuthUser): Promise<void> {
    const website = await prisma.website.findFirst({ where: { id: websiteId, ...scopeFor(actor) }, select: { id: true } });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  }

  private async owned(websiteId: string, offerId: string): Promise<void> {
    const found = await prisma.websiteOffer.findFirst({ where: { id: offerId, websiteId }, select: { id: true } });
    if (!found) throw new AppError(404, "Offer not found", "OFFER_NOT_FOUND");
  }

  /** Live and scheduled offers first (by start), then ended ones (latest first). */
  async list(websiteId: string, actor: AuthUser): Promise<OfferView[]> {
    await this.website(websiteId, actor);
    const now = new Date();
    const rows = await prisma.websiteOffer.findMany({ where: { websiteId }, orderBy: { startsAt: "asc" }, select: offerSelect });
    const views = rows.map((row) => toView(row, now));
    const current = views.filter((view) => view.status !== "ended");
    const ended = views.filter((view) => view.status === "ended").sort((a, b) => b.endsAt.localeCompare(a.endsAt));
    return [...current, ...ended];
  }

  /** The page the form shows while the owner picks a design, in the website's own colour. */
  async preview(websiteId: string, actor: AuthUser, input: OfferPreviewInput): Promise<{ html: string; siteColor: string }> {
    const website = await prisma.website.findFirst({ where: { id: websiteId, ...scopeFor(actor) }, select: { theme: true } });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    const primary = (website.theme as { colors?: { primary?: string } } | null)?.colors?.primary || "#0f7b6c";
    const now = new Date();
    const html = offerPreviewPage({ ...input, id: "preview", title: input.title || "Your offer title", buttonLink: "#", startsAt: now, endsAt: now }, { primary });
    return { html, siteColor: /^#[0-9a-f]{6}$/i.test(primary) ? primary : "#0f7b6c" };
  }

  async create(websiteId: string, actor: AuthUser, input: OfferInput): Promise<OfferView> {
    await this.website(websiteId, actor);
    checkTimes(input);
    await checkDiscount(websiteId, input);
    if ((await prisma.websiteOffer.count({ where: { websiteId } })) >= MAX_OFFERS) {
      throw new AppError(400, `A website can keep up to ${MAX_OFFERS} offers. Delete old ones first.`, "OFFER_LIMIT");
    }
    const row = await prisma.websiteOffer.create({ data: { websiteId, ...stored(input) }, select: offerSelect });
    purgeWebsitePages(websiteId, "offers");
    return toView(row, new Date());
  }

  async update(websiteId: string, offerId: string, actor: AuthUser, input: OfferInput): Promise<OfferView> {
    await this.website(websiteId, actor);
    await this.owned(websiteId, offerId);
    checkTimes(input);
    await checkDiscount(websiteId, input);
    const row = await prisma.websiteOffer.update({ where: { id: offerId }, data: stored(input), select: offerSelect });
    purgeWebsitePages(websiteId, "offers");
    return toView(row, new Date());
  }

  async setPaused(websiteId: string, offerId: string, actor: AuthUser, paused: boolean): Promise<OfferView> {
    await this.website(websiteId, actor);
    await this.owned(websiteId, offerId);
    const row = await prisma.websiteOffer.update({ where: { id: offerId }, data: { paused }, select: offerSelect });
    purgeWebsitePages(websiteId, "offers");
    return toView(row, new Date());
  }

  async remove(websiteId: string, offerId: string, actor: AuthUser): Promise<void> {
    await this.website(websiteId, actor);
    await this.owned(websiteId, offerId);
    await prisma.websiteOffer.delete({ where: { id: offerId } });
    purgeWebsitePages(websiteId, "offers");
  }
}

export const offerService = new OfferService();
