import { escapeHtml, formatInr } from "./invoice-html-format.js";
import { lineBeforeDiscount } from "./invoice-list-line.js";
import type { ShopInvoiceItem, ShopInvoiceRenderInput } from "./shop-invoice-layouts.js";

/** The rows of the item table: at their price before a document-wide discount, when there is one. */
export function listedItems(input: Pick<ShopInvoiceRenderInput, "items" | "discountPaise">): ShopInvoiceItem[] {
  if (!input.discountPaise) return input.items;
  return input.items.map((item) => {
    const before = lineBeforeDiscount(item);
    return { ...item, lineTotalPaise: before.totalPaise, taxablePaise: before.taxablePaise, gstPaise: before.gstPaise };
  });
}

const row = (label: string, amount: string) =>
  `<div style="display:flex;justify-content:space-between;gap:24px;margin-bottom:4px;font-size:13px;color:#4b5160;">
      <span>${escapeHtml(label)}</span>
      <span>${escapeHtml(amount)}</span>
    </div>`;

/** Subtotal and Discount, above the taxable value and GST that are worked out after the discount. */
export function discountRowsHtml(items: ShopInvoiceItem[], discountPaise: number): string {
  if (discountPaise <= 0) return "";
  const subtotalPaise = items.reduce((sum, item) => sum + lineBeforeDiscount(item).totalPaise, 0);
  return `${row("Subtotal", formatInr(subtotalPaise))}
    ${row("Discount", `−${formatInr(discountPaise)}`)}
    <div style="margin:6px 0 8px;border-top:1px solid #e8eaef;"></div>`;
}
