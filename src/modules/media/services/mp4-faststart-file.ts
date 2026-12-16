/**
 * MP4 FastStart for an upload on disk: the same fix as optimizeMp4FastStart (moov moved ahead of mdat so the
 * video starts playing at once), but only the small `moov` index is read into memory; the video data is
 * copied file to file in 1 MB pieces. A 50 MB video then needs about 1 MB of RAM instead of 100 MB.
 */
import { open, unlink, type FileHandle } from "node:fs/promises";
import { logger } from "../../../config/logger.js";
import { moovMetadata, shiftChunkOffsets, type Mp4Metadata } from "./mp4-faststart.service.js";

type Box = { type: string; offset: number; size: number; headerSize: number };

export type FastStartFileResult = Pick<Mp4Metadata, "width" | "height" | "durationSec"> & {
  /** The file to store: a new temp file when optimized (the caller deletes it), else the original. */
  path: string;
  size: number;
  optimized: boolean;
};

/** A `moov` bigger than this is unusual (hours of video); leave such files as they are rather than load it. */
const MAX_MOOV_BYTES = 16 * 1024 * 1024;
const COPY_CHUNK = 1024 * 1024;
const MAX_TOP_BOXES = 1000;

async function readAt(handle: FileHandle, position: number, length: number): Promise<Buffer> {
  const buffer = Buffer.alloc(length);
  const { bytesRead } = await handle.read(buffer, 0, length, position);
  return buffer.subarray(0, bytesRead);
}

/** The top-level boxes, read from their headers only. */
async function topLevelBoxes(handle: FileHandle, fileSize: number): Promise<Box[]> {
  const boxes: Box[] = [];
  let offset = 0;
  while (offset + 8 <= fileSize && boxes.length < MAX_TOP_BOXES) {
    const header = await readAt(handle, offset, 16);
    if (header.length < 8) break;
    let size = header.readUInt32BE(0);
    const type = header.toString("ascii", 4, 8);
    let headerSize = 8;
    if (size === 1) {
      if (header.length < 16) break;
      size = Number(header.readBigUInt64BE(8));
      headerSize = 16;
    } else if (size === 0) {
      size = fileSize - offset;
    }
    if (size < headerSize || offset + size > fileSize) break;
    boxes.push({ type, offset, size, headerSize });
    offset += size;
  }
  return boxes;
}

/** Copies bytes [start, end) of `from` to the end of `to`. */
async function copyRange(from: FileHandle, to: FileHandle, start: number, end: number): Promise<void> {
  const chunk = Buffer.alloc(Math.min(COPY_CHUNK, Math.max(end - start, 1)));
  let position = start;
  while (position < end) {
    const { bytesRead } = await from.read(chunk, 0, Math.min(chunk.length, end - position), position);
    if (bytesRead === 0) throw new Error("MP4 ended early while copying");
    await to.write(chunk, 0, bytesRead);
    position += bytesRead;
  }
}

/** Never throws: a file it can't read is stored unchanged, as with the in-memory version. */
export async function optimizeMp4FastStartFile(path: string, size: number): Promise<FastStartFileResult> {
  const unchanged: FastStartFileResult = { path, size, optimized: false };
  let input: FileHandle | null = null;
  let outPath: string | null = null;
  try {
    input = await open(path, "r");
    const boxes = await topLevelBoxes(input, size);
    const moovBox = boxes.find((box) => box.type === "moov");
    const mdatBox = boxes.find((box) => box.type === "mdat");
    if (!moovBox || !mdatBox || moovBox.size > MAX_MOOV_BYTES) return unchanged;

    const moov = await readAt(input, moovBox.offset, moovBox.size);
    if (moov.length !== moovBox.size) return unchanged;
    const metadata = moovMetadata(moov, moovBox.headerSize);
    if (moovBox.offset < mdatBox.offset) return { ...unchanged, ...metadata };

    shiftChunkOffsets(moov, moovBox.size);
    outPath = `${path}.faststart`;
    const output = await open(outPath, "w");
    try {
      await copyRange(input, output, 0, mdatBox.offset);
      await output.write(moov);
      await copyRange(input, output, mdatBox.offset, moovBox.offset);
      await copyRange(input, output, moovBox.offset + moovBox.size, size);
    } finally {
      await output.close();
    }
    return { ...metadata, path: outPath, size, optimized: true };
  } catch (err) {
    logger.warn({ err }, "MP4 FastStart optimization skipped due to parsing error; keeping original file");
    if (outPath) await unlink(outPath).catch(() => undefined);
    return unchanged;
  } finally {
    await input?.close();
  }
}
