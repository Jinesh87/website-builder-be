import type { TemplatePreviewProduct } from "../templates.js";

/*
 * Product cards the e-commerce templates' previews show (gallery, Change pictures). Preview only: websites
 * made from a template don't get them. Super Admin adds their pictures in Change pictures → Shop products.
 */

const p = (name: string, category: string, price: number, description: string): TemplatePreviewProduct => ({
  name,
  category,
  price,
  description,
});

export const PREMIUM_PREVIEW_PRODUCTS: TemplatePreviewProduct[] = [
  p(
    "Banarasi silk saree",
    "Sarees",
    12499,
    "Rich zari weave on soft Banarasi silk, made for weddings and festive days.",
  ),
  p("Kanjivaram silk saree", "Sarees", 18999, "Temple-border Kanjivaram silk with a contrast pallu."),
  p(
    "Kerala kasavu saree",
    "Onam Collection",
    4599,
    "Classic off-white kasavu with a golden border, for Onam and Vishu.",
  ),
  p("Chanderi cotton saree", "Sarees", 3299, "Light Chanderi cotton with a subtle sheen, easy for everyday wear."),
  p("Organza floral saree", "Sarees", 5499, "Sheer organza with hand-painted florals."),
  p("Tussar silk saree", "Sarees", 7999, "Textured Tussar silk in earthy tones."),
  p("Set-mundu with gold border", "Onam Collection", 2899, "Traditional two-piece set-mundu with a fine gold border."),
  p("Georgette party saree", "Sarees", 4299, "Flowing georgette with sequin work for evening events."),
];

export const PANNJHA_PREVIEW_PRODUCTS: TemplatePreviewProduct[] = [
  p("Sage linen saree", "Linen Sarees", 3499, "Breathable handloom linen in soft sage, with a tasselled pallu."),
  p("Kota doria saree", "Kota Sarees", 2799, "Airy Kota doria checks, light enough for summer days."),
  p("Banarasi silk saree", "Banarasi Sarees", 11999, "Handwoven Banarasi silk with a rich zari border."),
  p("Festive zari saree", "Festive Collections", 6499, "Shimmering zari weave for weddings and celebrations."),
  p("Ivory linen saree", "Linen Sarees", 3299, "Classic ivory linen with a silver border."),
  p("Kota silk saree", "Kota Sarees", 4199, "Kota weave in silk blend with block-printed motifs."),
];

export const ARA_FRESH_PREVIEW_PRODUCTS: TemplatePreviewProduct[] = [
  p("Chicken curry cut, 1 kg", "Chicken", 289, "Skin-off curry cut pieces, cleaned and packed the same day."),
  p("Chicken boneless, 500 g", "Chicken", 249, "Tender boneless cubes for curries and kebabs."),
  p("Mutton curry cut, 500 g", "Mutton", 449, "Fresh goat meat on the bone, cut for curry."),
  p("Beef curry cut, 500 g", "Beef", 229, "Lean beef cubes, cleaned and ready to cook."),
  p("Idli vada combo", "Breakfast", 89, "Four idlis and a vada with sambar and chutney."),
  p("Kerala meals", "Meals", 129, "Rice, sambar, two curries, thoran, pickle and curd."),
  p("Chicken biryani", "Biryani", 199, "Malabar-style chicken biryani with raita and pickle."),
  p("Mutton biryani", "Biryani", 279, "Slow-cooked mutton dum biryani."),
];
