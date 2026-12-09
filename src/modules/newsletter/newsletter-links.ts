/**
 * Unsubscribe links in newsletter emails. They point at this API (not the website) so they work for every site,
 * custom domain or not, and keep working if the site's domain changes.
 */
import { randomBytes } from "node:crypto";
import { env } from "../../config/env.js";
import { DomainStatus } from "../../generated/prisma/client.js";

const PUBLIC_BASE = `${env.API_PUBLIC_URL}/api/public/newsletter`;

/** 32 random bytes as URL-safe text: the secret in a subscriber's unsubscribe link. */
export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

export function unsubscribeUrl(token: string): string {
  return `${PUBLIC_BASE}/unsubscribe/${encodeURIComponent(token)}`;
}

/** Gmail and Yahoo show their own "Unsubscribe" button from these, and require them for bulk mail. */
export function unsubscribeHeaders(token: string): Record<string, string> {
  return {
    "List-Unsubscribe": `<${unsubscribeUrl(token)}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}

/** Select for `siteHomeUrl`. */
export const siteUrlSelect = {
  subdomain: true,
  domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
} as const;

/** The website's home page: its connected domain, else its subdomain. */
export function siteHomeUrl(site: { subdomain: string; domains: Array<{ hostname: string }> }): string {
  const custom = site.domains[0]?.hostname;
  return custom ? `https://${custom}` : `https://${site.subdomain}.${env.PUBLIC_SITE_DOMAIN}`;
}
