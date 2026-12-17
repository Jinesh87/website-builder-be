import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { authenticateShopCustomer } from "../shop/middleware/authenticate-shop-customer.js";
import { giftCardAdminController as admin } from "./controllers/gift-card-admin.controller.js";
import { giftCardShopController as shop } from "./controllers/gift-card-shop.controller.js";
import {
  giftCardAdminCardParamsSchema,
  giftCardAdminUpdateSchema,
  giftCardCheckSchema,
  giftCardConfirmSchema,
  giftCardIssueSchema,
  giftCardPurchaseSchema,
  giftCardRecipientUpdateSchema,
  giftCardSettingsSchema,
  giftCardSentQuerySchema,
  giftCardShopCardParamsSchema,
  giftCardShopParamsSchema,
  giftCardSiteParamsSchema,
} from "./validators/gift-card.validator.js";

const MINUTE = 60;
const bySite = validate(giftCardSiteParamsSchema, "params");
const byCard = validate(giftCardAdminCardParamsSchema, "params");

/** Website owner: /api/websites/:id/gift-cards — Shop → Gift cards. */
export const giftCardAdminRouter = Router({ mergeParams: true });
giftCardAdminRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));
giftCardAdminRouter.get("/settings", bySite, admin.settings);
giftCardAdminRouter.patch("/settings", bySite, validate(giftCardSettingsSchema), admin.updateSettings);
giftCardAdminRouter.get("/summary", bySite, admin.summary);
giftCardAdminRouter.get("/cards", bySite, admin.list);
giftCardAdminRouter.post("/cards", bySite, validate(giftCardIssueSchema), admin.issue);
giftCardAdminRouter.get("/cards/:giftCardId", byCard, admin.detail);
giftCardAdminRouter.patch("/cards/:giftCardId", byCard, validate(giftCardAdminUpdateSchema), admin.update);
giftCardAdminRouter.post("/cards/:giftCardId/resend", byCard, rateLimit({ name: "gift-card-admin-resend", max: 20, windowSeconds: 10 * MINUTE, perUser: true }), admin.resend);

const byShop = validate(giftCardShopParamsSchema, "params");
const byShopCard = validate(giftCardShopCardParamsSchema, "params");

/** Live site: /api/shop/:websiteId/gift-cards — the account page's Gift cards tab and the balance check. */
export const giftCardShopRouter = Router({ mergeParams: true });
// Codes are the only thing protecting a card, so wrong guesses are slowed down hard.
giftCardShopRouter.post("/check", byShop, rateLimit({ name: "gift-card-check", max: 12, windowSeconds: 10 * MINUTE }), validate(giftCardCheckSchema), shop.check);
giftCardShopRouter.get("/", byShop, authenticateShopCustomer, shop.list);
giftCardShopRouter.get("/sent", byShop, authenticateShopCustomer, validate(giftCardSentQuerySchema, "query"), shop.sent);
giftCardShopRouter.post(
  "/",
  byShop,
  authenticateShopCustomer,
  rateLimit({ name: "gift-card-buy", max: 10, windowSeconds: MINUTE }),
  validate(giftCardPurchaseSchema),
  shop.buy,
);
giftCardShopRouter.post(
  "/confirm",
  byShop,
  authenticateShopCustomer,
  rateLimit({ name: "gift-card-confirm", max: 30, windowSeconds: MINUTE }),
  validate(giftCardConfirmSchema),
  shop.confirm,
);
giftCardShopRouter.patch(
  "/:giftCardId",
  byShopCard,
  authenticateShopCustomer,
  rateLimit({ name: "gift-card-edit", max: 20, windowSeconds: 10 * MINUTE }),
  validate(giftCardRecipientUpdateSchema),
  shop.update,
);
giftCardShopRouter.post(
  "/:giftCardId/send",
  byShopCard,
  authenticateShopCustomer,
  rateLimit({ name: "gift-card-send", max: 10, windowSeconds: 10 * MINUTE }),
  shop.sendNow,
);
