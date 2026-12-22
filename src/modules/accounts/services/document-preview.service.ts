import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { ShopOrderChannel, ShopOrderStatus, type Prisma } from "../../../generated/prisma/client.js";
import { invoiceDate, invoiceSeller } from "../../shop/services/shop-invoice-seller.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { PAYMENT_CURRENCY } from "../../wallet/services/wallet.service.js";
import type { QuotationInput } from "../types/accounts-books.types.js";
import type { InvoiceCreateInput, InvoiceUpdateInput } from "../types/accounts.types.js";
import { addDays } from "../utils/accounts-dues.js";
import { invoiceLabel, quotationLabel } from "../utils/accounts-math.js";
import { invoiceBuyerJson, readInvoiceBuyer } from "../utils/invoice-buyer.js";
import { chosenDueOn, chosenTerms } from "../utils/invoice-edit-math.js";
import { dayDate, dayText, PAYMENT_METHOD } from "../utils/payment-methods.js";
import { openAccounts } from "./accounts-access.js";
import { accountsInvoiceHtml, type PrintableInvoice } from "./accounts-invoice-render.js";
import { priceQuotation } from "./accounts-quotations.service.js";
import { ensureAccountsSettings } from "./accounts-settings.service.js";
import { firstPayment, settledAt } from "./accounts-payments.service.js";
import { priceInvoice } from "./invoice-pricing.js";
import { quotationHtml } from "./quotation-render.js";

const LABEL = "Preview, not saved";

async function sellerOf(websiteId: string) {
  const from = await invoiceSeller(websiteId);
  if (!from) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  return from.seller;
}

/**
 * Accounts → the invoice or quotation as it will print, before it is saved. Priced and drawn by the same code as
 * saving and printing, so it matches; nothing is saved, no number is used, no stock moves and nothing is sent.
 */
export class DocumentPreviewService {
  async newInvoice(websiteId: string, input: InvoiceCreateInput, actor: AuthUser): Promise<string> {
    const website = await openAccounts(websiteId, actor);
    const [settings, seller, priced] = await Promise.all([ensureAccountsSettings(website), sellerOf(websiteId), priceInvoice(websiteId, input, true)]);
    const today = shopToday();
    const dueOn = chosenDueOn(input.dueOn, addDays(today, settings.paymentTermsDays), today);
    const payment = firstPayment(input.payment, priced.totalPaise);
    const paidPaise = payment?.amountPaise ?? 0;
    return accountsInvoiceHtml(
      websiteId,
      seller,
      this.invoice(input, priced, {
        invoiceNumber: invoiceLabel(settings.invoicePrefix, settings.nextInvoiceNumber),
        createdAt: new Date(),
        paidPaise,
        payments: payment
          ? [{ amountPaise: payment.amountPaise, method: PAYMENT_METHOD[payment.method], reference: payment.reference ?? null, paidOn: dayDate(payment.paidOn) }]
          : [],
        dueOn,
        terms: chosenTerms(input.terms, settings.invoiceTerms),
      }),
      LABEL,
    );
  }

  async changedInvoice(websiteId: string, invoiceId: string, input: InvoiceUpdateInput, actor: AuthUser): Promise<string> {
    await openAccounts(websiteId, actor);
    const order = await prisma.shopOrder.findFirst({
      where: { id: invoiceId, websiteId, channel: ShopOrderChannel.ACCOUNTS },
      include: { accountsPayments: { orderBy: [{ paidOn: "asc" }, { createdAt: "asc" }] } },
    });
    if (!order) throw new AppError(404, "Invoice not found.", "INVOICE_NOT_FOUND");
    const [seller, priced] = await Promise.all([sellerOf(websiteId), priceInvoice(websiteId, input, false)]);
    return accountsInvoiceHtml(
      websiteId,
      seller,
      this.invoice(input, priced, {
        invoiceNumber: order.invoiceNumber ?? String(order.number),
        createdAt: order.createdAt,
        paidPaise: order.accountsPaidPaise,
        payments: order.accountsPayments,
        dueOn: chosenDueOn(input.dueOn, order.accountsDueOn ? dayText(order.accountsDueOn) : null, shopToday(order.createdAt)),
        terms: chosenTerms(input.terms, order.accountsTerms),
      }),
      LABEL,
    );
  }

  private invoice(
    input: InvoiceUpdateInput,
    priced: Awaited<ReturnType<typeof priceInvoice>>,
    saved: {
      invoiceNumber: string;
      createdAt: Date;
      paidPaise: number;
      payments: PrintableInvoice["accountsPayments"];
      dueOn: string | null;
      terms: string | null;
    },
  ): PrintableInvoice {
    return {
      invoiceNumber: saved.invoiceNumber,
      createdAt: saved.createdAt,
      paidAt: settledAt(saved.paidPaise >= priced.totalPaise, saved.payments.at(-1)),
      status: ShopOrderStatus.DELIVERED,
      totalPaise: priced.totalPaise,
      accountsPaidPaise: saved.paidPaise,
      accountsPayments: saved.payments,
      accountsDueOn: saved.dueOn ? dayDate(saved.dueOn) : null,
      accountsTerms: saved.terms,
      invoiceNote: input.note?.trim() || null,
      posCustomer: invoiceBuyerJson(input.customer) as Prisma.JsonObject,
      currency: PAYMENT_CURRENCY,
      discountPaise: priced.discountPaise,
      items: priced.items,
    };
  }

  /** A new quotation, or changes to one: a sent one's changes become the next version, so that number is shown. */
  async quotation(websiteId: string, quotationId: string | null, input: QuotationInput, actor: AuthUser): Promise<string> {
    const website = await openAccounts(websiteId, actor);
    const [settings, seller, priced] = await Promise.all([ensureAccountsSettings(website), sellerOf(websiteId), priceQuotation(websiteId, input)]);
    let number = quotationLabel(settings.nextQuotationNumber);
    let createdAt = new Date();
    let terms = chosenTerms(input.terms, settings.quotationTerms);
    if (quotationId) {
      const saved = await prisma.accountsQuotation.findFirst({ where: { id: quotationId, websiteId } });
      if (!saved) throw new AppError(404, "Quotation not found.", "QUOTATION_NOT_FOUND");
      number = quotationLabel(saved.number, saved.status === "DRAFT" ? saved.revision : saved.revision + 1);
      createdAt = saved.createdAt;
      terms = chosenTerms(input.terms, saved.terms);
    }
    const validUntil = priced.validUntil ? invoiceDate(priced.validUntil) : null;
    return quotationHtml(
      seller,
      {
        number,
        createdAt,
        customer: readInvoiceBuyer(priced.customer as Prisma.JsonObject),
        items: priced.items.create,
        totalPaise: priced.totalPaise,
        discountPaise: priced.discountPaise,
        note: priced.note,
        terms,
      },
      validUntil ? `${LABEL} · valid until ${validUntil}` : LABEL,
    );
  }
}

export const documentPreviewService = new DocumentPreviewService();
