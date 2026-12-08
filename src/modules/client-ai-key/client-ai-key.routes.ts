import { Router } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { clientAiKeyController } from "./client-ai-key.controller.js";

const saveKeySchema = Joi.object({ apiKey: Joi.string().trim().min(20).max(400).pattern(/^\S+$/).required() });
const setAvailableSchema = Joi.object({ available: Joi.boolean().required() });
const idParams = validate(Joi.object({ id: Joi.string().uuid().required() }), "params");

/** /api/account/ai-key: the signed-in company's own OpenAI key. */
export const accountAiKeyRouter = Router();
accountAiKeyRouter.use(authenticate, authorize(UserRole.CLIENT, UserRole.PARTNER));
accountAiKeyRouter.get("/", clientAiKeyController.account.get);
accountAiKeyRouter.put("/", rateLimit({ name: "account-ai-key-save", max: 10, windowSeconds: 60 * 60, perUser: true }), validate(saveKeySchema), clientAiKeyController.account.save);
accountAiKeyRouter.delete("/", clientAiKeyController.account.remove);

/** /api/admin/clients/:id/ai-key: Super Admin switch and key for a company. */
export const adminClientAiKeyRouter = Router({ mergeParams: true });
adminClientAiKeyRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN), idParams);
adminClientAiKeyRouter.get("/", clientAiKeyController.admin.get);
adminClientAiKeyRouter.put("/", validate(saveKeySchema), clientAiKeyController.admin.save);
adminClientAiKeyRouter.delete("/", clientAiKeyController.admin.remove);
adminClientAiKeyRouter.patch("/available", validate(setAvailableSchema), clientAiKeyController.admin.setAvailable);
