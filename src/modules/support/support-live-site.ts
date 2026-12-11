/**
 * How support tickets change a live website: it gets a Support portal page (sign in with an emailed code,
 * then My tickets), separate from the shop / appointment account pages.
 */
import { randomUUID } from "node:crypto";

/** Where the portal lives. Emails, "See My tickets" links and the "Track my tickets" band point here. */
export const SUPPORT_PORTAL_PATH = "/support/tickets";

type Section = { type: string };
type Page = { id: string; slug: string; sections: Section[] };

/** Tickets are open on the live site: the owner turned them on and the company has the feature. */
export function supportTicketsOpen(website: { supportDesk?: { enabled: boolean } | null; client: { supportTicketsFeatureEnabled: boolean } }): boolean {
  return Boolean(website.supportDesk?.enabled && website.client.supportTicketsFeatureEnabled);
}

const cleanSlug = (slug: string) => `/${slug.replace(/^\/+|\/+$/g, "")}`;

/** Adds the portal page unless the owner already made a page at its address. */
export function withSupportPortalPage<T extends Page>(pages: T[], businessName: string): T[] {
  if (pages.some((page) => cleanSlug(page.slug) === SUPPORT_PORTAL_PATH)) return pages;
  const page = {
    id: "support-portal",
    name: "My tickets",
    slug: SUPPORT_PORTAL_PATH,
    pageType: "CUSTOM",
    showInNav: false,
    seoTitle: `My tickets | ${businessName}`,
    seoDescription: `Follow your support tickets with ${businessName}.`,
    sections: [
      {
        id: randomUUID(),
        type: "support_portal",
        hidden: false,
        settings: { background: "default", hideOnMobile: false },
        data: {},
      },
    ],
  };
  return [...pages, page as unknown as T];
}
