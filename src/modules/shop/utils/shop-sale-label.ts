/** How a sale reads in the stock history: "Invoice INV-A0001", "POS sale #1001" or "Order #1001". */
export function saleLabel(order: { channel: string; number: number; invoiceNumber: string | null }): string {
  if (order.channel === "ACCOUNTS") return `Invoice ${order.invoiceNumber ?? `#${order.number}`}`;
  return order.channel === "POS" ? `POS sale #${order.number}` : `Order #${order.number}`;
}
