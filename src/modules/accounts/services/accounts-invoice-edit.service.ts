import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, ShopOrderChannel, ShopOrderStatus } from "../../../generated/prisma/client.js";
import { purgeShopPages } from "../../shop/services/shop-cache.js";
import { recordOrderStatusEvent } from "../../shop/utils/shop-order-timeline.js";
import type { InvoiceDetail, InvoiceUpdateInput } from "../types/accounts.types.js";
import { invoiceBuyerJson } from "../utils/invoice-buyer.js";
import { dayDate, dayText, rupees } from "../utils/payment-methods.js";
import { openAccounts } from "./accounts-access.js";
import { accountsInvoicesService } from "./accounts-invoices.service.js";
import { partyForBill } from "./accounts-parties.service.js";
import { syncBill } from "./accounts-payments.service.js";
import type { AccountsLine } from "./accounts-sale-lines.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { chosenDueOn, chosenTerms, discountFields } from "../utils/invoice-edit-math.js";
import { priceInvoice } from "./invoice-pricing.js";
import { keepInvoiceVersion } from "./invoice-versions.js";
import { currentVariant, logStockChange, type StockVariant } from "./stock-movements.js";

type Website = { id: string; clientId: string };
type SavedLine = { variantId: string | null; productId: string | null; variantName: string; quantity: number };

/**
 * Brings stock in line with the changed lines: the old quantities go back and the new ones come out, as one change
 * per item, so the stock history shows "+2" rather than "+5" then "−3".
 */
async function moveStock(
  tx: Prisma.TransactionClient,
  website: Website,
  before: SavedLine[],
  after: AccountsLine[],
  note: string,
  userId: string,
): Promise<void> {
  const changes = new Map<string, { variant: StockVariant; delta: number }>();
  const count = async (line: SavedLine, delta: number) => {
    const variant = await currentVariant(tx, website.id, line);
    if (!variant) return false;
    const change = changes.get(variant.id) ?? { variant, delta: 0 };
    changes.set(variant.id, { ...change, delta: change.delta + delta });
    return true;
  };
  for (const line of before) await count(line, line.quantity);
  for (const line of after) {
    if (line.variantId && !(await count(line, -line.quantity))) {
      throw new AppError(400, `${line.productName} is no longer available.`, "VARIANT_NOT_FOUND");
    }
  }

  for (const { variant, delta } of changes.values()) {
    if (delta === 0 || variant.product.isService) continue;
    if (delta < 0) {
      const taken = await tx.productVariant.updateMany({
        where: { id: variant.id, quantity: { gte: -delta } },
        data: { quantity: { decrement: -delta } },
      });
      if (taken.count === 0) throw new AppError(400, `Not enough stock for ${variant.product.name}.`, "INSUFFICIENT_STOCK");
    } else {
      await tx.productVariant.update({ where: { id: variant.id }, data: { quantity: { increment: delta } } });
    }
    const { quantity } = await tx.productVariant.findUniqueOrThrow({ where: { id: variant.id }, select: { quantity: true } });
    await logStockChange(tx, website, variant, { delta, quantityAfter: quantity, note, userId });
  }
}

/** Accounts → Invoices → Edit: the same invoice and number, with its customer, lines, discount or note changed. */
export class AccountsInvoiceEditService {
  async update(websiteId: string, invoiceId: string, input: InvoiceUpdateInput, actor: AuthUser): Promise<InvoiceDetail> {
    const website = await openAccounts(websiteId, actor);
    // Stock is checked against what the invoice already holds, below.
    const { lines, listAmountPaise, discountPaise, totalPaise, items } = await priceInvoice(websiteId, input, false);

    await prisma.$transaction(async (tx) => {
      // Locked, so a payment or a cancel can't happen halfway through.
      await tx.$queryRaw`SELECT 1 FROM shop_orders WHERE id = ${invoiceId}::uuid AND "websiteId" = ${websiteId}::uuid FOR UPDATE`;
      const order = await tx.shopOrder.findFirst({
        where: { id: invoiceId, websiteId, channel: ShopOrderChannel.ACCOUNTS },
        include: { items: true },
      });
      if (!order) throw new AppError(404, "Invoice not found.", "INVOICE_NOT_FOUND");
      if (order.status !== ShopOrderStatus.DELIVERED) {
        throw new AppError(409, "A cancelled invoice can't be changed.", "INVOICE_CANCELLED");
      }
      const number = order.invoiceNumber ?? String(order.number);
      await keepInvoiceVersion(tx, website, invoiceId, actor.id);
      const dueOn = chosenDueOn(input.dueOn, order.accountsDueOn ? dayText(order.accountsDueOn) : null, shopToday(order.createdAt));
      await moveStock(tx, website, order.stockDeductedAt ? order.items : [], lines, `Invoice ${number} changed`, actor.id);

      const accountsPartyId = await partyForBill(tx, website, "customer", {
        partyId: input.customerId,
        save: input.saveCustomer,
        details: input.customer,
      });
      await tx.shopOrderItem.deleteMany({ where: { orderId: invoiceId } });
      await tx.shopOrder.update({
        where: { id: invoiceId },
        data: {
          accountsPartyId,
          posCustomer: invoiceBuyerJson(input.customer),
          invoiceNote: input.note?.trim() || null,
          accountsDueOn: dueOn ? dayDate(dueOn) : null,
          accountsTerms: chosenTerms(input.terms, order.accountsTerms),
          totalPaise,
          ...discountFields(input.discount, listAmountPaise, discountPaise),
          items: { create: items },
        },
      });
      // Paid, part paid or money to give back, by the new total.
      await syncBill(tx, { kind: "invoice", id: invoiceId });
      await recordOrderStatusEvent(tx, {
        orderId: invoiceId,
        status: ShopOrderStatus.DELIVERED,
        actorType: "CLIENT",
        note: totalPaise === order.totalPaise ? "Invoice changed" : `Invoice changed: total ${rupees(order.totalPaise)} → ${rupees(totalPaise)}`,
        userId: actor.id,
      });
    });
    purgeShopPages(websiteId);
    return accountsInvoicesService.detail(website, invoiceId);
  }
}

export const accountsInvoiceEditService = new AccountsInvoiceEditService();
