import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { QrCode } from "../../../generated/prisma/client.js";
import type { QrCodeInput, QrCodeView, QrKind } from "../types/qr-code.types.js";

/** Plenty for menus, tables and offers; keeps the list easy to scan. */
const MAX_PER_WEBSITE = 100;

function toView(row: QrCode): QrCodeView {
  return {
    id: row.id,
    name: row.name,
    kind: row.kind as QrKind,
    target: row.target,
    url: row.url,
    color: row.color,
    withLogo: row.withLogo,
    caption: row.caption,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function data(input: QrCodeInput) {
  return {
    name: input.name.trim(),
    kind: input.kind,
    target: input.target.trim(),
    url: input.url.trim(),
    color: input.color.toLowerCase(),
    withLogo: input.withLogo,
    caption: input.caption?.trim() || null,
  };
}

/** A website's saved QR codes. Callers check the user may manage the website first. */
export class QrCodeService {
  async list(websiteId: string): Promise<QrCodeView[]> {
    const rows = await prisma.qrCode.findMany({ where: { websiteId }, orderBy: { createdAt: "desc" }, take: MAX_PER_WEBSITE });
    return rows.map(toView);
  }

  async create(websiteId: string, clientId: string, input: QrCodeInput, actorId: string): Promise<QrCodeView> {
    if ((await prisma.qrCode.count({ where: { websiteId } })) >= MAX_PER_WEBSITE) {
      throw new AppError(409, `You can save up to ${MAX_PER_WEBSITE} QR codes per website. Delete one you no longer use.`, "QR_CODES_FULL");
    }
    return toView(await prisma.qrCode.create({ data: { websiteId, clientId, createdById: actorId, ...data(input) } }));
  }

  async update(websiteId: string, id: string, input: QrCodeInput): Promise<QrCodeView> {
    await this.findOrThrow(websiteId, id);
    return toView(await prisma.qrCode.update({ where: { id }, data: data(input) }));
  }

  async remove(websiteId: string, id: string): Promise<void> {
    await this.findOrThrow(websiteId, id);
    await prisma.qrCode.delete({ where: { id } });
  }

  private async findOrThrow(websiteId: string, id: string): Promise<QrCode> {
    const row = await prisma.qrCode.findFirst({ where: { id, websiteId } });
    if (!row) throw new AppError(404, "That QR code doesn't exist any more.", "QR_CODE_NOT_FOUND");
    return row;
  }
}

export const qrCodeService = new QrCodeService();
