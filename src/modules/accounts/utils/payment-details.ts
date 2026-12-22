/** How customers can pay a business: its bank account and UPI ID. Pure, so it can be tested without a database. */

export type PaymentDetails = {
  accountName: string | null;
  bankName: string | null;
  accountNumber: string | null;
  ifsc: string | null;
  branch: string | null;
  upiId: string | null;
};

type SettingsColumns = {
  payAccountName: string | null;
  payBankName: string | null;
  payAccountNumber: string | null;
  payIfsc: string | null;
  payBranch: string | null;
  payUpiId: string | null;
};

const COLUMN: Record<keyof PaymentDetails, keyof SettingsColumns> = {
  accountName: "payAccountName",
  bankName: "payBankName",
  accountNumber: "payAccountNumber",
  ifsc: "payIfsc",
  branch: "payBranch",
  upiId: "payUpiId",
};

export function readPaymentDetails(row: SettingsColumns): PaymentDetails {
  return {
    accountName: row.payAccountName,
    bankName: row.payBankName,
    accountNumber: row.payAccountNumber,
    ifsc: row.payIfsc,
    branch: row.payBranch,
    upiId: row.payUpiId,
  };
}

/** The columns to save. Fields not sent are left alone; empty ones are cleared. IFSC is kept in capitals. */
export function paymentDetailsData(input: Partial<Record<keyof PaymentDetails, string | null>>): Partial<SettingsColumns> {
  const data: Partial<SettingsColumns> = {};
  for (const key of Object.keys(COLUMN) as (keyof PaymentDetails)[]) {
    if (input[key] === undefined) continue;
    const value = input[key]?.trim() || null;
    data[COLUMN[key]] = key === "ifsc" ? (value?.toUpperCase() ?? null) : value;
  }
  return data;
}

/** The bank lines printed on an invoice, in order, leaving out what isn't set. The bank needs an account number. */
export function paymentDetailLines(details: PaymentDetails): { label: string; value: string }[] {
  const bank = details.accountNumber
    ? [
        { label: "Account name", value: details.accountName },
        { label: "Bank", value: details.bankName },
        { label: "Account number", value: details.accountNumber },
        { label: "IFSC", value: details.ifsc },
        { label: "Branch", value: details.branch },
      ]
    : [];
  return [...bank, { label: "UPI ID", value: details.upiId }].filter((line): line is { label: string; value: string } => Boolean(line.value));
}

/**
 * A UPI payment link (the text in the QR code) for one invoice. UPI apps fill in the payee, the amount and the
 * note from it, so the customer only has to approve.
 */
export function upiLink(upiId: string, payee: string, amountPaise: number, note: string): string {
  const params = [
    ["pa", upiId],
    ["pn", payee.slice(0, 50)],
    ["am", (amountPaise / 100).toFixed(2)],
    ["cu", "INR"],
    ["tn", note.slice(0, 50)],
  ];
  // "@" stays as it is: some UPI apps don't read it encoded.
  return `upi://pay?${params.map(([key, value]) => `${key}=${encodeURIComponent(value!).replace(/%40/g, "@")}`).join("&")}`;
}
