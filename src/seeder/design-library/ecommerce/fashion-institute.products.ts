/**
 * Fashion Institute shop setup: shelves (Shop → Category) and the sample store items, course fees, workshops and
 * application fee a new website starts with. Prices, seats and batches are samples; the institute sets its own.
 * Course fees and workshops are shop products, so students pay through the shop checkout and the institute sees
 * every payment (with the student's name, phone and batch) in Orders.
 */
import type { TemplateSampleProduct, TemplateShopDefaults } from "../templates.js";
import { fashionAsset } from "./fashion-institute.design.js";

export const STORE_GROUP = "Online store";
export const COURSE_GROUP = "Courses";
export const WORKSHOP_GROUP = "Workshops";
export const ADMISSION_GROUP = "Admissions";

/** The application fee is a service: plenty of "stock". */
const SERVICE_STOCK = 9999;

const photo = (file: string) => ({ fileName: `fashion-${file.replace(/\//g, "-")}`, url: fashionAsset(`images/${file}`) });

const item = (name: string, category: string, price: number, stock: number, file: string, description: string, variants?: string[]): TemplateSampleProduct => ({
  name, category, price, stock, description, image: photo(`products/${file}.jpg`), ...(variants ? { option: { name: "Choice", values: variants } } : {}),
});

/** A course: pay a seat reservation now, or the full fee. Stock = seats per batch. */
const course = (name: string, file: string, reserve: number, full: number, seats: number, description: string): TemplateSampleProduct => ({
  name, category: "Course fees", price: reserve, stock: seats, description, needsDelivery: false, image: photo(`courses/${file}.jpg`),
  option: { name: "Payment", values: ["Seat reservation", "Full course fee"], prices: [reserve, full] },
});

const workshop = (name: string, file: string, fee: number, seats: number, description: string): TemplateSampleProduct => ({
  name, category: "Workshops", price: fee, stock: seats, description, needsDelivery: false, image: photo(`workshops/${file}.jpg`),
});

export const FASHION_SHOP_DEFAULTS: TemplateShopDefaults = {
  hideStockCount: true,
  categories: [
    // Store shelves first: the Shop page lists groups in this order.
    { name: "Tailoring and sewing kits", group: STORE_GROUP, sortOrder: 1 },
    { name: "Sewing accessories", group: STORE_GROUP, sortOrder: 2 },
    { name: "Fabrics and materials", group: STORE_GROUP, sortOrder: 3 },
    { name: "Study materials", group: STORE_GROUP, sortOrder: 4 },
    { name: "Pattern guides", group: STORE_GROUP, sortOrder: 5 },
    { name: "Student-made products", group: STORE_GROUP, sortOrder: 6 },
    { name: "Course fees", group: COURSE_GROUP, sortOrder: 10 },
    { name: "Workshops", group: WORKSHOP_GROUP, sortOrder: 20 },
    { name: "Application fee", group: ADMISSION_GROUP, sortOrder: 30 },
  ],
  products: [
    item("Starter Tailoring Kit", "Tailoring and sewing kits", 1450, 25, "starter-kit", "Everything a first-week student needs: shears, measuring tape, tailor's chalk, pins, seam ripper and a thread set.", ["Standard", "With 8-inch shears"]),
    item("Tailor's Shears 10\"", "Sewing accessories", 690, 30, "shears", "Forged steel fabric shears with a long, even cut."),
    item("Polyester Thread Set (24 spools)", "Sewing accessories", 520, 40, "thread-set", "A wide colour range for everyday stitching and practice."),
    item("Practice Cotton Pack (5 m)", "Fabrics and materials", 480, 50, "cotton-pack", "Medium-weight cotton for drafting and sewing practice.", ["Ivory", "Indigo", "Maroon"]),
    item("Pattern Drafting Paper Roll", "Pattern guides", 260, 60, "pattern-paper", "Dotted grid paper for blocks and pattern pieces."),
    item("Blouse Pattern Guide", "Study materials", 350, 80, "blouse-guide", "Step-by-step drafting for plain, princess-cut and lined blouses.", ["English", "Hindi"]),
    item("Student-Made Tote Bag", "Student-made products", 390, 12, "student-tote", "Lined cotton totes cut and stitched by our students."),
    item("Adjustable Dress Form", "Tailoring and sewing kits", 5900, 5, "dress-form", "Adjustable bust, waist and hip for fitting and draping practice.", ["Size S–M", "Size M–L"]),
    course("Fashion Designing course", "fashion-designing", 2000, 48000, 20, "12-month programme: illustration, pattern making, garment construction and a final collection."),
    course("Tailoring course", "tailoring", 2000, 18000, 20, "6-month course: measurements, drafting, blouses, churidars, kurtas and alterations."),
    course("Bridal Wear Designing course", "bridal-wear-designing", 2000, 22000, 15, "3-month course: bridal blouses, lehengas, gowns and embellishment."),
    course("Blouse & Churidar Stitching course", "blouse-churidar-stitching", 1000, 6500, 20, "2-month course: measure, draft, cut and stitch blouses and churidars that fit."),
    workshop("Saree Draping Styles", "saree-draping", 600, 20, "Learn eight draping styles, from classic regional styles to modern pre-pleated drapes. 3 hours."),
    workshop("Designer Blouse Masterclass", "blouse-masterclass", 1500, 15, "Draft and stitch a princess-cut blouse with a designer back in one day."),
    workshop("Upcycling Old Garments", "upcycling", 500, 20, "Turn old sarees and shirts into bags, cushion covers and new clothes. 3 hours."),
    { name: "Application fee", category: "Application fee", price: 500, stock: SERVICE_STOCK, description: "Admission application fee (non-refundable).", needsDelivery: false, image: photo("pages/about-studio.jpg") },
  ],
};
