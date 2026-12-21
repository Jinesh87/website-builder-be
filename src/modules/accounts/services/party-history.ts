import { prisma } from "../../../config/prisma.js";
import { Prisma, ShopOrderChannel, ShopOrderStatus } from "../../../generated/prisma/client.js";
import type { PartyDetail, PartyKind, PartyRecord } from "../types/accounts-books.types.js";
import { invoiceDue, invoiceStatus, purchaseDue, purchaseStatus } from "../utils/accounts-dues.js";
import { purchaseLabel } from "../utils/accounts-math.js";
import { dayText } from "../utils/payment-methods.js";
import { quotationRow } from "../utils/quotation-view.js";

/** Newest bills listed of each kind; the totals always cover all of them. */
const RECORDS = 50;

export type PartyDues = { billedPaise: number; duePaise: number; refundPaise: number };

/** What each person was billed, still owes (or is owed) and gets back. */
export async function partyDues(kind: PartyKind, partyIds: string[]): Promise<Map<string, PartyDues>> {
  if (partyIds.length === 0) return new Map();
  const ids = Prisma.join(partyIds.map((id) => Prisma.sql`${id}::uuid`));
  // The same rules as invoiceDue and purchaseDue in accounts-dues.ts.
  const bills =
    kind === "customer"
      ? Prisma.sql`
          SELECT "accountsPartyId" AS id, billed, billed - "accountsPaidPaise" AS due
          FROM (SELECT *, CASE WHEN status = 'CANCELLED' THEN 0 ELSE "totalPaise" END AS billed FROM shop_orders
                WHERE channel = 'ACCOUNTS' AND "accountsPartyId" IN (${ids})) o`
      : Prisma.sql`
          SELECT "supplierId" AS id, "totalPaise" - "returnedPaise" AS billed,
                 CASE WHEN "paymentsKnown" THEN "totalPaise" - "returnedPaise" - "paidPaise" ELSE 0 END AS due
          FROM purchases WHERE "supplierId" IN (${ids})`;
  const rows = await prisma.$queryRaw<{ id: string; billed: bigint; due: bigint; refund: bigint }[]>`
    SELECT id, sum(billed) AS billed, sum(greatest(due, 0)) AS due, sum(greatest(-due, 0)) AS refund FROM (${bills}) bills GROUP BY id`;
  return new Map(rows.map((row) => [row.id, { billedPaise: Number(row.billed), duePaise: Number(row.due), refundPaise: Number(row.refund) }]));
}

async function customerRecords(websiteId: string, partyId: string, shopCustomerId: string | null): Promise<PartyRecord[]> {
  const [invoices, quotations, orders] = await Promise.all([
    prisma.shopOrder.findMany({
      where: { websiteId, accountsPartyId: partyId, channel: ShopOrderChannel.ACCOUNTS },
      orderBy: { createdAt: "desc" },
      take: RECORDS,
    }),
    prisma.accountsQuotation.findMany({ where: { websiteId, partyId }, orderBy: { createdAt: "desc" }, take: RECORDS }),
    shopCustomerId
      ? prisma.shopOrder.findMany({
          where: { websiteId, customerId: shopCustomerId, status: { notIn: [ShopOrderStatus.PENDING, ShopOrderStatus.FAILED] } },
          orderBy: { createdAt: "desc" },
          take: RECORDS,
        })
      : [],
  ]);
  return [
    ...invoices.map((order) => ({
      kind: "invoice" as const,
      id: order.id,
      number: order.invoiceNumber ?? String(order.number),
      date: order.createdAt.toISOString(),
      status: invoiceStatus(order),
      totalPaise: order.totalPaise,
      duePaise: invoiceDue(order),
    })),
    ...quotations.map(quotationRow).map((quotation) => ({
      kind: "quotation" as const,
      id: quotation.id,
      number: quotation.number,
      date: quotation.createdAt,
      status: quotation.status,
      totalPaise: quotation.totalPaise,
      duePaise: null,
    })),
    ...orders.map((order) => ({
      kind: "website-order" as const,
      id: order.id,
      number: `#${order.number}`,
      date: order.createdAt.toISOString(),
      status: order.status.toLowerCase(),
      totalPaise: order.totalPaise + order.giftCardPaise,
      duePaise: null,
    })),
  ];
}

async function supplierRecords(websiteId: string, partyId: string): Promise<PartyRecord[]> {
  const purchases = await prisma.purchase.findMany({
    where: { websiteId, supplierId: partyId },
    orderBy: [{ purchasedOn: "desc" }, { number: "desc" }],
    take: RECORDS,
  });
  return purchases.map((purchase) => ({
    kind: "purchase" as const,
    id: purchase.id,
    number: purchaseLabel(purchase.number),
    date: dayText(purchase.purchasedOn),
    status: purchaseStatus(purchase),
    totalPaise: purchase.totalPaise,
    duePaise: purchaseDue(purchase),
  }));
}

/** Everything on a customer's or supplier's page besides their details. */
export async function partyHistory(
  websiteId: string,
  kind: PartyKind,
  party: { id: string; shopCustomerId: string | null },
): Promise<Pick<PartyDetail, "totals" | "records">> {
  const [dues, records, website] = await Promise.all([
    partyDues(kind, [party.id]),
    kind === "customer" ? customerRecords(websiteId, party.id, party.shopCustomerId) : supplierRecords(websiteId, party.id),
    party.shopCustomerId
      ? prisma.shopOrder.aggregate({
          where: {
            websiteId,
            customerId: party.shopCustomerId,
            paidAt: { not: null },
            status: { notIn: [ShopOrderStatus.PENDING, ShopOrderStatus.FAILED, ShopOrderStatus.CANCELLED, ShopOrderStatus.RETURNED] },
          },
          _sum: { totalPaise: true, giftCardPaise: true },
        })
      : null,
  ]);
  const { billedPaise, duePaise, refundPaise } = dues.get(party.id) ?? { billedPaise: 0, duePaise: 0, refundPaise: 0 };
  return {
    totals: { billedPaise, websitePaise: (website?._sum.totalPaise ?? 0) + (website?._sum.giftCardPaise ?? 0), duePaise, refundPaise },
    records: records.sort((a, b) => b.date.localeCompare(a.date)),
  };
}
