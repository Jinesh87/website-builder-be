/**
 * Temple Connect shop setup: shelves (Shop → Category) and the sample poojas, store items and donations a new
 * temple website starts with. Prices and lists are samples from the Temple Connect demo; the temple sets its own.
 */
import type { TemplateSampleProduct, TemplateShopDefaults } from "../templates.js";
import { FESTIVAL_SEVAS, sevaProduct } from "./temple-connect.festival-sevas.js";
import { templeIconSvg, type TempleIcon } from "./temple-connect.icons.js";

export const POOJA_GROUP = "Poojas & Seva";
export const STORE_GROUP = "Temple store";
export const DONATION_GROUP = "Donations";

/** The 27 birth stars, picked when booking a pooja (shows on the order line). */
const STARS = [
  "Ashwathi", "Bharani", "Karthika", "Rohini", "Makayiram", "Thiruvathira", "Punartham", "Pooyam", "Ayilyam",
  "Makam", "Pooram", "Uthram", "Atham", "Chithira", "Chothi", "Vishakham", "Anizham", "Thrikketta",
  "Moolam", "Pooradam", "Uthradam", "Thiruvonam", "Avittam", "Chathayam", "Pooruruttathi", "Uthrattathi", "Revathi",
];

/** Poojas and donations are services: plenty of "stock", and the stock count is hidden on the site. */
const SERVICE_STOCK = 9999;

const image = (icon: TempleIcon) => ({ fileName: `temple-${icon}.svg`, svg: templeIconSvg(icon) });

const pooja = (name: string, category: string, price: number, description: string): TemplateSampleProduct => ({
  name, category, price, description, stock: SERVICE_STOCK, option: { name: "Birth star", values: STARS }, image: image("diya"),
});
const item = (name: string, category: string, price: number, icon: TempleIcon, description: string): TemplateSampleProduct => ({
  name, category, price, description, stock: 50, image: image(icon),
});
const AMOUNTS = { name: "Amount", values: ["₹501", "₹1,001", "₹2,501", "₹5,001", "₹10,001"], prices: [501, 1001, 2501, 5001, 10001] };
const donation = (name: string, description: string): TemplateSampleProduct => ({
  name, category: "Donations", price: 501, description, stock: SERVICE_STOCK, option: AMOUNTS, image: image("offering"),
});

export const TEMPLE_SHOP_DEFAULTS: TemplateShopDefaults = {
  hideStockCount: true,
  categories: [
    // Store shelves first: the Shop page lists groups in this order.
    { name: "Prasadam", group: STORE_GROUP, sortOrder: 1 },
    { name: "Pooja items", group: STORE_GROUP, sortOrder: 2 },
    { name: "Lamps & brass", group: STORE_GROUP, sortOrder: 3 },
    { name: "Apparel", group: STORE_GROUP, sortOrder: 4 },
    { name: "Books & calendars", group: STORE_GROUP, sortOrder: 5 },
    { name: "Daily offerings", group: POOJA_GROUP, sortOrder: 10 },
    { name: "Homams", group: POOJA_GROUP, sortOrder: 11 },
    { name: "Special poojas", group: POOJA_GROUP, sortOrder: 12 },
    { name: "Festival sevas", group: POOJA_GROUP, sortOrder: 13 },
    { name: "Donations", group: DONATION_GROUP, sortOrder: 20 },
  ],
  products: [
    pooja("Pushpanjali", "Daily offerings", 30, "Flower offering with archana in your name and star."),
    pooja("Raktha Pushpanjali", "Daily offerings", 50, "Red-flower archana dear to the Devi, for protection."),
    pooja("Neyvilakku", "Daily offerings", 50, "Ghee lamp lit before the sreekovil."),
    pooja("Kadumpayasam", "Daily offerings", 120, "Jaggery payasam offered at Ucha pooja; prasadam given."),
    pooja("Muttarukkal", "Daily offerings", 40, "Coconut breaking to clear obstacles."),
    pooja("Ganapathi Homam", "Homams", 350, "Morning homam for new beginnings."),
    pooja("Bhagavathi Seva", "Special poojas", 500, "Evening seva with lamps and kolam for the Devi."),
    pooja("Chuttuvilakku", "Special poojas", 2500, "All lamps around the temple lit in your name."),
    pooja("Udayasthamana Pooja", "Special poojas", 15000, "Full day of poojas from dawn to dusk."),
    pooja("Annadanam (one day)", "Festival sevas", 5001, "Sponsor the noon meal for devotees."),
    ...FESTIVAL_SEVAS.map((s) => sevaProduct(s, image("diya"))),
    item("Prasadam kit", "Prasadam", 251, "pouch", "Kumkum, chandanam, bhasmam and dried flowers from the sreekovil."),
    item("Aravana-style payasam (2 tins)", "Prasadam", 320, "tin", "Sealed jaggery payasam prepared in the temple kitchen."),
    item("Brass nilavilakku, 12 in", "Lamps & brass", 1850, "lamp", "Five-wick Kerala lamp, hand-polished brass."),
    item("Brass kindi", "Lamps & brass", 950, "kindi", "Traditional spouted vessel for pooja water."),
    item("Pure cow ghee for lamps, 500 ml", "Pooja items", 420, "jar", "For daily lamps and homams."),
    item("Camphor & agarbathi set", "Pooja items", 180, "flame", "Pure camphor tablets with sandal incense."),
    item("Rudraksha mala", "Pooja items", 699, "mala", "108-bead mala, energised at the temple."),
    item("Kasavu set-mundu", "Apparel", 1450, "cloth", "Handloom cream with gold kasavu border."),
    item("Temple calendar 2027", "Books & calendars", 120, "book", "Festival dates, nakshatrams and auspicious days."),
    item("Devi sthothram book", "Books & calendars", 150, "book", "Lalitha Sahasranamam and Devi stotras with meanings."),
    donation("Annadanam fund", "Free noon meal for devotees and families in need."),
    donation("Temple renovation", "Towards the upkeep and renovation of the temple."),
    donation("Education fund", "Fees and books for students from the village."),
    donation("Gosala (cow shelter)", "Care for the temple's cows."),
    donation("Medical aid", "Health camps and medical help for those in need."),
    donation("General fund", "Where the temple needs it most."),
  ],
};
