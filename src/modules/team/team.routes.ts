import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { teamController } from "./controllers/team.controller.js";
import { addStaffSchema, staffEnabledSchema, staffParamsSchema, updateStaffSchema } from "./validators/team.validator.js";

const HOUR = 60 * 60;
const byStaff = validate(staffParamsSchema, "params");

/** Client owner: /api/account/team — the staff logins of their company. */
const teamRouter = Router();
teamRouter.use(authenticate, authorize(UserRole.CLIENT));

teamRouter.get("/", teamController.list);
teamRouter.post("/", rateLimit({ name: "team-add", max: 30, windowSeconds: HOUR }), validate(addStaffSchema), teamController.add);
teamRouter.patch("/:userId", byStaff, validate(updateStaffSchema), teamController.update);
teamRouter.put("/:userId/enabled", byStaff, validate(staffEnabledSchema), teamController.setEnabled);
teamRouter.post("/:userId/invite", rateLimit({ name: "team-invite", max: 20, windowSeconds: HOUR }), byStaff, teamController.resendInvite);
teamRouter.delete("/:userId", byStaff, teamController.remove);

export default teamRouter;
