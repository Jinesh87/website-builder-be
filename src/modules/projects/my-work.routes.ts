import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { myWork } from "./services/my-work.service.js";

/** Staff: /api/account/my-work — the project stages given to them. */
export const myWorkRouter = Router();
myWorkRouter.use(authenticate, authorize(UserRole.STAFF));
myWorkRouter.get("/", async (req, res) => {
  res.json(await myWork(req.user!));
});
