import { AppError } from "../errors/AppError.js";

/**
 * What a company's owner can allow each staff member, module by module and action by action (Team page).
 * A new module adds its keys here, its rules to a staff gate, and its boxes to the frontend's team-labels.ts.
 */
export const STAFF_PERMISSIONS = [
  /** Answer support tickets (which ones: StaffMember.ticketAccess). */
  "support.tickets",
  /** See and work on the project stages given to them. The base of every other Projects permission. */
  "projects.own",
  /** See every project. The base of the ones below. */
  "projects.view",
  /** Start projects, change them, and set up workflows. */
  "projects.edit",
  /** Approve or send back finished stages, and close projects. */
  "projects.approve",
  "projects.delete",
  /** See prices, budgets and costs; make bills; count purchases and stock. */
  "projects.money",
  "projects.reports",
  /** See invoices, quotations, purchases, expenses, stock, customers. The base of the ones below. */
  "accounts.view",
  /** Make and change them, and record payments. */
  "accounts.edit",
  /** Delete records, cancel invoices, remove payments, join two people. */
  "accounts.delete",
  "accounts.reports",
  /** See products, stock, orders and customers of the online shop. The base of the ones below, except the till. */
  "sales.view",
  /** Move orders along: processing, shipped, delivered. */
  "sales.orders",
  /** Cancel orders and give money back. */
  "sales.refunds",
  "sales.products",
  /** Coupons and offers. */
  "sales.offers",
  "sales.reports",
  "sales.delete",
  /** Sell at the till. Works on its own. */
  "sales.pos",
  /** Read and answer messages from the website's forms. */
  "website.enquiries",
  /** Change pages in the editor (saved as a draft). */
  "website.edit",
  /** Put the changes live. */
  "website.publish",
  "appointments.manage",
  "rooms.manage",
  "newsletter.manage",
] as const;
export type StaffPermission = (typeof STAFF_PERMISSIONS)[number];

export const NO_ACCESS = () => new AppError(403, "You don't have access to this. Ask the business owner to allow it on their Team page.", "STAFF_NO_ACCESS");

/** Known permissions only, in a fixed order, with the ones they can't work without added. */
export function cleanPermissions(wanted: readonly string[]): StaffPermission[] {
  const list = new Set(wanted);
  if (["edit", "approve", "delete", "money", "reports"].some((action) => list.has(`projects.${action}`))) list.add("projects.view");
  if (list.has("projects.view")) list.add("projects.own");
  if (["edit", "delete", "reports"].some((action) => list.has(`accounts.${action}`))) list.add("accounts.view");
  if (["orders", "refunds", "products", "offers", "reports", "delete"].some((action) => list.has(`sales.${action}`))) list.add("sales.view");
  if (list.has("sales.refunds")) list.add("sales.orders");
  if (list.has("website.publish")) list.add("website.edit");
  return STAFF_PERMISSIONS.filter((permission) => list.has(permission));
}
