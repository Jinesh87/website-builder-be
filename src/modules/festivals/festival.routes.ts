import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { festivalService, type FestivalInput } from "./festival.service.js";
import type { FestivalPreviewInput } from "./live-site-festival.js";
import { createFestivalSchema, festivalParamsSchema, pauseFestivalSchema, previewFestivalSchema, updateFestivalSchema } from "./festival.validator.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const festivalParams = validate(festivalParamsSchema, "params");

/** Website owner: /api/websites/:id/festivals — festival looks that go up and come down on their own dates. */
const festivalsRouter = Router({ mergeParams: true });
festivalsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));

festivalsRouter.get(
  "/",
  websiteParams,
  handle(async (req, res) => {
    res.json({ festivals: await festivalService.list(String(req.params.id), req.user!) });
  }),
);

festivalsRouter.post(
  "/",
  websiteParams,
  validate(createFestivalSchema),
  handle(async (req, res) => {
    res.status(201).json({ festival: await festivalService.create(String(req.params.id), req.user!, req.body as FestivalInput) });
  }),
);

festivalsRouter.post(
  "/preview",
  websiteParams,
  validate(previewFestivalSchema),
  handle(async (req, res) => {
    res.json(await festivalService.preview(String(req.params.id), req.user!, req.body as FestivalPreviewInput));
  }),
);

festivalsRouter.put(
  "/:festivalId",
  festivalParams,
  validate(updateFestivalSchema),
  handle(async (req, res) => {
    res.json({ festival: await festivalService.update(String(req.params.id), String(req.params.festivalId), req.user!, req.body as FestivalInput) });
  }),
);

festivalsRouter.patch(
  "/:festivalId/paused",
  festivalParams,
  validate(pauseFestivalSchema),
  handle(async (req, res) => {
    const { paused } = req.body as { paused: boolean };
    res.json({ festival: await festivalService.setPaused(String(req.params.id), String(req.params.festivalId), req.user!, paused) });
  }),
);

festivalsRouter.delete(
  "/:festivalId",
  festivalParams,
  handle(async (req, res) => {
    await festivalService.remove(String(req.params.id), String(req.params.festivalId), req.user!);
    res.status(204).end();
  }),
);

export default festivalsRouter;
