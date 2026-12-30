import { AppError } from "../../../common/errors/AppError.js";

/** Google's own share-link hosts. Nothing else is ever requested. */
const SHORT_HOSTS = new Set(["maps.app.goo.gl", "goo.gl"]);
const MAPS_HOSTS = /^(www\.|maps\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$/;
const MAX_HOPS = 3;
const TIMEOUT_MS = 6000;

export function isShortMapLink(url: URL): boolean {
  if (url.protocol !== "https:" || !SHORT_HOSTS.has(url.hostname) || url.port || url.username) return false;
  return url.hostname !== "goo.gl" || url.pathname.startsWith("/maps/");
}

const badLink = () =>
  new AppError(400, "This Google Maps link could not be opened. Paste the place name or address instead.", "MAP_LINK_INVALID");

/** The full Google Maps address behind a "Share" link (maps.app.goo.gl/…). Only reads the redirect, never the page. */
export async function openMapLink(link: string, fetcher: typeof fetch = fetch): Promise<string> {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    throw badLink();
  }
  for (let hop = 0; hop < MAX_HOPS && isShortMapLink(url); hop += 1) {
    const response = await fetcher(url, { method: "GET", redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS) }).catch(() => null);
    const next = response?.headers.get("location");
    await response?.body?.cancel().catch(() => undefined);
    if (!next) throw badLink();
    url = new URL(next, url);
  }
  if (url.protocol !== "https:" || !MAPS_HOSTS.test(url.hostname)) throw badLink();
  return url.toString();
}
