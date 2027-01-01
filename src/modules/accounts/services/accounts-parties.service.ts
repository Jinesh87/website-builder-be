import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { AccountsPartyKind, Prisma, type AccountsParty } from "../../../generated/prisma/client.js";
import type { Party, PartyDetail, PartyInput, PartyKind, PartyPage, PartyRef, PartyRow } from "../types/accounts-books.types.js";
import { phoneKey } from "../utils/accounts-dues.js";
import { openAccounts } from "./accounts-access.js";
import { partyDues, partyHistory } from "./party-history.js";

const PAGE_SIZE = 20;
const MAX_LOOKALIKES = 5;

export const PARTY_KIND: Record<PartyKind, AccountsPartyKind> = { customer: AccountsPartyKind.CUSTOMER, supplier: AccountsPartyKind.SUPPLIER };
const NOT_FOUND = (kind: PartyKind) => new AppError(404, `This ${kind} is no longer in your list.`, "PARTY_NOT_FOUND");

const clean = (value: string | null | undefined) => value?.trim() || null;

export function partyData(input: PartyInput) {
  return {
    name: input.name.trim(),
    phone: clean(input.phone),
    email: clean(input.email)?.toLowerCase() ?? null,
    gstin: clean(input.gstin)?.toUpperCase() ?? null,
    address: clean(input.address),
    note: clean(input.note),
  };
}

function toParty(row: AccountsParty): Party {
  return {
    id: row.id,
    kind: row.kind === AccountsPartyKind.SUPPLIER ? "supplier" : "customer",
    name: row.name,
    phone: row.phone,
    email: row.email,
    gstin: row.gstin,
    address: row.address,
    note: row.note,
    onWebsite: row.shopCustomerId !== null,
  };
}

/** Saved people of one kind and, for customers, the website's shoppers who aren't saved yet: one list, nobody twice. */
function peopleSql(websiteId: string, kind: PartyKind): Prisma.Sql {
  const saved = Prisma.sql`
    SELECT p.id AS "partyId", p."shopCustomerId", p.name, p.phone, p.email, p.gstin
    FROM accounts_parties p WHERE p."websiteId" = ${websiteId}::uuid AND p.kind = ${PARTY_KIND[kind]}::"AccountsPartyKind"`;
  if (kind === "supplier") return saved;
  return Prisma.sql`${saved}
    UNION ALL
    SELECT NULL::uuid, c.id, c."fullName", c.phone, c.email, NULL::text
    FROM shop_customers c
    WHERE c."websiteId" = ${websiteId}::uuid AND c.status <> 'PENDING_VERIFICATION'
      AND NOT EXISTS (SELECT 1 FROM accounts_parties p WHERE p."shopCustomerId" = c.id)`;
}

type PersonRow = Omit<PartyRow, "onWebsite" | "duePaise">;

async function withDues(kind: PartyKind, rows: PersonRow[]): Promise<PartyRow[]> {
  const dues = await partyDues(kind, rows.flatMap((row) => row.partyId ?? []));
  return rows.map(({ partyId, shopCustomerId, name, phone, email, gstin }) => ({
    partyId,
    shopCustomerId,
    name,
    phone,
    email,
    gstin,
    onWebsite: shopCustomerId !== null,
    duePaise: partyId ? (dues.get(partyId)?.duePaise ?? 0) : 0,
  }));
}

/** Checks the saved person a bill is for. */
async function assertParty(tx: Prisma.TransactionClient, websiteId: string, kind: PartyKind, partyId: string): Promise<void> {
  const found = await tx.accountsParty.count({ where: { id: partyId, websiteId, kind: PARTY_KIND[kind] } });
  if (found === 0) throw NOT_FOUND(kind);
}

/** The person a new bill is for: the one chosen, or a new entry made from the details typed when `save` is on. */
export async function partyForBill(
  tx: Prisma.TransactionClient,
  website: { id: string; clientId: string },
  kind: PartyKind,
  chosen: { partyId?: string | null; save?: boolean; details: PartyInput },
): Promise<string | null> {
  if (chosen.partyId) {
    await assertParty(tx, website.id, kind, chosen.partyId);
    return chosen.partyId;
  }
  if (!chosen.save) return null;
  const { id } = await tx.accountsParty.create({
    data: { websiteId: website.id, clientId: website.clientId, kind: PARTY_KIND[kind], ...partyData(chosen.details) },
    select: { id: true },
  });
  return id;
}

/** Accounts → Customers and Suppliers. */
export class AccountsPartiesService {
  async list(websiteId: string, kind: PartyKind, query: { search?: string; page?: number }, actor: AuthUser): Promise<PartyPage> {
    await openAccounts(websiteId, actor);
    const search = query.search?.trim();
    const like = `%${search?.replace(/[\\%_]/g, "\\$&")}%`;
    const where = search
      ? Prisma.sql`WHERE people.name ILIKE ${like} OR people.phone ILIKE ${like} OR people.email ILIKE ${like} OR people.gstin ILIKE ${like}`
      : Prisma.empty;
    const people = peopleSql(websiteId, kind);
    const [counted] = await prisma.$queryRaw<{ total: bigint }[]>`SELECT count(*) AS total FROM (${people}) people ${where}`;
    const total = Number(counted?.total ?? 0);
    const page = Math.min(Math.max(1, query.page ?? 1), Math.max(1, Math.ceil(total / PAGE_SIZE)));
    const rows = await prisma.$queryRaw<PersonRow[]>`
      SELECT * FROM (${people}) people ${where}
      ORDER BY lower(people.name), people."partyId", people."shopCustomerId"
      LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`;
    return { parties: await withDues(kind, rows), page, pageSize: PAGE_SIZE, total };
  }

  /** People in the list who may be the same: same phone, email or GSTIN. Never joined without the owner saying so. */
  async lookalikes(
    websiteId: string,
    kind: PartyKind,
    details: { phone?: string | null; email?: string | null; gstin?: string | null; except?: string },
    actor: AuthUser,
  ): Promise<PartyRow[]> {
    await openAccounts(websiteId, actor);
    return this.findLookalikes(websiteId, kind, details);
  }

  private async findLookalikes(
    websiteId: string,
    kind: PartyKind,
    details: { phone?: string | null; email?: string | null; gstin?: string | null; except?: string },
  ): Promise<PartyRow[]> {
    const phone = phoneKey(details.phone);
    const email = clean(details.email)?.toLowerCase();
    const gstin = clean(details.gstin)?.toUpperCase();
    const same = [
      ...(phone ? [Prisma.sql`right(regexp_replace(people.phone, '[^0-9]', '', 'g'), 10) = ${phone}`] : []),
      ...(email ? [Prisma.sql`lower(people.email) = ${email}`] : []),
      ...(gstin ? [Prisma.sql`people.gstin = ${gstin}`] : []),
    ];
    if (same.length === 0) return [];
    const rows = await prisma.$queryRaw<PersonRow[]>`
      SELECT * FROM (${peopleSql(websiteId, kind)}) people
      WHERE (${Prisma.join(same, " OR ")})
      ${details.except ? Prisma.sql`AND people."partyId" IS DISTINCT FROM ${details.except}::uuid` : Prisma.empty}
      ORDER BY lower(people.name) LIMIT ${MAX_LOOKALIKES}`;
    return withDues(kind, rows);
  }

  async get(websiteId: string, kind: PartyKind, partyId: string, actor: AuthUser): Promise<PartyDetail> {
    await openAccounts(websiteId, actor);
    const row = await this.row(prisma, websiteId, kind, partyId);
    const [history, lookalikes] = await Promise.all([
      partyHistory(websiteId, kind, row),
      this.findLookalikes(websiteId, kind, { ...row, except: row.id }),
    ]);
    // Two website accounts can't be one entry, so there is nothing to offer.
    return { ...toParty(row), ...history, lookalikes: lookalikes.filter((other) => !(row.shopCustomerId && other.shopCustomerId)) };
  }

  async create(websiteId: string, kind: PartyKind, input: PartyInput, actor: AuthUser): Promise<Party> {
    const website = await openAccounts(websiteId, actor);
    return toParty(
      await prisma.accountsParty.create({ data: { websiteId, clientId: website.clientId, kind: PARTY_KIND[kind], ...partyData(input) } }),
    );
  }

  /** Invoices, quotations and purchases already made keep the details they were made with. */
  async update(websiteId: string, kind: PartyKind, partyId: string, input: PartyInput, actor: AuthUser): Promise<Party> {
    await openAccounts(websiteId, actor);
    await this.row(prisma, websiteId, kind, partyId);
    return toParty(await prisma.accountsParty.update({ where: { id: partyId }, data: partyData(input) }));
  }

  async remove(websiteId: string, kind: PartyKind, partyId: string, actor: AuthUser): Promise<void> {
    await openAccounts(websiteId, actor);
    const row = await prisma.accountsParty.findFirst({
      where: { id: partyId, websiteId, kind: PARTY_KIND[kind] },
      select: { _count: { select: { invoices: true, purchases: true, quotations: true } } },
    });
    if (!row) throw NOT_FOUND(kind);
    if (row._count.invoices + row._count.purchases + row._count.quotations > 0) {
      throw new AppError(409, `This ${kind} has bills or quotations, so they can't be deleted.`, "PARTY_IN_USE");
    }
    await prisma.accountsParty.delete({ where: { id: partyId } });
  }

  /** The saved entry of a website shopper, made from their account the first time they are used in Accounts. */
  async fromWebsite(websiteId: string, shopCustomerId: string, actor: AuthUser): Promise<Party> {
    await openAccounts(websiteId, actor);
    return this.customerFromShopper(websiteId, shopCustomerId);
  }

  /** Customers (saved or website shoppers) with this phone or email. For callers that checked access themselves (CRM). */
  sameCustomers(websiteId: string, details: { phone?: string | null; email?: string | null }): Promise<PartyRow[]> {
    return this.findLookalikes(websiteId, "customer", details);
  }

  /** fromWebsite without the access check, for callers that checked it themselves (CRM). */
  async customerFromShopper(websiteId: string, shopCustomerId: string): Promise<Party> {
    try {
      return toParty(await this.ensureFromWebsite(prisma, websiteId, shopCustomerId));
    } catch (error) {
      // Opened twice at the same moment: the other one made it.
      if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002")) throw error;
      return toParty(await prisma.accountsParty.findUniqueOrThrow({ where: { shopCustomerId } }));
    }
  }

  /** The owner says two entries are one person: `other`'s bills move over, blanks are filled in and `other` goes. */
  async merge(websiteId: string, kind: PartyKind, partyId: string, other: PartyRef, actor: AuthUser): Promise<Party> {
    await openAccounts(websiteId, actor);
    if (other.partyId === partyId) throw new AppError(400, "Choose someone else.", "SAME_PARTY");
    const merged = await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT 1 FROM accounts_parties WHERE "websiteId" = ${websiteId}::uuid AND id IN (${partyId}::uuid, ${other.partyId ?? partyId}::uuid) ORDER BY id FOR UPDATE`;
      const keep = await this.row(tx, websiteId, kind, partyId);
      const gone =
        other.shopCustomerId && kind === "customer"
          ? await this.ensureFromWebsite(tx, websiteId, other.shopCustomerId)
          : await this.row(tx, websiteId, kind, other.partyId ?? "");
      if (gone.id === keep.id) return keep;
      if (keep.shopCustomerId && gone.shopCustomerId) {
        throw new AppError(409, "Both have their own account on your website, so they can't be joined.", "BOTH_ON_WEBSITE");
      }
      await tx.shopOrder.updateMany({ where: { accountsPartyId: gone.id }, data: { accountsPartyId: keep.id } });
      await tx.accountsQuotation.updateMany({ where: { partyId: gone.id }, data: { partyId: keep.id } });
      await tx.purchase.updateMany({ where: { supplierId: gone.id }, data: { supplierId: keep.id } });
      await tx.accountsParty.delete({ where: { id: gone.id } });
      return tx.accountsParty.update({
        where: { id: keep.id },
        data: {
          phone: keep.phone ?? gone.phone,
          email: keep.email ?? gone.email,
          gstin: keep.gstin ?? gone.gstin,
          address: keep.address ?? gone.address,
          note: keep.note ?? gone.note,
          shopCustomerId: keep.shopCustomerId ?? gone.shopCustomerId,
        },
      });
    });
    return toParty(merged);
  }

  private async row(tx: Prisma.TransactionClient, websiteId: string, kind: PartyKind, partyId: string): Promise<AccountsParty> {
    const row = partyId ? await tx.accountsParty.findFirst({ where: { id: partyId, websiteId, kind: PARTY_KIND[kind] } }) : null;
    if (!row) throw NOT_FOUND(kind);
    return row;
  }

  private async ensureFromWebsite(tx: Prisma.TransactionClient, websiteId: string, shopCustomerId: string): Promise<AccountsParty> {
    const existing = await tx.accountsParty.findFirst({ where: { shopCustomerId, websiteId } });
    if (existing) return existing;
    const shopper = await tx.shopCustomer.findFirst({
      where: { id: shopCustomerId, websiteId },
      include: { addresses: { orderBy: [{ isDefault: "desc" }, { updatedAt: "desc" }], take: 1 } },
    });
    if (!shopper) throw NOT_FOUND("customer");
    const address = shopper.addresses[0];
    return tx.accountsParty.create({
      data: {
        websiteId,
        clientId: shopper.clientId,
        kind: AccountsPartyKind.CUSTOMER,
        shopCustomerId,
        ...partyData({
          name: shopper.fullName,
          phone: shopper.phone ?? address?.phone,
          email: shopper.email,
          address: address && [address.line1, address.line2, [address.city, address.state, address.postalCode].filter(Boolean).join(", ")].filter(Boolean).join("\n").slice(0, 500),
        }),
      },
    });
  }
}

export const accountsPartiesService = new AccountsPartiesService();
