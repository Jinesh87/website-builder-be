import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { enquiryReplySchema } from "../contact/contact.validator.js";
import { crmController as crm } from "./controllers/crm.controller.js";
import { crmExtrasController as extras, receiveLeadFiles } from "./controllers/crm-extras.controller.js";
import {
  followUpCreateSchema,
  followUpDueSchema,
  followUpParamsSchema,
  followUpRangeSchema,
  followUpUpdateSchema,
  leadActivitySchema,
  leadTeamSchema,
  teamParamsSchema,
  teamSchema,
  leadAssignSchema,
  leadCreateSchema,
  leadCustomerSchema,
  leadFileParamsSchema,
  leadListSchema,
  leadParamsSchema,
  leadUpdateSchema,
  reportSchema,
} from "./validators/crm.validator.js";

const byLead = validate(leadParamsSchema, "params");

/** Owner and staff: /api/crm — leads of all the company's websites (CRM app). */
const crmRouter = Router();
crmRouter.use(authenticate, authorize(UserRole.CLIENT, UserRole.STAFF));

crmRouter.get("/meta", crm.meta);
crmRouter.get("/leads", validate(leadListSchema, "query"), crm.list);
crmRouter.post("/teams", validate(teamSchema), crm.createTeam);
crmRouter.put("/teams/:teamId", validate(teamParamsSchema, "params"), validate(teamSchema), crm.updateTeam);
crmRouter.delete("/teams/:teamId", validate(teamParamsSchema, "params"), crm.removeTeam);
crmRouter.get("/board", validate(leadListSchema, "query"), crm.board);
crmRouter.get("/follow-ups", validate(followUpRangeSchema, "query"), crm.followUpsInRange);
crmRouter.get("/follow-ups/due", validate(followUpDueSchema, "query"), crm.followUpsDue);
crmRouter.patch("/follow-ups/:followUpId", validate(followUpParamsSchema, "params"), validate(followUpUpdateSchema), crm.updateFollowUp);
crmRouter.delete("/follow-ups/:followUpId", validate(followUpParamsSchema, "params"), crm.removeFollowUp);
crmRouter.post("/leads", validate(leadCreateSchema), crm.create);
crmRouter.get("/leads/:id", byLead, crm.get);
crmRouter.patch("/leads/:id", byLead, validate(leadUpdateSchema), crm.update);
crmRouter.post("/leads/:id/assign", byLead, validate(leadAssignSchema), crm.assign);
crmRouter.post("/leads/:id/activity", byLead, validate(leadActivitySchema), crm.log);
crmRouter.post("/leads/:id/reply", rateLimit({ name: "crm-lead-reply", max: 60, windowSeconds: 60 * 60 }), byLead, validate(enquiryReplySchema), crm.reply);
crmRouter.post("/leads/:id/team", byLead, validate(leadTeamSchema), crm.setTeam);
crmRouter.post("/leads/:id/take", byLead, crm.take);
crmRouter.post("/leads/:id/follow-ups", byLead, validate(followUpCreateSchema), crm.addFollowUp);
crmRouter.delete("/leads/:id", byLead, crm.remove);
crmRouter.get("/leads/:id/files/:fileId", validate(leadFileParamsSchema, "params"), crm.file);
crmRouter.delete("/leads/:id/files/:fileId", validate(leadFileParamsSchema, "params"), extras.removeFile);
crmRouter.post("/leads/:id/files", rateLimit({ name: "crm-lead-files", max: 120, windowSeconds: 60 * 60 }), byLead, receiveLeadFiles, extras.addFiles);
crmRouter.get("/leads/:id/customer-matches", byLead, extras.customerMatches);
crmRouter.post("/leads/:id/customer", byLead, validate(leadCustomerSchema), extras.convert);
crmRouter.get("/reports", validate(reportSchema, "query"), extras.report);

export default crmRouter;
