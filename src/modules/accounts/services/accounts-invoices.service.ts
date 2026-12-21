import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, ShopOrderChannel, ShopOrderStatus, ShopPosPaymentMethod } from "../../../generated/prisma/client.js";
import { purgeShopPages } from "../../shop/services/shop-cache.js";
import { deductStockOnce, restoreStockOnce } from "../../shop/services/shop-checkout.service.js";
import { priceSaleLines, saleDiscount, saleOrderItems } from "../../shop/services/shop-sale-lines.js";
import { nextOrderNumber } from "../../shop/utils/shop-order-pricing.js";
import { recordOrderStatusEvent } from "../../shop/utils/shop-order-timeline.js";
import { PAYMENT_CURRENCY } from "../../wallet/services/wallet.service.js";
import type {
  InvoiceCreateInput,
  InvoiceDetail,
  InvoicePage,
  InvoicePaymentInput,
  InvoicePaymentMethod,
  InvoiceRow,
  InvoiceStatus,
} from "../types/accounts.types.js";
import { MAX_TOTAL_PAISE, spreadDiscount } from "../utils/accounts-math.js";
import { invoiceBuyerJson, readInvoiceBuyer } from "../utils/invoice-buyer.js";
import { openAccounts } from "./accounts-access.js";
import { ensureAccountsSettings, takeInvoiceNumber } from "./accounts-settings.service.js";
import { currentVariant } from "./stock-movements.js";

const PAGE_SIZE = 20;

const METHOD: Record<InvoicePaymentMethod, ShopPosPaymentMethod> = {
  cash: ShopPosPaymentMethod.CASH,
  upi: ShopPosPaymentMethod.UPI,
  card: ShopPosPaymentMethod.CARD,
  bank: ShopPosPaymentMethod.BANK,
};
const METHOD_NAME: Record<InvoicePaymentMethod, string> = { cash: "cash", upi: "UPI", card: "card", bank: "bank transfer" };

/** An invoice in force is DELIVERED (the goods left when it was made); paid or not is `paidAt`. */
const STATUS_WHERE: Record<InvoiceStatus, Prisma.ShopOrderWhereInput> = {
  paid: { status: ShopOrderStatus.DELIVERED, paidAt: { not: null } },
  unpaid: { status: ShopOrderStatus.DELIVERED, paidAt: null },
  cancelled: { status: ShopOrderStatus.CANCELLED },
};

const NOT_FOUND = () => new AppError(404, "Invoice not found.", "INVOICE_NOT_FOUND");

type InvoiceOrder = Prisma.ShopOrderGetPayload<object>;

function toRow(order: InvoiceOrder): InvoiceRow {
  return {
    id: order.id,
    number: order.invoiceNumber ?? String(order.number),
    status: order.status === ShopOrderStatus.CANCELLED ? "cancelled" : order.paidAt ? "paid" : "unpaid",
    customer: readInvoiceBuyer(order.posCustomer),
    totalPaise: order.totalPaise,
    createdAt: order.createdAt.toISOString(),
    paidAt: order.paidAt?.toISOString() ?? null,
    paymentMethod: order.posPaymentMethod ? (order.posPaymentMethod.toLowerCase() as InvoicePaymentMethod) : null,
  };
}

const paymentData = (payment: InvoicePaymentInput) => ({
  paidAt: new Date(),
  posPaymentMethod: METHOD[payment.method],
  posPaymentReference: payment.reference?.trim() || null,
});

/** Accounts → Invoices. Each is a shop order with channel ACCOUNTS, so stock and sales reports are shared with the shop. */
export class AccountsInvoicesService {
  async list(
    websiteId: string,
    query: { search?: string; status?: InvoiceStatus; page?: number },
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
      ...(query.status ? STATUS_WHERE[query.status] : {}),
      ...(search
        ? { OR: [{ invoiceNumber: { contains: search, mode: "insensitive" } }, customer("name"), customer("phone"), customer("gstin")] }
        : {}),
    };
    const [total, unpaid] = await Promise.all([
      prisma.shopOrder.count({ where }),
      prisma.shopOrder.aggregate({ where: { ...base, ...STATUS_WHERE.unpaid }, _count: true, _sum: { totalPaise: true } }),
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
      unpaid: { count: unpaid._count, totalPaise: unpaid._sum.totalPaise ?? 0 },
    };
  }

  async get(websiteId: string, invoiceId: string, actor: AuthUser): Promise<InvoiceDetail> {
    await openAccounts(websiteId, actor);
    return this.load(websiteId, invoiceId);
  }

  /** Makes the invoice and takes its goods out of stock, together or not at all. */
  async create(websiteId: string, input: InvoiceCreateInput, actor: AuthUser): Promise<InvoiceDetail> {
    const website = await openAccounts(websiteId, actor);
    await ensureAccountsSettings(website);
    const lines = await priceSaleLines(websiteId, input.items, { allowServices: true });
    const listAmountPaise = lines.reduce((sum, line) => sum + line.pricing.lineTotal, 0);
    if (listAmountPaise > MAX_TOTAL_PAISE) {
      throw new AppError(400, "One invoice can be up to ₹2 crore. Split it into smaller ones.", "TOTAL_TOO_HIGH");
    }
    const discountPaise = saleDiscount(input.discount, listAmountPaise);
    const data = {
      websiteId,
      clientId: website.clientId,
      channel: ShopOrderChannel.ACCOUNTS,
      status: ShopOrderStatus.DELIVERED,
      currency: PAYMENT_CURRENCY,
      posCustomer: invoiceBuyerJson(input.customer),
      posCashierId: actor.id,
      invoiceNote: input.note?.trim() || null,
      totalPaise: listAmountPaise - discountPaise,
      ...(discountPaise > 0 ? { listAmountPaise, discountPaise } : {}),
      ...(input.payment ? paymentData(input.payment) : {}),
      items: { create: spreadDiscount(saleOrderItems(lines), discountPaise) },
    } satisfies Omit<Prisma.ShopOrderUncheckedCreateInput, "number">;

    const invoiceId = await this.saveNumbered(async (tx) => {
      const order = await tx.shopOrder.create({
        data: { ...data, invoiceNumber: await takeInvoiceNumber(tx, websiteId), number: await nextOrderNumber(tx, websiteId) },
        select: { id: true },
      });
      await deductStockOnce(tx, order.id, actor.id);
      await recordOrderStatusEvent(tx, {
        orderId: order.id,
        status: ShopOrderStatus.DELIVERED,
        actorType: "CLIENT",
        note: input.payment ? `Invoice made, paid by ${METHOD_NAME[input.payment.method]}` : "Invoice made, not paid yet",
        userId: actor.id,
      });
      return order.id;
    });
    purgeShopPages(websiteId);
    return this.load(websiteId, invoiceId);
  }

  /** Marks it paid, or unpaid again when `payment` is null (a bounced cheque, a wrong click). */
  async setPayment(
    websiteId: string,
    invoiceId: string,
    payment: InvoicePaymentInput | null,
    actor: AuthUser,
  ): Promise<InvoiceDetail> {
    await openAccounts(websiteId, actor);
    await prisma.$transaction(async (tx) => {
      const changed = await tx.shopOrder.updateMany({
        where: { id: invoiceId, websiteId, channel: ShopOrderChannel.ACCOUNTS, ...STATUS_WHERE[payment ? "unpaid" : "paid"] },
        data: payment ? paymentData(payment) : { paidAt: null, posPaymentMethod: null, posPaymentReference: null },
      });
      if (changed.count === 0) {
        throw new AppError(409, "This invoice has changed meanwhile. Open it again.", "INVOICE_CHANGED");
      }
      await recordOrderStatusEvent(tx, {
        orderId: invoiceId,
        status: ShopOrderStatus.DELIVERED,
        actorType: "CLIENT",
        note: payment ? `Paid by ${METHOD_NAME[payment.method]}` : "Marked unpaid",
        userId: actor.id,
      });
    });
    return this.load(websiteId, invoiceId);
  }

  /** Cancels it and puts the goods back into stock. The number stays used, as GST rules expect. */
  async cancel(websiteId: string, invoiceId: string, reason: string | null, actor: AuthUser): Promise<InvoiceDetail> {
    await openAccounts(websiteId, actor);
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
      await recordOrderStatusEvent(tx, {
        orderId: invoiceId,
        status: ShopOrderStatus.CANCELLED,
        actorType: "CLIENT",
        note: reason?.trim() || "Invoice cancelled",
        userId: actor.id,
      });
    });
    purgeShopPages(websiteId);
    return this.load(websiteId, invoiceId);
  }

  private async load(websiteId: string, invoiceId: string): Promise<InvoiceDetail> {
    const order = await prisma.shopOrder.findFirst({
      where: { id: invoiceId, websiteId, channel: ShopOrderChannel.ACCOUNTS },
      include: { items: { orderBy: { productName: "asc" } } },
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
      })),
      discountPaise: order.discountPaise ?? 0,
      taxablePaise: order.items.reduce((sum, item) => sum + item.taxablePaise, 0),
      gstPaise: order.items.reduce((sum, item) => sum + item.gstPaise, 0),
      paymentReference: order.posPaymentReference,
      note: order.invoiceNote,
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
