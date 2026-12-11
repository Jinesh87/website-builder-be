/**
 * Jewellery Brand: the collections and portfolio designs a new website starts with (admin → Shop → Collections /
 * Portfolio), taken from the design's sample brand. Generated from the design; the brand edits them in admin.
 */
import type { JewelleryCollection, JewelleryProjectSeed } from "../../../modules/jewellery/jewellery.types.js";
import { jewelAsset } from "./jewellery-brand.design.js";

const collections: JewelleryCollection[] = [
  {
    "id": "lumiere",
    "name": "Lumière",
    "category": "Rings",
    "description": "Solitaires and slender bands that catch morning light.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/lumiere.svg")
    },
    "designs": [
      "lumiere-solitaire",
      "dawn-band-trio",
      "orbit-ring"
    ],
    "visible": true
  },
  {
    "id": "monsoon-drops",
    "name": "Monsoon Drops",
    "category": "Earrings",
    "description": "Weightless drops and hoops that move like rain.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/monsoon-drops.svg")
    },
    "designs": [
      "monsoon-drop-earrings",
      "rain-hoop-study"
    ],
    "visible": true
  },
  {
    "id": "varnam-bridal",
    "name": "Varnam Bridal",
    "category": "Bridal Jewellery",
    "description": "Heirloom bridal pieces, co-designed with each bride.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/varnam-bridal.svg")
    },
    "designs": [
      "varnam-bridal-choker",
      "kundan-pendant-illustration"
    ],
    "visible": true
  },
  {
    "id": "pearl-tide",
    "name": "Pearl Tide",
    "category": "Pearl Jewellery",
    "description": "Graduated strands and drops in soft, coastal tones.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/pearl-tide.svg")
    },
    "designs": [
      "pearl-tide-strand"
    ],
    "visible": true
  },
  {
    "id": "kintsugi",
    "name": "Kintsugi",
    "category": "Bangles",
    "description": "Bangles mended with gold — beauty in repair.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/kintsugi.svg")
    },
    "designs": [
      "kintsugi-bangle-stack"
    ],
    "visible": true
  },
  {
    "id": "ember-stones",
    "name": "Ember Stones",
    "category": "Gemstone Jewellery",
    "description": "Coloured stones set in clean geometric forms.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/ember-stones.svg")
    },
    "designs": [
      "ember-emerald-pendant"
    ],
    "visible": true
  },
  {
    "id": "sutra",
    "name": "Sutra",
    "category": "Necklaces",
    "description": "Fine chains and lariats for everyday ritual.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/sutra.svg")
    },
    "designs": [
      "sutra-lariat"
    ],
    "visible": true
  },
  {
    "id": "hand-and-hammer",
    "name": "Hand & Hammer",
    "category": "Handmade Jewellery",
    "description": "Forged, hammered and finished entirely at our bench.",
    "cover": {
      "mediaId": null,
      "url": jewelAsset("images/collections/hand-and-hammer.svg")
    },
    "designs": [
      "hammered-link-bracelet",
      "kintsugi-bangle-stack"
    ],
    "visible": true
  }
];

/** productName links a design to the sample product made from it ("View in shop"). */
const portfolio: JewelleryProjectSeed[] = [
  {
    "id": "lumiere-solitaire",
    "title": "Lumière Solitaire",
    "category": "Finished Jewellery",
    "date": "2025-11-18",
    "featured": true,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/lumiere-solitaire-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/lumiere-solitaire-2.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/lumiere-solitaire-3.svg")
      }
    ],
    "description": "A single oval stone held by four slender claws on a knife-edge band — designed to sit low and catch light from every side.",
    "inspiration": "Morning light on a still temple tank: one bright point on calm water.",
    "materials": "18k yellow gold, lab-grown diamond 1.2 ct",
    "process": "Started as a page of thirty pencil profiles, narrowed to one, modelled in CAD to refine claw thickness, then cast and hand-finished.",
    "productName": "Lumière Solitaire Ring"
  },
  {
    "id": "dawn-band-trio",
    "title": "Dawn Band Trio",
    "category": "CAD Designs",
    "date": "2025-09-02",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/dawn-band-trio-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/dawn-band-trio-2.svg")
      }
    ],
    "description": "A stacking set of three bands with graduated stones, explored entirely in CAD before a single test cast.",
    "inspiration": "The way three colours of sky meet at sunrise.",
    "materials": "CAD model for 18k rose gold, morganite and diamond",
    "process": "Band widths tested at 1.6, 1.8 and 2.2 mm; stone seats checked for comfortable stacking."
  },
  {
    "id": "monsoon-drop-earrings",
    "title": "Monsoon Drop Earrings",
    "category": "Finished Jewellery",
    "date": "2025-07-21",
    "featured": true,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/monsoon-drop-earrings-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/monsoon-drop-earrings-2.svg")
      }
    ],
    "description": "Long, weightless drops of aquamarine that swing with the wearer like rain gathering at a leaf tip.",
    "inspiration": "The first rain on Bengaluru’s rain trees.",
    "materials": "18k yellow gold, aquamarine",
    "process": "Gouache renderings to judge colour, then wax-carved drops cast and bezel-set.",
    "productName": "Monsoon Drop Earrings"
  },
  {
    "id": "rain-hoop-study",
    "title": "Rain Hoop Study",
    "category": "Concept Designs",
    "date": "2025-06-10",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/rain-hoop-study-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/rain-hoop-study-2.svg")
      }
    ],
    "description": "A study in proportion: oval hoops finished with a single baroque pearl.",
    "inspiration": "Ripples spreading in a puddle.",
    "materials": "Concept — gold vermeil, freshwater pearl",
    "process": "Paper mock-ups at full scale to test how the hoop sits against the jaw."
  },
  {
    "id": "varnam-bridal-choker",
    "title": "Varnam Bridal Choker",
    "category": "Bridal Collections",
    "date": "2025-12-01",
    "featured": true,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/varnam-bridal-choker-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/varnam-bridal-choker-2.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/varnam-bridal-choker-3.svg")
      }
    ],
    "description": "A bridal choker of rubies and pearls that reads as traditional from across a room and modern up close.",
    "inspiration": "Kanjeevaram border motifs, simplified to their rhythm.",
    "materials": "22k gold, rubies, pearls",
    "process": "Co-designed with the bride over three sessions; motifs drawn from her mother’s saree border."
  },
  {
    "id": "kundan-pendant-illustration",
    "title": "Kundan Pendant Illustration",
    "category": "Hand-drawn Illustrations",
    "date": "2025-05-14",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/kundan-pendant-illustration-1.svg")
      }
    ],
    "description": "Gouache illustration of a coin pendant with a lotus repoussé centre.",
    "inspiration": "Temple coins in a grandmother’s jewellery box.",
    "materials": "Gouache and graphite on toned paper",
    "process": "Rendered at 3:1 scale to study metal reflections."
  },
  {
    "id": "pearl-tide-strand",
    "title": "Pearl Tide Strand",
    "category": "Finished Jewellery",
    "date": "2025-10-08",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/pearl-tide-strand-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/pearl-tide-strand-2.svg")
      }
    ],
    "description": "A double strand of graduated pearls finished with a soft morganite drop.",
    "inspiration": "Low tide lines along the Konkan coast.",
    "materials": "Freshwater pearls, 18k gold, morganite",
    "process": "Pearls hand-knotted on silk; drop set in a fine gold bezel.",
    "productName": "Pearl Tide Strand"
  },
  {
    "id": "kintsugi-bangle-stack",
    "title": "Kintsugi Bangle Stack",
    "category": "Handmade Jewellery",
    "date": "2025-08-19",
    "featured": true,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/kintsugi-bangle-stack-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/kintsugi-bangle-stack-2.svg")
      }
    ],
    "description": "Three oxidised bangles repaired with veins of gold — imperfection treated as ornament.",
    "inspiration": "The Japanese art of mending broken pottery with gold.",
    "materials": "Oxidised silver, 22k gold inlay",
    "process": "Hand-forged, deliberately split, then inlaid and polished at the bench.",
    "productName": "Kintsugi Bangle"
  },
  {
    "id": "ember-emerald-pendant",
    "title": "Ember Emerald Pendant",
    "category": "3D Models",
    "date": "2025-11-02",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/ember-emerald-pendant-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/ember-emerald-pendant-2.svg")
      }
    ],
    "description": "A hexagonal emerald pendant modelled and rendered in 3D for a client presentation.",
    "inspiration": "Basalt columns and the geometry of honeycomb.",
    "materials": "3D render — 18k gold, Zambian emerald",
    "process": "Modelled in Rhino, rendered with three metal options for the client to choose.",
    "productName": "Ember Emerald Pendant"
  },
  {
    "id": "sutra-lariat",
    "title": "Sutra Lariat",
    "category": "Finished Jewellery",
    "date": "2025-09-27",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/sutra-lariat-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/sutra-lariat-2.svg")
      }
    ],
    "description": "A fine lariat that falls into a single morganite drop.",
    "inspiration": "A sutra thread tied at the wrist — protection, worn lightly.",
    "materials": "18k rose gold, morganite",
    "process": "Chain length tuned on a bust in 2 cm steps.",
    "productName": "Sutra Lariat"
  },
  {
    "id": "hammered-link-bracelet",
    "title": "Hammered Link Bracelet",
    "category": "Handmade Jewellery",
    "date": "2025-04-11",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/hammered-link-bracelet-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/hammered-link-bracelet-2.svg")
      }
    ],
    "description": "Hand-hammered oval links with small London-blue topaz stations.",
    "inspiration": "Hand-beaten brass vessels from Moradabad.",
    "materials": "Sterling silver, London-blue topaz",
    "process": "Each link formed on a mandrel and planished by hand."
  },
  {
    "id": "botanical-sketchbook",
    "title": "Botanical Sketchbook",
    "category": "Original Sketches",
    "date": "2025-03-05",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/botanical-sketchbook-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/botanical-sketchbook-2.svg")
      }
    ],
    "description": "Pages from the sketchbook: pressed leaves translated into ring and lariat forms.",
    "inspiration": "Leaves pressed in old textbooks.",
    "materials": "Graphite, watercolour",
    "process": "Daily ten-minute drawings over one monsoon season."
  },
  {
    "id": "orbit-ring",
    "title": "Orbit Ring",
    "category": "Experimental Designs",
    "date": "2025-10-30",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/orbit-ring-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/orbit-ring-2.svg")
      }
    ],
    "description": "An experiment in negative space: a cabochon that appears to float above the band.",
    "inspiration": "Planetary orbit diagrams.",
    "materials": "Prototype — brass, amethyst cabochon",
    "process": "3D-printed in resin to test the cantilevered setting."
  },
  {
    "id": "from-sketch-to-setting",
    "title": "From Sketch to Setting",
    "category": "Design Process",
    "date": "2025-12-06",
    "featured": false,
    "visible": true,
    "images": [
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/from-sketch-to-setting-1.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/from-sketch-to-setting-2.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/from-sketch-to-setting-3.svg")
      },
      {
        "mediaId": null,
        "url": jewelAsset("images/portfolio/from-sketch-to-setting-4.svg")
      }
    ],
    "description": "The full development of one engagement ring, documented step by step.",
    "inspiration": "A client’s request for something “quiet but unforgettable”.",
    "materials": "18k white gold, diamond",
    "process": "Sketch → CAD → resin print → cast → stone setting → polish."
  }
];

export const JEWELLERY_SEED = { collections, portfolio };
