import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { FREE_CONNECTS_LIMITS, freeConnectsService, type GiveFreeConnectsInput } from "./services/free-connects.service.js";

const giveSchema = Joi.object({
  rupees: Joi.number().integer().min(1).max(FREE_CONNECTS_LIMITS.maxRupees).required(),
  expiresOn: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).message("Use a date like 2027-01-07").required(),
  note: Joi.string().trim().max(200).allow("", null),
});
const params = validate(Joi.object({ id: Joi.string().uuid().required(), grantId: Joi.string().uuid() }), "params");

type Handler = (req: Request) => Promise<unknown>;
const handle = (run: Handler) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await run(req));
  } catch (error) {
    next(error);
  }
};

/** /api/admin/clients/:id/free-connects: Super Admin gives, lists and cancels a company's free connects. */
const freeConnectsRouter = Router({ mergeParams: true });
freeConnectsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN));
freeConnectsRouter.get("/", params, handle((req) => freeConnectsService.list(String(req.params.id))));
freeConnectsRouter.post(
  "/",
  params,
  validate(giveSchema),
  handle(async (req) => ({ grant: await freeConnectsService.give(String(req.params.id), req.user!.id, req.body as GiveFreeConnectsInput) })),
);
freeConnectsRouter.post(
  "/:grantId/cancel",
  params,
  handle(async (req) => ({ grant: await freeConnectsService.cancel(String(req.params.id), String(req.params.grantId), req.user!.id) })),
);

export default freeConnectsRouter;
