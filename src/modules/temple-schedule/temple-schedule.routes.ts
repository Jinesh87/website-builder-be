import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { templeScheduleService } from "./temple-schedule.service.js";
import { TEMPLE_SCHEDULE_MAX_ROWS, type TempleSchedule } from "./temple-schedule.types.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");

const scheduleSchema = Joi.object({
  darshan: Joi.string().trim().max(160).allow("").required(),
  title: Joi.string().trim().max(80).allow("").required(),
  note: Joi.string().trim().max(200).allow("").required(),
  rows: Joi.array()
    .items(
      Joi.object({
        time: Joi.string().trim().max(40).required(),
        name: Joi.string().trim().max(120).required(),
      }),
    )
    .max(TEMPLE_SCHEDULE_MAX_ROWS)
    .required(),
});

/** Website owner: /api/websites/:id/temple-schedule — the Temple Connect daily pooja schedule. */
const templeScheduleRouter = Router({ mergeParams: true });
templeScheduleRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER), websiteParams);

templeScheduleRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ schedule: await templeScheduleService.get(String(req.params.id), req.user!) });
  }),
);

templeScheduleRouter.put(
  "/",
  validate(scheduleSchema),
  handle(async (req, res) => {
    res.json({ schedule: await templeScheduleService.update(String(req.params.id), req.user!, req.body as TempleSchedule) });
  }),
);

export default templeScheduleRouter;
