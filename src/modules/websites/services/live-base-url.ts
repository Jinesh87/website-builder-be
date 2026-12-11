import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { DomainStatus } from "../../../generated/prisma/client.js";

/** The address visitors use: the website's primary connected domain, else its /live/<subdomain> address. */
export function liveBaseUrl(subdomain: string, hostname?: string | null): string {
  return hostname ? `https://${hostname}` : `${env.API_PUBLIC_URL.replace(/\/$/, "")}/live/${subdomain}`;
}

/** Name and visitor address of a website, for emails about it. */
export async function websiteLiveInfo(websiteId: string): Promise<{ id: string; clientId: string; name: string; baseUrl: string }> {
  const site = await prisma.website.findUniqueOrThrow({
    where: { id: websiteId },
    select: {
      id: true,
      clientId: true,
      name: true,
      subdomain: true,
      domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
    },
  });
  return { id: site.id, clientId: site.clientId, name: site.name, baseUrl: liveBaseUrl(site.subdomain, site.domains[0]?.hostname) };
}
