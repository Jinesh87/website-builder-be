import { documentPreviewService } from "../services/document-preview.service.js";
import type { Request, Response } from "express";
import { accountsExpensesService } from "../services/accounts-expenses.service.js";
import { accountsInvoicesService } from "../services/accounts-invoices.service.js";
import { accountsPartiesService } from "../services/accounts-parties.service.js";
import { accountsPaymentsService } from "../services/accounts-payments.service.js";
import { accountsPurchasesService } from "../services/accounts-purchases.service.js";
import { accountsQuotationsService } from "../services/accounts-quotations.service.js";
import { accountsReportExportService } from "../services/accounts-report-export.service.js";
import { accountsReportsService } from "../services/accounts-reports.service.js";
import { quotationDeliveryService } from "../services/quotation-delivery.service.js";
import { quotationStatusService } from "../services/quotation-status.service.js";
import type { ReportPart } from "../utils/report-parts.js";
import type {
  ExpenseInput,
  PartyInput,
  PartyKind,
  PartyRef,
  PaymentInput,
  PaymentTarget,
  QuotationAction,
  QuotationInput,
  QuotationInvoiceInput,
  QuotationStatus,
} from "../types/accounts-books.types.js";

type SiteParams = { id: string };
type RecordParams = SiteParams & { recordId: string };
type PartiesParams = SiteParams & { kind: string };
type PartyParams = PartiesParams & { recordId: string };
type BillParams = RecordParams & { bill: string };
type VersionParams = RecordParams & { revision: string };
/** Queries are validated before they get here. */
type PageQuery = { search?: string; page?: number };
type RangeQuery = { from?: string; to?: string };

const kindOf = (params: PartiesParams): PartyKind => (params.kind === "suppliers" ? "supplier" : "customer");
const billOf = (params: BillParams): PaymentTarget => ({ kind: params.bill === "purchases" ? "purchase" : "invoice", id: params.recordId });

function sendFile(res: Response, type: string, file: { content: string | Buffer; filename: string }): void {
  res.setHeader("Content-Disposition", `attachment; filename="${file.filename}"`);
  res.type(type).send(file.content);
}

/** Website owner: customers, suppliers, payments, quotations, expenses and reports of Accounts. */
export class AccountsBooksController {
  parties = async (req: Request<PartiesParams>, res: Response) => {
    res.json(await accountsPartiesService.list(req.params.id, kindOf(req.params), req.query as PageQuery, req.user!));
  };

  party = async (req: Request<PartyParams>, res: Response) => {
    res.json({ party: await accountsPartiesService.get(req.params.id, kindOf(req.params), req.params.recordId, req.user!) });
  };

  createParty = async (req: Request<PartiesParams>, res: Response) => {
    res.status(201).json({ party: await accountsPartiesService.create(req.params.id, kindOf(req.params), req.body as PartyInput, req.user!) });
  };

  updateParty = async (req: Request<PartyParams>, res: Response) => {
    const { id, recordId } = req.params;
    res.json({ party: await accountsPartiesService.update(id, kindOf(req.params), recordId, req.body as PartyInput, req.user!) });
  };

  removeParty = async (req: Request<PartyParams>, res: Response) => {
    await accountsPartiesService.remove(req.params.id, kindOf(req.params), req.params.recordId, req.user!);
    res.status(204).end();
  };

  lookalikes = async (req: Request<PartiesParams>, res: Response) => {
    const details = req.body as { phone?: string; email?: string; gstin?: string };
    res.json({ parties: await accountsPartiesService.lookalikes(req.params.id, kindOf(req.params), details, req.user!) });
  };

  mergeParty = async (req: Request<PartyParams>, res: Response) => {
    const { id, recordId } = req.params;
    res.json({ party: await accountsPartiesService.merge(id, kindOf(req.params), recordId, req.body as PartyRef, req.user!) });
  };

  websiteCustomer = async (req: Request<SiteParams & { shopCustomerId: string }>, res: Response) => {
    res.json({ party: await accountsPartiesService.fromWebsite(req.params.id, req.params.shopCustomerId, req.user!) });
  };

  recordPayment = async (req: Request<BillParams>, res: Response) => {
    await accountsPaymentsService.record(req.params.id, billOf(req.params), req.body as PaymentInput, req.user!);
    await this.sendBill(req, res);
  };

  removePayment = async (req: Request<BillParams & { paymentId: string }>, res: Response) => {
    await accountsPaymentsService.remove(req.params.id, billOf(req.params), req.params.paymentId, req.user!);
    await this.sendBill(req, res);
  };

  /** The invoice or purchase a payment belongs to, as it is now. */
  private async sendBill(req: Request<BillParams>, res: Response) {
    const { id, recordId } = req.params;
    if (billOf(req.params).kind === "invoice") res.json({ invoice: await accountsInvoicesService.get(id, recordId, req.user!) });
    else res.json({ purchase: await accountsPurchasesService.get(id, recordId, req.user!) });
  }

  quotations = async (req: Request<SiteParams>, res: Response) => {
    res.json(await accountsQuotationsService.list(req.params.id, req.query as PageQuery & { status?: QuotationStatus }, req.user!));
  };

  quotation = async (req: Request<RecordParams>, res: Response) => {
    res.json({ quotation: await accountsQuotationsService.get(req.params.id, req.params.recordId, req.user!) });
  };

  createQuotation = async (req: Request<SiteParams>, res: Response) => {
    res.status(201).json({ quotation: await accountsQuotationsService.create(req.params.id, req.body as QuotationInput, req.user!) });
  };

  updateQuotation = async (req: Request<RecordParams>, res: Response) => {
    const { id, recordId } = req.params;
    res.json({ quotation: await accountsQuotationsService.update(id, recordId, req.body as QuotationInput, req.user!) });
  };

  /** A new quotation (no record id) or changes to one, as it will print, before it is saved. */
  previewQuotation = async (req: Request<SiteParams & { recordId?: string }>, res: Response) => {
    const { id, recordId } = req.params;
    res.type("html").send(await documentPreviewService.quotation(id, recordId ?? null, req.body as QuotationInput, req.user!));
  };

  quotationStatus = async (req: Request<RecordParams>, res: Response) => {
    const { action, reason } = req.body as { action: QuotationAction; reason?: string | null };
    res.json({ quotation: await quotationStatusService.change(req.params.id, req.params.recordId, action, reason ?? null, req.user!) });
  };

  quotationVersion = async (req: Request<VersionParams>, res: Response) => {
    const { id, recordId, revision } = req.params;
    res.json({ quotation: await quotationStatusService.version(id, recordId, Number(revision), req.user!) });
  };

  quotationVersionPage = async (req: Request<VersionParams>, res: Response) => {
    const { id, recordId, revision } = req.params;
    res.type("html").send((await quotationDeliveryService.html(id, recordId, req.user!, Number(revision))).html);
  };

  quotationVersionPdf = async (req: Request<VersionParams>, res: Response) => {
    const { id, recordId, revision } = req.params;
    sendFile(res, "pdf", await quotationDeliveryService.pdf(id, recordId, req.user!, Number(revision)));
  };

  invoiceQuotation = async (req: Request<RecordParams>, res: Response) => {
    const { id, recordId } = req.params;
    res.status(201).json({ invoice: await accountsQuotationsService.makeInvoice(id, recordId, req.body as QuotationInvoiceInput, req.user!) });
  };

  quotationPage = async (req: Request<RecordParams>, res: Response) => {
    const { html } = await quotationDeliveryService.html(req.params.id, req.params.recordId, req.user!);
    res.type("html").send(html);
  };

  quotationPdf = async (req: Request<RecordParams>, res: Response) => {
    sendFile(res, "pdf", await quotationDeliveryService.pdf(req.params.id, req.params.recordId, req.user!));
  };

  emailQuotation = async (req: Request<RecordParams>, res: Response) => {
    const { to } = req.body as { to?: string | null };
    res.json(await quotationDeliveryService.email(req.params.id, req.params.recordId, to ?? null, req.user!));
  };

  expenses = async (req: Request<SiteParams>, res: Response) => {
    res.json(await accountsExpensesService.list(req.params.id, req.query as PageQuery & RangeQuery & { category?: string }, req.user!));
  };

  createExpense = async (req: Request<SiteParams>, res: Response) => {
    res.status(201).json({ expense: await accountsExpensesService.create(req.params.id, req.body as ExpenseInput, req.user!) });
  };

  updateExpense = async (req: Request<RecordParams>, res: Response) => {
    const { id, recordId } = req.params;
    res.json({ expense: await accountsExpensesService.update(id, recordId, req.body as ExpenseInput, req.user!) });
  };

  removeExpense = async (req: Request<RecordParams>, res: Response) => {
    await accountsExpensesService.remove(req.params.id, req.params.recordId, req.user!);
    res.status(204).end();
  };

  report = async (req: Request<SiteParams>, res: Response) => {
    res.json({ report: await accountsReportsService.report(req.params.id, req.query as RangeQuery, req.user!) });
  };

  dues = async (req: Request<SiteParams>, res: Response) => {
    res.json({ dues: await accountsReportsService.dues(req.params.id, req.user!) });
  };

  reportFile = async (req: Request<SiteParams & { format: string }>, res: Response) => {
    const { id, format } = req.params;
    // The validator has turned `parts` into a list.
    const query = req.query as RangeQuery & { parts?: ReportPart[] };
    if (format === "pdf") sendFile(res, "pdf", await accountsReportExportService.pdf(id, query, req.user!));
    else {
      const file = await accountsReportExportService.csv(id, query, req.user!);
      // The mark at the start makes Excel read rupee signs and names correctly.
      sendFile(res, "csv", { ...file, content: `\uFEFF${file.content}` });
    }
  };
}

export const accountsBooksController = new AccountsBooksController();
