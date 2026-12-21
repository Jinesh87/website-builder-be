import type { Prisma } from "../../../generated/prisma/client.js";
import type { InvoiceBuyer, InvoiceCreateInput } from "../types/accounts.types.js";

const text = (value: unknown): string | null => (typeof value === "string" && value.trim() ? value.trim() : null);

/** The customer of an Accounts invoice, kept in the order's `posCustomer` beside the till's walk-in details. */
export function readInvoiceBuyer(value: Prisma.JsonValue | null): InvoiceBuyer {
  const row = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return {
    name: text(row.name) ?? "Customer",
    phone: text(row.phone),
    email: text(row.email),
    gstin: text(row.gstin),
    address: text(row.address),
  };
}

export function invoiceBuyerJson(input: InvoiceCreateInput["customer"]): Prisma.InputJsonObject {
  return {
    name: input.name.trim(),
    phone: text(input.phone),
    email: text(input.email)?.toLowerCase() ?? null,
    gstin: text(input.gstin)?.toUpperCase() ?? null,
    address: text(input.address),
  };
}

/** The lines printed under the customer's name and email on the invoice. */
export function invoiceBuyerLines(value: Prisma.JsonValue | null): string[] {
  const buyer = readInvoiceBuyer(value);
  return [
    ...(buyer.address?.split("\n") ?? []),
    buyer.phone ? `Phone ${buyer.phone}` : "",
    buyer.gstin ? `GSTIN ${buyer.gstin}` : "",
  ].filter(Boolean);
}
