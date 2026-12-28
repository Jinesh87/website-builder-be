import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { receiveFile } from "../../common/middleware/receive-file.js";
import { validate } from "../../common/middleware/validate.js";
import { requireModule } from "../client-modules/services/require-module.js";
import { connectController as connect } from "./controllers/connect.controller.js";
import { connectKeysController as connectKeys } from "./controllers/connect-keys.controller.js";
import { productionController as production } from "./controllers/production.controller.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { MAX_RELEASE_ZIP_BYTES } from "./utils/release-zip.js";
import {
  connectKeyParamsSchema,
  connectKeySchema,
  connectUploadSchema,
  jobSchema,
  nextRevisionQuerySchema,
  productionJobParamsSchema,
  productionReleaseParamsSchema,
  productionSiteParamsSchema,
  releaseSchema,
  uploadSchema,
} from "./validators/production.validator.js";

const receiveZip = receiveFile({
  maxBytes: MAX_RELEASE_ZIP_BYTES,
  tooLarge: (limitMb) => ({ message: `A release zip can be up to ${limitMb} MB.`, code: "RELEASE_TOO_LARGE" }),
});

/** Website owner: /api/websites/:id/production — Production QR jobs and their releases. */
const productionRouter = Router({ mergeParams: true });
productionRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));
productionRouter.use(validate(productionSiteParamsSchema.unknown(true), "params"), requireModule("production"));

productionRouter.get("/", production.list);
productionRouter.post("/releases", receiveZip, validate(uploadSchema), production.upload);
productionRouter.put("/jobs/:jobId", validate(productionJobParamsSchema, "params"), validate(jobSchema), production.updateJob);
productionRouter.put("/releases/:releaseId", validate(productionReleaseParamsSchema, "params"), validate(releaseSchema), production.updateRelease);
productionRouter.delete("/releases/:releaseId", validate(productionReleaseParamsSchema, "params"), production.removeRelease);
productionRouter.get("/connect-keys", connectKeys.list);
productionRouter.post("/extension", rateLimit({ name: "sketchup-extension", max: 30, windowSeconds: 600, perUser: true }), connectKeys.download);
productionRouter.post("/connect-keys", validate(connectKeySchema), connectKeys.create);
productionRouter.delete("/connect-keys/:keyId", validate(connectKeyParamsSchema, "params"), connectKeys.remove);

export default productionRouter;

/** The SketchUp extension: /api/production-connect, signed in with a website's connect code. */
export const productionConnectRouter = Router();
productionConnectRouter.use(rateLimit({ name: "production-connect", max: 120, windowSeconds: 600 }), connect.authenticate);
productionConnectRouter.get("/me", connect.me);
productionConnectRouter.get("/next-revision", validate(nextRevisionQuerySchema, "query"), connect.nextRevision);
productionConnectRouter.post("/releases", receiveZip, validate(connectUploadSchema), connect.upload);
