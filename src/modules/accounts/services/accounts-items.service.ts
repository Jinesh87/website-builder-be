import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { removeProduct } from "../../shop/services/shop-product-remove.js";
import { purgeShopPages } from "../../shop/services/shop-cache.js";
import { allocateSlug, expandOptionSets, MAX_PRODUCTS } from "../../shop/services/shop.service.js";
import { assertBarcodesFree } from "../../shop/utils/shop-barcodes.js";
import { effectiveGst, payableUnitPaise, type ShopGstDefaults } from "../../shop/utils/shop-gst.js";
import { withVariantFields } from "../../shop/utils/shop-variant-overrides.js";
import type { AccountsItem, AccountsItemPage, ItemCreateInput, ItemType, ItemUpdateInput } from "../types/accounts.types.js";
import { openAccounts } from "./accounts-access.js";
import { logStockChange } from "./stock-movements.js";

const PAGE_SIZE = 20;

export const itemInclude = { variants: { orderBy: { sortOrder: "asc" } } } as const satisfies Prisma.ProductInclude;
type ItemRow = Prisma.ProductGetPayload<{ include: typeof itemInclude }>;

const clean = (value: string | null | undefined) => value?.trim() || null;

export function toItem(product: ItemRow, shop: ShopGstDefaults): AccountsItem {
  const gst = effectiveGst(product, shop);
  return {
    id: product.id,
    type: product.isService ? "service" : "product",
    name: product.name,
    description: product.description,
    unit: product.unit,
    gstPercent: gst.gstPercent,
    priceIncludesGst: gst.priceIncludesGst,
    listed: product.listed,
    variants: product.variants.map((variant) => ({
      id: variant.id,
      name: variant.name,
      sku: variant.sku,
      barcode: variant.barcode,
      pricePaise: variant.pricePaise,
      payablePaise: payableUnitPaise(variant.pricePaise, gst),
      costPaise: variant.costPaise,
      quantity: variant.quantity,
    })),
  };
}

/** Accounts → Items: the shop's products plus internal services, in one list. */
export class AccountsItemsService {
  async list(
    websiteId: string,
    query: { search?: string; type?: ItemType; page?: number },
    actor: AuthUser,
  ): Promise<AccountsItemPage> {
    const website = await openAccounts(websiteId, actor);
    const search = query.search?.trim();
    const contains = { contains: search, mode: "insensitive" as const };
    const where: Prisma.ProductWhereInput = {
      websiteId,
      variants: { some: {} },
      ...(query.type ? { isService: query.type === "service" } : {}),
      ...(search
        ? { OR: [{ name: contains }, { variants: { some: { OR: [{ name: contains }, { sku: contains }, { barcode: contains }] } } }] }
        : {}),
    };
    const total = await prisma.product.count({ where });
    const page = Math.min(Math.max(1, query.page ?? 1), Math.max(1, Math.ceil(total / PAGE_SIZE)));
    const rows = await prisma.product.findMany({
      where,
      include: itemInclude,
      orderBy: [{ name: "asc" }, { id: "asc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });
    return { items: rows.map((row) => toItem(row, website)), page, pageSize: PAGE_SIZE, total };
  }

  async create(websiteId: string, input: ItemCreateInput, actor: AuthUser): Promise<AccountsItem> {
    const website = await openAccounts(websiteId, actor);
    if ((await prisma.product.count({ where: { websiteId } })) >= MAX_PRODUCTS) {
      throw new AppError(409, `You can have up to ${MAX_PRODUCTS} items.`, "PRODUCT_LIMIT");
    }
    const isService = input.type === "service";
    const sku = clean(input.sku);
    const barcode = isService ? null : clean(input.barcode);
    const openingStock = isService ? 0 : (input.openingStock ?? 0);
    // Saved the way the shop's product form saves a product without options, so it can be opened there later.
    const { stored } = expandOptionSets([
      {
        pricePaise: input.pricePaise,
        costPaise: input.costPaise ?? 0,
        options: [],
        ...(sku ? { skus: [{ key: "", sku }] } : {}),
        ...(barcode ? { barcodes: [{ key: "", barcode }] } : {}),
      },
    ]);
    await assertBarcodesFree(websiteId, [{ name: "Standard", barcode }]);

    const product = await prisma.$transaction(async (tx) => {
      const created = await tx.product.create({
        data: {
          websiteId,
          clientId: website.clientId,
          name: input.name.trim(),
          slug: await allocateSlug(tx, websiteId, input.name, "product"),
          description: clean(input.description),
          unit: clean(input.unit),
          isService,
          // Only goods can be sold on the website, and only when the owner asks for it.
          listed: !isService && input.listed === true,
          needsDelivery: !isService,
          gstPercent: input.gstPercent,
          priceIncludesGst: input.priceIncludesGst,
          optionSets: stored as Prisma.InputJsonValue,
          variants: {
            create: {
              id: randomUUID(),
              name: "Standard",
              sku,
              barcode,
              pricePaise: input.pricePaise,
              costPaise: input.costPaise ?? null,
              quantity: openingStock,
            },
          },
        },
        include: itemInclude,
      });
      if (openingStock > 0) {
        await logStockChange(tx, website, { ...created.variants[0]!, product: created }, {
          delta: openingStock,
          quantityAfter: openingStock,
          note: "Opening stock",
          userId: actor.id,
        });
      }
      return created;
    });
    if (product.listed) purgeShopPages(websiteId);
    return toItem(product, website);
  }

  /** Name, GST, website switch and each variant's price, cost, SKU and barcode. Stock changes elsewhere. */
  async update(websiteId: string, itemId: string, input: ItemUpdateInput, actor: AuthUser): Promise<AccountsItem> {
    const website = await openAccounts(websiteId, actor);
    const current = await prisma.product.findFirst({ where: { id: itemId, websiteId }, include: itemInclude });
    if (!current) throw new AppError(404, "Item not found.", "ITEM_NOT_FOUND");
    const names = new Map(current.variants.map((variant) => [variant.id, variant.name]));
    if (input.variants.some((variant) => !names.has(variant.id))) {
      throw new AppError(409, "This item was changed in the shop meanwhile. Open it again.", "ITEM_CHANGED");
    }
    const variants = input.variants.map((variant) => ({
      id: variant.id,
      name: names.get(variant.id)!,
      pricePaise: variant.pricePaise,
      costPaise: variant.costPaise ?? null,
      sku: clean(variant.sku),
      barcode: current.isService ? null : clean(variant.barcode),
    }));
    const edited = new Set(variants.map((variant) => variant.id));
    await assertBarcodesFree(websiteId, [...variants, ...current.variants.filter((variant) => !edited.has(variant.id))], itemId);

    const name = input.name.trim();
    const optionSets = variants.reduce<Prisma.JsonValue>(
      (sets, { id: _id, name: variantName, ...fields }) => withVariantFields(sets, variantName, fields) as Prisma.JsonValue,
      current.optionSets,
    );
    const product = await prisma.$transaction(async (tx) => {
      for (const { id, name: _name, ...fields } of variants) await tx.productVariant.update({ where: { id }, data: fields });
      return tx.product.update({
        where: { id: itemId },
        data: {
          name,
          ...(name.toLowerCase() === current.name.toLowerCase()
            ? {}
            : { slug: await allocateSlug(tx, websiteId, name, "product", itemId) }),
          description: clean(input.description),
          ...(input.unit !== undefined ? { unit: clean(input.unit) } : {}),
          listed: current.isService ? false : (input.listed ?? current.listed),
          gstPercent: input.gstPercent,
          priceIncludesGst: input.priceIncludesGst,
          optionSets: optionSets as Prisma.InputJsonValue,
        },
        include: itemInclude,
      });
    });
    if (product.listed || current.listed) purgeShopPages(websiteId);
    return toItem(product, website);
  }

  async remove(websiteId: string, itemId: string, actor: AuthUser): Promise<void> {
    await openAccounts(websiteId, actor);
    await removeProduct(websiteId, itemId, actor.id);
  }
}

export const accountsItemsService = new AccountsItemsService();
