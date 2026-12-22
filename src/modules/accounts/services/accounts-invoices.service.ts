import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { AccountsQuotationStatus, Prisma, ShopOrderChannel, ShopOrderStatus } from "../../../generated/prisma/client.js";
import { purgeShopPages } from "../../shop/services/shop-cache.js";
import { deductStockOnce, restoreStockOnce } from "../../shop/services/shop-checkout.service.js";
import { saleDiscount, saleOrderItems } from "../../shop/services/shop-sale-lines.js";
import { nextOrderNumber } from "../../shop/utils/shop-order-pricing.js";
import { recordOrderStatusEvent } from "../../shop/utils/shop-order-timeline.js";
import { PAYMENT_CURRENCY } from "../../wallet/services/wallet.service.js";
import type {
  InvoiceCreateInput,
  InvoiceDetail,
  InvoiceFilter,
  InvoicePage,
  InvoiceRow,
} from "../types/accounts.types.js";
import { addDays, invoiceDue, invoiceStatus, isOverdue } from "../utils/accounts-dues.js";
import { priceAccountsLines } from "./accounts-sale-lines.js";
import { lineBeforeDiscount } from "../../shop/utils/invoice-list-line.js";
import { MAX_TOTAL_PAISE, quotationLabel, spreadDiscount } from "../utils/accounts-math.js";
import { invoiceBuyerJson, readInvoiceBuyer } from "../utils/invoice-buyer.js";
import { openAccounts } from "./accounts-access.js";
import { partyForBill } from "./accounts-parties.service.js";
import { addPayment, firstPayment, paymentInclude, toPaymentView } from "./accounts-payments.service.js";
import { ensureAccountsSettings, takeInvoiceNumber } from "./accounts-settings.service.js";
import { currentVariant } from "./stock-movements.js";
import type { ShopGstDefaults } from "../../shop/utils/shop-gst.js";
import { itemInclude } from "./accounts-items.service.js";
import { chosenDueOn, chosenTerms, discountFields, givenDiscount, typedUnitPrice } from "../utils/invoice-edit-math.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { dayDate, dayText } from "../utils/payment-methods.js";
import { editableLine } from "./invoice-edit-lines.js";

const PAGE_SIZE = 20;

/** An invoice in force is DELIVERED (the goods left when it was made); `paidAt` is set once nothing is due. */
const STATUS_WHERE: Record<InvoiceFilter, (today: string) => Prisma.ShopOrderWhereInput> = {
  paid: () => ({ status: ShopOrderStatus.DELIVERED, paidAt: { not: null } }),
  unpaid: () => ({ status: ShopOrderStatus.DELIVERED, paidAt: null }),
  // The same rule as isOverdue in accounts-dues.ts.
  overdue: (today) => ({ status: ShopOrderStatus.DELIVERED, paidAt: null, accountsDueOn: { lt: dayDate(today) } }),
  cancelled: () => ({ status: ShopOrderStatus.CANCELLED }),
};

const NOT_FOUND = () => new AppError(404, "Invoice not found.", "INVOICE_NOT_FOUND");

type InvoiceOrder = Prisma.ShopOrderGetPayload<object>;

function toRow(order: InvoiceOrder): InvoiceRow {
  const dueOn = order.accountsDueOn ? dayText(order.accountsDueOn) : null;
  return {
    id: order.id,
    number: order.invoiceNumber ?? String(order.number),
    status: invoiceStatus(order),
    customer: readInvoiceBuyer(order.posCustomer),
    totalPaise: order.totalPaise,
    duePaise: invoiceDue(order),
    createdAt: order.createdAt.toISOString(),
    dueOn,
    overdue: isOverdue({ ...order, dueOn }, shopToday()),
  };
}

type CreateOptions = {
  /** Refuses to save when the total would differ, because an item's GST changed since the quotation. */
  expectTotalPaise?: number;
  /** Runs in the same transaction, so both happen or neither. */
  onSaved?: (tx: Prisma.TransactionClient, invoiceId: string) => Promise<void>;
};

/** Accounts → Invoices. Each is a shop order with channel ACCOUNTS, so stock and sales reports are shared with the shop. */
export class AccountsInvoicesService {
  async list(
    websiteId: string,
    query: { search?: string; status?: InvoiceFilter; page?: number },
    actor: AuthUser,
  ): Promise<InvoicePage> {
    await openAccounts(websiteId, actor);
    const search = query.search?.trim();
    const base = { websiteId, channel: ShopOrderChannel.ACCOUNTS } as const;
    const customer = (key: string) => ({
      posCustomer: { path: [key], string_contains: search, mode: "insensitive" as const },
    });
    const where: Prisma.ShopOrderWhereInput = {
      ...base,
      ...(query.status ? STATUS_WHERE[query.status](shopToday()) : {}),
      ...(search
        ? { OR: [{ invoiceNumber: { contains: search, mode: "insensitive" } }, customer("name"), customer("phone"), customer("gstin")] }
        : {}),
    };
    const [total, unpaid] = await Promise.all([
      prisma.shopOrder.count({ where }),
      prisma.shopOrder.aggregate({ where: { ...base, ...STATUS_WHERE.unpaid(shopToday()) }, _count: true, _sum: { totalPaise: true, accountsPaidPaise: true } }),
    ]);
    const page = Math.min(Math.max(1, query.page ?? 1), Math.max(1, Math.ceil(total / PAGE_SIZE)));
    const rows = await prisma.shopOrder.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { number: "desc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });
    return {
      invoices: rows.map(toRow),
      page,
      pageSize: PAGE_SIZE,
      total,
      unpaid: { count: unpaid._count, duePaise: (unpaid._sum.totalPaise ?? 0) - (unpaid._sum.accountsPaidPaise ?? 0) },
    };
  }

  async get(websiteId: string, invoiceId: string, actor: AuthUser): Promise<InvoiceDetail> {
    return this.detail(await openAccounts(websiteId, actor), invoiceId);
  }

  /** Makes the invoice and takes its goods out of stock, together or not at all. */
  async create(websiteId: string, input: InvoiceCreateInput, actor: AuthUser, options: CreateOptions = {}): Promise<InvoiceDetail> {
    const website = await openAccounts(websiteId, actor);
    const settings = await ensureAccountsSettings(website);
    const today = shopToday();
    const dueOn = chosenDueOn(input.dueOn, addDays(today, settings.paymentTermsDays), today);
    const lines = await priceAccountsLines(websiteId, input.items);
    const listAmountPaise = lines.reduce((sum, line) => sum + line.pricing.lineTotal, 0);
    if (listAmountPaise > MAX_TOTAL_PAISE) {
      throw new AppError(400, "One invoice can be up to ₹2 crore. Split it into smaller ones.", "TOTAL_TOO_HIGH");
    }
    const discountPaise = saleDiscount(input.discount, listAmountPaise);
    const totalPaise = listAmountPaise - discountPaise;
    if (options.expectTotalPaise !== undefined && options.expectTotalPaise !== totalPaise) {
      throw new AppError(409, "GST on an item has changed since this quotation. Edit the quotation, check the total and save it again.", "QUOTATION_OUTDATED");
    }
    const payment = firstPayment(input.payment, totalPaise);
    const data = {
      websiteId,
      clientId: website.clientId,
      channel: ShopOrderChannel.ACCOUNTS,
      status: ShopOrderStatus.DELIVERED,
      currency: PAYMENT_CURRENCY,
      posCustomer: invoiceBuyerJson(input.customer),
      posCashierId: actor.id,
      invoiceNote: input.note?.trim() || null,
      accountsDueOn: dueOn ? dayDate(dueOn) : null,
      accountsTerms: chosenTerms(input.terms, settings.invoiceTerms),
      totalPaise,
      // Nothing to pay after a 100% discount.
      ...(totalPaise === 0 ? { paidAt: new Date() } : {}),
      ...discountFields(input.discount, listAmountPaise, discountPaise),
      items: { create: spreadDiscount(saleOrderItems(lines), discountPaise).map((item, sortOrder) => ({ ...item, sortOrder })) },
    } satisfies Omit<Prisma.ShopOrderUncheckedCreateInput, "number">;

    const invoiceId = await this.saveNumbered(async (tx) => {
      const accountsPartyId = await partyForBill(tx, website, "customer", {
        partyId: input.customerId,
        save: input.saveCustomer,
        details: input.customer,
      });
      const order = await tx.shopOrder.create({
        data: { ...data, accountsPartyId, invoiceNumber: await takeInvoiceNumber(tx, websiteId), number: await nextOrderNumber(tx, websiteId) },
        select: { id: true },
      });
      await deductStockOnce(tx, order.id, actor.id);
      await recordOrderStatusEvent(tx, {
        orderId: order.id,
        status: ShopOrderStatus.DELIVERED,
        actorType: "CLIENT",
        note: "Invoice made",
        userId: actor.id,
      });
      if (payment) await addPayment(tx, websiteId, { kind: "invoice", id: order.id }, payment, actor.id);
      await options.onSaved?.(tx, order.id);
      return order.id;
    });
    purgeShopPages(websiteId);
    return this.detail(website, invoiceId);
  }

  /** Cancels it and puts the goods back into stock. The number stays used, as GST rules expect. */
  async cancel(websiteId: string, invoiceId: string, reason: string | null, actor: AuthUser): Promise<InvoiceDetail> {
    const website = await openAccounts(websiteId, actor);
    await prisma.$transaction(async (tx) => {
      const cancelled = await tx.shopOrder.updateMany({
        where: { id: invoiceId, websiteId, channel: ShopOrderChannel.ACCOUNTS, status: ShopOrderStatus.DELIVERED },
        data: { status: ShopOrderStatus.CANCELLED, cancelReason: reason?.trim() || null },
      });
      if (cancelled.count === 0) throw new AppError(409, "This invoice is already cancelled.", "INVOICE_CANCELLED");
      const lost = await tx.shopOrderItem.findMany({ where: { orderId: invoiceId, variantId: null } });
      for (const item of lost) {
        const variant = await currentVariant(tx, websiteId, item);
        if (variant) await tx.shopOrderItem.update({ where: { id: item.id }, data: { variantId: variant.id } });
      }
      await restoreStockOnce(tx, invoiceId, actor.id);
      // A quotation it was made from can be used again.
      await tx.accountsQuotation.updateMany({ where: { invoiceId }, data: { status: AccountsQuotationStatus.OPEN, invoiceId: null } });
      await recordOrderStatusEvent(tx, {
        orderId: invoiceId,
        status: ShopOrderStatus.CANCELLED,
        actorType: "CLIENT",
        note: reason?.trim() || "Invoice cancelled",
        userId: actor.id,
      });
    });
    purgeShopPages(websiteId);
    return this.detail(website, invoiceId);
  }

  async detail(website: { id: string } & ShopGstDefaults, invoiceId: string): Promise<InvoiceDetail> {
    const order = await prisma.shopOrder.findFirst({
      where: { id: invoiceId, websiteId: website.id, channel: ShopOrderChannel.ACCOUNTS },
      include: {
        items: { orderBy: [{ sortOrder: "asc" }, { productName: "asc" }], include: { product: { include: itemInclude } } },
        accountsPayments: paymentInclude,
        accountsQuotation: { select: { id: true, number: true } },
      },
    });
    if (!order) throw NOT_FOUND();
    const maker = order.posCashierId
      ? await prisma.user.findUnique({ where: { id: order.posCashierId }, select: { fullName: true } })
      : null;
    return {
      ...toRow(order),
      items: order.items.map((item) => ({
        id: item.id,
        productName: item.productName,
        variantName: item.variantName,
        quantity: item.quantity,
        gstPercent: item.gstPercent,
        taxablePaise: item.taxablePaise,
        gstPaise: item.gstPaise,
        totalPaise: item.lineTotalPaise,
        beforeDiscount: lineBeforeDiscount(item),
        pricePaise: typedUnitPrice(item),
        priceIncludesGst: item.priceIncludesGst,
        ...editableLine(item, website),
      })),
      subtotalPaise: order.items.reduce((sum, item) => sum + lineBeforeDiscount(item).totalPaise, 0),
      discountPaise: order.discountPaise ?? 0,
      discount: givenDiscount(order),
      taxablePaise: order.items.reduce((sum, item) => sum + item.taxablePaise, 0),
      gstPaise: order.items.reduce((sum, item) => sum + item.gstPaise, 0),
      customerId: order.accountsPartyId,
      payments: order.accountsPayments.map(toPaymentView),
      quotation: order.accountsQuotation && { id: order.accountsQuotation.id, number: quotationLabel(order.accountsQuotation.number) },
      note: order.invoiceNote,
      terms: order.accountsTerms,
      cancelReason: order.cancelReason,
      createdBy: maker?.fullName ?? null,
    };
  }

  /** An online order may take the shared order number at the same moment: try again with the next one. */
  private async saveNumbered<T>(save: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T> {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await prisma.$transaction(save);
      } catch (error) {
        const clash = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
        if (!clash || attempt >= 3) throw error;
      }
    }
  }
}

export const accountsInvoicesService = new AccountsInvoicesService();
