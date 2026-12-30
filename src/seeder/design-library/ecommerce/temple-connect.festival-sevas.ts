/**
 * Temple Connect: one "Festival sevas" product per starting festival, so each festival's Sponsor button opens
 * a small name and star box, then puts that sponsorship into the cart (Shop → Festivals → Sponsor product). One price.
 */
import type { TemplateSampleProduct } from "../templates.js";
export type FestivalSeva = { festival: string; product: string; price: number; description: string };

export const FESTIVAL_SEVAS: FestivalSeva[] = [
  { festival: "Mandala Pooja", product: "Mandala Pooja sponsorship", price: 5001, description: "Sponsor the Mandala Pooja day's poojas and Bhagavathi Seva in your family's name." },
  { festival: "Makaravilakku", product: "Makaravilakku sponsorship", price: 2500, description: "Sponsor the Makaravilakku evening lamps in your family's name." },
  { festival: "Annual Utsavam · Kodiyettam", product: "Utsavam Kodiyettam sponsorship", price: 10001, description: "Sponsor the flag hoisting day of the annual Utsavam." },
  { festival: "Utsavam · Aarattu", product: "Utsavam Aarattu sponsorship", price: 10001, description: "Sponsor the Aarattu procession and the day's annadanam." },
  { festival: "Free health camp", product: "Health camp sponsorship", price: 1001, description: "Help run the free medical and eye check-up camp." },
  { festival: "Vishu Kani darshan", product: "Vishu sponsorship", price: 1001, description: "Sponsor Vishukkani and kaineettam for children." },
  { festival: "Navaratri begins", product: "Navaratri sponsorship", price: 2501, description: "Sponsor a night of Navaratri worship and music." },
  { festival: "Vidyarambham", product: "Vidyarambham sponsorship", price: 501, description: "Sponsor Vidyarambham on Vijayadashami." },
];

/** A sponsorship as a shop product: one price, plenty of "stock" (a service), no birth-star choice. */
export const sevaProduct = (s: FestivalSeva, image?: TemplateSampleProduct["image"]): TemplateSampleProduct => ({
  name: s.product, category: "Festival sevas", price: s.price, description: s.description, stock: 9999, needsDelivery: false, ...(image ? { image } : {}),
});

/** Starting festivals of several days: their other days, which need not be in a row (devotees sponsor any of them). */
const FESTIVAL_MORE_DAYS: Record<string, string[]> = {
  "Annual Utsavam · Kodiyettam": ["2027-02-14", "2027-02-16", "2027-02-18"],
  "Navaratri begins": ["2027-10-10", "2027-10-12", "2027-10-15"],
};

/** Other days of a starting festival of several days; empty for one-day festivals. */
export function festivalDaysFor(festival: string): string[] {
  return [...(FESTIVAL_MORE_DAYS[festival] ?? [])];
}

/** The sponsorship product of a starting festival, by festival name; "" when there is none. */
export function festivalSevaFor(festival: string): string {
  return FESTIVAL_SEVAS.find((s) => s.festival === festival)?.product ?? "";
}
