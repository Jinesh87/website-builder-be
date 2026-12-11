import { Router, type NextFunction, type Request, type Response } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { teamService } from "./team.service.js";
import type { AddStaffInput, UpdateStaffInput } from "./team.types.js";
import { addStaffSchema, staffEnabledSchema, staffParamsSchema, updateStaffSchema } from "./team.validator.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const byStaff = validate(staffParamsSchema, "params");
const clientIdOf = (req: Request) => req.user!.clientId!;
const staffIdOf = (req: Request) => String(req.params.userId);

/** Client owner: /api/account/team — the staff logins of their company. */
const teamRouter = Router();
teamRouter.use(authenticate, authorize(UserRole.CLIENT));

teamRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ members: await teamService.list(clientIdOf(req)) });
  }),
);
teamRouter.post(
  "/",
  rateLimit({ name: "team-add", max: 30, windowSeconds: 60 * 60 }),
  validate(addStaffSchema),
  handle(async (req, res) => {
    res.status(201).json(await teamService.add(clientIdOf(req), req.body as AddStaffInput, req.user!.id));
  }),
);
teamRouter.patch(
  "/:userId",
  byStaff,
  validate(updateStaffSchema),
  handle(async (req, res) => {
    res.json({ member: await teamService.update(clientIdOf(req), staffIdOf(req), req.body as UpdateStaffInput) });
  }),
);
teamRouter.put(
  "/:userId/enabled",
  byStaff,
  validate(staffEnabledSchema),
  handle(async (req, res) => {
    const { enabled } = req.body as { enabled: boolean };
    res.json({ member: await teamService.setEnabled(clientIdOf(req), staffIdOf(req), enabled, req.user!.id) });
  }),
);
teamRouter.post(
  "/:userId/invite",
  rateLimit({ name: "team-invite", max: 20, windowSeconds: 60 * 60 }),
  byStaff,
  handle(async (req, res) => {
    res.json(await teamService.resendInvite(clientIdOf(req), staffIdOf(req)));
  }),
);
teamRouter.delete(
  "/:userId",
  byStaff,
  handle(async (req, res) => {
    await teamService.remove(clientIdOf(req), staffIdOf(req), req.user!.id);
    res.status(204).end();
  }),
);

export default teamRouter;
