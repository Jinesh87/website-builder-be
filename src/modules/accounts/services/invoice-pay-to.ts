import QRCode from "qrcode";
import { prisma } from "../../../config/prisma.js";
import type { InvoicePayTo } from "../../shop/utils/invoice-payment-html.js";
import { invoiceDue } from "../utils/accounts-dues.js";
import { paymentDetailLines, readPaymentDetails, upiLink } from "../utils/payment-details.js";
import { rupees } from "../utils/payment-methods.js";

/**
 * How to pay an Accounts invoice, as printed on it: the business's bank and UPI details, and a QR code that opens
 * any UPI app with the amount due filled in. Null when nothing is due or no details are set.
 */
export async function invoicePayTo(
  websiteId: string,
  invoice: { status: string; totalPaise: number; accountsPaidPaise: number; invoiceNumber: string },
  payee: string,
): Promise<InvoicePayTo | null> {
  const due = invoiceDue(invoice);
  if (invoice.status === "CANCELLED" || due <= 0) return null;
  const settings = await prisma.accountsSettings.findUnique({ where: { websiteId } });
  if (!settings) return null;
  const details = readPaymentDetails(settings);
  const lines = paymentDetailLines(details);
  if (lines.length === 0) return null;
  const qrDataUrl = details.upiId
    ? await QRCode.toDataURL(upiLink(details.upiId, payee, due, `Invoice ${invoice.invoiceNumber}`), { margin: 1, width: 240, errorCorrectionLevel: "M" })
    : null;
  return { lines, qrDataUrl, qrCaption: qrDataUrl ? `Scan to pay ${rupees(due)}` : null };
}
