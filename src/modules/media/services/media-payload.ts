/**
 * Puts a media file's bytes in object storage. MP4s are made to start playing at once first (FastStart).
 * The file is either in memory (small uploads, HTML imports) or a temp file on disk (video uploads), which is
 * streamed so it never has to fit in RAM.
 */
import { open, unlink } from "node:fs/promises";
import { MediaKind } from "../../../common/constants/media.js";
import { putObject, putObjectFromFile } from "../../../common/storage/object-storage.js";
import { logger } from "../../../config/logger.js";
import type { DetectedFile } from "./file-signature.js";
import { optimizeMp4FastStartFile } from "./mp4-faststart-file.js";
import { optimizeMp4FastStart } from "./mp4-faststart.service.js";

export type MediaPayload = { size: number; originalName: string } & ({ buffer: Buffer } | { path: string });

/** The first bytes of a file on disk: enough for detectFile() to tell what it is. */
export async function readHead(path: string, bytes = 4096): Promise<Buffer> {
  const handle = await open(path, "r");
  try {
    const buffer = Buffer.alloc(bytes);
    const { bytesRead } = await handle.read(buffer, 0, bytes, 0);
    return buffer.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

export type StoredPayload = { size: number; width: number | null; height: number | null };

function logOptimized(originalSize: number, result: { size: number; width?: number; height?: number; durationSec?: number }) {
  logger.info(
    { originalSize, optimizedSize: result.size, width: result.width, height: result.height, durationSec: result.durationSec },
    "Optimized MP4 for instant web streaming (FastStart moov shift applied)",
  );
}

export async function putMediaPayload(storageKey: string, file: MediaPayload, detected: DetectedFile): Promise<StoredPayload> {
  const isMp4 = detected.kind === MediaKind.VIDEO && detected.mimeType === "video/mp4";
  let width = detected.width ?? null;
  let height = detected.height ?? null;

  if ("buffer" in file) {
    let body = file.buffer;
    if (isMp4) {
      const faststart = optimizeMp4FastStart(file.buffer);
      if (faststart.optimized) {
        body = faststart.buffer;
        logOptimized(file.size, { ...faststart, size: body.length });
      }
      if (faststart.width && faststart.height) [width, height] = [faststart.width, faststart.height];
    }
    await putObject({ key: storageKey, body, contentType: detected.mimeType });
    return { size: body.length, width, height };
  }

  const prepared = isMp4 ? await optimizeMp4FastStartFile(file.path, file.size) : { path: file.path, size: file.size, optimized: false };
  try {
    if (prepared.optimized) logOptimized(file.size, prepared);
    if ("width" in prepared && prepared.width && prepared.height) [width, height] = [prepared.width, prepared.height];
    await putObjectFromFile({ key: storageKey, path: prepared.path, size: prepared.size, contentType: detected.mimeType });
    return { size: prepared.size, width, height };
  } finally {
    // The original temp file is removed with the request; the optimized copy is ours to remove.
    if (prepared.optimized) await unlink(prepared.path).catch(() => undefined);
  }
}
