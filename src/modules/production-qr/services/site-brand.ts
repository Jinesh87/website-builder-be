import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { releaseBrand, type ReleaseBrand } from "../utils/release-brand.js";

/** A website's name, logo and main colour for its SketchUp QR pages. */
export async function siteBrand(websiteId: string): Promise<ReleaseBrand> {
  const site = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: { name: true, businessName: true, logoMediaId: true, theme: true } });
  return releaseBrand({ ...site, logoUrl: site.logoMediaId ? `${env.API_PUBLIC_URL}/api/media/files/${site.logoMediaId}` : null });
}
