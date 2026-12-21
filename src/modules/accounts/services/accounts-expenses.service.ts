import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { ExpenseInput, ExpensePage, ExpenseRow } from "../types/accounts-books.types.js";
import { dayDate, dayText, PAYMENT_METHOD, paymentMethodLabel } from "../utils/payment-methods.js";
import { openAccounts } from "./accounts-access.js";

const PAGE_SIZE = 20;
const include = { createdBy: { select: { fullName: true } } } as const satisfies Prisma.AccountsExpenseInclude;
const clean = (value: string | null | undefined) => value?.trim() || null;
const NOT_FOUND = () => new AppError(404, "Expense not found.", "EXPENSE_NOT_FOUND");

function toRow(expense: Prisma.AccountsExpenseGetPayload<{ include: typeof include }>): ExpenseRow {
  return {
    id: expense.id,
    category: expense.category,
    amountPaise: expense.amountPaise,
    gstPaise: expense.gstPaise,
    spentOn: dayText(expense.spentOn),
    method: paymentMethodLabel(expense.method),
    paidTo: expense.paidTo,
    reference: expense.reference,
    note: expense.note,
    createdBy: expense.createdBy?.fullName ?? null,
  };
}

function toData(input: ExpenseInput) {
  if (input.spentOn > shopToday()) throw new AppError(400, "The date can't be in the future.", "DATE_IN_FUTURE");
  if ((input.gstPaise ?? 0) >= input.amountPaise) throw new AppError(400, "The GST can't be more than the amount.", "GST_TOO_HIGH");
  return {
    category: input.category,
    amountPaise: input.amountPaise,
    gstPaise: input.gstPaise ?? 0,
    spentOn: dayDate(input.spentOn),
    method: PAYMENT_METHOD[input.method],
    paidTo: clean(input.paidTo),
    reference: clean(input.reference),
    note: clean(input.note),
  };
}

/** Accounts → Expenses: money spent on running the business, already paid. */
export class AccountsExpensesService {
  async list(
    websiteId: string,
    query: { search?: string; category?: string; from?: string; to?: string; page?: number },
    actor: AuthUser,
  ): Promise<ExpensePage> {
    await openAccounts(websiteId, actor);
    const search = query.search?.trim();
    const contains = { contains: search, mode: "insensitive" as const };
    const where: Prisma.AccountsExpenseWhereInput = {
      websiteId,
      ...(query.category ? { category: query.category } : {}),
      spentOn: { ...(query.from ? { gte: dayDate(query.from) } : {}), ...(query.to ? { lte: dayDate(query.to) } : {}) },
      ...(search ? { OR: [{ paidTo: contains }, { note: contains }, { reference: contains }] } : {}),
    };
    const totals = await prisma.accountsExpense.aggregate({ where, _count: true, _sum: { amountPaise: true } });
    const page = Math.min(Math.max(1, query.page ?? 1), Math.max(1, Math.ceil(totals._count / PAGE_SIZE)));
    const rows = await prisma.accountsExpense.findMany({
      where,
      include,
      orderBy: [{ spentOn: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });
    return { expenses: rows.map(toRow), page, pageSize: PAGE_SIZE, total: totals._count, sumPaise: totals._sum.amountPaise ?? 0 };
  }

  async create(websiteId: string, input: ExpenseInput, actor: AuthUser): Promise<ExpenseRow> {
    const website = await openAccounts(websiteId, actor);
    return toRow(
      await prisma.accountsExpense.create({
        data: { websiteId, clientId: website.clientId, createdById: actor.id, ...toData(input) },
        include,
      }),
    );
  }

  async update(websiteId: string, expenseId: string, input: ExpenseInput, actor: AuthUser): Promise<ExpenseRow> {
    await openAccounts(websiteId, actor);
    const changed = await prisma.accountsExpense.updateMany({ where: { id: expenseId, websiteId }, data: toData(input) });
    if (changed.count === 0) throw NOT_FOUND();
    return toRow(await prisma.accountsExpense.findUniqueOrThrow({ where: { id: expenseId }, include }));
  }

  async remove(websiteId: string, expenseId: string, actor: AuthUser): Promise<void> {
    await openAccounts(websiteId, actor);
    const removed = await prisma.accountsExpense.deleteMany({ where: { id: expenseId, websiteId } });
    if (removed.count === 0) throw NOT_FOUND();
  }
}

export const accountsExpensesService = new AccountsExpensesService();
