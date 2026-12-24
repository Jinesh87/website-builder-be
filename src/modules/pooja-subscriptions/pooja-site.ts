import { env } from "../../config/env.js";
import { prisma } from "../../config/prisma.js";
import { DomainStatus } from "../../generated/prisma/client.js";

export type PoojaSite = { id: string; clientId: string; name: string; baseUrl: string };

/** The temple website's name and public address, for reminder emails and the payment link's return page. */
export async function poojaSite(websiteId: string): Promise<PoojaSite | null> {
  const website = await prisma.website.findUnique({
    where: { id: websiteId },
    select: {
      id: true, clientId: true, name: true, subdomain: true,
      domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
    },
  });
  if (!website) return null;
  const host = website.domains[0]?.hostname;
  const baseUrl = host ? `https://${host}` : `${env.API_PUBLIC_URL}/live/${website.subdomain}`;
  return { id: website.id, clientId: website.clientId, name: website.name, baseUrl };
}

export const inr = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export const dayLabel = (at: Date) =>
  at.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Today in India, as a UTC-midnight Date (pooja days are stored as dates). */
export function indiaToday(now = new Date()): Date {
  return new Date(`${new Date(now.getTime() + 5.5 * 3_600_000).toISOString().slice(0, 10)}T00:00:00Z`);
}
