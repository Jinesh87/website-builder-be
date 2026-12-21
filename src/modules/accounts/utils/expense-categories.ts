/** What an expense was for. The id is stored; the label is what people read. */
export const EXPENSE_CATEGORIES = {
  rent: "Rent",
  salary: "Salaries",
  electricity: "Electricity and water",
  internet: "Phone and internet",
  transport: "Transport and fuel",
  repairs: "Repairs",
  marketing: "Advertising",
  supplies: "Office supplies",
  fees: "Bank charges and fees",
  taxes: "Taxes and licences",
  other: "Other",
} as const;

export type ExpenseCategory = keyof typeof EXPENSE_CATEGORIES;

export const expenseCategoryLabel = (id: string): string => EXPENSE_CATEGORIES[id as ExpenseCategory] ?? "Other";
