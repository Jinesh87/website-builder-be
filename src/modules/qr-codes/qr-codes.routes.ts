import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { qrCodeController } from "./controllers/qr-code.controller.js";
import { qrCodeSchema, qrItemParamsSchema, qrWebsiteParamsSchema } from "./validators/qr-code.validator.js";

const bySite = validate(qrWebsiteParamsSchema, "params");
const byItem = validate(qrItemParamsSchema, "params");

/** Website owner: /api/websites/:id/qr-codes — QR codes saved for one website. */
const qrCodesRouter = Router({ mergeParams: true });
qrCodesRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));

qrCodesRouter.get("/", bySite, qrCodeController.list);
qrCodesRouter.post("/", bySite, validate(qrCodeSchema), qrCodeController.create);
qrCodesRouter.put("/:itemId", byItem, validate(qrCodeSchema), qrCodeController.update);
qrCodesRouter.delete("/:itemId", byItem, qrCodeController.remove);

export default qrCodesRouter;
