import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { AccountsQuotationStatus, Prisma } from "../../../generated/prisma/client.js";
import { saleDiscount, saleOrderItems } from "../../shop/services/shop-sale-lines.js";
import { lineBeforeDiscount } from "../../shop/utils/invoice-list-line.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { ShopGstDefaults } from "../../shop/utils/shop-gst.js";
import type {
  QuotationDetail,
  QuotationInput,
  QuotationInvoiceInput,
  QuotationPage,
  QuotationStatus,
} from "../types/accounts-books.types.js";
import type { InvoiceDetail, SaleItemInput } from "../types/accounts.types.js";
import { MAX_TOTAL_PAISE, spreadDiscount } from "../utils/accounts-math.js";
import { chosenTerms } from "../utils/invoice-edit-math.js";
import { invoiceBuyerJson } from "../utils/invoice-buyer.js";
import { dayDate } from "../utils/payment-methods.js";
import { quotationRow } from "../utils/quotation-view.js";
import { openAccounts } from "./accounts-access.js";
import { accountsInvoicesService } from "./accounts-invoices.service.js";
import { itemInclude, toItem } from "./accounts-items.service.js";
import { partyForBill } from "./accounts-parties.service.js";
import { priceAccountsLines } from "./accounts-sale-lines.js";
import { ensureAccountsSettings, takeQuotationNumber } from "./accounts-settings.service.js";
import { currentVariant } from "./stock-movements.js";

const PAGE_SIZE = 20;
const CHANGED = () => new AppError(409, "This quotation has changed meanwhile. Open it again.", "QUOTATION_CHANGED");

function statusWhere(status: QuotationStatus): Prisma.AccountsQuotationWhereInput {
  const today = dayDate(shopToday());
  if (status === "invoiced") return { status: AccountsQuotationStatus.INVOICED };
  if (status === "declined") return { status: AccountsQuotationStatus.DECLINED };
  return {
    status: AccountsQuotationStatus.OPEN,
    ...(status === "expired" ? { validUntil: { lt: today } } : { OR: [{ validUntil: null }, { validUntil: { gte: today } }] }),
  };
}

const readDiscount = (type: string | null, value: number | null): QuotationDetail["discount"] =>
  (type === "amount" || type === "percent") && value !== null ? { type, value } : null;

/** The lines priced and the discount taken off, as they will be saved. Stock isn't checked: nothing is sold yet. */
async function priceQuotation(websiteId: string, input: QuotationInput) {
  const lines = await priceAccountsLines(websiteId, input.items, { checkStock: false });
  const listAmountPaise = lines.reduce((sum, line) => sum + line.pricing.lineTotal, 0);
  if (listAmountPaise > MAX_TOTAL_PAISE) {
    throw new AppError(400, "One quotation can be up to ₹2 crore. Split it into smaller ones.", "TOTAL_TOO_HIGH");
  }
  const discountPaise = saleDiscount(input.discount, listAmountPaise);
  const variants = await prisma.productVariant.findMany({
    where: { id: { in: lines.flatMap((line) => (line.variantId ? [line.variantId] : [])) } },
    select: { id: true, pricePaise: true },
  });
  const ownPrice = new Map(variants.map((variant) => [variant.id, variant.pricePaise]));
  const items = spreadDiscount(saleOrderItems(lines), discountPaise).map((item, index) => ({
    productId: item.productId,
    variantId: item.variantId,
    productName: item.productName,
    variantName: item.variantName,
    quantity: item.quantity,
    // Fixed now, so a later price change doesn't alter the offer.
    pricePaise: input.items[index]!.pricePaise ?? (item.variantId ? ownPrice.get(item.variantId) : undefined) ?? 0,
    typed: lines[index]!.typed,
    priceIncludesGst: item.priceIncludesGst,
    unitPricePaise: item.unitPricePaise,
    lineTotalPaise: item.lineTotalPaise,
    gstPercent: item.gstPercent,
    taxablePaise: item.taxablePaise,
    gstPaise: item.gstPaise,
    sortOrder: index,
  }));
  return {
    items: { create: items },
    discountPaise,
    totalPaise: listAmountPaise - discountPaise,
    discountType: discountPaise > 0 ? input.discount!.type : null,
    discountValue: discountPaise > 0 ? input.discount!.value : null,
    customer: invoiceBuyerJson(input.customer),
    validUntil: input.validUntil ? dayDate(input.validUntil) : null,
    note: input.note?.trim() || null,
    // Left alone on an edit that doesn't send them.
    ...(input.terms !== undefined ? { terms: input.terms?.trim() || null } : {}),
  };
}

/** Accounts → Quotations: price offers. Stock changes only when an invoice is made from one. */
export class AccountsQuotationsService {
  async list(websiteId: string, query: { search?: string; status?: QuotationStatus; page?: number }, actor: AuthUser): Promise<QuotationPage> {
    await openAccounts(websiteId, actor);
    const search = query.search?.trim();
    const customer = (key: string) => ({ customer: { path: [key], string_contains: search, mode: "insensitive" as const } });
    const digits = search?.replace(/^QUO-?/i, "") ?? "";
    const where: Prisma.AccountsQuotationWhereInput = {
      websiteId,
      AND: [
        query.status ? statusWhere(query.status) : {},
        search ? { OR: [customer("name"), customer("phone"), ...(/^\d{1,9}$/.test(digits) ? [{ number: Number(digits) }] : [])] } : {},
      ],
    };
    const total = await prisma.accountsQuotation.count({ where });
    const page = Math.min(Math.max(1, query.page ?? 1), Math.max(1, Math.ceil(total / PAGE_SIZE)));
    const rows = await prisma.accountsQuotation.findMany({
      where,
      orderBy: { number: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });
    return { quotations: rows.map(quotationRow), page, pageSize: PAGE_SIZE, total };
  }

  async get(websiteId: string, quotationId: string, actor: AuthUser): Promise<QuotationDetail> {
    return this.load(await openAccounts(websiteId, actor), quotationId);
  }

  async create(websiteId: string, input: QuotationInput, actor: AuthUser): Promise<QuotationDetail> {
    const website = await openAccounts(websiteId, actor);
    const settings = await ensureAccountsSettings(website);
    const data = { ...(await priceQuotation(websiteId, input)), terms: chosenTerms(input.terms, settings.quotationTerms) };
    const id = await prisma.$transaction(async (tx) => {
      const partyId = await partyForBill(tx, website, "customer", { partyId: input.customerId, save: input.saveCustomer, details: input.customer });
      const number = await takeQuotationNumber(tx, websiteId);
      const created = await tx.accountsQuotation.create({
        data: { websiteId, clientId: website.clientId, number, partyId, createdById: actor.id, ...data },
        select: { id: true },
      });
      return created.id;
    });
    return this.load(website, id);
  }

  /** Changes an offer that is still open. The number stays the same. */
  async update(websiteId: string, quotationId: string, input: QuotationInput, actor: AuthUser): Promise<QuotationDetail> {
    const website = await openAccounts(websiteId, actor);
    const { items, ...data } = await priceQuotation(websiteId, input);
    await prisma.$transaction(async (tx) => {
      const partyId = await partyForBill(tx, website, "customer", { partyId: input.customerId, save: input.saveCustomer, details: input.customer });
      const changed = await tx.accountsQuotation.updateMany({
        where: { id: quotationId, websiteId, status: AccountsQuotationStatus.OPEN },
        data: { ...data, partyId },
      });
      if (changed.count === 0) throw CHANGED();
      await tx.accountsQuotationItem.deleteMany({ where: { quotationId } });
      await tx.accountsQuotationItem.createMany({ data: items.create.map((item) => ({ ...item, quotationId })) });
    });
    return this.load(website, quotationId);
  }

  /** The customer said no, or changed their mind again. */
  async setDeclined(websiteId: string, quotationId: string, declined: boolean, actor: AuthUser): Promise<QuotationDetail> {
    const website = await openAccounts(websiteId, actor);
    const { OPEN, DECLINED } = AccountsQuotationStatus;
    const changed = await prisma.accountsQuotation.updateMany({
      where: { id: quotationId, websiteId, status: declined ? OPEN : DECLINED },
      data: { status: declined ? DECLINED : OPEN },
    });
    if (changed.count === 0) throw CHANGED();
    return this.load(website, quotationId);
  }

  /** Makes the invoice at the prices offered. Stock is checked and taken now. */
  async makeInvoice(websiteId: string, quotationId: string, input: QuotationInvoiceInput, actor: AuthUser): Promise<InvoiceDetail> {
    await openAccounts(websiteId, actor);
    const quotation = await prisma.accountsQuotation.findFirst({
      where: { id: quotationId, websiteId },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
    if (!quotation) throw new AppError(404, "Quotation not found.", "QUOTATION_NOT_FOUND");
    if (quotation.status !== AccountsQuotationStatus.OPEN) throw CHANGED();
    const items: SaleItemInput[] = [];
    for (const item of quotation.items) {
      if (item.typed) {
        items.push({
          description: item.productName,
          detail: item.variantName,
          quantity: item.quantity,
          pricePaise: item.pricePaise,
          gstPercent: item.gstPercent,
          priceIncludesGst: item.priceIncludesGst,
        });
        continue;
      }
      const variant = await currentVariant(prisma, websiteId, item);
      if (!variant) {
        throw new AppError(400, `${item.productName} is no longer in your items. Edit the quotation and take it off.`, "VARIANT_NOT_FOUND");
      }
      items.push({ variantId: variant.id, quantity: item.quantity, pricePaise: item.pricePaise });
    }
    return accountsInvoicesService.create(
      websiteId,
      {
        customerId: quotation.partyId,
        customer: quotationRow(quotation).customer,
        items,
        discount: readDiscount(quotation.discountType, quotation.discountValue),
        note: quotation.note,
        payment: input.payment,
      },
      actor,
      {
        expectTotalPaise: quotation.totalPaise,
        onSaved: async (tx, invoiceId) => {
          // Also refuses when it was edited or used since it was read above.
          const used = await tx.accountsQuotation.updateMany({
            where: { id: quotationId, status: AccountsQuotationStatus.OPEN, updatedAt: quotation.updatedAt },
            data: { status: AccountsQuotationStatus.INVOICED, invoiceId },
          });
          if (used.count === 0) throw CHANGED();
        },
      },
    );
  }

  private async load(website: { id: string } & ShopGstDefaults, quotationId: string): Promise<QuotationDetail> {
    const quotation = await prisma.accountsQuotation.findFirst({
      where: { id: quotationId, websiteId: website.id },
      include: {
        items: { orderBy: { sortOrder: "asc" }, include: { product: { include: itemInclude } } },
        invoice: { select: { id: true, invoiceNumber: true } },
        createdBy: { select: { fullName: true } },
      },
    });
    if (!quotation) throw new AppError(404, "Quotation not found.", "QUOTATION_NOT_FOUND");
    const sum = (key: "taxablePaise" | "gstPaise") => quotation.items.reduce((total, item) => total + item[key], 0);
    return {
      ...quotationRow(quotation),
      customerId: quotation.partyId,
      items: quotation.items.map((item) => {
        // The shop's product form makes variants anew, so fall back to the one with the same name.
        const variant =
          item.product?.variants.find((row) => row.id === item.variantId) ??
          item.product?.variants.find((row) => row.name.toLowerCase() === item.variantName.toLowerCase());
        return {
          id: item.id,
          productName: item.productName,
          variantName: item.variantName,
          quantity: item.quantity,
          pricePaise: item.pricePaise,
          gstPercent: item.gstPercent,
          taxablePaise: item.taxablePaise,
          gstPaise: item.gstPaise,
          totalPaise: item.lineTotalPaise,
          unitPricePaise: item.unitPricePaise,
          beforeDiscount: lineBeforeDiscount(item),
          typed: item.typed,
          priceIncludesGst: item.priceIncludesGst,
          current: item.typed ? null : item.product && variant ? { item: toItem(item.product, website), variantId: variant.id } : null,
        };
      }),
      discount: readDiscount(quotation.discountType, quotation.discountValue),
      subtotalPaise: quotation.items.reduce((total, item) => total + lineBeforeDiscount(item).totalPaise, 0),
      discountPaise: quotation.discountPaise,
      taxablePaise: sum("taxablePaise"),
      gstPaise: sum("gstPaise"),
      note: quotation.note,
      terms: quotation.terms,
      invoice: quotation.invoice && { id: quotation.invoice.id, number: quotation.invoice.invoiceNumber ?? "" },
      createdBy: quotation.createdBy?.fullName ?? null,
    };
  }
}

export const accountsQuotationsService = new AccountsQuotationsService();
