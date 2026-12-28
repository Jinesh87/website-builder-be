/**
 * Sends our installer page for a release whose labels open it (page = "installer"). Returns false when it can't
 * (no panel data), so the caller serves the extension's own viewer instead: a scan always opens something.
 */
import type { Request, Response } from "express";
import { readObject } from "../../../common/storage/object-storage.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { ReleasePanel } from "../types/production.types.js";
import { installerPage } from "../utils/installer-page.js";
import { readPanels } from "../utils/release-panels.js";
import { installer3dScript } from "./installer-assets.js";
import { siteBrand } from "./site-brand.js";
import { releaseFileKey } from "./production.service.js";

export type Release = { id: string; jobId: string; revision: string; createdAt: Date; panels: unknown };

/** Releases uploaded before the panel facts were kept: read them from the stored assembly.json. */
export async function panelsOf(release: Release): Promise<ReleasePanel[]> {
  if (Array.isArray(release.panels)) return release.panels as ReleasePanel[];
  try {
    const panels = readPanels(JSON.parse((await readObject(releaseFileKey(release.id, "assembly.json"))).toString("utf8")));
    await prisma.productionRelease.update({ where: { id: release.id }, data: { panels } });
    return panels;
  } catch (error) {
    logger.warn({ err: error, releaseId: release.id }, "Production release panels not readable");
    return [];
  }
}

export async function sendInstallerPage(req: Request, res: Response, release: Release, websiteId: string): Promise<boolean> {
  const panels = await panelsOf(release);
  if (!panels.length) return false;
  const [job, brand, newer, script] = await Promise.all([
    prisma.productionJob.findUniqueOrThrow({ where: { id: release.jobId }, select: { project: true } }),
    siteBrand(websiteId),
    prisma.productionRelease.findFirst({
      where: { jobId: release.jobId, live: true, createdAt: { gt: release.createdAt } },
      orderBy: { createdAt: "desc" },
      select: { revision: true, token: true, folder: true, panels: true },
    }),
    installer3dScript(),
  ]);
  // The 3D view draws from the release's own assembly.json; without it the page keeps its 2D drawing.
  const assemblyJson = script ? await readObject(releaseFileKey(release.id, "assembly.json")).then((data) => data.toString("utf8")).catch(() => null) : null;
  const partId = typeof req.query.part === "string" ? req.query.part.slice(0, 80) : null;
  // The same address the label used (/production/… or /live/<site>/production/…), pointed at the newer release.
  const base = req.originalUrl.slice(0, req.originalUrl.indexOf("/production/"));
  const newerHasPart = Boolean(partId && Array.isArray(newer?.panels) && (newer.panels as ReleasePanel[]).some((panel) => panel.id === partId));
  const html = installerPage({
    ...brand,
    project: job.project,
    revision: release.revision,
    panels,
    partId,
    // From <site>/production/<secret>/<folder>/index.html up to <site>/production/_assets/.
    script3d: script ? `../../_assets/installer-3d.js?v=${script.version}` : null,
    assemblyJson,
    newer: newer
      ? {
          revision: newer.revision,
          href: `${base}/production/${newer.token}/${newer.folder}/index.html${newerHasPart ? `?part=${encodeURIComponent(partId!)}` : ""}`,
        }
      : null,
  });
  sendOwnPage(req, res, html);
  return true;
}

/** Sends one of our own pages (installer page, labels): only its own scripts and the site's logo may load. */
export function sendOwnPage(req: Request, res: Response, html: string): void {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "private, no-store");
  // Our own page: only its own scripts and the site's logo. A sandboxed page has no origin of its own, so its own
  // address is named as well as 'self'.
  const host = req.get("host") ?? "";
  const own = `'self'${/^[a-z0-9.:-]+$/i.test(host) ? ` ${host}` : ""}`;
  res.setHeader(
    "Content-Security-Policy",
    `sandbox allow-scripts allow-modals allow-downloads allow-popups allow-top-navigation-by-user-activation; default-src 'none'; img-src https: http: data:; style-src 'unsafe-inline'; script-src 'unsafe-inline' ${own}; base-uri 'none'; form-action 'none'; frame-ancestors 'self'`,
  );
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.send(req.method === "HEAD" ? "" : html);
}
