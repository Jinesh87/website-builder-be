import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { loyaltyAdminController as admin } from "./controllers/loyalty-admin.controller.js";
import { publicLoyaltyRule } from "./controllers/loyalty-public.controller.js";
import {
  loyaltyAdjustSchema,
  loyaltyMemberParamsSchema,
  loyaltyPublicParamsSchema,
  loyaltySettingsSchema,
  loyaltySiteParamsSchema,
} from "./validators/shop-loyalty.validator.js";

const bySite = validate(loyaltySiteParamsSchema, "params");
const byMember = validate(loyaltyMemberParamsSchema, "params");

/** Website owner: /api/websites/:id/loyalty — Shop → Loyalty points. */
export const loyaltyAdminRouter = Router({ mergeParams: true });
loyaltyAdminRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));
loyaltyAdminRouter.get("/settings", bySite, admin.settings);
loyaltyAdminRouter.patch("/settings", bySite, validate(loyaltySettingsSchema), admin.updateSettings);
loyaltyAdminRouter.get("/summary", bySite, admin.summary);
loyaltyAdminRouter.get("/members", bySite, admin.members);
loyaltyAdminRouter.get("/members/:customerId", byMember, admin.history);
loyaltyAdminRouter.post("/members/:customerId/adjust", byMember, validate(loyaltyAdjustSchema), admin.adjust);

/** Live site: /api/shop/:websiteId/loyalty — the earning rate (balances come with /auth/account). */
export const loyaltyPublicRouter = Router({ mergeParams: true });
loyaltyPublicRouter.get(
  "/rule",
  validate(loyaltyPublicParamsSchema, "params"),
  rateLimit({ name: "shop-loyalty-rule", max: 120, windowSeconds: 60 }),
  publicLoyaltyRule,
);
