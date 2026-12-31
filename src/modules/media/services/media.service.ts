import { readFile } from "node:fs/promises";
import { MAX_SVG_BYTES, sanitizeSvg } from "./svg-file.js";
import { randomUUID } from "node:crypto";
import { MediaKind } from "../../../common/constants/media.js";
import { UserRole } from "../../../common/constants/roles.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { deleteObject } from "../../../common/storage/object-storage.js";
import { env } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { MediaFile, Prisma } from "../../../generated/prisma/client.js";
import { HostingStatus } from "../../../generated/prisma/enums.js";
import type {
  CreateFolderInput,
  DiskUpload,
  FolderListQuery,
  GenerateVariationsInput,
  ImageSample,
  MediaFileView,
  MediaFolderView,
  MediaListQuery,
  MediaListResult,
  MediaUsage,
  StorageUsage,
  UpdateFolderInput,
  UpdateMediaInput,
  UploadedFile,
  UploadMediaInput,
} from "../types/media.types.js";
import { MEDIA_FONT_FILTER } from "../types/media.types.js";
import { usedMediaIdsForClient } from "./media-usage.js";
import { aiSettingsService } from "../../admin-settings/services/ai-settings.service.js";
import { detectFile, detectFont, detectIcon, type DetectedFile } from "./file-signature.js";
import { detectOffice, looksLikeOffice } from "./office-file.js";
import { putMediaPayload, readHead, type MediaPayload } from "./media-payload.js";
import { generateImageVariations } from "./openai-image-variations.client.js";

const MB = 1024 * 1024;
const VARIATION_SOURCE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

/** Largest accepted upload per kind; the multipart parser enforces the overall maximum. */
export const MAX_BYTES_BY_KIND: Record<MediaKind, number> = {
  [MediaKind.IMAGE]: 10 * MB,
  [MediaKind.VIDEO]: 50 * MB,
  [MediaKind.DOCUMENT]: 20 * MB,
};
export const MAX_UPLOAD_BYTES = Math.max(...Object.values(MAX_BYTES_BY_KIND));
/** Fallback when the client has no ACTIVE/GRACE hosting plan with a package. */
export const DEFAULT_CLIENT_STORAGE_MB = 1024;
export const CLIENT_STORAGE_LIMIT_BYTES = DEFAULT_CLIENT_STORAGE_MB * MB;
const MAX_FOLDERS_PER_CLIENT = 50;

const NOT_FOUND = () => new AppError(404, "File not found", "MEDIA_NOT_FOUND");
const FOLDER_NOT_FOUND = () => new AppError(404, "Folder not found", "FOLDER_NOT_FOUND");

export type MediaFileWithClient = MediaFile & { client: { businessName: string } };

export function mediaUrl(id: string): string {
  return `${env.API_PUBLIC_URL}/api/media/files/${id}`;
}

export function toView(file: MediaFileWithClient): MediaFileView {
  return {
    id: file.id,
    clientId: file.clientId,
    clientName: file.client.businessName,
    websiteId: file.websiteId,
    folderId: file.folderId,
    kind: file.kind,
    fileName: file.fileName,
    mimeType: file.mimeType,
    sizeBytes: file.sizeBytes,
    width: file.width,
    height: file.height,
    altText: file.altText,
    url: mediaUrl(file.id),
    createdAt: file.createdAt,
    updatedAt: file.updatedAt,
  };
}

/** Display name only; storage keys never contain user input. */
function cleanFileName(raw: string, extension: string): string {
  const base = raw.split(/[\\/]/).pop() ?? "";
  const cleaned = base.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, 255);
  return cleaned || `file.${extension}`;
}

function isAdmin(actor: AuthUser): boolean {
  return actor.role === UserRole.SUPER_ADMIN;
}

function ownClientId(actor: AuthUser): string {
  if (!actor.clientId) throw new AppError(403, "No client workspace for this account", "FORBIDDEN");
  return actor.clientId;
}

/** Clients always act on their own workspace; Super Admin must name the client. */
async function targetClientId(actor: AuthUser, requested: string | undefined): Promise<string> {
  if (!isAdmin(actor)) return ownClientId(actor);
  if (!requested) throw new AppError(400, "Choose a client for this file", "CLIENT_REQUIRED");
  const exists = await prisma.client.count({ where: { id: requested } });
  if (!exists) throw new AppError(404, "Client not found", "CLIENT_NOT_FOUND");
  return requested;
}

const IS_FONT: Prisma.MediaFileWhereInput = { kind: MediaKind.DOCUMENT, mimeType: { startsWith: "font/" } };

/** Fonts (documents with a font/* type) are listed on their own, never among documents. */
function mediaKindWhere(query: Pick<MediaListQuery, "kind" | "excludeFonts">): Prisma.MediaFileWhereInput {
  if (query.kind === MEDIA_FONT_FILTER) return IS_FONT;
  if (query.kind === MediaKind.DOCUMENT) return { kind: MediaKind.DOCUMENT, NOT: IS_FONT };
  if (query.kind) return { kind: query.kind };
  return query.excludeFonts ? { NOT: IS_FONT } : {};
}

/** The single place that decides which media an actor may see or change. */
export function scopeFor(actor: AuthUser): { clientId?: string } {
  return isAdmin(actor) ? {} : { clientId: ownClientId(actor) };
}

async function assertFolderBelongs(folderId: string, clientId: string): Promise<void> {
  const folder = await prisma.mediaFolder.count({ where: { id: folderId, clientId } });
  if (!folder) throw FOLDER_NOT_FOUND();
}

/**
 * Content stores media as `<API_PUBLIC_URL>/api/media/files/<id>`; matching on the path keeps this
 * working if the public URL changes. Older (non-live) published versions are history, so they don't count.
 *
 * Normally only the owning client's content is searched. Template Studio files (`everywhere`) end up in
 * every website created from a platform template, so all clients' websites are searched for those.
 * Platform templates are always searched, whoever owns the file.
 */
async function findUsages(mediaId: string, clientId: string, everywhere: boolean): Promise<MediaUsage[]> {
  const pattern = `%/media/files/${mediaId}%`;
  return prisma.$queryRaw<MediaUsage[]>`
    SELECT 'PAGE' AS kind, w.id::text AS "websiteId", w.name AS "websiteName", p.name AS label
      FROM pages p JOIN websites w ON w.id = p."websiteId"
      WHERE (${everywhere}::boolean OR p."clientId" = ${clientId}::uuid) AND p.sections::text LIKE ${pattern}
    UNION ALL
    SELECT 'HEADER', w.id::text, w.name, NULL FROM websites w
      WHERE (${everywhere}::boolean OR w."clientId" = ${clientId}::uuid) AND w.header::text LIKE ${pattern}
    UNION ALL
    SELECT 'FOOTER', w.id::text, w.name, NULL FROM websites w
      WHERE (${everywhere}::boolean OR w."clientId" = ${clientId}::uuid) AND w.footer::text LIKE ${pattern}
    UNION ALL
    SELECT 'LOGO', w.id::text, w.name, NULL FROM websites w
      WHERE (${everywhere}::boolean OR w."clientId" = ${clientId}::uuid) AND w."logoMediaId" = ${mediaId}::uuid
    UNION ALL
    SELECT 'LIVE_SITE', w.id::text, w.name, NULL FROM websites w
      JOIN website_versions v ON v.id = w."liveVersionId"
      WHERE (${everywhere}::boolean OR w."clientId" = ${clientId}::uuid) AND v.snapshot::text LIKE ${pattern}
    UNION ALL
    SELECT 'TEMPLATE', NULL, NULL, t.name FROM website_templates t
      WHERE (t."clientId" = ${clientId}::uuid OR t."clientId" IS NULL)
        AND (t.pages::text LIKE ${pattern} OR t.header::text LIKE ${pattern} OR t.footer::text LIKE ${pattern})
    UNION ALL
    SELECT 'TEMPLATE', NULL, NULL, t.name FROM template_image_overrides o
      JOIN website_templates t ON t.id = o."templateId"
      WHERE o.url LIKE ${pattern}
    UNION ALL
    SELECT 'SAVED_SECTION', NULL, NULL, s.name FROM saved_sections s
      WHERE s."clientId" = ${clientId}::uuid AND s.section::text LIKE ${pattern}
  `;
}

/**
 * Media is shared across a client's websites. Quota order:
 * 1) company override, 2) highest ACTIVE/GRACE package mediaStorageMb, 3) platform default.
 */
async function clientStorageLimitBytes(clientId: string): Promise<number> {
  const [client, plans] = await Promise.all([
    prisma.client.findUnique({
      where: { id: clientId },
      select: { mediaStorageMbOverride: true },
    }),
    prisma.hostingSubscription.findMany({
      where: {
        clientId,
        status: { in: [HostingStatus.ACTIVE, HostingStatus.GRACE] },
        packageId: { not: null },
      },
      select: { package: { select: { mediaStorageMb: true } } },
    }),
  ]);
  if (client?.mediaStorageMbOverride && client.mediaStorageMbOverride > 0) {
    return client.mediaStorageMbOverride * MB;
  }
  let maxMb = 0;
  for (const plan of plans) {
    const mb = plan.package?.mediaStorageMb ?? 0;
    if (mb > maxMb) maxMb = mb;
  }
  return (maxMb > 0 ? maxMb : DEFAULT_CLIENT_STORAGE_MB) * MB;
}

/** Storage a client's media uses, and its quota. */
export async function storageUsage(clientId: string): Promise<StorageUsage> {
  const [{ _sum }, limitBytes] = await Promise.all([
    prisma.mediaFile.aggregate({ where: { clientId }, _sum: { sizeBytes: true } }),
    clientStorageLimitBytes(clientId),
  ]);
  return { usedBytes: _sum.sizeBytes ?? 0, limitBytes };
}

export class MediaService {
  async list(query: MediaListQuery, actor: AuthUser): Promise<MediaListResult> {
    const clientId = isAdmin(actor) ? query.clientId : ownClientId(actor);
    const search = query.search?.trim();
    // Whether each file is used anywhere is worked out only for one client's library, when asked.
    const used = clientId && (query.withUsage || query.usage) ? await usedMediaIdsForClient(clientId) : null;
    const where: Prisma.MediaFileWhereInput = {
      ...(clientId ? { clientId } : {}),
      ...(used && query.usage ? { id: query.usage === "unused" ? { notIn: [...used] } : { in: [...used] } } : {}),
      ...(query.websiteId ? { websiteId: query.websiteId } : {}),
      ...(query.folderId ? { folderId: query.folderId === "none" ? null : query.folderId } : {}),
      ...mediaKindWhere(query),
      ...(search
        ? {
            OR: [
              { fileName: { contains: search, mode: "insensitive" } },
              { altText: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    };

    const [files, total, usage] = await Promise.all([
      prisma.mediaFile.findMany({
        where,
        include: { client: { select: { businessName: true } } },
        orderBy: { createdAt: "desc" },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      prisma.mediaFile.count({ where }),
      clientId ? storageUsage(clientId) : Promise.resolve(null),
    ]);

    return {
      files: files.map((file) => (used ? { ...toView(file), inUse: used.has(file.id) } : toView(file))),
      total,
      page: query.page,
      pageSize: query.pageSize,
      usage,
    };
  }

  async upload(file: UploadedFile, input: UploadMediaInput, actor: AuthUser): Promise<MediaFileView> {
    // SVG (logos, drawings) is text, so it's recognised and cleaned of scripts and outside links separately.
    const media = detectFile(file.buffer);
    const svg = media ? null : sanitizeSvg(file.buffer);
    const detected = media ?? svg?.detected;
    if (!detected) {
      throw new AppError(
        415,
        "This file type isn't supported. Upload JPG, PNG, WebP, GIF, AVIF or SVG images, MP4 or WebM videos, or PDF documents.",
        "UNSUPPORTED_FILE_TYPE",
      );
    }
    if (svg) file = { ...file, buffer: svg.buffer, size: svg.buffer.length };
    return this.uploadDetected(file, detected, input, actor);
  }

  /**
   * A library upload that arrived as a temp file. Videos are streamed from disk to storage; everything else
   * (images, PDFs, SVG) is small enough to read in and goes through upload() as before.
   */
  async uploadFromDisk(file: DiskUpload, input: UploadMediaInput, actor: AuthUser, options: { office?: boolean } = {}): Promise<MediaFileView> {
    const head = await readHead(file.path);
    if (options.office && looksLikeOffice(head)) return this.uploadOffice(file, input, actor);
    const detected = detectFile(head);
    if (detected?.kind === MediaKind.VIDEO) return this.uploadDetected(file, detected, input, actor);
    const limit = detected ? MAX_BYTES_BY_KIND[detected.kind] : MAX_SVG_BYTES;
    // Don't read a big file in only to refuse it: same answers upload() would give.
    if (file.size > limit) {
      if (detected) throw new AppError(413, `This file is too large. The limit is ${limit / MB} MB.`, "FILE_TOO_LARGE");
      throw new AppError(
        415,
        "This file type isn't supported. Upload JPG, PNG, WebP, GIF, AVIF or SVG images, MP4 or WebM videos, or PDF documents.",
        "UNSUPPORTED_FILE_TYPE",
      );
    }
    return this.upload({ buffer: await readFile(file.path), originalName: file.originalName, size: file.size }, input, actor);
  }

  /** Word and Excel, for a project's stage. The media library and websites don't take them. */
  private async uploadOffice(file: DiskUpload, input: UploadMediaInput, actor: AuthUser): Promise<MediaFileView> {
    if (file.size > MAX_BYTES_BY_KIND[MediaKind.DOCUMENT]) {
      throw new AppError(413, `This file is too large. The limit is ${MAX_BYTES_BY_KIND[MediaKind.DOCUMENT] / MB} MB.`, "FILE_TOO_LARGE");
    }
    const buffer = await readFile(file.path);
    const detected = detectOffice(buffer);
    if (detected === "macros") throw new AppError(415, "This file has macros, which can carry viruses. Save it as a normal .docx or .xlsx file and try again.", "FILE_HAS_MACROS");
    if (!detected) throw new AppError(415, "This file type isn't supported. Upload pictures, MP4 or WebM videos, PDF, Word or Excel files.", "UNSUPPORTED_FILE_TYPE");
    return this.uploadDetected({ buffer, originalName: file.originalName, size: file.size }, detected, input, actor);
  }

  private async uploadDetected(file: MediaPayload, detected: DetectedFile, input: UploadMediaInput, actor: AuthUser): Promise<MediaFileView> {
    const clientId = await targetClientId(actor, input.clientId);
    const maxBytes = MAX_BYTES_BY_KIND[detected.kind];
    if (file.size > maxBytes) {
      throw new AppError(413, `This file is too large. The limit is ${maxBytes / MB} MB.`, "FILE_TOO_LARGE");
    }

    if (input.websiteId) {
      const website = await prisma.website.count({ where: { id: input.websiteId, clientId } });
      if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    }
    if (input.folderId) await assertFolderBelongs(input.folderId, clientId);

    return this.store(file, detected, {
      clientId,
      websiteId: input.websiteId ?? null,
      folderId: input.folderId ?? null,
      altText: input.altText ?? null,
      uploadedById: actor.id,
    });
  }

  /** Generates samples from an image without storing anything; the user saves the ones they want as uploads. */
  async generateVariations(file: UploadedFile, input: GenerateVariationsInput, actor: AuthUser): Promise<ImageSample[]> {
    const clientId = await targetClientId(actor, input.clientId);

    const detected = detectFile(file.buffer);
    if (!detected || !VARIATION_SOURCE_TYPES.has(detected.mimeType)) {
      throw new AppError(415, "Variations can only be made from JPG, PNG or WebP images.", "UNSUPPORTED_FILE_TYPE");
    }
    if (file.size > MAX_BYTES_BY_KIND[MediaKind.IMAGE]) {
      throw new AppError(413, `This file is too large. The limit is ${MAX_BYTES_BY_KIND[MediaKind.IMAGE] / MB} MB.`, "FILE_TOO_LARGE");
    }
    if (input.websiteId) {
      const website = await prisma.website.count({ where: { id: input.websiteId, clientId } });
      if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    }

    const { apiKey } = await aiSettingsService.getCredentials(clientId, actor.id);
    if (!apiKey) {
      throw new AppError(503, "AI image generation isn't available yet. Ask the administrator to set it up.", "AI_NOT_CONFIGURED");
    }

    const images = await generateImageVariations(
      { apiKey, clientId, websiteId: input.websiteId ?? null, userId: actor.id },
      {
        source: { buffer: file.buffer, mimeType: detected.mimeType, fileName: `source.${detected.extension}` },
        count: input.count,
        instructions: input.instructions,
      },
    );
    return images.map((buffer) => ({ mimeType: "image/jpeg", data: buffer.toString("base64") }));
  }

  /** Saves an AI-generated image to the client's library, with the same checks as an upload. */
  async storeGeneratedImage(input: {
    clientId: string;
    websiteId: string | null;
    userId: string | null;
    buffer: Buffer;
    fileName: string;
    altText: string;
  }): Promise<MediaFileView> {
    const detected = detectFile(input.buffer);
    if (!detected || detected.kind !== MediaKind.IMAGE) {
      throw new AppError(502, "The AI returned an image in an unsupported format.", "AI_IMAGE_INVALID");
    }
    if (input.buffer.length > MAX_BYTES_BY_KIND[MediaKind.IMAGE]) {
      throw new AppError(502, "The AI returned an image that is too large to store.", "AI_IMAGE_TOO_LARGE");
    }
    const file = { buffer: input.buffer, size: input.buffer.length, originalName: input.fileName };
    return this.store(file, detected, {
      clientId: input.clientId,
      websiteId: input.websiteId,
      folderId: null,
      altText: input.altText,
      uploadedById: input.userId,
    });
  }

  /** Stores an image/video from an HTML/ZIP import into the website media library. */
  async storeImportAsset(input: {
    clientId: string;
    websiteId: string;
    userId: string | null;
    buffer: Buffer;
    fileName: string;
    altText?: string;
  }): Promise<MediaFileView> {
    // Imports may also carry the web fonts their CSS uses, and SVG images (text, so they're cleaned first).
    const media = detectFile(input.buffer);
    const svg = media ? null : sanitizeSvg(input.buffer);
    const buffer = svg?.buffer ?? input.buffer;
    const detected =
      media && (media.kind === MediaKind.IMAGE || media.kind === MediaKind.VIDEO)
        ? media
        : (svg?.detected ?? detectIcon(input.buffer) ?? detectFont(input.buffer));
    if (!detected) {
      throw new AppError(400, `Unsupported media file in the import: ${input.fileName}`, "IMPORT_MEDIA_UNSUPPORTED");
    }
    if (buffer.length > MAX_BYTES_BY_KIND[detected.kind]) {
      throw new AppError(413, `File too large in the import: ${input.fileName}`, "IMPORT_MEDIA_TOO_LARGE");
    }
    return this.store(
      { buffer, size: buffer.length, originalName: input.fileName },
      detected,
      {
        clientId: input.clientId,
        websiteId: input.websiteId,
        folderId: null,
        altText: input.altText ?? null,
        uploadedById: input.userId,
      },
    );
  }

  private async store(
    file: MediaPayload,
    detected: DetectedFile,
    target: { clientId: string; websiteId: string | null; folderId: string | null; altText: string | null; uploadedById: string | null },
  ): Promise<MediaFileView> {
    const { clientId } = target;
    const usage = await storageUsage(clientId);
    if (usage.usedBytes + file.size > usage.limitBytes) {
      throw new AppError(409, "Your media storage is full. Delete some files first.", "STORAGE_LIMIT");
    }

    const id = randomUUID();
    const storageKey = `clients/${clientId}/media/${id}.${detected.extension}`;
    const { size: payloadSize, width, height } = await putMediaPayload(storageKey, file, detected);

    try {
      const created = await prisma.mediaFile.create({
        data: {
          id,
          clientId,
          websiteId: target.websiteId,
          folderId: target.folderId,
          kind: detected.kind,
          fileName: cleanFileName(file.originalName, detected.extension),
          mimeType: detected.mimeType,
          sizeBytes: payloadSize,
          width,
          height,
          altText: target.altText?.trim().slice(0, 300) || null,
          storageKey,
          uploadedById: target.uploadedById,
        },
        include: { client: { select: { businessName: true } } },
      });
      return toView(created);
    } catch (error) {
      await deleteObject(storageKey).catch((cleanupError: unknown) =>
        logger.error({ err: cleanupError, storageKey }, "Failed to remove orphaned upload"),
      );
      throw error;
    }
  }

  async update(id: string, input: UpdateMediaInput, actor: AuthUser): Promise<MediaFileView> {
    const file = await prisma.mediaFile.findFirst({ where: { id, ...scopeFor(actor) } });
    if (!file) throw NOT_FOUND();
    if (input.folderId) await assertFolderBelongs(input.folderId, file.clientId);

    const updated = await prisma.mediaFile.update({
      where: { id: file.id },
      data: {
        ...(input.fileName !== undefined ? { fileName: cleanFileName(input.fileName, file.storageKey.split(".").pop() ?? "") } : {}),
        ...(input.altText !== undefined ? { altText: input.altText?.trim() || null } : {}),
        ...(input.folderId !== undefined ? { folderId: input.folderId } : {}),
      },
      include: { client: { select: { businessName: true } } },
    });
    return toView(updated);
  }

  async usage(id: string, actor: AuthUser): Promise<MediaUsage[]> {
    const file = await prisma.mediaFile.findFirst({
      where: { id, ...scopeFor(actor) },
      select: { id: true, clientId: true, client: { select: { isInternal: true } } },
    });
    if (!file) throw NOT_FOUND();
    return findUsages(file.id, file.clientId, file.client.isInternal);
  }

  /** Refuses while any draft, live site, template or saved section still references the file. */
  async remove(id: string, actor: AuthUser): Promise<void> {
    const file = await prisma.mediaFile.findFirst({
      where: { id, ...scopeFor(actor) },
      select: { id: true, clientId: true, storageKey: true, client: { select: { isInternal: true } } },
    });
    if (!file) throw NOT_FOUND();
    const usages = await findUsages(file.id, file.clientId, file.client.isInternal);
    if (usages.length > 0) {
      throw new AppError(409, "This file is still in use. Remove it from these places first.", "MEDIA_IN_USE", { usages });
    }
    await prisma.mediaFile.delete({ where: { id: file.id } });
    await deleteObject(file.storageKey).catch((error: unknown) =>
      logger.error({ err: error, storageKey: file.storageKey }, "Media row deleted but object removal failed"),
    );
  }

  /** Public lookup used to serve bytes; ids are random UUIDs and published sites embed them. */
  async findForDelivery(id: string): Promise<Pick<MediaFile, "storageKey" | "mimeType" | "sizeBytes" | "fileName" | "kind" | "updatedAt"> | null> {
    return prisma.mediaFile.findUnique({
      where: { id },
      select: { storageKey: true, mimeType: true, sizeBytes: true, fileName: true, kind: true, updatedAt: true },
    });
  }

  async listFolders(query: FolderListQuery, actor: AuthUser): Promise<MediaFolderView[]> {
    const clientId = isAdmin(actor) ? query.clientId : ownClientId(actor);
    if (!clientId) throw new AppError(400, "Choose a client to see folders", "CLIENT_REQUIRED");
    const folders = await prisma.mediaFolder.findMany({
      where: { clientId },
      include: { _count: { select: { files: true } } },
      orderBy: { name: "asc" },
    });
    return folders.map((folder) => ({
      id: folder.id,
      clientId: folder.clientId,
      name: folder.name,
      fileCount: folder._count.files,
      createdAt: folder.createdAt,
    }));
  }

  async createFolder(input: CreateFolderInput, actor: AuthUser): Promise<MediaFolderView> {
    const clientId = await targetClientId(actor, input.clientId);
    const name = input.name.trim();
    const [count, duplicate] = await Promise.all([
      prisma.mediaFolder.count({ where: { clientId } }),
      prisma.mediaFolder.count({ where: { clientId, name: { equals: name, mode: "insensitive" } } }),
    ]);
    if (count >= MAX_FOLDERS_PER_CLIENT) {
      throw new AppError(409, `You can have up to ${MAX_FOLDERS_PER_CLIENT} folders.`, "FOLDER_LIMIT");
    }
    if (duplicate) throw new AppError(409, "A folder with this name already exists", "FOLDER_EXISTS");

    const folder = await prisma.mediaFolder.create({ data: { clientId, name } });
    return { id: folder.id, clientId, name: folder.name, fileCount: 0, createdAt: folder.createdAt };
  }

  async renameFolder(folderId: string, input: UpdateFolderInput, actor: AuthUser): Promise<MediaFolderView> {
    const folder = await prisma.mediaFolder.findFirst({ where: { id: folderId, ...scopeFor(actor) } });
    if (!folder) throw FOLDER_NOT_FOUND();
    const name = input.name.trim();
    const duplicate = await prisma.mediaFolder.count({
      where: { clientId: folder.clientId, id: { not: folder.id }, name: { equals: name, mode: "insensitive" } },
    });
    if (duplicate) throw new AppError(409, "A folder with this name already exists", "FOLDER_EXISTS");

    const updated = await prisma.mediaFolder.update({
      where: { id: folder.id },
      data: { name },
      include: { _count: { select: { files: true } } },
    });
    return { id: updated.id, clientId: updated.clientId, name: updated.name, fileCount: updated._count.files, createdAt: updated.createdAt };
  }

  /** Files in the folder stay in the library, just without a folder. */
  async deleteFolder(folderId: string, actor: AuthUser): Promise<void> {
    const { count } = await prisma.mediaFolder.deleteMany({ where: { id: folderId, ...scopeFor(actor) } });
    if (count === 0) throw FOLDER_NOT_FOUND();
  }
}

export const mediaService = new MediaService();
