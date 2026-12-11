/**
 * Per-website help desk settings (on/off, ticket number prefix, categories) and the company's saved replies.
 * Only the owner changes them; staff can read them.
 */
import { ensurePortalDraftPage } from "./support-portal-page.js";
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { purgeWebsitePages } from "../../websites/services/purge-website-pages.js";
import { assertCompanyWebsite, assertOwner } from "./support-access.js";
import type { DeskSettingsView, SavedReplyView, SupportActor } from "../types/support.types.js";

export const MAX_CATEGORIES = 30;
export const MAX_SAVED_REPLIES = 100;

/** "Claude Test Site" → "CTS"; at most 4 letters, "T" when nothing usable. */
export function defaultPrefix(name: string): string {
  const letters = name
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word) => word[0]!.toUpperCase())
    .join("");
  return letters.slice(0, 4) || "T";
}

const categoriesOf = (websiteId: string) =>
  prisma.supportCategory.findMany({
    where: { websiteId },
    select: { id: true, name: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
  });

function isUniqueViolation(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

const CATEGORY_TAKEN = () => new AppError(409, "There's already a category with this name.", "CATEGORY_TAKEN");

export const supportDeskService = {
  async get(actor: SupportActor, websiteId: string): Promise<DeskSettingsView> {
    const site = await assertCompanyWebsite(actor, websiteId);
    const desk = await prisma.supportDesk.findUnique({ where: { websiteId } });
    // Websites that had tickets on before the portal page existed get it here.
    if (desk?.enabled) await ensurePortalDraftPage(websiteId, actor.clientId);
    return {
      websiteId,
      enabled: desk?.enabled ?? false,
      ticketPrefix: desk?.ticketPrefix ?? defaultPrefix(site.name),
      categories: await categoriesOf(websiteId),
    };
  },

  /** Every website of the company with whether tickets are on (for the Tickets page's settings and filters). */
  async listForCompany(clientId: string): Promise<{ id: string; name: string; enabled: boolean; ticketPrefix: string }[]> {
    const sites = await prisma.website.findMany({
      where: { clientId },
      select: { id: true, name: true, supportDesk: { select: { enabled: true, ticketPrefix: true } } },
      orderBy: { createdAt: "asc" },
    });
    return sites.map((site) => ({
      id: site.id,
      name: site.name,
      enabled: site.supportDesk?.enabled ?? false,
      ticketPrefix: site.supportDesk?.ticketPrefix ?? defaultPrefix(site.name),
    }));
  },

  /** Turning tickets on adds the "My tickets" page (get); on or off changes the live pages, so their cache is dropped. */
  async update(actor: SupportActor, websiteId: string, input: { enabled: boolean; ticketPrefix: string }): Promise<DeskSettingsView> {
    assertOwner(actor);
    await assertCompanyWebsite(actor, websiteId);
    const before = await prisma.supportDesk.findUnique({ where: { websiteId }, select: { enabled: true } });
    const ticketPrefix = input.ticketPrefix.trim().toUpperCase();
    await prisma.supportDesk.upsert({
      where: { websiteId },
      create: { websiteId, clientId: actor.clientId, enabled: input.enabled, ticketPrefix },
      update: { enabled: input.enabled, ticketPrefix },
    });
    if ((before?.enabled ?? false) !== input.enabled) {
      purgeWebsitePages(websiteId, "support tickets switched");
      logger.info({ websiteId, actorId: actor.userId, enabled: input.enabled }, "Support tickets switched for website");
    }
    return this.get(actor, websiteId);
  },

  async addCategory(actor: SupportActor, websiteId: string, name: string): Promise<DeskSettingsView> {
    assertOwner(actor);
    await assertCompanyWebsite(actor, websiteId);
    const count = await prisma.supportCategory.count({ where: { websiteId } });
    if (count >= MAX_CATEGORIES) throw new AppError(400, `A website can have at most ${MAX_CATEGORIES} categories.`, "TOO_MANY_CATEGORIES");
    try {
      await prisma.supportCategory.create({ data: { websiteId, clientId: actor.clientId, name: name.trim(), position: count } });
    } catch (error) {
      if (isUniqueViolation(error)) throw CATEGORY_TAKEN();
      throw error;
    }
    return this.get(actor, websiteId);
  },

  async renameCategory(actor: SupportActor, websiteId: string, categoryId: string, name: string): Promise<DeskSettingsView> {
    assertOwner(actor);
    await assertCompanyWebsite(actor, websiteId);
    try {
      const result = await prisma.supportCategory.updateMany({ where: { id: categoryId, websiteId }, data: { name: name.trim() } });
      if (result.count === 0) throw new AppError(404, "Category not found", "CATEGORY_NOT_FOUND");
    } catch (error) {
      if (isUniqueViolation(error)) throw CATEGORY_TAKEN();
      throw error;
    }
    return this.get(actor, websiteId);
  },

  /** Tickets in the category keep working; they just show no category. */
  async removeCategory(actor: SupportActor, websiteId: string, categoryId: string): Promise<DeskSettingsView> {
    assertOwner(actor);
    await assertCompanyWebsite(actor, websiteId);
    await prisma.supportCategory.deleteMany({ where: { id: categoryId, websiteId } });
    return this.get(actor, websiteId);
  },
};

export const savedRepliesService = {
  async list(actor: SupportActor): Promise<SavedReplyView[]> {
    return prisma.supportSavedReply.findMany({
      where: { clientId: actor.clientId },
      select: { id: true, title: true, body: true },
      orderBy: { title: "asc" },
    });
  },

  async create(actor: SupportActor, input: { title: string; body: string }): Promise<SavedReplyView> {
    assertOwner(actor);
    const count = await prisma.supportSavedReply.count({ where: { clientId: actor.clientId } });
    if (count >= MAX_SAVED_REPLIES) throw new AppError(400, `You can keep at most ${MAX_SAVED_REPLIES} saved replies.`, "TOO_MANY_REPLIES");
    return prisma.supportSavedReply.create({
      data: { clientId: actor.clientId, title: input.title.trim(), body: input.body.trim() },
      select: { id: true, title: true, body: true },
    });
  },

  async update(actor: SupportActor, id: string, input: { title: string; body: string }): Promise<SavedReplyView> {
    assertOwner(actor);
    const result = await prisma.supportSavedReply.updateMany({
      where: { id, clientId: actor.clientId },
      data: { title: input.title.trim(), body: input.body.trim() },
    });
    if (result.count === 0) throw new AppError(404, "Saved reply not found", "SAVED_REPLY_NOT_FOUND");
    return prisma.supportSavedReply.findUniqueOrThrow({ where: { id }, select: { id: true, title: true, body: true } });
  },

  async remove(actor: SupportActor, id: string): Promise<void> {
    assertOwner(actor);
    await prisma.supportSavedReply.deleteMany({ where: { id, clientId: actor.clientId } });
  },
};
