import type { Request, Response } from "express";
import { accountsInvoicesService } from "../services/accounts-invoices.service.js";
import { accountsItemsService } from "../services/accounts-items.service.js";
import { accountsPurchasesService } from "../services/accounts-purchases.service.js";
import { accountsSettingsService } from "../services/accounts-settings.service.js";
import { invoiceDeliveryService } from "../services/invoice-delivery.service.js";
import type {
  AccountsSettingsInput,
  InvoiceCreateInput,
  InvoicePaymentInput,
  InvoiceStatus,
  ItemCreateInput,
  ItemType,
  ItemUpdateInput,
  PurchaseCreateInput,
  PurchaseReturnInput,
} from "../types/accounts.types.js";

type SiteParams = { id: string };
type RecordParams = SiteParams & { recordId: string };
/** Queries are validated before they get here. */
type PageQuery = { search?: string; page?: number };

/** Website owner: Accounts. Errors reach the error handler (Express 5). */
export class AccountsController {
  settings = async (req: Request<SiteParams>, res: Response) => {
    res.json({ settings: await accountsSettingsService.get(req.params.id, req.user!) });
  };

  updateSettings = async (req: Request<SiteParams>, res: Response) => {
    res.json({ settings: await accountsSettingsService.update(req.params.id, req.body as AccountsSettingsInput, req.user!) });
  };

  items = async (req: Request<SiteParams>, res: Response) => {
    res.json(await accountsItemsService.list(req.params.id, req.query as PageQuery & { type?: ItemType }, req.user!));
  };

  createItem = async (req: Request<SiteParams>, res: Response) => {
    res.status(201).json({ item: await accountsItemsService.create(req.params.id, req.body as ItemCreateInput, req.user!) });
  };

  updateItem = async (req: Request<RecordParams>, res: Response) => {
    const { id, recordId } = req.params;
    res.json({ item: await accountsItemsService.update(id, recordId, req.body as ItemUpdateInput, req.user!) });
  };

  removeItem = async (req: Request<RecordParams>, res: Response) => {
    await accountsItemsService.remove(req.params.id, req.params.recordId, req.user!);
    res.status(204).end();
  };

  invoices = async (req: Request<SiteParams>, res: Response) => {
    res.json(await accountsInvoicesService.list(req.params.id, req.query as PageQuery & { status?: InvoiceStatus }, req.user!));
  };

  invoice = async (req: Request<RecordParams>, res: Response) => {
    res.json({ invoice: await accountsInvoicesService.get(req.params.id, req.params.recordId, req.user!) });
  };

  createInvoice = async (req: Request<SiteParams>, res: Response) => {
    res.status(201).json({ invoice: await accountsInvoicesService.create(req.params.id, req.body as InvoiceCreateInput, req.user!) });
  };

  setInvoicePayment = async (req: Request<RecordParams>, res: Response) => {
    const { payment } = req.body as { payment: InvoicePaymentInput | null };
    res.json({ invoice: await accountsInvoicesService.setPayment(req.params.id, req.params.recordId, payment, req.user!) });
  };

  cancelInvoice = async (req: Request<RecordParams>, res: Response) => {
    const { reason } = req.body as { reason?: string | null };
    res.json({ invoice: await accountsInvoicesService.cancel(req.params.id, req.params.recordId, reason ?? null, req.user!) });
  };

  invoicePage = async (req: Request<RecordParams>, res: Response) => {
    const { html } = await invoiceDeliveryService.html(req.params.id, req.params.recordId, req.user!);
    res.type("html").send(html);
  };

  invoicePdf = async (req: Request<RecordParams>, res: Response) => {
    const { content, filename } = await invoiceDeliveryService.pdf(req.params.id, req.params.recordId, req.user!);
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.type("pdf").send(content);
  };

  emailInvoice = async (req: Request<RecordParams>, res: Response) => {
    const { to } = req.body as { to?: string | null };
    res.json(await invoiceDeliveryService.email(req.params.id, req.params.recordId, to ?? null, req.user!));
  };

  purchases = async (req: Request<SiteParams>, res: Response) => {
    res.json(await accountsPurchasesService.list(req.params.id, req.query as PageQuery, req.user!));
  };

  purchase = async (req: Request<RecordParams>, res: Response) => {
    res.json({ purchase: await accountsPurchasesService.get(req.params.id, req.params.recordId, req.user!) });
  };

  createPurchase = async (req: Request<SiteParams>, res: Response) => {
    res.status(201).json({ purchase: await accountsPurchasesService.create(req.params.id, req.body as PurchaseCreateInput, req.user!) });
  };

  returnPurchase = async (req: Request<RecordParams>, res: Response) => {
    const { id, recordId } = req.params;
    res.json({ purchase: await accountsPurchasesService.returnItems(id, recordId, req.body as PurchaseReturnInput, req.user!) });
  };
}

export const accountsController = new AccountsController();
