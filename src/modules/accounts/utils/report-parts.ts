/** The parts of the Accounts report that can be downloaded on their own, in the order they appear. */
export const REPORT_PARTS = ["sales", "expenses", "gst", "customers", "suppliers"] as const;

export type ReportPart = (typeof REPORT_PARTS)[number];

/** For a file holding one part only: says what's inside. */
export const REPORT_PART_FILE_NAMES: Record<ReportPart, string> = {
  sales: "sales",
  expenses: "expenses-and-purchases",
  gst: "gst",
  customers: "who-owes-you",
  suppliers: "whom-you-owe",
};

/** "sales,gst" → ["sales", "gst"], in report order. Null when a name isn't a part or none are given. */
export function parseReportParts(text: string): ReportPart[] | null {
  const names = text.split(",").map((name) => name.trim()).filter(Boolean);
  if (names.length === 0 || names.some((name) => !(REPORT_PARTS as readonly string[]).includes(name))) return null;
  return REPORT_PARTS.filter((part) => names.includes(part));
}
