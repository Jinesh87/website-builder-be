import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { requireModule } from "../client-modules/services/require-module.js";
import { accountsBooksRouter } from "./accounts-books.routes.js";
import { accountsController as accounts } from "./controllers/accounts.controller.js";
import {
  accountsRecordParamsSchema,
  invoiceVersionParamsSchema,
  accountsSettingsSchema,
  accountsSiteParamsSchema,
  invoiceCancelSchema,
  invoiceCreateSchema,
  invoiceUpdateSchema,
  invoiceEmailSchema,
  invoicesQuerySchema,
  itemCreateSchema,
  itemsQuerySchema,
  itemUpdateSchema,
  purchaseCreateSchema,
  purchaseReturnSchema,
  purchasesQuerySchema,
} from "./validators/accounts.validator.js";
import { ACCOUNTS_RULES } from "../team/rules/accounts-rules.js";
import { staffGate } from "../team/staff-gate.js";

const bySite = validate(accountsSiteParamsSchema, "params");
const byRecord = validate(accountsRecordParamsSchema, "params");
const emailLimit = rateLimit({ name: "accounts-invoice-email", max: 60, windowSeconds: 60 * 60, perUser: true });
const pdfLimit = rateLimit({ name: "accounts-invoice-pdf", max: 60, windowSeconds: 10 * 60, perUser: true });

/** Website owner: /api/websites/:id/accounts — invoices, items and purchases, with or without a shop. */
export const accountsRouter = Router({ mergeParams: true });
accountsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(ACCOUNTS_RULES));

// Parts of Accounts the client can turn off under Apps.
accountsRouter.use("/quotations", bySite, requireModule("accounts.quotations"));
accountsRouter.use(["/purchases", "/people/suppliers"], bySite, requireModule("accounts.purchases"));
accountsRouter.use("/expenses", bySite, requireModule("accounts.expenses"));
accountsRouter.use("/report", bySite, requireModule("accounts.reports"));

accountsRouter.get("/settings", bySite, accounts.settings);
accountsRouter.patch("/settings", bySite, validate(accountsSettingsSchema), accounts.updateSettings);

accountsRouter.get("/items", bySite, validate(itemsQuerySchema, "query"), accounts.items);
accountsRouter.post("/items", bySite, validate(itemCreateSchema), accounts.createItem);
accountsRouter.put("/items/:recordId", byRecord, validate(itemUpdateSchema), accounts.updateItem);
accountsRouter.delete("/items/:recordId", byRecord, accounts.removeItem);

accountsRouter.get("/invoices", bySite, validate(invoicesQuerySchema, "query"), accounts.invoices);
accountsRouter.post("/invoices", bySite, validate(invoiceCreateSchema), accounts.createInvoice);
// The invoice as it will print, before it is saved.
accountsRouter.post("/invoices/preview", bySite, validate(invoiceCreateSchema), accounts.previewNewInvoice);
accountsRouter.post("/invoices/:recordId/preview", byRecord, validate(invoiceUpdateSchema), accounts.previewChangedInvoice);
accountsRouter.get("/invoices/:recordId", byRecord, accounts.invoice);
accountsRouter.put("/invoices/:recordId", byRecord, validate(invoiceUpdateSchema), accounts.updateInvoice);
accountsRouter.post("/invoices/:recordId/cancel", byRecord, validate(invoiceCancelSchema), accounts.cancelInvoice);
accountsRouter.get("/invoices/:recordId/print", byRecord, accounts.invoicePage);
accountsRouter.get("/invoices/:recordId/versions/:version", validate(invoiceVersionParamsSchema, "params"), accounts.invoiceVersion);
accountsRouter.get("/invoices/:recordId/pdf", byRecord, pdfLimit, accounts.invoicePdf);
accountsRouter.post("/invoices/:recordId/email", byRecord, emailLimit, validate(invoiceEmailSchema), accounts.emailInvoice);

accountsRouter.get("/purchases", bySite, validate(purchasesQuerySchema, "query"), accounts.purchases);
accountsRouter.post("/purchases", bySite, validate(purchaseCreateSchema), accounts.createPurchase);
accountsRouter.get("/purchases/:recordId", byRecord, accounts.purchase);
accountsRouter.post("/purchases/:recordId/returns", byRecord, validate(purchaseReturnSchema), accounts.returnPurchase);

accountsRouter.use(accountsBooksRouter);
