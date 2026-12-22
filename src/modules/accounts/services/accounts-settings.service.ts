import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { AccountsSettings, Prisma } from "../../../generated/prisma/client.js";
import type { AccountsSettingsInput, AccountsSettingsView } from "../types/accounts.types.js";
import { invoiceLabel, prefixClashesWithShop, purchaseLabel } from "../utils/accounts-math.js";
import { paymentDetailsData, readPaymentDetails } from "../utils/payment-details.js";
import { openAccounts, type AccountsWebsite } from "./accounts-access.js";

/** The settings row, made with its defaults the first time. */
export function ensureAccountsSettings(website: Pick<AccountsWebsite, "id" | "clientId">): Promise<AccountsSettings> {
  return prisma.accountsSettings.upsert({
    where: { websiteId: website.id },
    create: { websiteId: website.id, clientId: website.clientId },
    update: {},
  });
}

/**
 * The next invoice number. Counting inside the sale's transaction locks the settings row, so two invoices never
 * share a number and a failed one leaves no gap. Numbers already used (after the owner sets it back) are skipped.
 */
export async function takeInvoiceNumber(tx: Prisma.TransactionClient, websiteId: string): Promise<string> {
  for (;;) {
    const row = await tx.accountsSettings.update({
      where: { websiteId },
      data: { nextInvoiceNumber: { increment: 1 } },
      select: { invoicePrefix: true, nextInvoiceNumber: true },
    });
    const label = invoiceLabel(row.invoicePrefix, row.nextInvoiceNumber - 1);
    const used = await tx.shopOrder.findUnique({
      where: { websiteId_invoiceNumber: { websiteId, invoiceNumber: label } },
      select: { id: true },
    });
    if (!used) return label;
  }
}

export async function takePurchaseNumber(tx: Prisma.TransactionClient, websiteId: string): Promise<{ number: number; label: string }> {
  const row = await tx.accountsSettings.update({
    where: { websiteId },
    data: { nextPurchaseNumber: { increment: 1 } },
    select: { nextPurchaseNumber: true },
  });
  const number = row.nextPurchaseNumber - 1;
  return { number, label: purchaseLabel(number) };
}

export async function takeQuotationNumber(tx: Prisma.TransactionClient, websiteId: string): Promise<number> {
  const row = await tx.accountsSettings.update({
    where: { websiteId },
    data: { nextQuotationNumber: { increment: 1 } },
    select: { nextQuotationNumber: true },
  });
  return row.nextQuotationNumber - 1;
}

function toView(website: AccountsWebsite, row: AccountsSettings): AccountsSettingsView {
  return {
    invoicePrefix: row.invoicePrefix,
    nextInvoiceNumber: row.nextInvoiceNumber,
    nextInvoiceLabel: invoiceLabel(row.invoicePrefix, row.nextInvoiceNumber),
    lowStockAt: row.lowStockAt,
    paymentTermsDays: row.paymentTermsDays,
    invoiceTerms: row.invoiceTerms,
    quotationTerms: row.quotationTerms,
    payment: readPaymentDetails(row),
    business: {
      businessName: website.businessName ?? website.client.businessName,
      gstin: website.gstin,
      address: website.address,
      contactPhone: website.contactPhone,
      contactEmail: website.contactEmail,
    },
    defaultGstPercent: website.shopGstPercent,
    defaultPriceIncludesGst: website.shopPriceIncludesGst,
    shopOn: website.client.shopFeatureEnabled && website.shopEnabled,
  };
}

export class AccountsSettingsService {
  async get(websiteId: string, actor: AuthUser): Promise<AccountsSettingsView> {
    const website = await openAccounts(websiteId, actor);
    return toView(website, await ensureAccountsSettings(website));
  }

  /** Numbering, low stock, payment terms and the terms text. Business details are the website's own and saved with it. */
  async update(websiteId: string, input: AccountsSettingsInput, actor: AuthUser): Promise<AccountsSettingsView> {
    const website = await openAccounts(websiteId, actor);
    await ensureAccountsSettings(website);
    const invoicePrefix = input.invoicePrefix?.toUpperCase();
    if (invoicePrefix && prefixClashesWithShop(invoicePrefix)) {
      throw new AppError(
        400,
        "Online and POS orders already use INV- numbers. Add a letter, such as INV-A, or use your own letters.",
        "PREFIX_TAKEN",
      );
    }
    const row = await prisma.accountsSettings.update({
      where: { websiteId },
      data: {
        invoicePrefix,
        nextInvoiceNumber: input.nextInvoiceNumber,
        lowStockAt: input.lowStockAt,
        paymentTermsDays: input.paymentTermsDays,
        // Left alone when not sent; cleared when sent empty.
        ...(input.invoiceTerms !== undefined ? { invoiceTerms: input.invoiceTerms?.trim() || null } : {}),
        ...(input.quotationTerms !== undefined ? { quotationTerms: input.quotationTerms?.trim() || null } : {}),
        ...paymentDetailsData(input.payment ?? {}),
      },
    });
    return toView(website, row);
  }
}

export const accountsSettingsService = new AccountsSettingsService();
