export const QR_KINDS = ["page", "product", "link", "whatsapp", "phone"] as const;
export type QrKind = (typeof QR_KINDS)[number];

/** What the owner chooses; the dashboard works out `url` from it. */
export type QrCodeInput = {
  name: string;
  kind: QrKind;
  target: string;
  url: string;
  color: string;
  withLogo: boolean;
  caption?: string | null;
};

export type QrCodeView = QrCodeInput & {
  id: string;
  caption: string | null;
  createdAt: string;
  updatedAt: string;
};
