import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { jewelleryService } from "./jewellery.service.js";
import {
  JEWELLERY_COLLECTIONS_MAX,
  JEWELLERY_PROJECT_IMAGES_MAX,
  JEWELLERY_PROJECTS_MAX,
  type JewelleryCollection,
  type JewelleryProject,
} from "./jewellery.types.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const guard = [authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER), websiteParams];

const line = (max: number) => Joi.string().trim().max(max).allow("").default("");
const image = Joi.object({ mediaId: Joi.string().guid().allow(null), url: Joi.string().max(1000).allow("") }).default({ mediaId: null, url: "" });
const id = Joi.string().trim().pattern(/^[a-z0-9-]*$/).max(60).allow("").default("");

const collectionsSchema = Joi.object({
  collections: Joi.array()
    .items(
      Joi.object({
        id,
        name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Every collection needs a name" }),
        category: line(80),
        description: line(600),
        cover: image,
        designs: Joi.array().items(Joi.string().pattern(/^[a-z0-9-]+$/).max(60)).max(JEWELLERY_PROJECTS_MAX).default([]),
        visible: Joi.boolean().default(true),
      }),
    )
    .max(JEWELLERY_COLLECTIONS_MAX)
    .required(),
});

const portfolioSchema = Joi.object({
  portfolio: Joi.array()
    .items(
      Joi.object({
        id,
        title: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Every design needs a title" }),
        category: line(80),
        date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).allow("").default(""),
        featured: Joi.boolean().default(false),
        visible: Joi.boolean().default(true),
        images: Joi.array().items(image).max(JEWELLERY_PROJECT_IMAGES_MAX).default([]),
        description: line(1500),
        inspiration: line(1000),
        materials: line(300),
        process: line(1500),
        productId: Joi.string().guid().allow("").default(""),
      }),
    )
    .max(JEWELLERY_PROJECTS_MAX)
    .required(),
});

/** /api/websites/:id/jewellery-collections — collections of the Jewellery Brand template. */
export const jewelleryCollectionsRouter = Router({ mergeParams: true });
jewelleryCollectionsRouter.use(...guard);
jewelleryCollectionsRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ collections: await jewelleryService.collections(String(req.params.id), req.user!) });
  }),
);
jewelleryCollectionsRouter.put(
  "/",
  validate(collectionsSchema),
  handle(async (req, res) => {
    const body = req.body as { collections: JewelleryCollection[] };
    res.json({ collections: await jewelleryService.saveCollections(String(req.params.id), req.user!, body.collections) });
  }),
);

/** /api/websites/:id/jewellery-portfolio — design portfolio (sketches, models, finished pieces). */
export const jewelleryPortfolioRouter = Router({ mergeParams: true });
jewelleryPortfolioRouter.use(...guard);
jewelleryPortfolioRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ portfolio: await jewelleryService.portfolio(String(req.params.id), req.user!) });
  }),
);
jewelleryPortfolioRouter.put(
  "/",
  validate(portfolioSchema),
  handle(async (req, res) => {
    const body = req.body as { portfolio: JewelleryProject[] };
    res.json({ portfolio: await jewelleryService.savePortfolio(String(req.params.id), req.user!, body.portfolio) });
  }),
);
