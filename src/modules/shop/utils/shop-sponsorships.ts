import type { Prisma } from "../../../generated/prisma/client.js";

/** Temple sites: the category whose products are festival sponsorships (Shop → Festivals → Sponsor product). */
export const SPONSORSHIP_CATEGORY = "festival sevas";

export const isSponsorshipCategory = (name: string | null | undefined): boolean => name?.trim().toLowerCase() === SPONSORSHIP_CATEGORY;

/**
 * Leaves out a festival's own sponsorship ("Navaratri sponsorship"): it is sold with the Sponsor button on the
 * Festivals page, so the pooja and shop lists don't show it too. Other products of the category
 * ("Annadanam (one day)") stay.
 */
export const NOT_A_SPONSORSHIP = {
  NOT: {
    name: { contains: " sponsorship", mode: "insensitive" },
    category: { is: { name: { equals: SPONSORSHIP_CATEGORY, mode: "insensitive" } } },
  },
} satisfies Prisma.ProductWhereInput;
