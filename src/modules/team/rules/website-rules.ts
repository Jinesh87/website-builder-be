import type { StaffPermission } from "../../../common/constants/staff-permissions.js";
import { allow } from "./rule.js";

/** Anything done inside one website: it has to be picked first. */
const IN_A_WEBSITE: StaffPermission[] = [
  "projects.own",
  "accounts.view",
  "sales.view",
  "sales.pos",
  "website.enquiries",
  "website.edit",
  "appointments.manage",
  "rooms.manage",
  "newsletter.manage",
];

/**
 * /api/websites. Not listed, so only for the owner: creating or deleting a website, its name, address and module
 * settings (PATCH /:id), taking it offline, AI (it uses the owner's connects), templates.
 */
export const WEBSITE_RULES = [
  // Before "/:id", which would match them too.
  ...allow("website.edit", "GET /themes"),
  ...allow([], "GET /templates"),
  ...allow(IN_A_WEBSITE, "GET /", "GET /:id"),
  ...allow(
    "website.edit",
    "POST /map-link",
    "PUT /:id/draft",
    "PUT /:id/pages/:page/content",
    "POST /:id/imported-html/rebuild",
    "GET /:id/versions",
    "GET /:id/saved-sections",
    "POST /:id/saved-sections",
    "DELETE /:id/saved-sections/:section",
  ),
  ...allow("website.publish", "POST /:id/publish", "POST /:id/versions/:version/restore"),
];

/** /api/websites/:id/enquiries and /api/website-enquiries. Deleting one is the owner's. */
export const ENQUIRY_RULES = allow(
  "website.enquiries",
  "GET /",
  "GET /summary",
  "GET /:id",
  "GET /:id/files/:file",
  "PATCH /:id",
  "POST /:id/notes",
  "POST /:id/reply",
  "POST /:id/resend-email",
);

/** /api/media: choosing and adding pictures for products, website pages, newsletters and offers. Deleting is the owner's. */
export const MEDIA_RULES = allow(["website.edit", "sales.products", "sales.offers", "newsletter.manage"], "GET /", "GET /folders", "POST /");
