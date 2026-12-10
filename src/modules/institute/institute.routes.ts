import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { instituteService } from "./institute.service.js";
import { setUpInstitute } from "./institute-upgrade.js";
import { INSTITUTE_COURSES_MAX, INSTITUTE_WORKSHOPS_MAX, type InstituteCourse, type InstituteWorkshop } from "./institute.types.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const guard = [authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER), websiteParams];

const line = (max: number) => Joi.string().trim().max(max).allow("");
const lines = Joi.array().items(Joi.string().trim().min(1).max(200)).max(30).default([]);
const rupees = (label: string) => Joi.number().integer().min(0).max(10_000_000).required().messages({ "number.base": `Enter the ${label}` });
const image = Joi.object({ mediaId: Joi.string().guid().allow(null), url: Joi.string().max(1000).allow("") }).default({ mediaId: null, url: "" });
const id = Joi.string().trim().pattern(/^[a-z0-9-]*$/).max(60).allow("").default("");

const coursesSchema = Joi.object({
  courses: Joi.array()
    .items(
      Joi.object({
        id,
        name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Every course needs a name" }),
        summary: line(300).default(""),
        duration: line(60).default(""),
        eligibility: line(160).default(""),
        mode: line(120).default(""),
        overview: line(2000).default(""),
        objectives: lines,
        syllabus: Joi.array()
          .items(Joi.object({ title: Joi.string().trim().min(1).max(160).required(), detail: line(300).default("") }))
          .max(30)
          .default([]),
        outcomes: lines,
        skills: lines,
        practical: lines,
        careers: lines,
        batches: lines,
        applicationFee: rupees("application fee"),
        reservationFee: rupees("seat reservation amount"),
        fullFee: rupees("full course fee"),
        seats: Joi.number().integer().min(0).max(9999).required(),
        image,
        featured: Joi.boolean().default(false),
        productId: Joi.string().allow("").default(""),
      }),
    )
    .max(INSTITUTE_COURSES_MAX)
    .required(),
});

const workshopsSchema = Joi.object({
  workshops: Joi.array()
    .items(
      Joi.object({
        id,
        name: Joi.string().trim().min(1).max(120).required().messages({ "string.empty": "Every workshop needs a name" }),
        date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required().messages({ "string.pattern.base": "Pick a date for every workshop" }),
        time: line(40).default(""),
        duration: line(40).default(""),
        instructor: line(120).default(""),
        description: line(2000).default(""),
        fee: rupees("workshop fee"),
        seats: Joi.number().integer().min(0).max(9999).required(),
        image,
        productId: Joi.string().allow("").default(""),
      }),
    )
    .max(INSTITUTE_WORKSHOPS_MAX)
    .required(),
});

/** /api/websites/:id/institute-courses — courses with their fees (institute templates). */
export const instituteCoursesRouter = Router({ mergeParams: true });
instituteCoursesRouter.use(...guard);
instituteCoursesRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ courses: await instituteService.courses(String(req.params.id), req.user!) });
  }),
);
/** Older Fashion Institute sites: turns Courses / Workshops on (see institute-upgrade.ts). */
instituteCoursesRouter.post(
  "/setup",
  handle(async (req, res) => {
    await setUpInstitute(String(req.params.id), req.user!);
    res.json({ courses: await instituteService.courses(String(req.params.id), req.user!) });
  }),
);
instituteCoursesRouter.put(
  "/",
  validate(coursesSchema),
  handle(async (req, res) => {
    const body = req.body as { courses: InstituteCourse[] };
    res.json({ courses: await instituteService.saveCourses(String(req.params.id), req.user!, body.courses) });
  }),
);

/** /api/websites/:id/institute-workshops — workshops & events with their seat fee. */
export const instituteWorkshopsRouter = Router({ mergeParams: true });
instituteWorkshopsRouter.use(...guard);
instituteWorkshopsRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ workshops: await instituteService.workshops(String(req.params.id), req.user!) });
  }),
);
instituteWorkshopsRouter.put(
  "/",
  validate(workshopsSchema),
  handle(async (req, res) => {
    const body = req.body as { workshops: InstituteWorkshop[] };
    res.json({ workshops: await instituteService.saveWorkshops(String(req.params.id), req.user!, body.workshops) });
  }),
);
