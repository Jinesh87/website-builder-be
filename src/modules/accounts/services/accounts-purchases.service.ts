import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { purgeShopPages } from "../../shop/services/shop-cache.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { withVariantFields } from "../../shop/utils/shop-variant-overrides.js";
import type {
  PurchaseCreateInput,
  PurchaseDetail,
  PurchasePage,
  PurchaseReturnInput,
  PurchaseRow,
} from "../types/accounts.types.js";
import { purchaseDue, purchaseStatus } from "../utils/accounts-dues.js";
import { MAX_TOTAL_PAISE, purchaseLabel, purchaseLine, returnValue } from "../utils/accounts-math.js";
import { openAccounts } from "./accounts-access.js";
import { partyForBill } from "./accounts-parties.service.js";
import { addPayment, firstPayment, paymentInclude, toPaymentView } from "./accounts-payments.service.js";
import { ensureAccountsSettings, takePurchaseNumber } from "./accounts-settings.service.js";
import { currentVariant, logStockChange } from "./stock-movements.js";

const PAGE_SIZE = 20;
const MAX_ON_HAND = 1_000_000;

const purchaseInclude = {
  items: { orderBy: { sortOrder: "asc" } },
  createdBy: { select: { fullName: true } },
  payments: paymentInclude,
} as const satisfies Prisma.PurchaseInclude;
type PurchaseWithItems = Prisma.PurchaseGetPayload<{ include: typeof purchaseInclude }>;

const clean = (value: string | null | undefined) => value?.trim() || null;

function itemLabel(item: { productName: string; variantName: string }): string {
  return item.variantName === "Standard" ? item.productName : `${item.productName} (${item.variantName})`;
}

function toRow(purchase: PurchaseWithItems): PurchaseRow {
  return {
    id: purchase.id,
    number: purchaseLabel(purchase.number),
    supplierName: purchase.supplierName,
    billNumber: purchase.billNumber,
    purchasedOn: purchase.purchasedOn.toISOString().slice(0, 10),
    units: purchase.items.reduce((sum, item) => sum + item.quantity - item.returnedQuantity, 0),
    totalPaise: purchase.totalPaise,
    returnedPaise: purchase.returnedPaise,
    status: purchaseStatus(purchase),
    duePaise: purchaseDue(purchase),
  };
}

function toDetail(purchase: PurchaseWithItems): PurchaseDetail {
  return {
    ...toRow(purchase),
    supplierId: purchase.supplierId,
    payments: purchase.payments.map(toPaymentView),
    supplierPhone: purchase.supplierPhone,
    supplierGstin: purchase.supplierGstin,
    note: purchase.note,
    taxablePaise: purchase.taxablePaise,
    gstPaise: purchase.gstPaise,
    createdBy: purchase.createdBy?.fullName ?? null,
    createdAt: purchase.createdAt.toISOString(),
    items: purchase.items.map((item) => ({
      id: item.id,
      productName: item.productName,
      variantName: item.variantName,
      quantity: item.quantity,
      returnedQuantity: item.returnedQuantity,
      unitCostPaise: item.unitCostPaise,
      gstPercent: item.gstPercent,
      totalPaise: item.taxablePaise + item.gstPaise,
    })),
  };
}

/** Accounts → Purchases: goods bought from suppliers. Saving adds stock; sending goods back takes it out. */
export class AccountsPurchasesService {
  async list(websiteId: string, query: { search?: string; page?: number }, actor: AuthUser): Promise<PurchasePage> {
    await openAccounts(websiteId, actor);
    const search = query.search?.trim();
    const contains = { contains: search, mode: "insensitive" as const };
    const digits = search?.replace(/^PUR-?/i, "");
    const number = digits && /^\d{1,9}$/.test(digits) ? Number(digits) : null;
    const where: Prisma.PurchaseWhereInput = {
      websiteId,
      ...(search
        ? {
            OR: [
              { supplierName: contains },
              { billNumber: contains },
              { items: { some: { productName: contains } } },
              ...(number !== null ? [{ number }] : []),
            ],
          }
        : {}),
    };
    const total = await prisma.purchase.count({ where });
    const page = Math.min(Math.max(1, query.page ?? 1), Math.max(1, Math.ceil(total / PAGE_SIZE)));
    const rows = await prisma.purchase.findMany({
      where,
      include: purchaseInclude,
      orderBy: [{ purchasedOn: "desc" }, { number: "desc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });
    return { purchases: rows.map(toRow), page, pageSize: PAGE_SIZE, total };
  }

  async get(websiteId: string, purchaseId: string, actor: AuthUser): Promise<PurchaseDetail> {
    await openAccounts(websiteId, actor);
    return this.load(websiteId, purchaseId);
  }

  async create(websiteId: string, input: PurchaseCreateInput, actor: AuthUser): Promise<PurchaseDetail> {
    const website = await openAccounts(websiteId, actor);
    if (input.purchasedOn > shopToday()) throw new AppError(400, "The purchase date can't be in the future.", "DATE_IN_FUTURE");
    await ensureAccountsSettings(website);
    const priced = input.items.map((item) => ({ ...item, ...purchaseLine(item.quantity, item.unitCostPaise, item.gstPercent) }));
    const sum = (key: "taxablePaise" | "gstPaise" | "totalPaise") => priced.reduce((total, item) => total + item[key], 0);
    if (sum("totalPaise") > MAX_TOTAL_PAISE) {
      throw new AppError(400, "One purchase can be up to ₹2 crore. Split it into smaller ones.", "TOTAL_TOO_HIGH");
    }

    const purchaseId = await prisma.$transaction(async (tx) => {
      const { number, label } = await takePurchaseNumber(tx, websiteId);
      const supplierName = input.supplierName.trim();
      const supplierId = await partyForBill(tx, website, "supplier", {
        partyId: input.supplierId,
        save: input.saveSupplier,
        details: { name: supplierName, phone: input.supplierPhone, gstin: input.supplierGstin },
      });
      const purchase = await tx.purchase.create({
        data: {
          supplierId,
          paymentsKnown: true,
          websiteId,
          clientId: website.clientId,
          number,
          supplierName,
          supplierPhone: clean(input.supplierPhone),
          supplierGstin: clean(input.supplierGstin)?.toUpperCase() ?? null,
          billNumber: clean(input.billNumber),
          purchasedOn: new Date(`${input.purchasedOn}T00:00:00Z`),
          note: clean(input.note),
          taxablePaise: sum("taxablePaise"),
          gstPaise: sum("gstPaise"),
          totalPaise: sum("totalPaise"),
          createdById: actor.id,
        },
        select: { id: true },
      });
      for (const [index, item] of priced.entries()) {
        const variant = await currentVariant(tx, websiteId, { variantId: item.variantId, productId: null, variantName: "" });
        if (!variant || variant.product.isService) {
          throw new AppError(400, "An item is no longer available. Remove it and add it again.", "VARIANT_NOT_FOUND");
        }
        const { quantity: quantityAfter } = await tx.productVariant.update({
          where: { id: variant.id },
          data: { quantity: { increment: item.quantity }, ...(input.updateCosts ? { costPaise: item.unitCostPaise } : {}) },
          select: { quantity: true },
        });
        if (quantityAfter > MAX_ON_HAND) {
          throw new AppError(400, `That would put ${variant.product.name} over 1,000,000 in stock.`, "QUANTITY_TOO_HIGH");
        }
        if (input.updateCosts) {
          await tx.product.update({
            where: { id: variant.product.id },
            data: { optionSets: withVariantFields(variant.product.optionSets, variant.name, { costPaise: item.unitCostPaise }) },
          });
        }
        await logStockChange(tx, website, variant, {
          delta: item.quantity,
          quantityAfter,
          note: `Purchase ${label} from ${supplierName}`,
          userId: actor.id,
        });
        await tx.purchaseItem.create({
          data: {
            purchaseId: purchase.id,
            productId: variant.product.id,
            variantId: variant.id,
            productName: variant.product.name,
            variantName: variant.name,
            quantity: item.quantity,
            unitCostPaise: item.unitCostPaise,
            gstPercent: item.gstPercent,
            taxablePaise: item.taxablePaise,
            gstPaise: item.gstPaise,
            sortOrder: index,
          },
        });
      }
      const payment = firstPayment(input.payment, sum("totalPaise"));
      if (payment) await addPayment(tx, websiteId, { kind: "purchase", id: purchase.id }, payment, actor.id);
      return purchase.id;
    });
    purgeShopPages(websiteId);
    return this.load(websiteId, purchaseId);
  }

  /** Goods sent back to the supplier: out of stock again, never more than were bought or are on the shelf. */
  async returnItems(websiteId: string, purchaseId: string, input: PurchaseReturnInput, actor: AuthUser): Promise<PurchaseDetail> {
    const website = await openAccounts(websiteId, actor);
    await prisma.$transaction(async (tx) => {
      // Locks the purchase, so two returns at once can't send back more than was bought.
      await tx.$queryRaw`SELECT 1 FROM purchases WHERE id = ${purchaseId}::uuid AND "websiteId" = ${websiteId}::uuid FOR UPDATE`;
      const purchase = await tx.purchase.findFirst({ where: { id: purchaseId, websiteId }, include: { items: true } });
      if (!purchase) throw new AppError(404, "Purchase not found.", "PURCHASE_NOT_FOUND");
      let returnedPaise = 0;
      for (const { itemId, quantity } of input.items) {
        const item = purchase.items.find((row) => row.id === itemId);
        if (!item) throw new AppError(400, "That item isn't on this purchase.", "ITEM_NOT_FOUND");
        const left = item.quantity - item.returnedQuantity;
        if (quantity > left) {
          throw new AppError(400, `Only ${left} of ${itemLabel(item)} can still go back.`, "RETURN_TOO_MANY");
        }
        const variant = await currentVariant(tx, websiteId, item);
        if (!variant) throw new AppError(400, `${itemLabel(item)} was deleted, so its stock can't change.`, "VARIANT_NOT_FOUND");
        const taken = await tx.productVariant.updateMany({
          where: { id: variant.id, quantity: { gte: quantity } },
          data: { quantity: { decrement: quantity } },
        });
        if (taken.count === 0) {
          throw new AppError(400, `Only ${variant.quantity} of ${itemLabel(item)} in stock to send back.`, "INSUFFICIENT_STOCK");
        }
        const after = await tx.productVariant.findUniqueOrThrow({ where: { id: variant.id }, select: { quantity: true } });
        await logStockChange(tx, website, variant, {
          delta: -quantity,
          quantityAfter: after.quantity,
          note: [`Returned to ${purchase.supplierName} (${purchaseLabel(purchase.number)})`, clean(input.note)].filter(Boolean).join(": "),
          userId: actor.id,
        });
        await tx.purchaseItem.update({
          where: { id: item.id },
          data: { returnedQuantity: { increment: quantity }, variantId: variant.id },
        });
        returnedPaise += returnValue(
          { quantity: item.quantity, totalPaise: item.taxablePaise + item.gstPaise, alreadyReturned: item.returnedQuantity },
          quantity,
        );
      }
      await tx.purchase.update({ where: { id: purchase.id }, data: { returnedPaise: { increment: returnedPaise } } });
    });
    purgeShopPages(websiteId);
    return this.load(websiteId, purchaseId);
  }

  private async load(websiteId: string, purchaseId: string): Promise<PurchaseDetail> {
    const purchase = await prisma.purchase.findFirst({ where: { id: purchaseId, websiteId }, include: purchaseInclude });
    if (!purchase) throw new AppError(404, "Purchase not found.", "PURCHASE_NOT_FOUND");
    return toDetail(purchase);
  }
}

export const accountsPurchasesService = new AccountsPurchasesService();
