import { Router } from "express";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { accountsBooksController as books } from "./controllers/accounts-books.controller.js";
import {
  billPaymentParamsSchema,
  billPaymentsParamsSchema,
  expenseSchema,
  expensesQuerySchema,
  lookalikesSchema,
  mergeSchema,
  partiesQuerySchema,
  partyKindParamsSchema,
  partyParamsSchema,
  partySchema,
  paymentSchema,
  quotationEmailSchema,
  quotationInvoiceSchema,
  quotationSchema,
  quotationStatusSchema,
  quotationVersionParamsSchema,
  quotationsQuerySchema,
  reportFileParamsSchema,
  reportFileQuerySchema,
  reportQuerySchema,
  websiteCustomerParamsSchema,
} from "./validators/accounts-books.validator.js";
import { accountsRecordParamsSchema, accountsSiteParamsSchema } from "./validators/accounts.validator.js";

const bySite = validate(accountsSiteParamsSchema, "params");
const byRecord = validate(accountsRecordParamsSchema, "params");
const byKind = validate(partyKindParamsSchema, "params");
const byParty = validate(partyParamsSchema, "params");
const emailLimit = rateLimit({ name: "accounts-quotation-email", max: 60, windowSeconds: 60 * 60, perUser: true });
const fileLimit = rateLimit({ name: "accounts-books-file", max: 60, windowSeconds: 10 * 60, perUser: true });

/** The second half of /api/websites/:id/accounts. Mounted by accountsRouter, which signs the user in first. */
export const accountsBooksRouter = Router({ mergeParams: true });

accountsBooksRouter.get("/quotations", bySite, validate(quotationsQuerySchema, "query"), books.quotations);
accountsBooksRouter.post("/quotations", bySite, validate(quotationSchema), books.createQuotation);
accountsBooksRouter.post("/quotations/preview", bySite, validate(quotationSchema), books.previewQuotation);
accountsBooksRouter.post("/quotations/:recordId/preview", byRecord, validate(quotationSchema), books.previewQuotation);
accountsBooksRouter.get("/quotations/:recordId", byRecord, books.quotation);
accountsBooksRouter.put("/quotations/:recordId", byRecord, validate(quotationSchema), books.updateQuotation);
accountsBooksRouter.put("/quotations/:recordId/status", byRecord, validate(quotationStatusSchema), books.quotationStatus);
const byVersion = validate(quotationVersionParamsSchema, "params");
accountsBooksRouter.get("/quotations/:recordId/versions/:revision", byVersion, books.quotationVersion);
accountsBooksRouter.get("/quotations/:recordId/versions/:revision/print", byVersion, books.quotationVersionPage);
accountsBooksRouter.get("/quotations/:recordId/versions/:revision/pdf", byVersion, fileLimit, books.quotationVersionPdf);
accountsBooksRouter.post("/quotations/:recordId/invoice", byRecord, validate(quotationInvoiceSchema), books.invoiceQuotation);
accountsBooksRouter.get("/quotations/:recordId/print", byRecord, books.quotationPage);
accountsBooksRouter.get("/quotations/:recordId/pdf", byRecord, fileLimit, books.quotationPdf);
accountsBooksRouter.post("/quotations/:recordId/email", byRecord, emailLimit, validate(quotationEmailSchema), books.emailQuotation);

accountsBooksRouter.get("/expenses", bySite, validate(expensesQuerySchema, "query"), books.expenses);
accountsBooksRouter.post("/expenses", bySite, validate(expenseSchema), books.createExpense);
accountsBooksRouter.put("/expenses/:recordId", byRecord, validate(expenseSchema), books.updateExpense);
accountsBooksRouter.delete("/expenses/:recordId", byRecord, books.removeExpense);

accountsBooksRouter.get("/report", bySite, validate(reportQuerySchema, "query"), books.report);
accountsBooksRouter.get("/report/dues", bySite, books.dues);
accountsBooksRouter.get("/report/file/:format", validate(reportFileParamsSchema, "params"), validate(reportFileQuerySchema, "query"), fileLimit, books.reportFile);

accountsBooksRouter.post("/website-customers/:shopCustomerId", validate(websiteCustomerParamsSchema, "params"), books.websiteCustomer);

accountsBooksRouter.post("/:bill/:recordId/payments", validate(billPaymentsParamsSchema, "params"), validate(paymentSchema), books.recordPayment);
accountsBooksRouter.delete("/:bill/:recordId/payments/:paymentId", validate(billPaymentParamsSchema, "params"), books.removePayment);

accountsBooksRouter.get("/people/:kind", byKind, validate(partiesQuerySchema, "query"), books.parties);
accountsBooksRouter.post("/people/:kind", byKind, validate(partySchema), books.createParty);
accountsBooksRouter.post("/people/:kind/lookalikes", byKind, validate(lookalikesSchema), books.lookalikes);
accountsBooksRouter.get("/people/:kind/:recordId", byParty, books.party);
accountsBooksRouter.put("/people/:kind/:recordId", byParty, validate(partySchema), books.updateParty);
accountsBooksRouter.delete("/people/:kind/:recordId", byParty, books.removeParty);
accountsBooksRouter.post("/people/:kind/:recordId/merge", byParty, validate(mergeSchema), books.mergeParty);
