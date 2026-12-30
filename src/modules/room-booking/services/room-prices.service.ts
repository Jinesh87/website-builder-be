/**
 * The hotel's pricing rules on the Rooms page: date prices, offers and extra charges. Also loads them for quotes.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, type RoomExtra, type RoomPromotion, type RoomRate } from "../../../generated/prisma/client.js";
import type {
  ExtraUnit,
  PricingRules,
  PromotionInput,
  PromotionKind,
  PromotionView,
  RoomExtraInput,
  RoomExtraView,
  RoomRateInput,
  RoomRateView,
} from "../types/room-prices.types.js";
import { addDays, dayOf, dayString } from "../utils/room-dates.js";

type Db = Prisma.TransactionClient | typeof prisma;
const MAX_ITEMS = 100;
/** Bookings that count as using an offer: held while paying, or paid. */
const USING = ["PAYMENT_PENDING", "CONFIRMED", "CHECKED_IN", "CHECKED_OUT"];

const dayOrThrow = (value: string, what: string) => {
  const day = dayOf(value);
  if (!day) throw new AppError(400, `Pick a valid ${what}.`, "ROOM_DATE_INVALID");
  return day;
};

async function assertTypes(websiteId: string, ids: string[]): Promise<string[]> {
  const unique = [...new Set(ids)];
  if (!unique.length) return [];
  const found = await prisma.roomType.count({ where: { websiteId, id: { in: unique } } });
  if (found !== unique.length) throw new AppError(400, "One of the chosen room types was removed.", "ROOM_TYPE_NOT_FOUND");
  return unique;
}

const rateView = (row: RoomRate): RoomRateView => ({
  id: row.id,
  name: row.name,
  roomTypeIds: row.roomTypeIds,
  from: dayString(row.startDate),
  to: dayString(addDays(row.endDate, -1)),
  weekdays: row.weekdays,
  singlePaise: row.singlePaise,
  doublePaise: row.doublePaise,
  active: row.active,
});

const promotionView = (row: RoomPromotion, used: number): PromotionView => ({
  id: row.id,
  name: row.name,
  code: row.code,
  kind: row.kind as PromotionKind,
  value: row.value,
  minNights: row.minNights,
  roomTypeIds: row.roomTypeIds,
  stayFrom: row.stayFrom ? dayString(row.stayFrom) : null,
  stayTo: row.stayTo ? dayString(row.stayTo) : null,
  maxUses: row.maxUses,
  active: row.active,
  used,
});

const extraView = (row: RoomExtra): RoomExtraView => ({
  id: row.id,
  name: row.name,
  description: row.description,
  pricePaise: row.pricePaise,
  per: row.per as ExtraUnit,
  optional: row.optional,
  active: row.active,
  sortOrder: row.sortOrder,
});

/** Bookings using each offer, leaving one booking out (the one being repriced). */
async function usesOf(db: Db, promotionIds: string[], now: Date, exceptBookingId?: string): Promise<Map<string, number>> {
  if (!promotionIds.length) return new Map();
  const rows = await (db as Prisma.TransactionClient).roomBooking.groupBy({
    by: ["promotionId"],
    where: {
      promotionId: { in: promotionIds },
      OR: [{ status: { in: USING.filter((status) => status !== "PAYMENT_PENDING") } }, { status: "PAYMENT_PENDING", holdExpiresAt: { gt: now } }],
      ...(exceptBookingId ? { id: { not: exceptBookingId } } : {}),
    },
    _count: { _all: true },
  });
  return new Map(rows.map((row) => [row.promotionId!, row._count._all]));
}

function rateData(input: RoomRateInput, roomTypeIds: string[]) {
  const start = dayOrThrow(input.from, "first night");
  const last = dayOrThrow(input.to, "last night");
  if (last < start) throw new AppError(400, "The last night can't be before the first.", "ROOM_DATE_INVALID");
  if ((last.getTime() - start.getTime()) / 86_400_000 > 731) throw new AppError(400, "A date price can cover up to two years.", "ROOM_DATE_INVALID");
  return {
    name: input.name.trim(),
    roomTypeIds,
    startDate: start,
    endDate: addDays(last, 1),
    weekdays: [...new Set(input.weekdays)].sort(),
    singlePaise: input.singlePaise,
    doublePaise: input.doublePaise,
    active: input.active,
  };
}

function promotionData(input: PromotionInput, roomTypeIds: string[]) {
  const stayFrom = input.stayFrom ? dayOrThrow(input.stayFrom, "start date") : null;
  const stayTo = input.stayTo ? dayOrThrow(input.stayTo, "end date") : null;
  if (stayFrom && stayTo && stayTo < stayFrom) throw new AppError(400, "The end date can't be before the start date.", "ROOM_DATE_INVALID");
  if (input.kind === "PERCENT" && (input.value < 1 || input.value > 10_000)) throw new AppError(400, "A percentage offer can be up to 100%.", "ROOM_OFFER_INVALID");
  return {
    name: input.name.trim(),
    code: input.code?.trim().toUpperCase() || null,
    kind: input.kind,
    value: input.value,
    minNights: input.minNights,
    roomTypeIds,
    stayFrom,
    stayTo,
    maxUses: input.maxUses,
    active: input.active,
  };
}

const extraData = (input: RoomExtraInput) => ({
  name: input.name.trim(),
  description: input.description?.trim() || null,
  pricePaise: input.pricePaise,
  per: input.per,
  optional: input.optional,
  active: input.active,
});

/** An offer code is used once per website. */
function codeClash(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") throw new AppError(400, "Another offer already has this code.", "ROOM_OFFER_CODE_TAKEN");
  throw error;
}

async function limit(count: Promise<number>, what: string) {
  if ((await count) >= MAX_ITEMS) throw new AppError(400, `You can have up to ${MAX_ITEMS} ${what}.`, "ROOM_PRICING_LIMIT");
}

export const roomPricesService = {
  async list(websiteId: string): Promise<{ rates: RoomRateView[]; promotions: PromotionView[]; extras: RoomExtraView[] }> {
    const [rates, promotions, extras] = await Promise.all([
      prisma.roomRate.findMany({ where: { websiteId }, orderBy: [{ startDate: "asc" }, { createdAt: "asc" }] }),
      prisma.roomPromotion.findMany({ where: { websiteId }, orderBy: { createdAt: "asc" } }),
      prisma.roomExtra.findMany({ where: { websiteId }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
    ]);
    const used = await usesOf(prisma, promotions.map((row) => row.id), new Date());
    return { rates: rates.map(rateView), promotions: promotions.map((row) => promotionView(row, used.get(row.id) ?? 0)), extras: extras.map(extraView) };
  },

  async saveRate(websiteId: string, clientId: string, rateId: string | null, input: RoomRateInput) {
    const data = rateData(input, await assertTypes(websiteId, input.roomTypeIds));
    if (rateId) {
      const result = await prisma.roomRate.updateMany({ where: { id: rateId, websiteId }, data });
      if (result.count === 0) throw new AppError(404, "Date price not found.", "ROOM_RATE_NOT_FOUND");
    } else {
      await limit(prisma.roomRate.count({ where: { websiteId } }), "date prices");
      await prisma.roomRate.create({ data: { websiteId, clientId, ...data } });
    }
    return this.list(websiteId);
  },

  async savePromotion(websiteId: string, clientId: string, promotionId: string | null, input: PromotionInput) {
    const data = promotionData(input, await assertTypes(websiteId, input.roomTypeIds));
    try {
      if (promotionId) {
        const result = await prisma.roomPromotion.updateMany({ where: { id: promotionId, websiteId }, data });
        if (result.count === 0) throw new AppError(404, "Offer not found.", "ROOM_OFFER_NOT_FOUND");
      } else {
        await limit(prisma.roomPromotion.count({ where: { websiteId } }), "offers");
        await prisma.roomPromotion.create({ data: { websiteId, clientId, ...data } });
      }
    } catch (error) {
      codeClash(error);
    }
    return this.list(websiteId);
  },

  async saveExtra(websiteId: string, clientId: string, extraId: string | null, input: RoomExtraInput) {
    if (extraId) {
      const result = await prisma.roomExtra.updateMany({ where: { id: extraId, websiteId }, data: extraData(input) });
      if (result.count === 0) throw new AppError(404, "Extra charge not found.", "ROOM_EXTRA_NOT_FOUND");
    } else {
      const count = await prisma.roomExtra.count({ where: { websiteId } });
      await limit(Promise.resolve(count), "extra charges");
      await prisma.roomExtra.create({ data: { websiteId, clientId, ...extraData(input), sortOrder: count } });
    }
    return this.list(websiteId);
  },

  /** Bookings keep what they were charged: their copies don't depend on these rows. */
  async remove(websiteId: string, kind: "rate" | "promotion" | "extra", id: string) {
    const where = { id, websiteId };
    const result =
      kind === "rate"
        ? await prisma.roomRate.deleteMany({ where })
        : kind === "promotion"
          ? await prisma.roomPromotion.deleteMany({ where })
          : await prisma.roomExtra.deleteMany({ where });
    if (result.count === 0) throw new AppError(404, "Not found.", "ROOM_PRICING_NOT_FOUND");
    return this.list(websiteId);
  },

  /** The active rules a stay is priced with. */
  async rules(db: Db, websiteId: string, checkIn: Date, checkOut: Date, exceptBookingId?: string): Promise<PricingRules> {
    const client = db as Prisma.TransactionClient;
    const [rates, promotions, extras] = await Promise.all([
      client.roomRate.findMany({ where: { websiteId, active: true, startDate: { lt: checkOut }, endDate: { gt: checkIn } } }),
      client.roomPromotion.findMany({ where: { websiteId, active: true } }),
      client.roomExtra.findMany({ where: { websiteId, active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
    ]);
    const used = await usesOf(db, promotions.map((row) => row.id), new Date(), exceptBookingId);
    return {
      rates,
      promotions: promotions.map((row) => ({ ...row, used: used.get(row.id) ?? 0 })),
      extras,
    };
  },

  /** Extras guests can tick on the website. */
  async guestExtras(websiteId: string): Promise<{ id: string; name: string; description: string | null; pricePaise: number; per: string; optional: boolean }[]> {
    const rows = await prisma.roomExtra.findMany({ where: { websiteId, active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
    return rows.map((row) => ({ id: row.id, name: row.name, description: row.description, pricePaise: row.pricePaise, per: row.per, optional: row.optional }));
  },

  /** Whether any offer needs a code (the website shows the code box only then). */
  async hasCodes(websiteId: string): Promise<boolean> {
    return (await prisma.roomPromotion.count({ where: { websiteId, active: true, code: { not: null } } })) > 0;
  },
};
