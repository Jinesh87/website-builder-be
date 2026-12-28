/**
 * GET <site>/production/<secret>/<folder>/<file>: a Production QR release on the website's own address, opened from a
 * panel's QR label. The files are served as they were uploaded and run only in the visitor's browser, sandboxed so
 * they can't reach the website, its logins or its cookies.
 */
import type { NextFunction, Request, Response } from "express";
import { openObjectStream } from "../../../common/storage/object-storage.js";
import { prisma } from "../../../config/prisma.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { publishedWebsiteWhere } from "../../websites/services/live-site-engine.service.js";
import type { ReleaseFile } from "../types/production.types.js";
import { cleanPath } from "../utils/release-zip.js";
import { installer3dScript } from "./installer-assets.js";
import { sendInstallerPage } from "./installer-response.js";
import { sendLabelsPage } from "./labels-response.js";
import { releaseFileKey } from "./production.service.js";

const PREFIX = "/production/";
const SCRIPT_PATH = `${PREFIX}_assets/installer-3d.js`;

export function isProductionRequest(req: Request): boolean {
  return (req.method === "GET" || req.method === "HEAD") && req.path.startsWith(PREFIX);
}

/** The secret, folder and file in a request path; null when it isn't one. */
export function releaseRequest(path: string): { token: string; folder: string; file: string | null } | null {
  const [token, folder, ...rest] = path.slice(PREFIX.length).split("/");
  if (!token || !folder || !/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  if (!rest.length) return { token, folder, file: null };
  let file: string | null;
  try {
    file = cleanPath(decodeURIComponent(rest.join("/")));
  } catch {
    return null;
  }
  return file || rest.join("") === "" ? { token, folder, file: file ?? "index.html" } : null;
}

function notAvailable(res: Response): void {
  res.status(404).setHeader("Cache-Control", "no-store").setHeader("X-Robots-Tag", "noindex, nofollow");
  res.type("html").send(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not available</title>' +
      '<body style="font:16px system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1rem;color:#333">' +
      "<h1 style=\"font-size:1.3rem\">This link isn't available</h1><p>The release may have been turned off or replaced. Ask the office for the current label.</p>",
  );
}

/** The installer page's 3D script: the same for every release, so browsers keep it (the page asks for it by version). */
async function sendScript(res: Response): Promise<void> {
  const script = await installer3dScript();
  if (!script) return notAvailable(res);
  res.setHeader("Content-Type", "text/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.send(script.body);
}

export async function handleProductionFile(identifier: string, req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (req.path === SCRIPT_PATH) return void (await sendScript(res));
    const wanted = releaseRequest(req.path);
    if (!wanted || !identifier) return notAvailable(res);
    // The bare folder: send the browser to the folder itself, so the viewer's relative files resolve.
    if (wanted.file === null) return res.redirect(301, `${req.originalUrl.split("?")[0]}/`);
    const release = await prisma.productionRelease.findUnique({
      where: { token: wanted.token },
      select: {
        id: true,
        jobId: true,
        revision: true,
        createdAt: true,
        panels: true,
        page: true,
        folder: true,
        live: true,
        files: true,
        job: { select: { website: { select: { id: true, client: { select: moduleStateSelect } } } } },
      },
    });
    const website = release
      ? await prisma.website.findFirst({ where: { ...publishedWebsiteWhere(identifier), id: release.job.website.id }, select: { id: true } })
      : null;
    if (!release || !website || !release.live || release.folder !== wanted.folder || !moduleActive(release.job.website.client, "production")) {
      return notAvailable(res);
    }
    const file = (release.files as ReleaseFile[]).find((item) => item.path === wanted.file);
    if (!file) return notAvailable(res);
    // "?labels=1" is our label sheet, whatever page the labels open.
    if (file.path === "index.html" && req.query.labels !== undefined) {
      if (await sendLabelsPage(req, res, { ...release, token: wanted.token }, website.id)) return;
    }
    // A scanned label opens our installer page when the release uses it; "?view=3d" opens the extension's viewer.
    if (file.path === "index.html" && release.page === "installer" && req.query.view !== "3d") {
      if (await sendInstallerPage(req, res, release, website.id)) return;
    }

    res.setHeader("Content-Type", file.type);
    res.setHeader("Content-Length", String(file.size));
    // Off can mean off at once, so nothing is kept in caches.
    res.setHeader("Cache-Control", "private, no-store");
    // Its own sandbox: no access to the website's cookies or storage. Printing labels and downloads still work.
    res.setHeader("Content-Security-Policy", "sandbox allow-scripts allow-modals allow-downloads allow-popups; frame-ancestors 'self'");
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("X-Content-Type-Options", "nosniff");
    // A sandboxed page has no origin of its own, so it may only read its other files when they say so.
    if (!file.type.startsWith("text/html")) res.setHeader("Access-Control-Allow-Origin", "*");
    if (req.method === "HEAD") return void res.end();
    const stream = await openObjectStream(releaseFileKey(release.id, file.path));
    stream.on("error", next);
    stream.pipe(res);
  } catch (error) {
    next(error);
  }
}
