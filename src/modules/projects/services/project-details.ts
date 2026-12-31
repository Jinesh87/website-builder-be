import { AppError } from "../../../common/errors/AppError.js";
import { dayDate } from "../../accounts/utils/payment-methods.js";
import type { ProjectDetailsInput } from "../types/project-run.types.js";

const clean = (value: string | null | undefined) => value?.trim() || null;

/** Columns of the project's agreed details, from the form. */
export const projectDetails = (input: ProjectDetailsInput) => ({
  name: input.name.trim(),
  customerName: clean(input.customerName),
  customerPhone: clean(input.customerPhone),
  customerEmail: clean(input.customerEmail),
  scope: clean(input.scope),
  valuePaise: input.valuePaise ?? null,
  budgetPaise: input.budgetPaise ?? null,
  deadline: input.deadline ? dayDate(input.deadline) : null,
});

/** For someone who can't see the money: the saved price and budget stay as they are. */
export function withoutMoney({ valuePaise: _value, budgetPaise: _budget, ...rest }: ReturnType<typeof projectDetails>) {
  return rest;
}

export function checkDeadline(deadline: string | null | undefined, startDate: string): void {
  if (deadline && deadline < startDate) throw new AppError(400, "The deadline is before the start date.", "DEADLINE_BEFORE_START");
}
