/**
 * Jewellery Brand shop setup: categories and the sample pieces a new website starts with (Shop → Products).
 * Generated from the design's sample brand; the brand edits or deletes them.
 */
import type { TemplateShopDefaults } from "../templates.js";
import { jewelAsset } from "./jewellery-brand.design.js";

export const JEWELLERY_SHOP_DEFAULTS: TemplateShopDefaults = {
  codEnabled: true,
  categories: [{"name":"Rings","sortOrder":1},{"name":"Earrings","sortOrder":2},{"name":"Pearl Jewellery","sortOrder":3},{"name":"Pendants","sortOrder":4},{"name":"Bangles","sortOrder":5},{"name":"Necklaces","sortOrder":6}],
  products: [
  {
    "name": "Lumière Solitaire Ring",
    "category": "Rings",
    "price": 48500,
    "stock": 3,
    "description": "A single oval lab-grown diamond on a slender knife-edge band. Made to order in your size.",
    "image": {
      "fileName": "jewellery-lumiere-solitaire-ring.svg",
      "url": jewelAsset("images/products/lumiere-solitaire-ring.svg")
    },
    "option": {
      "name": "Size",
      "values": [
        "8",
        "10",
        "12",
        "14",
        "16"
      ]
    },
    "moreOptions": [
      {
        "name": "Metal",
        "values": [
          "Yellow gold",
          "Rose gold",
          "White gold"
        ]
      }
    ],
    "details": [
      {
        "label": "Jewellery type",
        "value": "Ring"
      },
      {
        "label": "Metal",
        "value": "18k gold"
      },
      {
        "label": "Purity",
        "value": "750"
      },
      {
        "label": "Gemstone",
        "value": "Lab-grown diamond, 0.5 ct"
      },
      {
        "label": "Weight",
        "value": "3.2 g"
      },
      {
        "label": "Size",
        "value": "Made to order"
      },
      {
        "label": "Finish",
        "value": "High polish"
      },
      {
        "label": "Colour",
        "value": "Yellow gold"
      }
    ]
  },
  {
    "name": "Monsoon Drop Earrings",
    "category": "Earrings",
    "price": 36200,
    "stock": 5,
    "description": "Aquamarine drops in fine gold bezels that swing with every movement.",
    "image": {
      "fileName": "jewellery-monsoon-drop-earrings.svg",
      "url": jewelAsset("images/products/monsoon-drop-earrings.svg")
    },
    "option": {
      "name": "Metal",
      "values": [
        "Yellow gold",
        "Rose gold"
      ]
    },
    "details": [
      {
        "label": "Jewellery type",
        "value": "Drop earrings"
      },
      {
        "label": "Metal",
        "value": "18k gold"
      },
      {
        "label": "Purity",
        "value": "750"
      },
      {
        "label": "Gemstone",
        "value": "Aquamarine"
      },
      {
        "label": "Weight",
        "value": "4.1 g"
      },
      {
        "label": "Finish",
        "value": "High polish"
      },
      {
        "label": "Colour",
        "value": "Yellow gold"
      }
    ]
  },
  {
    "name": "Pearl Tide Strand",
    "category": "Pearl Jewellery",
    "price": 22800,
    "stock": 2,
    "description": "A double strand of hand-knotted freshwater pearls with an 18k gold clasp.",
    "image": {
      "fileName": "jewellery-pearl-tide-strand.svg",
      "url": jewelAsset("images/products/pearl-tide-strand.svg")
    },
    "details": [
      {
        "label": "Jewellery type",
        "value": "Necklace"
      },
      {
        "label": "Metal",
        "value": "18k gold clasp"
      },
      {
        "label": "Purity",
        "value": "750"
      },
      {
        "label": "Gemstone",
        "value": "Freshwater pearls"
      },
      {
        "label": "Size",
        "value": "45 cm"
      },
      {
        "label": "Finish",
        "value": "Hand-knotted"
      },
      {
        "label": "Colour",
        "value": "Ivory"
      }
    ]
  },
  {
    "name": "Ember Emerald Pendant",
    "category": "Pendants",
    "price": 41900,
    "stock": 0,
    "description": "A hexagonal Zambian emerald in a clean gold frame, on a fine 42 cm chain.",
    "image": {
      "fileName": "jewellery-ember-emerald-pendant.svg",
      "url": jewelAsset("images/products/ember-emerald-pendant.svg")
    },
    "option": {
      "name": "Metal",
      "values": [
        "Yellow gold",
        "White gold"
      ]
    },
    "details": [
      {
        "label": "Jewellery type",
        "value": "Pendant"
      },
      {
        "label": "Metal",
        "value": "18k gold"
      },
      {
        "label": "Purity",
        "value": "750"
      },
      {
        "label": "Gemstone",
        "value": "Zambian emerald"
      },
      {
        "label": "Weight",
        "value": "2.6 g"
      },
      {
        "label": "Finish",
        "value": "Satin edge"
      },
      {
        "label": "Colour",
        "value": "Yellow gold"
      }
    ]
  },
  {
    "name": "Kintsugi Bangle",
    "category": "Bangles",
    "price": 18500,
    "stock": 4,
    "description": "An oxidised silver bangle mended with a vein of 22k gold. Each one is unique.",
    "image": {
      "fileName": "jewellery-kintsugi-bangle.svg",
      "url": jewelAsset("images/products/kintsugi-bangle.svg")
    },
    "option": {
      "name": "Size",
      "values": [
        "2.4",
        "2.6",
        "2.8"
      ]
    },
    "details": [
      {
        "label": "Jewellery type",
        "value": "Bangle"
      },
      {
        "label": "Metal",
        "value": "Oxidised sterling silver, 22k gold inlay"
      },
      {
        "label": "Purity",
        "value": "925"
      },
      {
        "label": "Weight",
        "value": "18 g"
      },
      {
        "label": "Size",
        "value": "2.4 / 2.6 / 2.8"
      },
      {
        "label": "Finish",
        "value": "Oxidised & polished"
      },
      {
        "label": "Colour",
        "value": "Black & gold"
      }
    ]
  },
  {
    "name": "Sutra Lariat",
    "category": "Necklaces",
    "price": 27400,
    "stock": 6,
    "description": "A fine adjustable lariat that falls into a soft morganite drop.",
    "image": {
      "fileName": "jewellery-sutra-lariat.svg",
      "url": jewelAsset("images/products/sutra-lariat.svg")
    },
    "option": {
      "name": "Metal",
      "values": [
        "Rose gold",
        "Yellow gold"
      ]
    },
    "details": [
      {
        "label": "Jewellery type",
        "value": "Lariat necklace"
      },
      {
        "label": "Metal",
        "value": "18k rose gold"
      },
      {
        "label": "Purity",
        "value": "750"
      },
      {
        "label": "Gemstone",
        "value": "Morganite"
      },
      {
        "label": "Weight",
        "value": "3.4 g"
      },
      {
        "label": "Size",
        "value": "Adjustable 40–48 cm"
      },
      {
        "label": "Finish",
        "value": "High polish"
      },
      {
        "label": "Colour",
        "value": "Rose gold"
      }
    ]
  }
],
};
