import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { stockAlertTemplateController as templates } from "./controllers/stock-alert-template.controller.js";
import { stockAlertController } from "./controllers/stock-alert.controller.js";
import {
  stockAlertActiveSchema,
  stockAlertItemParamsSchema,
  stockAlertParamsSchema,
  stockAlertTemplateFieldsSchema,
  stockAlertTemplateParamsSchema,
  stockAlertTemplateSchema,
} from "./validators/shop-requests.validator.js";

const bySite = validate(stockAlertParamsSchema, "params");
const byTemplate = validate(stockAlertTemplateParamsSchema, "params");

/** Website owner: /api/websites/:id/stock-alerts — who is waiting for out-of-stock items. */
const stockAlertsRouter = Router({ mergeParams: true });
stockAlertsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));

stockAlertsRouter.get("/", bySite, stockAlertController.overview);
stockAlertsRouter.get("/waiting", bySite, stockAlertController.waitingCounts);
// Alert email templates (before /:itemId so "email" is not read as an item id).
stockAlertsRouter.get("/email", bySite, templates.settings);
stockAlertsRouter.put("/email/active", bySite, validate(stockAlertActiveSchema), templates.setActive);
stockAlertsRouter.post("/email/preview", bySite, validate(stockAlertTemplateFieldsSchema), templates.preview);
stockAlertsRouter.post("/email/test", bySite, validate(stockAlertTemplateFieldsSchema), templates.sendTest);
stockAlertsRouter.post("/email/templates", bySite, validate(stockAlertTemplateSchema), templates.create);
stockAlertsRouter.put("/email/templates/:templateId", byTemplate, validate(stockAlertTemplateSchema), templates.update);
stockAlertsRouter.delete("/email/templates/:templateId", byTemplate, templates.remove);
stockAlertsRouter.delete("/:itemId", validate(stockAlertItemParamsSchema, "params"), stockAlertController.remove);

export default stockAlertsRouter;
