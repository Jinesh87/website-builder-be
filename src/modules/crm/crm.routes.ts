import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { enquiryReplySchema } from "../contact/contact.validator.js";
import { crmController as crm } from "./controllers/crm.controller.js";
import {
  leadActivitySchema,
  leadAssignSchema,
  leadCreateSchema,
  leadFileParamsSchema,
  leadListSchema,
  leadParamsSchema,
  leadUpdateSchema,
} from "./validators/crm.validator.js";

const byLead = validate(leadParamsSchema, "params");

/** Owner and staff: /api/crm — leads of all the company's websites (CRM app). */
const crmRouter = Router();
crmRouter.use(authenticate, authorize(UserRole.CLIENT, UserRole.STAFF));

crmRouter.get("/meta", crm.meta);
crmRouter.get("/leads", validate(leadListSchema, "query"), crm.list);
crmRouter.post("/leads", validate(leadCreateSchema), crm.create);
crmRouter.get("/leads/:id", byLead, crm.get);
crmRouter.patch("/leads/:id", byLead, validate(leadUpdateSchema), crm.update);
crmRouter.post("/leads/:id/assign", byLead, validate(leadAssignSchema), crm.assign);
crmRouter.post("/leads/:id/activity", byLead, validate(leadActivitySchema), crm.log);
crmRouter.post("/leads/:id/reply", rateLimit({ name: "crm-lead-reply", max: 60, windowSeconds: 60 * 60 }), byLead, validate(enquiryReplySchema), crm.reply);
crmRouter.delete("/leads/:id", byLead, crm.remove);
crmRouter.get("/leads/:id/files/:fileId", validate(leadFileParamsSchema, "params"), crm.file);

export default crmRouter;
