import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { deleteObject, putObject, readObject } from "../../../common/storage/object-storage.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import type { MediaFileView } from "../types/media.types.js";
import { storageUsage, toView } from "./media.service.js";

const withClient = { client: { select: { businessName: true } } } as const;

/**
 * Super Admin picks a file from another client's library for a website or template of `clientId`.
 * The file is copied into that client's library (new storage object and row), so the site never depends on
 * a file the other client can delete. The copy remembers its original: picking it again reuses the copy.
 */
export class MediaCopyService {
  async copyToClient(fileId: string, input: { clientId: string; websiteId?: string }, actor: AuthUser): Promise<MediaFileView> {
    const source = await prisma.mediaFile.findUnique({ where: { id: fileId }, include: withClient });
    if (!source) throw new AppError(404, "File not found", "MEDIA_NOT_FOUND");
    if (source.clientId === input.clientId) return toView(source);

    const target = await prisma.client.findUnique({ where: { id: input.clientId }, select: { id: true } });
    if (!target) throw new AppError(404, "Client not found", "CLIENT_NOT_FOUND");
    const websiteId = input.websiteId ? await this.websiteOf(input.websiteId, target.id) : null;

    // A copy of a copy points at the first original, so every client has at most one copy of it.
    const originalId = source.sourceMediaId ?? source.id;
    const existing = await this.existingCopy(target.id, originalId);
    if (existing) return toView(existing);

    const usage = await storageUsage(target.id);
    if (usage.usedBytes + source.sizeBytes > usage.limitBytes) {
      throw new AppError(409, "This client's media storage is full. Delete some of their files first.", "STORAGE_LIMIT");
    }

    const id = randomUUID();
    const extension = source.storageKey.split(".").pop() ?? "bin";
    const storageKey = `clients/${target.id}/media/${id}.${extension}`;
    await putObject({ key: storageKey, body: await readObject(source.storageKey), contentType: source.mimeType });

    try {
      const created = await prisma.mediaFile.create({
        data: {
          id,
          clientId: target.id,
          websiteId,
          kind: source.kind,
          fileName: source.fileName,
          mimeType: source.mimeType,
          sizeBytes: source.sizeBytes,
          width: source.width,
          height: source.height,
          altText: source.altText,
          storageKey,
          uploadedById: actor.id,
          sourceMediaId: originalId,
        },
        include: withClient,
      });
      logger.info({ mediaId: created.id, sourceMediaId: originalId, clientId: target.id, actorId: actor.id }, "Media copied to client");
      return toView(created);
    } catch (error) {
      await deleteObject(storageKey).catch((cleanupError: unknown) =>
        logger.error({ err: cleanupError, storageKey }, "Failed to remove an unused media copy"),
      );
      // Picked twice at once: the other request made the copy.
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        const raced = await this.existingCopy(target.id, originalId);
        if (raced) return toView(raced);
      }
      throw error;
    }
  }

  /** The original itself when it already belongs to the client, else the client's copy of it. */
  private existingCopy(clientId: string, originalId: string) {
    return prisma.mediaFile.findFirst({
      where: { clientId, OR: [{ id: originalId }, { sourceMediaId: originalId }] },
      include: withClient,
    });
  }

  private async websiteOf(websiteId: string, clientId: string): Promise<string> {
    const website = await prisma.website.findFirst({ where: { id: websiteId, clientId }, select: { id: true } });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    return website.id;
  }
}

export const mediaCopyService = new MediaCopyService();
