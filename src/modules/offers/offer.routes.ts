import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { offerService, type OfferInput, type OfferPreviewInput } from "./offer.service.js";
import { createOfferSchema, offerParamsSchema, pauseOfferSchema, previewOfferSchema, updateOfferSchema } from "./offer.validator.js";
import { OFFERS_RULES } from "../team/rules/sales-rules.js";
import { staffGate } from "../team/staff-gate.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const offerParams = validate(offerParamsSchema, "params");

/** Website owner: /api/websites/:id/offers — offers that go live and come down on their own schedule. */
const offersRouter = Router({ mergeParams: true });
offersRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(OFFERS_RULES));

offersRouter.get(
  "/",
  websiteParams,
  handle(async (req, res) => {
    res.json({ offers: await offerService.list(String(req.params.id), req.user!) });
  }),
);

offersRouter.post(
  "/",
  websiteParams,
  validate(createOfferSchema),
  handle(async (req, res) => {
    res.status(201).json({ offer: await offerService.create(String(req.params.id), req.user!, req.body as OfferInput) });
  }),
);

offersRouter.post(
  "/preview",
  websiteParams,
  validate(previewOfferSchema),
  handle(async (req, res) => {
    res.json(await offerService.preview(String(req.params.id), req.user!, req.body as OfferPreviewInput));
  }),
);

offersRouter.put(
  "/:offerId",
  offerParams,
  validate(updateOfferSchema),
  handle(async (req, res) => {
    res.json({ offer: await offerService.update(String(req.params.id), String(req.params.offerId), req.user!, req.body as OfferInput) });
  }),
);

offersRouter.patch(
  "/:offerId/paused",
  offerParams,
  validate(pauseOfferSchema),
  handle(async (req, res) => {
    const { paused } = req.body as { paused: boolean };
    res.json({ offer: await offerService.setPaused(String(req.params.id), String(req.params.offerId), req.user!, paused) });
  }),
);

offersRouter.delete(
  "/:offerId",
  offerParams,
  handle(async (req, res) => {
    await offerService.remove(String(req.params.id), String(req.params.offerId), req.user!);
    res.status(204).end();
  }),
);

export default offersRouter;
