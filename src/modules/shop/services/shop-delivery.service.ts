import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, ShopDeliveryLocationMethod, ShopDeliveryMode } from "../../../generated/prisma/client.js";
import { DEFAULT_ROAD_FACTOR, geoPoint, readDistancePricing, type DistancePricing } from "../utils/shop-delivery-distance.js";
import { FREE_DELIVERY_RULE, type ShopDeliveryRule } from "../utils/shop-delivery-pricing.js";
import type { ShopDeliveryZoneRule } from "../utils/shop-delivery-zones.js";
import { openShopForAdmin } from "./shop-admin-access.js";
import { purgeShopPages } from "./shop-cache.js";

/** A delivery zone as the shop admin edits it. */
export type ShopDeliveryZoneView = ShopDeliveryZoneRule & { active: boolean };

/** Distance delivery settings, as the admin edits them and the storefront reads them. */
export type ShopDeliveryDistanceSettings = {
  originLat: number | null;
  originLng: number | null;
  /** pincode: the PIN code's centre. pin: the pin the shopper sets on a map. */
  locationMethod: "pincode" | "pin";
  roadFactor: number;
  maxDistanceKm: number | null;
  distancePricing: DistancePricing | null;
};

/** Delivery settings as the shop admin edits them. */
export type ShopDeliverySettingsView = ShopDeliveryDistanceSettings & {
  enabled: boolean;
  mode: "flat" | "zones" | "distance";
  label: string;
  flatFeePaise: number;
  freeAbovePaise: number | null;
  freeAfterCoupon: boolean;
  deliverOutsideZones: boolean;
  /** Every zone, switched off ones too, in the admin's order. */
  zones: ShopDeliveryZoneView[];
  /** Null = use the shop's default GST percent. */
  gstPercent: number | null;
  /** The shop's default GST percent, so the form can say what "default" means. */
  shopGstPercent: number;
};

export type UpdateShopDeliveryInput = Partial<ShopDeliveryDistanceSettings> & {
  enabled: boolean;
  mode?: "flat" | "zones" | "distance";
  label?: string;
  flatFeePaise: number;
  freeAbovePaise?: number | null;
  freeAfterCoupon?: boolean;
  gstPercent?: number | null;
  deliverOutsideZones?: boolean;
  /** Replaces every zone. Left out = zones stay as they are. */
  zones?: ShopDeliveryZoneView[];
};

/** What the storefront needs to show the delivery line before checkout. */
export type ShopDeliveryPublicRule = Omit<ShopDeliveryRule, "gstPercent">;

type SettingsRow = {
  enabled: boolean;
  mode: ShopDeliveryMode;
  label: string;
  flatFeePaise: number;
  freeAbovePaise: number | null;
  freeAfterCoupon: boolean;
  gstPercent: number | null;
  deliverOutsideZones: boolean;
  zones: ShopDeliveryZoneView[];
  originLat: number | null;
  originLng: number | null;
  locationMethod: ShopDeliveryLocationMethod;
  roadFactor: number;
  maxDistanceKm: number | null;
  distancePricing: Prisma.JsonValue | null;
} | null;

const modeOf = (mode: ShopDeliveryMode | undefined): "flat" | "zones" | "distance" =>
  mode === ShopDeliveryMode.ZONES ? "zones" : mode === ShopDeliveryMode.DISTANCE ? "distance" : "flat";

const MODE_OF_INPUT = { flat: ShopDeliveryMode.FLAT, zones: ShopDeliveryMode.ZONES, distance: ShopDeliveryMode.DISTANCE } as const;

function distanceOf(row: SettingsRow): ShopDeliveryDistanceSettings {
  return {
    originLat: row?.originLat ?? null,
    originLng: row?.originLng ?? null,
    locationMethod: row?.locationMethod === ShopDeliveryLocationMethod.CUSTOMER_PIN ? "pin" : "pincode",
    roadFactor: row?.roadFactor ?? DEFAULT_ROAD_FACTOR,
    maxDistanceKm: row?.maxDistanceKm ?? null,
    distancePricing: readDistancePricing(row?.distancePricing ?? null),
  };
}

function zoneRule(zone: ShopDeliveryZoneView): ShopDeliveryZoneRule {
  return {
    name: zone.name,
    pincodes: zone.pincodes,
    pincodePrefixes: zone.pincodePrefixes,
    states: zone.states,
    feePaise: zone.feePaise,
    freeAbovePaise: zone.freeAbovePaise,
  };
}

function toRule(row: SettingsRow, shopGstPercent: number): ShopDeliveryRule {
  if (!row) return { ...FREE_DELIVERY_RULE, gstPercent: shopGstPercent };
  return {
    enabled: row.enabled,
    mode: modeOf(row.mode),
    label: row.label,
    flatFeePaise: row.flatFeePaise,
    freeAbovePaise: row.freeAbovePaise,
    freeAfterCoupon: row.freeAfterCoupon,
    gstPercent: row.gstPercent ?? shopGstPercent,
    zones: row.zones.filter((zone) => zone.active).map(zoneRule),
    deliverOutsideZones: row.deliverOutsideZones,
    origin: geoPoint(row.originLat, row.originLng),
    locationMethod: row.locationMethod === ShopDeliveryLocationMethod.CUSTOMER_PIN ? "pin" : "pincode",
    roadFactor: row.roadFactor,
    maxDistanceKm: row.maxDistanceKm,
    distancePricing: readDistancePricing(row.distancePricing),
  };
}

function toView(row: SettingsRow, shopGstPercent: number): ShopDeliverySettingsView {
  return {
    enabled: row?.enabled ?? false,
    mode: modeOf(row?.mode),
    label: row?.label ?? FREE_DELIVERY_RULE.label,
    flatFeePaise: row?.flatFeePaise ?? 0,
    freeAbovePaise: row?.freeAbovePaise ?? null,
    freeAfterCoupon: row?.freeAfterCoupon ?? true,
    deliverOutsideZones: row?.deliverOutsideZones ?? true,
    zones: row?.zones ?? [],
    ...distanceOf(row),
    gstPercent: row?.gstPercent ?? null,
    shopGstPercent,
  };
}

const SETTINGS_SELECT = {
  enabled: true,
  mode: true,
  label: true,
  flatFeePaise: true,
  freeAbovePaise: true,
  freeAfterCoupon: true,
  gstPercent: true,
  deliverOutsideZones: true,
  originLat: true,
  originLng: true,
  locationMethod: true,
  roadFactor: true,
  maxDistanceKm: true,
  distancePricing: true,
  zones: {
    orderBy: { sortOrder: "asc" },
    select: {
      name: true,
      pincodes: true,
      pincodePrefixes: true,
      states: true,
      feePaise: true,
      freeAbovePaise: true,
      active: true,
    },
  },
} as const;

/** Trimmed, de-duplicated text list. */
function cleanList(values: readonly string[] | undefined): string[] {
  return [...new Set((values ?? []).map((value) => value.trim()).filter(Boolean))];
}

export class ShopDeliveryService {
  /** The rule checkout charges by. A shop that never set delivery up delivers free. */
  async ruleFor(websiteId: string): Promise<ShopDeliveryRule> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: { shopGstPercent: true, shopDelivery: { select: SETTINGS_SELECT } },
    });
    return toRule(website?.shopDelivery ?? null, website?.shopGstPercent ?? 0);
  }

  /** The rule without tax details, for the storefront cart. */
  async publicRule(websiteId: string): Promise<ShopDeliveryPublicRule> {
    const { gstPercent: _gst, ...rule } = await this.ruleFor(websiteId);
    return rule;
  }

  async getSettings(websiteId: string, actor: AuthUser): Promise<ShopDeliverySettingsView> {
    await openShopForAdmin(websiteId, actor);
    const website = await prisma.website.findUniqueOrThrow({
      where: { id: websiteId },
      select: { shopGstPercent: true, shopDelivery: { select: SETTINGS_SELECT } },
    });
    return toView(website.shopDelivery, website.shopGstPercent);
  }

  async updateSettings(websiteId: string, input: UpdateShopDeliveryInput, actor: AuthUser): Promise<ShopDeliverySettingsView> {
    await openShopForAdmin(websiteId, actor);
    const website = await prisma.website.findUniqueOrThrow({
      where: { id: websiteId },
      select: { clientId: true, shopGstPercent: true },
    });
    const data = {
      enabled: input.enabled,
      mode: MODE_OF_INPUT[input.mode ?? "flat"],
      label: input.label?.trim() || FREE_DELIVERY_RULE.label,
      flatFeePaise: input.flatFeePaise,
      freeAbovePaise: input.freeAbovePaise ?? null,
      freeAfterCoupon: input.freeAfterCoupon ?? true,
      gstPercent: input.gstPercent ?? null,
      deliverOutsideZones: input.deliverOutsideZones ?? true,
      ...(input.originLat !== undefined ? { originLat: input.originLat } : {}),
      ...(input.originLng !== undefined ? { originLng: input.originLng } : {}),
      ...(input.locationMethod
        ? {
            locationMethod:
              input.locationMethod === "pin" ? ShopDeliveryLocationMethod.CUSTOMER_PIN : ShopDeliveryLocationMethod.PINCODE_CENTRE,
          }
        : {}),
      ...(input.roadFactor !== undefined ? { roadFactor: input.roadFactor } : {}),
      ...(input.maxDistanceKm !== undefined ? { maxDistanceKm: input.maxDistanceKm } : {}),
      ...(input.distancePricing !== undefined
        ? { distancePricing: input.distancePricing ? (input.distancePricing as Prisma.InputJsonValue) : Prisma.DbNull }
        : {}),
    };
    const zones = input.zones;
    const row = await prisma.$transaction(async (tx) => {
      await tx.shopDeliverySettings.upsert({
        where: { websiteId },
        create: { websiteId, clientId: website.clientId, ...data },
        update: data,
      });
      if (zones) {
        await tx.shopDeliveryZone.deleteMany({ where: { websiteId } });
        if (zones.length > 0) {
          await tx.shopDeliveryZone.createMany({
            data: zones.map((zone, index) => ({
              websiteId,
              name: zone.name.trim(),
              pincodes: cleanList(zone.pincodes),
              pincodePrefixes: cleanList(zone.pincodePrefixes),
              states: cleanList(zone.states),
              feePaise: zone.feePaise,
              freeAbovePaise: zone.freeAbovePaise ?? null,
              sortOrder: index,
              active: zone.active,
            })),
          });
        }
      }
      return tx.shopDeliverySettings.findUniqueOrThrow({ where: { websiteId }, select: SETTINGS_SELECT });
    });
    // Product pages show the delivery note, and published pages are cached.
    purgeShopPages(websiteId);
    return toView(row, website.shopGstPercent);
  }
}

export const shopDeliveryService = new ShopDeliveryService();
