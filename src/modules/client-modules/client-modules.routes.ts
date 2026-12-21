import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { clientModulesController as modules } from "./controllers/client-modules.controller.js";
import {
  accountModuleParamsSchema,
  adminModuleSchema,
  clientModuleParamsSchema,
  clientModulesParamsSchema,
  installSchema,
} from "./validators/client-modules.validator.js";

/** /api/account/modules: the client installs and removes modules (Apps page). */
export const accountModulesRouter = Router();
accountModulesRouter.use(authenticate, authorize(UserRole.CLIENT, UserRole.PARTNER));
accountModulesRouter.get("/", modules.account.list);
accountModulesRouter.put("/:key", validate(accountModuleParamsSchema, "params"), validate(installSchema), modules.account.change);

/** /api/admin/clients/:id/modules: the Super Admin allows, blocks, installs and removes them for one client. */
export const adminClientModulesRouter = Router({ mergeParams: true });
adminClientModulesRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN));
adminClientModulesRouter.get("/", validate(clientModulesParamsSchema, "params"), modules.admin.list);
adminClientModulesRouter.put("/:key", validate(clientModuleParamsSchema, "params"), validate(adminModuleSchema), modules.admin.change);
