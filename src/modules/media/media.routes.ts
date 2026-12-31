import { Router } from "express";
import { MediaKind } from "../../common/constants/media.js";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { receiveFile } from "../../common/middleware/receive-file.js";
import { validate } from "../../common/middleware/validate.js";
import { mediaBulkController } from "./controllers/media-bulk.controller.js";
import { mediaClientsController } from "./controllers/media-clients.controller.js";
import { mediaCopyController } from "./controllers/media-copy.controller.js";
import { mediaController } from "./controllers/media.controller.js";
import { MAX_BYTES_BY_KIND, MAX_UPLOAD_BYTES } from "./services/media.service.js";
import {
  bulkDeleteMediaSchema,
  copyMediaToClientSchema,
  createFolderSchema,
  folderIdParamsSchema,
  generateVariationsSchema,
  listFoldersQuerySchema,
  listMediaClientsQuerySchema,
  listMediaQuerySchema,
  mediaIdParamsSchema,
  updateFolderSchema,
  updateMediaSchema,
  uploadMediaSchema,
} from "./validators/media.validator.js";
import { MEDIA_RULES } from "../team/rules/website-rules.js";
import { staffGate } from "../team/staff-gate.js";

const tooLarge = (mb: number) => ({ message: `This file is too large. The limit is ${mb} MB.`, code: "FILE_TOO_LARGE" });
// Library uploads go to a temp file: videos can be 50 MB, and several at once would fill the server's memory.
const receiveUpload = receiveFile({ maxBytes: MAX_UPLOAD_BYTES, tooLarge, toDisk: true });
// AI variations take one picture, which stays small, so it is kept in memory.
const receiveImage = receiveFile({ maxBytes: MAX_BYTES_BY_KIND[MediaKind.IMAGE], tooLarge });

const mediaRouter = Router();
const byId = validate(mediaIdParamsSchema, "params");
const byFolderId = validate(folderIdParamsSchema, "params");

// Public: website pages embed these URLs. Must stay above the auth middleware.
mediaRouter.get("/files/:id", byId, mediaController.serve);

/** Shared by Super Admin and clients; the service limits clients to their own media. */
mediaRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(MEDIA_RULES));

mediaRouter.get("/", validate(listMediaQuerySchema, "query"), mediaController.list);
// Super Admin: each client's file count and storage, to open one client's library at a time.
mediaRouter.get(
  "/clients",
  authorize(UserRole.SUPER_ADMIN),
  validate(listMediaClientsQuerySchema, "query"),
  mediaClientsController.list,
);
mediaRouter.post(
  "/",
  rateLimit({ name: "media-upload", max: 200, windowSeconds: 60 * 60 }),
  receiveUpload,
  validate(uploadMediaSchema),
  mediaController.upload,
);
mediaRouter.post(
  "/variations",
  rateLimit({ name: "media-variations", max: 30, windowSeconds: 60 * 60 }),
  receiveImage,
  validate(generateVariationsSchema),
  mediaController.generateVariations,
);
// Delete several files at once; files still in use are kept and listed back.
mediaRouter.post(
  "/bulk-delete",
  rateLimit({ name: "media-bulk-delete", max: 20, windowSeconds: 60 }),
  validate(bulkDeleteMediaSchema),
  mediaBulkController.remove,
);
// Super Admin: use another client's file for this client's website or template; copies it (once) into their library.
mediaRouter.post(
  "/:id/copy-to-client",
  authorize(UserRole.SUPER_ADMIN),
  rateLimit({ name: "media-copy-to-client", max: 300, windowSeconds: 60 * 60 }),
  byId,
  validate(copyMediaToClientSchema),
  mediaCopyController.copyToClient,
);
mediaRouter.patch("/:id", byId, validate(updateMediaSchema), mediaController.update);
mediaRouter.get("/:id/usage", byId, mediaController.usage);
mediaRouter.delete("/:id", byId, mediaController.remove);

mediaRouter.get("/folders", validate(listFoldersQuerySchema, "query"), mediaController.listFolders);
mediaRouter.post("/folders", validate(createFolderSchema), mediaController.createFolder);
mediaRouter.patch("/folders/:folderId", byFolderId, validate(updateFolderSchema), mediaController.renameFolder);
mediaRouter.delete("/folders/:folderId", byFolderId, mediaController.deleteFolder);

export default mediaRouter;
