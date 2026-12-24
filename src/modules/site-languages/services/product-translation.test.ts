import { test } from "node:test";
import assert from "node:assert/strict";
import { productTextsOf, SHOP_PRODUCTS_KEY, translateProductList } from "./product-translation.js";
import { siteTextGroups } from "./site-text-groups.js";
import { savedScope } from "./translate-scope.js";
import type { PublicShopProduct } from "../../shop/types/shop.types.js";

const pooja = (name: string, description: string | null, star: string): PublicShopProduct =>
  ({
    id: name,
    name,
    slug: name.toLowerCase(),
    description,
    categoryName: "Daily offerings",
    gstPercent: 0,
    priceIncludesGst: true,
    returnDays: null,
    images: [],
    variants: [{ id: `${name}-v`, name: star, pricePaise: 3000, quantity: 5, images: [], options: [{ name: "Birth star", value: star }] }],
  }) as PublicShopProduct;

const ML: Record<string, string> = { Pushpanjali: "പുഷ്പാഞ്ജലി", "Daily offerings": "നിത്യ വഴിപാടുകൾ", Rohini: "രോഹിണി", "Flower offering.": "പുഷ്പ സമർപ്പണം." };
const t = (text: string) => ML[text] ?? text;

test("a product's name, description, category and option values are its translatable words, each once", () => {
  const texts = productTextsOf([pooja("Pushpanjali", "Flower offering.", "Rohini"), pooja("Neyvilakku", null, "Rohini")]);
  assert.deepEqual(texts.sort(), ["Daily offerings", "Flower offering.", "Neyvilakku", "Pushpanjali", "Rohini"].sort());
});

test("translated products keep their ids and prices; option values only when asked", () => {
  const [plain] = translateProductList([pooja("Pushpanjali", "Flower offering.", "Rohini")], t, false);
  assert.equal(plain!.name, "പുഷ്പാഞ്ജലി");
  assert.equal(plain!.description, "പുഷ്പ സമർപ്പണം.");
  assert.equal(plain!.categoryName, "നിത്യ വഴിപാടുകൾ");
  assert.equal(plain!.variants[0]!.options[0]!.value, "Rohini");
  assert.equal(plain!.variants[0]!.pricePaise, 3000);
  const [withOptions] = translateProductList([pooja("Pushpanjali", null, "Rohini")], t, true);
  assert.equal(withOptions!.variants[0]!.options[0]!.value, "രോഹിണി");
  assert.equal(withOptions!.variants[0]!.id, "Pushpanjali-v");
});

test("the Languages page lists product words under Shop products, and only when they are translated", () => {
  const snapshot = { theme: {}, header: {}, footer: {}, pages: [{ id: "p1", name: "Home", slug: "/", sections: [] }] };
  const on = siteTextGroups({ snapshot, translateMenu: true, productTexts: ["Pushpanjali"] });
  assert.deepEqual(on.find((group) => group.key === SHOP_PRODUCTS_KEY)?.texts, ["Pushpanjali"]);
  assert.equal(siteTextGroups({ snapshot, translateMenu: true }).some((group) => group.key === SHOP_PRODUCTS_KEY), false);
});

test("a chosen set of pages still includes the shop products when they are translated", () => {
  assert.deepEqual(savedScope({ translateAll: false, translatePages: ["p1"], translateProducts: true }), ["p1", SHOP_PRODUCTS_KEY]);
  assert.deepEqual(savedScope({ translateAll: false, translatePages: ["p1"], translateProducts: false }), ["p1"]);
  assert.equal(savedScope({ translateAll: true, translatePages: [], translateProducts: true }), "all");
});
