/**
 * GET <release>/index.html?labels=1: our label sheet for a release. Each QR code holds the release's link on the
 * website's main address (its domain when it has one), so labels are right whichever address the sheet was opened on.
 */
import type { Request, Response } from "express";
import AdmZip from "adm-zip";
import QRCode from "qrcode";
import { prisma } from "../../../config/prisma.js";
import { websiteLiveInfo } from "../../websites/services/live-base-url.js";
import { labelsPage } from "../utils/labels-page.js";
import { panelsOf, sendOwnPage, type Release } from "./installer-response.js";
import { siteBrand } from "./site-brand.js";

export async function sendLabelsPage(req: Request, res: Response, release: Release & { token: string; folder: string }, websiteId: string): Promise<boolean> {
  const panels = await panelsOf(release);
  if (!panels.length) return false;
  const [brand, job, site] = await Promise.all([
    siteBrand(websiteId),
    prisma.productionJob.findUniqueOrThrow({ where: { id: release.jobId }, select: { project: true } }),
    websiteLiveInfo(websiteId),
  ]);
  const link = `${site.baseUrl}/production/${release.token}/${release.folder}/index.html`;
  const partLink = (id: string) => `${link}?part=${encodeURIComponent(id)}`;
  // ?labels=zip: every panel's QR code as a PNG, for printing elsewhere (e.g. label printer software).
  if (req.query.labels === "zip") {
    const zip = new AdmZip();
    const used = new Set<string>();
    for (const panel of panels) {
      const png = await QRCode.toBuffer(partLink(panel.id), { type: "png", width: 600, margin: 2, errorCorrectionLevel: "M" });
      let name = `${panel.id}-${panel.name}`.replace(/[^A-Za-z0-9._-]+/g, "-").slice(0, 90);
      while (used.has(name)) name += "-2";
      used.add(name);
      zip.addFile(`${name}.png`, png);
    }
    zip.addFile("links.csv", Buffer.from(["Panel ID,Panel,Cabinet,Link", ...panels.map((p) => [p.id, p.name, p.cabinet, partLink(p.id)].map((v) => `"${v.replace(/"/g, '""')}"`).join(","))].join("\r\n"), "utf8"));
    const file = `${job.project}-${release.revision}-QR-codes.zip`.replace(/[^A-Za-z0-9._-]+/g, "-");
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", `attachment; filename="${file}"`);
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.send(zip.toBuffer());
    return true;
  }
  const qr = new Map<string, string>();
  for (const panel of panels) {
    qr.set(panel.id, await QRCode.toString(partLink(panel.id), { type: "svg", margin: 0, errorCorrectionLevel: "M" }));
  }
  sendOwnPage(req, res, labelsPage({ ...brand, project: job.project, revision: release.revision, panels, qr, backHref: "./" }));
  return true;
}
