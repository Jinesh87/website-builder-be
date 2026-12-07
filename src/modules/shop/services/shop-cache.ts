import { purgeWebsitePages } from "../../websites/services/purge-website-pages.js";

/** Published pages bake the catalogue into HTML, so a shop change has to drop that cache. */
export function purgeShopPages(websiteId: string): void {
  purgeWebsitePages(websiteId, "shop");
}
