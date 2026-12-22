import { escapeHtml, formatInr } from "./invoice-html-format.js";
import { discountRowsHtml, listedItems } from "./shop-invoice-discount.js";
import { paymentHtml, type InvoicePayTo } from "./invoice-payment-html.js";
import { termsHtml } from "./invoice-terms-html.js";

export const SHOP_INVOICE_LAYOUTS = ["classic", "minimal", "bold", "modern"] as const;
export type ShopInvoiceLayout = (typeof SHOP_INVOICE_LAYOUTS)[number];

export type ShopInvoiceItem = {
  productName: string;
  variantName: string;
  quantity: number;
  /** Accounts bills: what the quantity is counted in (pcs, kg, hour…), printed after it. */
  unit?: string | null;
  /** Payable unit price (incl. GST when applicable). */
  unitPricePaise: number;
  /** Payable line total. */
  lineTotalPaise: number;
  gstPercent: number;
  taxablePaise: number;
  gstPaise: number;
};

export type ShopInvoiceRenderInput = {
  layout: ShopInvoiceLayout;
  logoUrl: string | null;
  companyName: string;
  companyAddress: string;
  companyEmail: string | null;
  companyPhone: string | null;
  /** Optional GSTIN shown under the seller details. */
  companyGstin: string | null;
  invoiceNumber: string;
  /** What the document is called; "Invoice" when left out. */
  documentName?: string;
  orderDate: string;
  paidAt: string | null;
  /** Display status such as Paid, Returned, Cancelled. */
  statusLabel: string;
  refundLabel: string | null;
  customerName: string;
  customerEmail: string;
  shippingLines: string[];
  items: ShopInvoiceItem[];
  totalPaise: number;
  currency: string;
  /** Extra lines printed under the totals (Accounts invoices). */
  notes?: string[];
  /**
   * Accounts only: a discount on the whole document, already spread over the items. Lines then print at their
   * price before it, and the totals show Subtotal and Discount rows.
   */
  discountPaise?: number;
  /** Accounts only: the day payment is due, printed with the status, and the terms printed at the foot. */
  dueDate?: string | null;
  terms?: string | null;
  /** Accounts only: how to pay, while money is due. */
  payTo?: InvoicePayTo | null;
};

function logoHtml(logoUrl: string | null, companyName: string, onDark = false): string {
  if (logoUrl) {
    return `<img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(companyName)}" style="display:block;max-width:160px;max-height:56px;width:auto;height:auto;" />`;
  }
  return `<div style="font-size:18px;font-weight:700;color:${onDark ? "#fff" : "#1a1d23"};">${escapeHtml(companyName)}</div>`;
}

/** The item's name, with its variant or a typed line's detail as smaller text under it. */
function itemCellHtml(item: ShopInvoiceItem): string {
  const name = escapeHtml(item.productName.trim() || "Item");
  const detail = item.variantName.trim();
  return detail ? `${name}<div style="margin-top:2px;font-size:11px;color:#7a8090;">${escapeHtml(detail)}</div>` : name;
}

function unitTaxablePaise(item: ShopInvoiceItem): number {
  if (item.quantity <= 0) return 0;
  return Math.round(item.taxablePaise / item.quantity);
}

function rowsHtml(items: ShopInvoiceItem[], style: "bordered" | "open" | "striped"): string {
  return items
    .map((item, index) => {
      const bg = style === "striped" && index % 2 === 0 ? "background:#f6f7f9;" : "";
      const border = style === "bordered" ? "border:1px solid #d7dbe3;" : style === "open" ? "border-bottom:1px solid #e8eaef;" : "";
      const gstLabel = item.gstPercent > 0 ? `${item.gstPercent}%` : "—";
      return `<tr>
        <td style="padding:10px 12px;${border}${bg}">${itemCellHtml(item)}</td>
        <td style="padding:10px 12px;text-align:center;${border}${bg}">${item.quantity}${item.unit ? ` ${escapeHtml(item.unit)}` : ""}</td>
        <td style="padding:10px 12px;text-align:right;${border}${bg}">${escapeHtml(formatInr(unitTaxablePaise(item)))}</td>
        <td style="padding:10px 12px;text-align:center;${border}${bg}">${escapeHtml(gstLabel)}</td>
        <td style="padding:10px 12px;text-align:right;${border}${bg}">${escapeHtml(formatInr(item.gstPaise))}</td>
        <td style="padding:10px 12px;text-align:right;${border}${bg}">${escapeHtml(formatInr(item.lineTotalPaise))}</td>
      </tr>`;
    })
    .join("");
}

function partyBlock(title: string, lines: string[]): string {
  const body = lines
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<div style="margin:2px 0;color:#4b5160;font-size:13px;line-height:1.45;">${escapeHtml(line)}</div>`)
    .join("");
  return `<div>
    <div style="font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#7a8090;margin-bottom:6px;">${escapeHtml(title)}</div>
    ${body}
  </div>`;
}

function totalsBreakdown(items: ShopInvoiceItem[], totalPaise: number): {
  taxablePaise: number;
  gstPaise: number;
  gstByRate: { percent: number; gstPaise: number }[];
} {
  const taxablePaise = items.reduce((sum, item) => sum + item.taxablePaise, 0);
  const gstPaise = items.reduce((sum, item) => sum + item.gstPaise, 0);
  const byRate = new Map<number, number>();
  for (const item of items) {
    if (item.gstPercent <= 0 || item.gstPaise <= 0) continue;
    byRate.set(item.gstPercent, (byRate.get(item.gstPercent) ?? 0) + item.gstPaise);
  }
  const gstByRate = [...byRate.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([percent, amount]) => ({ percent, gstPaise: amount }));
  // Keep grand total as source of truth; taxable/gst should sum to it for new orders.
  void totalPaise;
  return { taxablePaise, gstPaise, gstByRate };
}

function totalsHtml(
  items: ShopInvoiceItem[],
  totalPaise: number,
  paidLine: string,
  variant: "plain" | "card" | "right",
  discountPaise = 0,
): string {
  const { taxablePaise, gstPaise, gstByRate } = totalsBreakdown(items, totalPaise);
  const total = formatInr(totalPaise);
  const gstRows =
    gstByRate.length > 0
      ? gstByRate
          .map(
            (row) =>
              `<div style="display:flex;justify-content:space-between;gap:24px;margin-top:4px;font-size:13px;color:#4b5160;">
                <span>GST (${row.percent}%)</span>
                <span>${escapeHtml(formatInr(row.gstPaise))}</span>
              </div>`,
          )
          .join("")
      : `<div style="display:flex;justify-content:space-between;gap:24px;margin-top:4px;font-size:13px;color:#4b5160;">
          <span>GST</span>
          <span>${escapeHtml(formatInr(gstPaise))}</span>
        </div>`;

  const body = `
    ${discountRowsHtml(items, discountPaise)}
    <div style="display:flex;justify-content:space-between;gap:24px;font-size:13px;color:#4b5160;">
      <span>Taxable value</span>
      <span>${escapeHtml(formatInr(taxablePaise))}</span>
    </div>
    ${gstRows}
    <div style="display:flex;justify-content:space-between;gap:24px;margin-top:8px;padding-top:8px;border-top:1px solid #e8eaef;font-size:15px;font-weight:700;color:#1a1d23;">
      <span>Grand total</span>
      <span>${escapeHtml(total)}</span>
    </div>
    <div style="margin-top:6px;font-size:12px;color:#7a8090;">${escapeHtml(paidLine)}</div>
  `;

  if (variant === "card") {
    return `<div style="display:flex;justify-content:flex-end;margin-top:16px;">
      <div style="background:#fff;border:1px solid #e3e5ea;border-radius:12px;padding:12px 16px;min-width:220px;">${body}</div>
    </div>`;
  }
  if (variant === "right") {
    return `<div style="margin-top:18px;margin-left:auto;max-width:260px;text-align:left;">${body}</div>`;
  }
  return `<div style="margin-top:22px;margin-left:auto;max-width:260px;">${body}</div>`;
}

function notesHtml(notes: string[] = []): string {
  const lines = notes.map((note) => note.trim()).filter(Boolean);
  if (lines.length === 0) return "";
  return `<div style="margin-top:20px;border-top:1px solid #e3e5ea;padding-top:12px;font-size:12px;line-height:1.5;color:#4b5160;">${lines
    .map((line) => `<div style="margin-top:4px;">${escapeHtml(line).replace(/\n/g, "<br/>")}</div>`)
    .join("")}</div>`;
}

function thead(style: "minimal" | "bold" | "modern" | "classic"): string {
  if (style === "minimal") {
    return `<tr style="border-bottom:1px solid #1a1d23;">
      <th style="text-align:left;padding:0 12px 10px;font-weight:500;color:#7a8090;">Description</th>
      <th style="text-align:center;padding:0 12px 10px;font-weight:500;color:#7a8090;">Qty</th>
      <th style="text-align:right;padding:0 12px 10px;font-weight:500;color:#7a8090;">Taxable</th>
      <th style="text-align:center;padding:0 12px 10px;font-weight:500;color:#7a8090;">GST %</th>
      <th style="text-align:right;padding:0 12px 10px;font-weight:500;color:#7a8090;">GST</th>
      <th style="text-align:right;padding:0 12px 10px;font-weight:500;color:#7a8090;">Amount</th>
    </tr>`;
  }
  if (style === "bold") {
    return `<tr style="background:#1a1d23;color:#fff;">
      <th style="text-align:left;padding:10px 12px;">Item</th>
      <th style="text-align:center;padding:10px 12px;">Qty</th>
      <th style="text-align:right;padding:10px 12px;">Taxable</th>
      <th style="text-align:center;padding:10px 12px;">GST %</th>
      <th style="text-align:right;padding:10px 12px;">GST</th>
      <th style="text-align:right;padding:10px 12px;">Total</th>
    </tr>`;
  }
  if (style === "modern") {
    return `<tr style="background:rgba(37,99,235,0.08);">
      <th style="text-align:left;padding:10px 12px;">Product</th>
      <th style="text-align:center;padding:10px 12px;">Qty</th>
      <th style="text-align:right;padding:10px 12px;">Taxable</th>
      <th style="text-align:center;padding:10px 12px;">GST %</th>
      <th style="text-align:right;padding:10px 12px;">GST</th>
      <th style="text-align:right;padding:10px 12px;">Line total</th>
    </tr>`;
  }
  return `<tr style="background:#f6f7f9;">
    <th style="border:1px solid #d7dbe3;text-align:left;padding:10px 12px;">Item</th>
    <th style="border:1px solid #d7dbe3;text-align:center;padding:10px 12px;">Qty</th>
    <th style="border:1px solid #d7dbe3;text-align:right;padding:10px 12px;">Taxable</th>
    <th style="border:1px solid #d7dbe3;text-align:center;padding:10px 12px;">GST %</th>
    <th style="border:1px solid #d7dbe3;text-align:right;padding:10px 12px;">GST</th>
    <th style="border:1px solid #d7dbe3;text-align:right;padding:10px 12px;">Amount</th>
  </tr>`;
}

function shell(title: string, body: string, pageBg: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    @media print {
      .no-print { display: none !important; }
      body { padding: 12px !important; }
      /* Keep card border/background so print/PDF matches the on-screen template. */
    }
    body { margin: 0; padding: 24px; background: ${pageBg}; font-family: Arial, Helvetica, sans-serif; color: #1a1d23; }
    .actions { max-width: 860px; margin: 0 auto 16px; display: flex; gap: 8px; justify-content: flex-end; }
    .actions a.button {
      appearance: none; border: 1px solid #1a1d23; background: #1a1d23; color: #fff; border-radius: 8px;
      padding: 8px 12px; font-size: 13px; cursor: pointer; text-decoration: none; display: inline-block;
    }
  </style>
</head>
<body>
  <div class="actions no-print">
    <a class="button" href="?format=pdf">Download</a>
  </div>
  ${body}
</body>
</html>`;
}

export function isShopInvoiceLayout(value: string): value is ShopInvoiceLayout {
  return (SHOP_INVOICE_LAYOUTS as readonly string[]).includes(value);
}

export function renderShopInvoiceHtml(input: ShopInvoiceRenderInput): string {
  const layout = isShopInvoiceLayout(input.layout) ? input.layout : "classic";
  const companyContact = [input.companyEmail, input.companyPhone].filter(Boolean) as string[];
  const gstin = input.companyGstin?.trim();
  const fromLines = [
    input.companyName,
    input.companyAddress,
    ...companyContact,
    ...(gstin ? [`GSTIN ${gstin}`] : []),
  ];
  const billLines = [input.customerName, input.customerEmail, ...input.shippingLines].filter(Boolean);
  const documentName = input.documentName ?? "Invoice";
  const title = `${documentName} ${input.invoiceNumber}`;
  const statusBits = [
    `Status: ${input.statusLabel}`,
    input.paidAt ? `Paid ${input.paidAt}` : null,
    !input.paidAt && input.dueDate ? `Due ${input.dueDate}` : null,
    input.refundLabel,
  ].filter(Boolean);
  const paidLine = statusBits.join(" · ");

  if (layout === "minimal") {
    return shell(
      title,
      `<div class="sheet" style="max-width:860px;margin:0 auto;background:#fff;border:1px dashed #c9ced8;border-radius:16px;padding:28px;">
        <div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-end;">
          ${logoHtml(input.logoUrl, input.companyName)}
          <div style="text-align:right;">
            <div style="font-size:14px;font-weight:600;">${escapeHtml(input.invoiceNumber)}</div>
            <div style="font-size:12px;color:#7a8090;margin-top:4px;">${escapeHtml(input.orderDate)}</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:28px 0 22px;">
          ${partyBlock("From", fromLines)}
          ${partyBlock("Bill to", billLines)}
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>${thead("minimal")}</thead>
          <tbody>${rowsHtml(listedItems(input), "open")}</tbody>
        </table>
        ${totalsHtml(input.items, input.totalPaise, paidLine, "plain", input.discountPaise)}${notesHtml(input.notes)}${paymentHtml(input.payTo)}${termsHtml(input.terms)}
      </div>`,
      "#ffffff",
    );
  }

  if (layout === "bold") {
    return shell(
      title,
      `<div class="sheet" style="max-width:860px;margin:0 auto;background:#fff;border:1px solid #1a1d23;border-radius:16px;overflow:hidden;">
        <div style="display:flex;justify-content:space-between;gap:16px;align-items:center;background:#1a1d23;color:#fff;padding:22px 28px;">
          <div>
            <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.75;">${escapeHtml(documentName)}</div>
            <div style="font-size:22px;font-weight:700;margin-top:4px;">${escapeHtml(input.invoiceNumber)}</div>
            <div style="font-size:12px;opacity:0.8;margin-top:4px;">${escapeHtml(input.orderDate)}</div>
          </div>
          <div style="background:#fff;border-radius:8px;padding:8px 10px;">${logoHtml(input.logoUrl, input.companyName)}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:22px 28px;border-bottom:1px solid #e8eaef;">
          ${partyBlock("Company", fromLines)}
          ${partyBlock("Customer", billLines)}
        </div>
        <div style="padding:18px 22px 26px;">
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <thead>${thead("bold")}</thead>
            <tbody>${rowsHtml(listedItems(input), "striped")}</tbody>
          </table>
          ${totalsHtml(input.items, input.totalPaise, paidLine, "right", input.discountPaise)}${notesHtml(input.notes)}${paymentHtml(input.payTo)}${termsHtml(input.terms)}
        </div>
      </div>`,
      "#eef1f5",
    );
  }

  if (layout === "modern") {
    return shell(
      title,
      `<div class="sheet" style="max-width:860px;margin:0 auto;background:#f4f6f8;border-radius:18px;overflow:hidden;box-shadow:0 8px 24px rgba(26,29,35,0.08);">
        <div style="height:8px;background:#2563eb;"></div>
        <div style="padding:24px;">
          <div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-start;">
            <div>
              <div style="font-size:12px;font-weight:700;color:#2563eb;text-transform:uppercase;letter-spacing:0.06em;">${escapeHtml(input.documentName ?? "Tax invoice")}</div>
              <div style="font-size:22px;font-weight:700;margin-top:4px;">${escapeHtml(input.invoiceNumber)}</div>
              <div style="font-size:12px;color:#7a8090;margin-top:4px;">Issued ${escapeHtml(input.orderDate)}</div>
            </div>
            ${logoHtml(input.logoUrl, input.companyName)}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0;">
            <div style="background:#fff;border:1px solid #e3e5ea;border-radius:12px;padding:14px;">${partyBlock("Sold by", fromLines)}</div>
            <div style="background:#fff;border:1px solid #e3e5ea;border-radius:12px;padding:14px;">${partyBlock("Bill to", billLines)}</div>
          </div>
          <div style="background:#fff;border:1px solid #e3e5ea;border-radius:12px;overflow:hidden;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <thead>${thead("modern")}</thead>
              <tbody>${rowsHtml(listedItems(input), "open")}</tbody>
            </table>
          </div>
          ${totalsHtml(input.items, input.totalPaise, paidLine, "card", input.discountPaise)}${notesHtml(input.notes)}${paymentHtml(input.payTo)}${termsHtml(input.terms)}
        </div>
      </div>`,
      "#eef1f5",
    );
  }

  // classic
  return shell(
    title,
    `<div class="sheet" style="max-width:860px;margin:0 auto;background:#fff;border:1px solid #d7dbe3;border-radius:16px;padding:28px;">
      <div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:22px;">
        <div>
          <div style="font-size:22px;font-weight:700;letter-spacing:0.04em;">${escapeHtml(documentName.toUpperCase())}</div>
          <div style="font-size:12px;color:#7a8090;margin-top:4px;">${escapeHtml(input.invoiceNumber)} · ${escapeHtml(input.orderDate)}</div>
        </div>
        ${logoHtml(input.logoUrl, input.companyName)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:22px;">
        ${partyBlock("From", fromLines)}
        ${partyBlock("Bill to", billLines)}
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>${thead("classic")}</thead>
        <tbody>${rowsHtml(listedItems(input), "bordered")}</tbody>
      </table>
      ${totalsHtml(input.items, input.totalPaise, paidLine, "right", input.discountPaise)}${notesHtml(input.notes)}${paymentHtml(input.payTo)}${termsHtml(input.terms)}
    </div>`,
    "#eef1f5",
  );
}
