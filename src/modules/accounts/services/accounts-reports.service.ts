import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, ShopOrderChannel, ShopOrderStatus } from "../../../generated/prisma/client.js";
import { istRange, shopToday } from "../../shop/utils/shop-day.js";
import type { AccountsDues, AccountsReport, DueRow, ReportChannel } from "../types/accounts-books.types.js";
import { invoiceDue } from "../utils/accounts-dues.js";
import { addSale, keptPurchase, noSales, sumSales, type ReportSales } from "../utils/accounts-report-math.js";
import { dayDate } from "../utils/payment-methods.js";
import { openAccounts } from "./accounts-access.js";

const SHOP_CHANNELS = [ShopOrderChannel.ONLINE, ShopOrderChannel.POS];
const NOT_A_SALE = [ShopOrderStatus.PENDING, ShopOrderStatus.FAILED, ShopOrderStatus.CANCELLED, ShopOrderStatus.RETURNED];

const toChannel = ({ count, salesPaise, gstPaise }: ReportSales): ReportChannel => ({ count, salesPaise, gstPaise });

/** The first of the current month, for a report opened without dates. */
const monthStart = (today: string) => `${today.slice(0, 7)}-01`;

/** Accounts → Reports: the whole business, with website orders, POS sales and invoices together. */
export class AccountsReportsService {
  /**
   * Shop orders count once paid, like on the shop's Sales page; invoices count from the day they're made, paid or
   * not. Everything is without GST, which has its own section.
   */
  async report(websiteId: string, query: { from?: string; to?: string }, actor: AuthUser): Promise<AccountsReport> {
    const website = await openAccounts(websiteId, actor);
    const to = query.to || shopToday();
    const from = query.from || monthStart(to);
    const { start, end } = istRange(from, to);
    const days = { gte: dayDate(from), lte: dayDate(to) };
    const [orders, purchases, expenses, shopOrder] = await Promise.all([
      prisma.shopOrder.findMany({
        where: {
          websiteId,
          createdAt: { gte: start, lt: end },
          status: { notIn: NOT_A_SALE },
          OR: [{ channel: ShopOrderChannel.ACCOUNTS }, { paidAt: { not: null } }],
        },
        select: {
          channel: true,
          status: true,
          totalPaise: true,
          accountsPaidPaise: true,
          giftCardPaise: true,
          deliveryPaise: true,
          deliveryGstPaise: true,
          items: {
            select: {
              quantity: true,
              lineTotalPaise: true,
              taxablePaise: true,
              gstPaise: true,
              unitCostPaise: true,
              variant: { select: { costPaise: true } },
              product: { select: { isService: true } },
            },
          },
        },
      }),
      prisma.purchase.findMany({
        where: { websiteId, purchasedOn: days },
        select: { totalPaise: true, gstPaise: true, returnedPaise: true },
      }),
      prisma.accountsExpense.groupBy({ by: ["category"], where: { websiteId, spentOn: days }, _sum: { amountPaise: true, gstPaise: true } }),
      prisma.shopOrder.findFirst({ where: { websiteId, channel: { in: SHOP_CHANNELS } }, select: { id: true } }),
    ]);

    const byChannel: Record<ShopOrderChannel, ReportSales> = { ONLINE: noSales(), POS: noSales(), ACCOUNTS: noSales() };
    const unpaidInvoices = { count: 0, duePaise: 0 };
    for (const order of orders) {
      addSale(byChannel[order.channel], {
        ...order,
        items: order.items.map((item) => ({
          ...item,
          // Sold before the item had a cost price: today's is the best there is.
          unitCostPaise: item.unitCostPaise ?? item.variant?.costPaise ?? null,
          isService: item.product?.isService ?? false,
        })),
      });
      if (order.channel !== ShopOrderChannel.ACCOUNTS) continue;
      const due = invoiceDue(order);
      if (due > 0) {
        unpaidInvoices.count += 1;
        unpaidInvoices.duePaise += due;
      }
    }
    const sales = sumSales(Object.values(byChannel));
    const bought = purchases.map(keptPurchase);
    const boughtSum = (key: "costPaise" | "gstPaise") => bought.reduce((sum, purchase) => sum + purchase[key], 0);
    const byCategory = expenses
      .map((row) => ({ category: row.category, amountPaise: (row._sum.amountPaise ?? 0) - (row._sum.gstPaise ?? 0) }))
      .sort((a, b) => b.amountPaise - a.amountPaise);
    const expensesPaise = byCategory.reduce((sum, row) => sum + row.amountPaise, 0);
    const onPurchasesPaise = boughtSum("gstPaise");
    const onExpensesPaise = expenses.reduce((sum, row) => sum + (row._sum.gstPaise ?? 0), 0);
    return {
      from,
      to,
      hasShop: (website.client.shopFeatureEnabled && website.shopEnabled) || shopOrder !== null,
      sales: {
        website: toChannel(byChannel.ONLINE),
        pos: toChannel(byChannel.POS),
        accounts: toChannel(byChannel.ACCOUNTS),
        total: toChannel(sales),
      },
      unpaidInvoices,
      costPaise: sales.costPaise,
      uncostedUnits: sales.uncostedUnits,
      expenses: { totalPaise: expensesPaise, byCategory },
      profitPaise: sales.salesPaise - sales.costPaise - expensesPaise,
      purchases: { count: purchases.length, costPaise: boughtSum("costPaise") },
      gst: {
        collectedPaise: sales.gstPaise,
        onPurchasesPaise,
        onExpensesPaise,
        balancePaise: sales.gstPaise - onPurchasesPaise - onExpensesPaise,
      },
    };
  }

  /** Who owes the business and whom it owes, as of now. Bills without a saved person are grouped by their name and phone. */
  async dues(websiteId: string, actor: AuthUser): Promise<AccountsDues> {
    await openAccounts(websiteId, actor);
    type Row = Omit<DueRow, "bills" | "duePaise" | "overduePaise"> & { bills: bigint; duePaise: bigint; overduePaise: bigint };
    const today = dayDate(shopToday());
    const group = (bills: Prisma.Sql) => prisma.$queryRaw<Row[]>`
      SELECT b."partyId", COALESCE(p.name, b.name) AS name, COALESCE(p.phone, b.phone) AS phone,
             count(*) AS bills, min(b.day)::text AS oldest, sum(b.due) AS "duePaise",
             coalesce(sum(b.due) FILTER (WHERE b."dueOn" < ${today}), 0) AS "overduePaise"
      FROM (${bills}) b LEFT JOIN accounts_parties p ON p.id = b."partyId"
      WHERE b.due > 0
      GROUP BY b."partyId", COALESCE(p.name, b.name), COALESCE(p.phone, b.phone)
      ORDER BY sum(b.due) DESC, name`;
    // The same rules as invoiceDue and purchaseDue in accounts-dues.ts.
    const [customers, suppliers] = await Promise.all([
      group(Prisma.sql`
        SELECT "accountsPartyId" AS "partyId", COALESCE("posCustomer"->>'name', 'Customer') AS name, "posCustomer"->>'phone' AS phone,
               ("createdAt" AT TIME ZONE 'Asia/Kolkata')::date AS day, "totalPaise" - "accountsPaidPaise" AS due, "accountsDueOn" AS "dueOn"
        FROM shop_orders WHERE "websiteId" = ${websiteId}::uuid AND channel = 'ACCOUNTS' AND status = 'DELIVERED'`),
      group(Prisma.sql`
        SELECT "supplierId" AS "partyId", "supplierName" AS name, "supplierPhone" AS phone, "purchasedOn" AS day,
               "totalPaise" - "returnedPaise" - "paidPaise" AS due, NULL::date AS "dueOn"
        FROM purchases WHERE "websiteId" = ${websiteId}::uuid AND "paymentsKnown"`),
    ]);
    const rows = (list: Row[]): DueRow[] =>
      list.map((row) => ({ ...row, bills: Number(row.bills), duePaise: Number(row.duePaise), overduePaise: Number(row.overduePaise) }));
    const sum = (list: DueRow[]) => list.reduce((total, row) => total + row.duePaise, 0);
    const [owing, owed] = [rows(customers), rows(suppliers)];
    return { customers: owing, suppliers: owed, customersPaise: sum(owing), suppliersPaise: sum(owed) };
  }
}

export const accountsReportsService = new AccountsReportsService();
