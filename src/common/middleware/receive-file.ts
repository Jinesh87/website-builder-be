import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { readdir, stat, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { NextFunction, Request, Response } from "express";
import multer from "multer";
import { logger } from "../../config/logger.js";
import { AppError } from "../errors/AppError.js";

type ReceiveFileOptions = {
  maxBytes: number;
  /** Error for a file over `maxBytes`; gets the limit in MB. */
  tooLarge: (limitMb: number) => { message: string; code: string };
  fields?: number;
  fieldSize?: number;
  /**
   * Write the file to a temp file (req.file.path) instead of keeping it in memory (req.file.buffer).
   * For big uploads such as videos: the server's RAM stays free. The temp file is deleted when the response ends.
   */
  toDisk?: boolean;
};

/** Where disk uploads wait while the request is handled. */
export const UPLOAD_TEMP_DIR = join(tmpdir(), "webbuilder-uploads");
/** Temp files older than this are left over from a crash. */
const STALE_MS = 60 * 60 * 1000;

let diskStorage: multer.StorageEngine | null = null;

function storageFor(toDisk: boolean | undefined): multer.StorageEngine {
  if (!toDisk) return multer.memoryStorage();
  if (!diskStorage) {
    mkdirSync(UPLOAD_TEMP_DIR, { recursive: true });
    diskStorage = multer.diskStorage({
      destination: UPLOAD_TEMP_DIR,
      filename: (_req, _file, done) => done(null, `${randomUUID()}.upload`),
    });
  }
  return diskStorage;
}

function removeQuietly(path: string): void {
  unlink(path).catch((error: unknown) => {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") logger.warn({ err: error, path }, "Upload temp file not removed");
  });
}

/** Deletes the request's temp files once the response is finished (or the client went away). */
function cleanUpAfter(req: Request, res: Response): void {
  res.once("close", () => {
    const files = [req.file, ...(Array.isArray(req.files) ? req.files : [])];
    for (const file of files) if (file?.path) removeQuietly(file.path);
  });
}

/** Removes temp uploads a crash left behind. Run at start-up; files still being used are younger than an hour. */
export async function sweepUploadTemp(): Promise<void> {
  let names: string[];
  try {
    names = await readdir(UPLOAD_TEMP_DIR);
  } catch {
    return;
  }
  const cutoff = Date.now() - STALE_MS;
  for (const name of names) {
    const path = join(UPLOAD_TEMP_DIR, name);
    const info = await stat(path).catch(() => null);
    if (info && info.mtimeMs < cutoff) removeQuietly(path);
  }
}

/** Middleware that keeps one uploaded file (form field "file") and turns multer errors into API errors. */
export function receiveFile({ maxBytes, tooLarge, fields = 10, fieldSize = 4 * 1024, toDisk }: ReceiveFileOptions) {
  const single = multer({
    storage: storageFor(toDisk),
    limits: { fileSize: maxBytes, files: 1, fields, fieldSize },
    defParamCharset: "utf8",
  }).single("file");

  return (req: Request, res: Response, next: NextFunction) => {
    if (toDisk) cleanUpAfter(req, res);
    single(req, res, (error: unknown) => {
      if (!error) {
        next();
        return;
      }
      if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_SIZE") {
          const { message, code } = tooLarge(maxBytes / (1024 * 1024));
          next(new AppError(413, message, code));
        } else next(new AppError(400, "Upload one file in the “file” field", "INVALID_UPLOAD"));
        return;
      }
      next(error);
    });
  };
}

/** Like receiveFile, for up to `maxFiles` files in the form field "files" (all optional). */
export function receiveFiles({
  maxBytes,
  maxFiles,
  tooLarge,
  fields = 20,
  fieldSize = 64 * 1024,
  toDisk,
}: ReceiveFileOptions & { maxFiles: number }) {
  const array = multer({
    storage: storageFor(toDisk),
    limits: { fileSize: maxBytes, files: maxFiles, fields, fieldSize },
    defParamCharset: "utf8",
  }).array("files", maxFiles);

  return (req: Request, res: Response, next: NextFunction) => {
    if (toDisk) cleanUpAfter(req, res);
    array(req, res, (error: unknown) => {
      if (!error) {
        next();
        return;
      }
      if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_SIZE") {
          const { message, code } = tooLarge(maxBytes / (1024 * 1024));
          next(new AppError(413, message, code));
        } else if (error.code === "LIMIT_FILE_COUNT" || error.code === "LIMIT_UNEXPECTED_FILE") {
          next(new AppError(400, `Attach at most ${maxFiles} files at a time.`, "TOO_MANY_FILES"));
        } else next(new AppError(400, "The upload couldn't be read. Please try again.", "INVALID_UPLOAD"));
        return;
      }
      next(error);
    });
  };
}
