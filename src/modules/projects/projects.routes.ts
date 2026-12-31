import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { receiveFile } from "../../common/middleware/receive-file.js";
import { validate } from "../../common/middleware/validate.js";
import { projectAccountsController as accounts } from "./controllers/project-accounts.controller.js";
import { projectReportController as reports } from "./controllers/project-report.controller.js";
import { projectStockController as stock } from "./controllers/project-stock.controller.js";
import { projectsController as projects } from "./controllers/projects.controller.js";
import { projectWorkflowsController as workflows } from "./controllers/project-workflows.controller.js";
import { MAX_UPLOAD_BYTES } from "../media/services/media.service.js";
import { projectStaffGate } from "./project-staff-gate.js";
import { projectsRecordParamsSchema, projectsSiteParamsSchema, workflowSchema } from "./validators/project-workflows.validator.js";
import {
  claimAddSchema,
  claimParamsSchema,
  fileAddSchema,
  fileParamsSchema,
  ordersQuerySchema,
  projectCreateSchema,
  projectReportFileSchema,
  projectReportQuerySchema,
  projectDetailsSchema,
  projectParamsSchema,
  projectsQuerySchema,
  projectStagesSchema,
  projectStatusSchema,
  purchaseAddSchema,
  purchaseParamsSchema,
  purchasesQuerySchema,
  stockParamsSchema,
  stockQuerySchema,
  stockReturnSchema,
  stockTakeSchema,
  sendBackSchema,
  stageChangeSchema,
  stageParamsSchema,
  taskAddSchema,
  taskParamsSchema,
  taskSetSchema,
} from "./validators/projects.validator.js";

const uploadLimit = rateLimit({ name: "project-upload", max: 200, windowSeconds: 60 * 60 });
const fileLimit = rateLimit({ name: "project-report-file", max: 60, windowSeconds: 60 * 60 });
const receiveUpload = receiveFile({
  maxBytes: MAX_UPLOAD_BYTES,
  tooLarge: (mb) => ({ message: `This file is too large. The limit is ${mb} MB.`, code: "FILE_TOO_LARGE" }),
  toDisk: true,
});
const bySite = validate(projectsSiteParamsSchema, "params");
const byRecord = validate(projectsRecordParamsSchema, "params");

/** Website owner: /api/websites/:id/projects. Needs the Projects app (checked in the services). */
export const projectsRouter = Router({ mergeParams: true });
projectsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF));
// Staff: only what the owner allowed them (project-staff-rules.ts).
projectsRouter.use(projectStaffGate);

projectsRouter.get("/people", bySite, workflows.people);
projectsRouter.get("/workflows", bySite, workflows.list);
projectsRouter.post("/workflows", bySite, validate(workflowSchema), workflows.create);
projectsRouter.get("/workflows/:recordId", byRecord, workflows.get);
projectsRouter.put("/workflows/:recordId", byRecord, validate(workflowSchema), workflows.update);
projectsRouter.delete("/workflows/:recordId", byRecord, workflows.remove);

const byProject = validate(projectParamsSchema, "params");
const byStage = validate(stageParamsSchema, "params");
const byTask = validate(taskParamsSchema, "params");
const stage = "/list/:recordId/stages/:stageId";

// Projects live under /list so their ids never clash with /workflows or /people.
projectsRouter.get("/list", bySite, validate(projectsQuerySchema, "query"), projects.list);
projectsRouter.post("/list", bySite, validate(projectCreateSchema), projects.create);
projectsRouter.get("/list/:recordId", byProject, projects.get);
projectsRouter.put("/list/:recordId", byProject, validate(projectDetailsSchema), projects.update);
projectsRouter.post("/list/:recordId/status", byProject, validate(projectStatusSchema), projects.setStatus);
// This project's own stages (the template stays as it is), and the final approval.
projectsRouter.put("/list/:recordId/stages", byProject, validate(projectStagesSchema), projects.setStages);
projectsRouter.post("/list/:recordId/close", byProject, projects.close);
projectsRouter.delete("/list/:recordId", byProject, projects.remove);

projectsRouter.patch(stage, byStage, validate(stageChangeSchema), projects.change);
projectsRouter.post(`${stage}/tasks`, byStage, validate(taskAddSchema), projects.addTask);
projectsRouter.patch(`${stage}/tasks/:taskId`, byTask, validate(taskSetSchema), projects.setTask);
projectsRouter.delete(`${stage}/tasks/:taskId`, byTask, projects.removeTask);
projectsRouter.post(`${stage}/files`, byStage, validate(fileAddSchema), projects.attach);
projectsRouter.post(`${stage}/upload`, uploadLimit, byStage, receiveUpload, projects.upload);
projectsRouter.delete(`${stage}/files/:mediaId`, validate(fileParamsSchema, "params"), projects.detach);
projectsRouter.post(`${stage}/complete`, byStage, projects.complete);
projectsRouter.post(`${stage}/approve`, byStage, projects.approve);
projectsRouter.post(`${stage}/send-back`, byStage, validate(sendBackSchema), projects.sendBack);

// All projects together: figures on screen, and as a PDF or spreadsheet.
projectsRouter.get("/report", bySite, validate(projectReportQuerySchema, "query"), reports.report);
projectsRouter.get("/report/file/:format", validate(projectReportFileSchema, "params"), validate(projectReportQuerySchema, "query"), fileLimit, reports.file);

// Accounts side: start from a quotation, bill stages, count purchases.
projectsRouter.get("/quotations", bySite, accounts.quotations);
projectsRouter.get("/orders", bySite, validate(ordersQuerySchema, "query"), accounts.orders);
projectsRouter.get("/purchases", bySite, validate(purchasesQuerySchema, "query"), accounts.purchases);
projectsRouter.post("/list/:recordId/purchases", byProject, validate(purchaseAddSchema), accounts.addPurchase);
projectsRouter.delete("/list/:recordId/purchases/:purchaseId", validate(purchaseParamsSchema, "params"), accounts.removePurchase);
projectsRouter.post(`${stage}/bill`, byStage, accounts.bill);
projectsRouter.post(`${stage}/claims`, byStage, validate(claimAddSchema), accounts.addClaim);
projectsRouter.delete(`${stage}/claims/:lineId`, validate(claimParamsSchema, "params"), accounts.removeClaim);

// Stock from the shop's inventory used for a project.
projectsRouter.get("/stock-items", bySite, validate(stockQuerySchema, "query"), stock.choices);
projectsRouter.post("/list/:recordId/stock", byProject, validate(stockTakeSchema), stock.take);
projectsRouter.post("/list/:recordId/stock/:itemId/return", validate(stockParamsSchema, "params"), validate(stockReturnSchema), stock.giveBack);
