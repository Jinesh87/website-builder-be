import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { AppError } from "../../common/errors/AppError.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { prisma } from "../../config/prisma.js";
import { websiteService } from "../websites/services/website.service.js";
import { newsletterCampaignsService } from "./newsletter-campaigns.service.js";
import { newsletterQuota } from "./newsletter-quota.js";
import { newsletterScheduleService } from "./newsletter-schedule.service.js";
import { newsletterTemplatesService } from "./newsletter-templates.service.js";
import { newsletterSubscribersService } from "./newsletter-subscribers.service.js";
import type { CampaignContent, NewsletterOverview, SubscriberListQuery } from "./newsletter.types.js";
import {
  campaignContentSchema,
  campaignPreviewSchema,
  campaignScheduleSchema,
  subscriberListQuerySchema,
  templateSchema,
} from "./newsletter.validator.js";
import { NEWSLETTER_RULES } from "../team/rules/booking-rules.js";
import { staffGate } from "../team/staff-gate.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const itemParams = validate(Joi.object({ id: Joi.string().guid().required(), itemId: Joi.string().guid().required() }), "params");

/** The website, once the user may manage it and its company has newsletters turned on. */
async function siteFor(req: Request): Promise<{ id: string; clientId: string }> {
  const websiteId = String(req.params.id);
  await websiteService.assertAccessible(websiteId, req.user!);
  const site = await prisma.website.findUniqueOrThrow({
    where: { id: websiteId },
    select: { id: true, clientId: true, client: { select: { newsletterFeatureEnabled: true } } },
  });
  if (!site.client.newsletterFeatureEnabled) {
    throw new AppError(403, "Newsletters aren't turned on for this account. Contact us to have them turned on.", "NEWSLETTER_OFF");
  }
  return { id: site.id, clientId: site.clientId };
}

/** Website owner: /api/websites/:id/newsletter — subscribers and newsletters of one website. */
const newsletterRouter = Router({ mergeParams: true });
newsletterRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(NEWSLETTER_RULES));

newsletterRouter.get(
  "/",
  websiteParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    const [quota, counts] = await Promise.all([newsletterQuota(site.id, site.clientId), newsletterSubscribersService.counts(site.id)]);
    res.json({ quota, counts } satisfies NewsletterOverview);
  }),
);

/* ---------- Subscribers ---------- */

newsletterRouter.get(
  "/subscribers",
  websiteParams,
  validate(subscriberListQuerySchema, "query"),
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json(await newsletterSubscribersService.list(site.id, req.query as unknown as SubscriberListQuery));
  }),
);
newsletterRouter.get(
  "/subscribers/export",
  websiteParams,
  validate(subscriberListQuerySchema, "query"),
  handle(async (req, res) => {
    const site = await siteFor(req);
    const csv = await newsletterSubscribersService.csv(site.id, req.query as unknown as SubscriberListQuery);
    const day = new Date().toISOString().slice(0, 10);
    res
      .type("text/csv; charset=utf-8")
      .setHeader("Content-Disposition", `attachment; filename="newsletter-subscribers-${day}.csv"`)
      .send(`﻿${csv}`);
  }),
);
newsletterRouter.delete(
  "/subscribers/:itemId",
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    await newsletterSubscribersService.remove(site.id, String(req.params.itemId));
    res.status(204).end();
  }),
);

/* ---------- Newsletters ---------- */

newsletterRouter.get(
  "/campaigns",
  websiteParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json({ campaigns: await newsletterCampaignsService.list(site.id) });
  }),
);
newsletterRouter.post(
  "/campaigns",
  websiteParams,
  validate(campaignContentSchema),
  handle(async (req, res) => {
    const site = await siteFor(req);
    const campaign = await newsletterCampaignsService.create(site.id, site.clientId, req.body as CampaignContent, req.user!.id);
    res.status(201).json({ campaign });
  }),
);
newsletterRouter.post(
  "/campaigns/preview",
  rateLimit({ name: "newsletter-preview", max: 240, windowSeconds: 60 }),
  websiteParams,
  validate(campaignPreviewSchema),
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json({ html: await newsletterCampaignsService.preview(site.id, req.body as CampaignContent) });
  }),
);
newsletterRouter.get(
  "/campaigns/:itemId",
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json({ campaign: await newsletterCampaignsService.get(site.id, String(req.params.itemId)) });
  }),
);
newsletterRouter.put(
  "/campaigns/:itemId",
  itemParams,
  validate(campaignContentSchema),
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json({ campaign: await newsletterCampaignsService.update(site.id, String(req.params.itemId), req.body as CampaignContent) });
  }),
);
newsletterRouter.delete(
  "/campaigns/:itemId",
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    await newsletterCampaignsService.remove(site.id, String(req.params.itemId));
    res.status(204).end();
  }),
);
newsletterRouter.post(
  "/campaigns/:itemId/duplicate",
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.status(201).json({ campaign: await newsletterCampaignsService.duplicate(site.id, String(req.params.itemId), req.user!.id) });
  }),
);
newsletterRouter.post(
  "/campaigns/:itemId/test",
  rateLimit({ name: "newsletter-test", max: 20, windowSeconds: 60 * 60 }),
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    const to = req.user!.email;
    if (!to) throw new AppError(400, "Your login has no email address to send the test to.", "NO_EMAIL");
    await newsletterCampaignsService.sendTest(site.id, String(req.params.itemId), to);
    res.json({ sentTo: to });
  }),
);
newsletterRouter.post(
  "/campaigns/:itemId/send",
  rateLimit({ name: "newsletter-send", max: 20, windowSeconds: 60 * 60 }),
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json({ campaign: await newsletterCampaignsService.send(site.id, String(req.params.itemId), req.user!.id) });
  }),
);

newsletterRouter.post(
  "/campaigns/:itemId/schedule",
  rateLimit({ name: "newsletter-send", max: 20, windowSeconds: 60 * 60 }),
  itemParams,
  validate(campaignScheduleSchema),
  handle(async (req, res) => {
    const site = await siteFor(req);
    const { sendAt } = req.body as { sendAt: Date };
    res.json({ campaign: await newsletterScheduleService.schedule(site.id, String(req.params.itemId), new Date(sendAt)) });
  }),
);
newsletterRouter.post(
  "/campaigns/:itemId/unschedule",
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json({ campaign: await newsletterScheduleService.unschedule(site.id, String(req.params.itemId)) });
  }),
);

/* ---------- My templates ---------- */

newsletterRouter.get(
  "/templates",
  websiteParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    res.json({ templates: await newsletterTemplatesService.list(site.id) });
  }),
);
newsletterRouter.post(
  "/templates",
  websiteParams,
  validate(templateSchema),
  handle(async (req, res) => {
    const site = await siteFor(req);
    const input = req.body as CampaignContent & { name: string };
    res.status(201).json({ template: await newsletterTemplatesService.create(site.id, site.clientId, input, req.user!.id) });
  }),
);
newsletterRouter.delete(
  "/templates/:itemId",
  itemParams,
  handle(async (req, res) => {
    const site = await siteFor(req);
    await newsletterTemplatesService.remove(site.id, String(req.params.itemId));
    res.status(204).end();
  }),
);

export default newsletterRouter;
