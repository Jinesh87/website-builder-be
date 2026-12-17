/**
 * Material Depot shop setup: categories and the sample materials a new website starts with (Shop → Products).
 * Generated from the design's sample catalogue; prices are samples. Bulk materials (cement, steel, bricks, blocks,
 * plywood, shuttering, mesh) ask for a quote instead of showing a price; the owner changes that per product.
 */
import type { TemplateShopDefaults } from "../templates.js";
import { depotAsset } from "./material-depot.design.js";

export const DEPOT_SHOP_DEFAULTS: TemplateShopDefaults = {
  codEnabled: true,
  priceRequestLabel: "quote",
  quoteBasket: true,
  categories: [{"name":"PVC Products & Boxes","sortOrder":1},{"name":"Interior Materials","sortOrder":2},{"name":"Plywood & Boards","sortOrder":3},{"name":"Laminates & Decorative Panels","sortOrder":4},{"name":"Hardware & Fittings","sortOrder":5},{"name":"Construction Accessories","sortOrder":6},{"name":"Adhesives & Sealants","sortOrder":7},{"name":"Ceiling & Partition Materials","sortOrder":8},{"name":"Electrical Accessories","sortOrder":9},{"name":"Other Building Materials","sortOrder":10}],
  products: [
 {
  "name": "PVC Interior Box",
  "category": "PVC Products & Boxes",
  "price": 45,
  "stock": 500,
  "description": "Lidded PVC box with knock-out entries on every side.",
  "image": {
   "fileName": "material-depot-pvc-boxes-2.jpg",
   "url": depotAsset("images/products/pvc-boxes-2.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "75 × 75 mm",
    "100 × 100 mm",
    "150 × 150 mm",
    "200 × 200 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "White",
     "Grey"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "PVC"
   },
   {
    "label": "Cover",
    "value": "Screw-fixed lid"
   },
   {
    "label": "Entries",
    "value": "Knock-outs on four sides"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Cartons"
   },
   {
    "label": "Application",
    "value": "Interior wiring points"
   },
   {
    "label": "Application",
    "value": "Concealed service access"
   },
   {
    "label": "Application",
    "value": "Partition and ceiling work"
   }
  ]
 },
 {
  "name": "PVC Junction Box",
  "category": "PVC Products & Boxes",
  "price": 35,
  "stock": 500,
  "description": "Stackable junction boxes in mixed sizes.",
  "image": {
   "fileName": "material-depot-pvc-boxes-1.jpg",
   "url": depotAsset("images/products/pvc-boxes-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "Small",
    "Medium",
    "Large",
    "Assorted"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "White",
     "Grey"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "PVC"
   },
   {
    "label": "Cover",
    "value": "Screw-fixed lid"
   },
   {
    "label": "Mounting",
    "value": "Surface or concealed"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Cartons"
   },
   {
    "label": "Application",
    "value": "Cable branching"
   },
   {
    "label": "Application",
    "value": "Ceiling voids"
   },
   {
    "label": "Application",
    "value": "Service shafts"
   }
  ]
 },
 {
  "name": "PVC Cable Trunking",
  "category": "PVC Products & Boxes",
  "price": 120,
  "stock": 500,
  "description": "Open-channel trunking for surface cable runs.",
  "image": {
   "fileName": "material-depot-pvc-trunking-1.jpg",
   "url": depotAsset("images/products/pvc-trunking-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "32 × 20 mm",
    "45 × 30 mm",
    "60 × 40 mm",
    "80 × 50 mm",
    "100 × 60 mm"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "PVC"
   },
   {
    "label": "Profile",
    "value": "Open channel"
   },
   {
    "label": "Fixing",
    "value": "Screws or adhesive"
   },
   {
    "label": "Unit of measurement",
    "value": "Lengths, Metres"
   },
   {
    "label": "Application",
    "value": "Office wiring"
   },
   {
    "label": "Application",
    "value": "Retail fit-outs"
   },
   {
    "label": "Application",
    "value": "Renovation work"
   }
  ]
 },
 {
  "name": "PVC Pipe",
  "category": "PVC Products & Boxes",
  "price": 260,
  "stock": 500,
  "description": "Straight pipe lengths with matching bends.",
  "image": {
   "fileName": "material-depot-pvc-pipes-1.jpg",
   "url": depotAsset("images/products/pvc-pipes-1.jpg")
  },
  "option": {
   "name": "Diameter",
   "values": [
    "32 mm",
    "63 mm",
    "75 mm",
    "110 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "White",
     "Grey"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "PVC"
   },
   {
    "label": "Ends",
    "value": "Plain"
   },
   {
    "label": "Fittings",
    "value": "Bends available separately"
   },
   {
    "label": "Unit of measurement",
    "value": "Lengths, Metres"
   },
   {
    "label": "Application",
    "value": "Drainage"
   },
   {
    "label": "Application",
    "value": "Water supply"
   },
   {
    "label": "Application",
    "value": "Cable sleeves"
   }
  ]
 },
 {
  "name": "Stone-Look Wall Slab",
  "category": "Interior Materials",
  "price": 95,
  "stock": 500,
  "description": "Large-format slab with natural stone veining.",
  "image": {
   "fileName": "material-depot-tiles-slabs-1.jpg",
   "url": depotAsset("images/products/tiles-slabs-1.jpg")
  },
  "option": {
   "name": "Finish",
   "values": [
    "Charcoal vein",
    "Sand vein",
    "White vein"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "Vitrified"
   },
   {
    "label": "Surface",
    "value": "Polished"
   },
   {
    "label": "Water absorption",
    "value": "To be confirmed by supplier"
   },
   {
    "label": "Unit of measurement",
    "value": "Square feet, Boxes"
   },
   {
    "label": "Application",
    "value": "Feature walls"
   },
   {
    "label": "Application",
    "value": "Lobbies"
   },
   {
    "label": "Application",
    "value": "Living rooms"
   }
  ]
 },
 {
  "name": "Vitrified Floor Tile",
  "category": "Interior Materials",
  "price": 65,
  "stock": 500,
  "description": "Square floor tile with a polished face.",
  "image": {
   "fileName": "material-depot-tiles-slabs-2.jpg",
   "url": depotAsset("images/products/tiles-slabs-2.jpg")
  },
  "option": {
   "name": "Finish",
   "values": [
    "White vein",
    "Charcoal vein"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "Vitrified"
   },
   {
    "label": "Surface",
    "value": "Polished"
   },
   {
    "label": "Edge",
    "value": "Straight"
   },
   {
    "label": "Unit of measurement",
    "value": "Square feet, Boxes"
   },
   {
    "label": "Application",
    "value": "Homes"
   },
   {
    "label": "Application",
    "value": "Offices"
   },
   {
    "label": "Application",
    "value": "Retail floors"
   }
  ]
 },
 {
  "name": "Interior & Exterior Paint",
  "category": "Interior Materials",
  "price": 2450,
  "stock": 500,
  "description": "Water-based paint in bucket and tin sizes.",
  "image": {
   "fileName": "material-depot-paints-1.jpg",
   "url": depotAsset("images/products/paints-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "1 L",
    "4 L",
    "10 L",
    "20 L"
   ]
  },
  "moreOptions": [
   {
    "name": "Finish",
    "values": [
     "Matt",
     "Satin"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Paint"
   },
   {
    "label": "Base",
    "value": "Water-based"
   },
   {
    "label": "Shade",
    "value": "As per customer reference"
   },
   {
    "label": "Unit of measurement",
    "value": "Buckets, Litres"
   },
   {
    "label": "Application",
    "value": "Interior walls"
   },
   {
    "label": "Application",
    "value": "Ceilings"
   },
   {
    "label": "Application",
    "value": "Exterior walls"
   }
  ]
 },
 {
  "name": "Waterproof Coating",
  "category": "Interior Materials",
  "price": 3200,
  "stock": 500,
  "description": "Flexible coating for wet areas and terraces.",
  "image": {
   "fileName": "material-depot-paints-2.jpg",
   "url": depotAsset("images/products/paints-2.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "4 L",
    "10 L",
    "20 L"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "White",
     "Grey"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Paint"
   },
   {
    "label": "Application",
    "value": "Brush or roller"
   },
   {
    "label": "Base",
    "value": "Water-based"
   },
   {
    "label": "Unit of measurement",
    "value": "Buckets"
   },
   {
    "label": "Application",
    "value": "Terraces"
   },
   {
    "label": "Application",
    "value": "Bathrooms"
   },
   {
    "label": "Application",
    "value": "Parapets"
   }
  ]
 },
 {
  "name": "BWP Plywood",
  "category": "Plywood & Boards",
  "price": 3400,
  "stock": 500,
  "priceMode": "request",
  "description": "Boiling-water-proof plywood for kitchens and wet areas.",
  "image": {
   "fileName": "material-depot-plywood-timber-1.jpg",
   "url": depotAsset("images/products/plywood-timber-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "2440 × 1220 mm",
    "2135 × 915 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Thickness",
    "values": [
     "6 mm",
     "9 mm",
     "12 mm",
     "18 mm"
    ]
   },
   {
    "name": "Grade",
    "values": [
     "BWP",
     "MR"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Plywood"
   },
   {
    "label": "Core",
    "value": "Hardwood veneer"
   },
   {
    "label": "Edges",
    "value": "Square cut"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets"
   },
   {
    "label": "Application",
    "value": "Kitchen cabinets"
   },
   {
    "label": "Application",
    "value": "Wardrobes"
   },
   {
    "label": "Application",
    "value": "Furniture"
   }
  ]
 },
 {
  "name": "Veneered MDF Board",
  "category": "Plywood & Boards",
  "price": 2800,
  "stock": 500,
  "description": "Smooth MDF core with a wood veneer face.",
  "image": {
   "fileName": "material-depot-mdf-boards-1.jpg",
   "url": depotAsset("images/products/mdf-boards-1.jpg")
  },
  "option": {
   "name": "Thickness",
   "values": [
    "12 mm",
    "18 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Finish",
    "values": [
     "Oak",
     "Walnut",
     "Ash"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "MDF"
   },
   {
    "label": "Core",
    "value": "MDF"
   },
   {
    "label": "Face",
    "value": "One or both sides"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets"
   },
   {
    "label": "Application",
    "value": "Furniture"
   },
   {
    "label": "Application",
    "value": "Wall panelling"
   },
   {
    "label": "Application",
    "value": "Display units"
   }
  ]
 },
 {
  "name": "Plain MDF Board",
  "category": "Plywood & Boards",
  "price": 1350,
  "stock": 500,
  "description": "Uniform board for routing, painting and lamination.",
  "image": {
   "fileName": "material-depot-mdf-boards-2.jpg",
   "url": depotAsset("images/products/mdf-boards-2.jpg")
  },
  "option": {
   "name": "Thickness",
   "values": [
    "6 mm",
    "12 mm",
    "18 mm",
    "25 mm"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "MDF"
   },
   {
    "label": "Core",
    "value": "MDF"
   },
   {
    "label": "Face",
    "value": "Plain, both sides"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets"
   },
   {
    "label": "Application",
    "value": "Painted shutters"
   },
   {
    "label": "Application",
    "value": "Routed panels"
   },
   {
    "label": "Application",
    "value": "Partitions"
   }
  ]
 },
 {
  "name": "Shuttering Boards & Timber",
  "category": "Plywood & Boards",
  "price": 1800,
  "stock": 500,
  "priceMode": "request",
  "description": "Boards and planed timber for concrete formwork.",
  "image": {
   "fileName": "material-depot-plywood-timber-2.jpg",
   "url": depotAsset("images/products/plywood-timber-2.jpg")
  },
  "option": {
   "name": "Thickness",
   "values": [
    "12 mm",
    "18 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Finish",
    "values": [
     "Plain",
     "Film-faced"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Plywood"
   },
   {
    "label": "Use",
    "value": "Formwork"
   },
   {
    "label": "Edges",
    "value": "Square cut"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets, Cubic feet"
   },
   {
    "label": "Application",
    "value": "Slab formwork"
   },
   {
    "label": "Application",
    "value": "Beam sides"
   },
   {
    "label": "Application",
    "value": "Site hoardings"
   }
  ]
 },
 {
  "name": "Decorative Laminate Sheet",
  "category": "Laminates & Decorative Panels",
  "price": 1100,
  "stock": 500,
  "description": "Wood, solid and marble looks for furniture faces.",
  "image": {
   "fileName": "material-depot-laminates-1.jpg",
   "url": depotAsset("images/products/laminates-1.jpg")
  },
  "option": {
   "name": "Thickness",
   "values": [
    "0.8 mm",
    "1.0 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Finish",
    "values": [
     "Wood grain",
     "Solid colour",
     "Marble"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Laminate"
   },
   {
    "label": "Surface",
    "value": "Matt or gloss"
   },
   {
    "label": "Backing",
    "value": "Suits adhesive bonding"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets"
   },
   {
    "label": "Application",
    "value": "Cabinets"
   },
   {
    "label": "Application",
    "value": "Wardrobes"
   },
   {
    "label": "Application",
    "value": "Table tops"
   }
  ]
 },
 {
  "name": "Laminate Colour Set",
  "category": "Laminates & Decorative Panels",
  "price": 450,
  "stock": 500,
  "description": "Compare finishes before ordering full sheets.",
  "image": {
   "fileName": "material-depot-laminates-2.jpg",
   "url": depotAsset("images/products/laminates-2.jpg")
  },
  "option": {
   "name": "Finish",
   "values": [
    "Wood grain",
    "Solid colour",
    "Mixed"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "Laminate"
   },
   {
    "label": "Contents",
    "value": "Assorted finishes"
   },
   {
    "label": "Unit of measurement",
    "value": "Sets, Sheets"
   },
   {
    "label": "Application",
    "value": "Finish selection"
   },
   {
    "label": "Application",
    "value": "Client presentations"
   },
   {
    "label": "Application",
    "value": "Design studios"
   }
  ]
 },
 {
  "name": "Fluted Wall Panel",
  "category": "Laminates & Decorative Panels",
  "price": 180,
  "stock": 500,
  "description": "Ribbed panel that adds depth to feature walls.",
  "image": {
   "fileName": "material-depot-wall-panels-1.jpg",
   "url": depotAsset("images/products/wall-panels-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "2400 × 600 mm",
    "2800 × 600 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "Oak",
     "Walnut",
     "Navy",
     "Ash grey"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "WPC"
   },
   {
    "label": "Profile",
    "value": "Half-round flutes"
   },
   {
    "label": "Fixing",
    "value": "Adhesive or concealed screws"
   },
   {
    "label": "Unit of measurement",
    "value": "Panels, Square feet"
   },
   {
    "label": "Application",
    "value": "Feature walls"
   },
   {
    "label": "Application",
    "value": "Reception counters"
   },
   {
    "label": "Application",
    "value": "Bedrooms"
   }
  ]
 },
 {
  "name": "Decorative Panel",
  "category": "Laminates & Decorative Panels",
  "price": 1650,
  "stock": 500,
  "description": "Coordinated panel finishes for walls and counters.",
  "image": {
   "fileName": "material-depot-wall-panels-2.jpg",
   "url": depotAsset("images/products/wall-panels-2.jpg")
  },
  "option": {
   "name": "Finish",
   "values": [
    "Oak",
    "Walnut",
    "Navy"
   ]
  },
  "moreOptions": [
   {
    "name": "Thickness",
    "values": [
     "12 mm",
     "16 mm"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "WPC"
   },
   {
    "label": "Surface",
    "value": "Pre-finished"
   },
   {
    "label": "Fixing",
    "value": "Adhesive or screws"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets, Panels"
   },
   {
    "label": "Application",
    "value": "Wall cladding"
   },
   {
    "label": "Application",
    "value": "Counters"
   },
   {
    "label": "Application",
    "value": "Column wraps"
   }
  ]
 },
 {
  "name": "Cabinet Handles & Hinges",
  "category": "Hardware & Fittings",
  "price": 180,
  "stock": 500,
  "description": "Handles, knobs and hinges in four finishes.",
  "image": {
   "fileName": "material-depot-cabinet-hardware-2.jpg",
   "url": depotAsset("images/products/cabinet-hardware-2.jpg")
  },
  "option": {
   "name": "Type",
   "values": [
    "Bar handle",
    "Knob",
    "Concealed hinge"
   ]
  },
  "moreOptions": [
   {
    "name": "Finish",
    "values": [
     "Black",
     "Brass",
     "Steel",
     "Copper"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Metal"
   },
   {
    "label": "Fixing",
    "value": "Screws"
   },
   {
    "label": "Hinge cup",
    "value": "35 mm"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Sets"
   },
   {
    "label": "Application",
    "value": "Kitchens"
   },
   {
    "label": "Application",
    "value": "Wardrobes"
   },
   {
    "label": "Application",
    "value": "Furniture"
   }
  ]
 },
 {
  "name": "Hardware Fittings",
  "category": "Hardware & Fittings",
  "price": 25,
  "stock": 500,
  "description": "Assorted bolts, nuts and washers.",
  "image": {
   "fileName": "material-depot-bolts-fixings-1.jpg",
   "url": depotAsset("images/products/bolts-fixings-1.jpg")
  },
  "option": {
   "name": "Type",
   "values": [
    "Bolts",
    "Nuts",
    "Washers",
    "Assorted"
   ]
  },
  "moreOptions": [
   {
    "name": "Size",
    "values": [
     "M10",
     "M12",
     "M16"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Metal"
   },
   {
    "label": "Finish",
    "value": "Plain or zinc-plated"
   },
   {
    "label": "Thread",
    "value": "Metric"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Packs"
   },
   {
    "label": "Application",
    "value": "Brackets"
   },
   {
    "label": "Application",
    "value": "Frames"
   },
   {
    "label": "Application",
    "value": "Site assembly"
   }
  ]
 },
 {
  "name": "Hex Bolt",
  "category": "Hardware & Fittings",
  "price": 12,
  "stock": 500,
  "description": "Hexagon head bolts for structural connections.",
  "image": {
   "fileName": "material-depot-bolts-fixings-2.jpg",
   "url": depotAsset("images/products/bolts-fixings-2.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "M10",
    "M12",
    "M16"
   ]
  },
  "moreOptions": [
   {
    "name": "Grade",
    "values": [
     "4.6",
     "8.8"
    ]
   },
   {
    "name": "Finish",
    "values": [
     "Plain",
     "Zinc-plated"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Metal"
   },
   {
    "label": "Head",
    "value": "Hexagon"
   },
   {
    "label": "Thread",
    "value": "Metric"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Kilograms"
   },
   {
    "label": "Application",
    "value": "Steelwork"
   },
   {
    "label": "Application",
    "value": "Base plates"
   },
   {
    "label": "Application",
    "value": "Heavy brackets"
   }
  ]
 },
 {
  "name": "Cover Blocks & Spacers",
  "category": "Construction Accessories",
  "price": 6,
  "stock": 500,
  "description": "Keep reinforcement at the correct cover.",
  "image": {
   "fileName": "material-depot-spacers-binding-wire-1.jpg",
   "url": depotAsset("images/products/spacers-binding-wire-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "20 mm",
    "25 mm",
    "40 mm",
    "50 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Type",
    "values": [
     "Concrete block",
     "PVC wheel spacer"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Concrete"
   },
   {
    "label": "Use",
    "value": "Reinforcement cover"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Bags"
   },
   {
    "label": "Application",
    "value": "Slabs"
   },
   {
    "label": "Application",
    "value": "Beams"
   },
   {
    "label": "Application",
    "value": "Columns"
   }
  ]
 },
 {
  "name": "Binding Wire",
  "category": "Construction Accessories",
  "price": 95,
  "stock": 500,
  "description": "Soft wire for tying reinforcement.",
  "image": {
   "fileName": "material-depot-spacers-binding-wire-2.jpg",
   "url": depotAsset("images/products/spacers-binding-wire-2.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "18 gauge",
    "20 gauge"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "Metal"
   },
   {
    "label": "Finish",
    "value": "Black annealed"
   },
   {
    "label": "Supply",
    "value": "Coils"
   },
   {
    "label": "Unit of measurement",
    "value": "Kilograms, Coils"
   },
   {
    "label": "Application",
    "value": "Reinforcement tying"
   },
   {
    "label": "Application",
    "value": "Site bundling"
   }
  ]
 },
 {
  "name": "Welded Wire Mesh",
  "category": "Construction Accessories",
  "price": 1600,
  "stock": 500,
  "priceMode": "request",
  "description": "Flat mesh sheets for slabs and screeds.",
  "image": {
   "fileName": "material-depot-wire-mesh-1.jpg",
   "url": depotAsset("images/products/wire-mesh-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "100 × 100 mm",
    "150 × 150 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Thickness",
    "values": [
     "4 mm",
     "6 mm",
     "8 mm"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Metal"
   },
   {
    "label": "Form",
    "value": "Flat sheets"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets, Square feet"
   },
   {
    "label": "Application",
    "value": "Ground slabs"
   },
   {
    "label": "Application",
    "value": "Screeds"
   },
   {
    "label": "Application",
    "value": "Precast"
   }
  ]
 },
 {
  "name": "Wood Adhesive",
  "category": "Adhesives & Sealants",
  "price": 420,
  "stock": 500,
  "description": "White adhesive for plywood, laminate and joinery.",
  "image": {
   "fileName": "material-depot-sealants-adhesives-2.jpg",
   "url": depotAsset("images/products/sealants-adhesives-2.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "1 kg",
    "5 kg",
    "10 kg",
    "20 kg"
   ]
  },
  "moreOptions": [
   {
    "name": "Variant",
    "values": [
     "Standard",
     "Water-resistant"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Adhesive"
   },
   {
    "label": "Form",
    "value": "Ready to use"
   },
   {
    "label": "Application",
    "value": "Brush or spreader"
   },
   {
    "label": "Unit of measurement",
    "value": "Packs, Buckets"
   },
   {
    "label": "Application",
    "value": "Laminate bonding"
   },
   {
    "label": "Application",
    "value": "Furniture"
   },
   {
    "label": "Application",
    "value": "Joinery"
   }
  ]
 },
 {
  "name": "Silicone & Acrylic Sealant",
  "category": "Adhesives & Sealants",
  "price": 260,
  "stock": 500,
  "description": "Cartridge sealants for joints and gaps.",
  "image": {
   "fileName": "material-depot-sealants-adhesives-1.jpg",
   "url": depotAsset("images/products/sealants-adhesives-1.jpg")
  },
  "option": {
   "name": "Type",
   "values": [
    "Silicone",
    "Acrylic"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "Clear",
     "White",
     "Black"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Sealant"
   },
   {
    "label": "Pack",
    "value": "280 ml cartridge"
   },
   {
    "label": "Application",
    "value": "Sealant gun"
   },
   {
    "label": "Unit of measurement",
    "value": "Cartridges, Cartons"
   },
   {
    "label": "Application",
    "value": "Bathrooms"
   },
   {
    "label": "Application",
    "value": "Glazing"
   },
   {
    "label": "Application",
    "value": "Skirting gaps"
   }
  ]
 },
 {
  "name": "Bonding Agent & Admixture",
  "category": "Adhesives & Sealants",
  "price": 550,
  "stock": 500,
  "description": "Liquid additives for concrete and repairs.",
  "image": {
   "fileName": "material-depot-construction-chemicals-2.jpg",
   "url": depotAsset("images/products/construction-chemicals-2.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "5 L",
    "20 L"
   ]
  },
  "moreOptions": [
   {
    "name": "Type",
    "values": [
     "Bonding agent",
     "Admixture"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Chemical"
   },
   {
    "label": "Form",
    "value": "Liquid"
   },
   {
    "label": "Dosage",
    "value": "As per supplier data sheet"
   },
   {
    "label": "Unit of measurement",
    "value": "Cans"
   },
   {
    "label": "Application",
    "value": "Concrete repair"
   },
   {
    "label": "Application",
    "value": "Screeds"
   },
   {
    "label": "Application",
    "value": "Plaster"
   }
  ]
 },
 {
  "name": "Gypsum Board",
  "category": "Ceiling & Partition Materials",
  "price": 480,
  "stock": 500,
  "description": "Boards for false ceilings and dry partitions.",
  "image": {
   "fileName": "material-depot-gypsum-channels-1.jpg",
   "url": depotAsset("images/products/gypsum-channels-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "1829 × 1220 mm",
    "2440 × 1220 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Thickness",
    "values": [
     "9.5 mm",
     "12.5 mm"
    ]
   },
   {
    "name": "Type",
    "values": [
     "Standard",
     "Moisture-resistant"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Gypsum"
   },
   {
    "label": "Edge",
    "value": "Tapered or square"
   },
   {
    "label": "Core",
    "value": "Gypsum"
   },
   {
    "label": "Unit of measurement",
    "value": "Sheets"
   },
   {
    "label": "Application",
    "value": "False ceilings"
   },
   {
    "label": "Application",
    "value": "Dry partitions"
   },
   {
    "label": "Application",
    "value": "Wall lining"
   }
  ]
 },
 {
  "name": "Ceiling & Partition Channel",
  "category": "Ceiling & Partition Materials",
  "price": 140,
  "stock": 500,
  "description": "Galvanised sections for ceiling and wall frames.",
  "image": {
   "fileName": "material-depot-gypsum-channels-2.jpg",
   "url": depotAsset("images/products/gypsum-channels-2.jpg")
  },
  "option": {
   "name": "Type",
   "values": [
    "Ceiling section",
    "Stud",
    "Floor track"
   ]
  },
  "moreOptions": [
   {
    "name": "Thickness",
    "values": [
     "0.5 mm",
     "0.55 mm"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Metal"
   },
   {
    "label": "Material",
    "value": "Galvanised steel"
   },
   {
    "label": "Supply",
    "value": "Straight lengths"
   },
   {
    "label": "Unit of measurement",
    "value": "Lengths, Bundles"
   },
   {
    "label": "Application",
    "value": "Ceiling grids"
   },
   {
    "label": "Application",
    "value": "Partition frames"
   }
  ]
 },
 {
  "name": "Modular Switches & Sockets",
  "category": "Electrical Accessories",
  "price": 85,
  "stock": 500,
  "description": "Modular plates in white and graphite.",
  "image": {
   "fileName": "material-depot-switches-sockets-2.jpg",
   "url": depotAsset("images/products/switches-sockets-2.jpg")
  },
  "option": {
   "name": "Modules",
   "values": [
    "1",
    "2",
    "4",
    "6"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "White",
     "Graphite"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Polycarbonate"
   },
   {
    "label": "Mounting",
    "value": "Flush"
   },
   {
    "label": "Rating",
    "value": "To be confirmed by supplier"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Sets"
   },
   {
    "label": "Application",
    "value": "Homes"
   },
   {
    "label": "Application",
    "value": "Offices"
   },
   {
    "label": "Application",
    "value": "Hotels"
   }
  ]
 },
 {
  "name": "Copper Building Wire",
  "category": "Electrical Accessories",
  "price": 1950,
  "stock": 500,
  "description": "Insulated copper wire in five colours.",
  "image": {
   "fileName": "material-depot-copper-wire-1.jpg",
   "url": depotAsset("images/products/copper-wire-1.jpg")
  },
  "option": {
   "name": "Size",
   "values": [
    "1.0 sq mm",
    "1.5 sq mm",
    "2.5 sq mm",
    "4.0 sq mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Colour",
    "values": [
     "Red",
     "Yellow",
     "Blue",
     "Green",
     "Black"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Copper"
   },
   {
    "label": "Conductor",
    "value": "Copper"
   },
   {
    "label": "Insulation",
    "value": "PVC"
   },
   {
    "label": "Unit of measurement",
    "value": "Coils"
   },
   {
    "label": "Application",
    "value": "Lighting circuits"
   },
   {
    "label": "Application",
    "value": "Sockets"
   },
   {
    "label": "Application",
    "value": "Appliances"
   }
  ]
 },
 {
  "name": "Cement",
  "category": "Other Building Materials",
  "price": 420,
  "stock": 500,
  "priceMode": "request",
  "description": "Bagged cement for concrete, masonry and plaster.",
  "image": {
   "fileName": "material-depot-cement-bags-1.jpg",
   "url": depotAsset("images/products/cement-bags-1.jpg")
  },
  "option": {
   "name": "Grade",
   "values": [
    "PPC",
    "OPC 43",
    "OPC 53"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "Cement"
   },
   {
    "label": "Pack",
    "value": "50 kg bag"
   },
   {
    "label": "Unit of measurement",
    "value": "Bags, Tonnes"
   },
   {
    "label": "Application",
    "value": "Concrete"
   },
   {
    "label": "Application",
    "value": "Masonry"
   },
   {
    "label": "Application",
    "value": "Plaster"
   }
  ]
 },
 {
  "name": "TMT Steel Bar",
  "category": "Other Building Materials",
  "price": 68,
  "stock": 500,
  "priceMode": "request",
  "description": "Ribbed reinforcement bars by diameter and grade.",
  "image": {
   "fileName": "material-depot-tmt-steel-bars-2.jpg",
   "url": depotAsset("images/products/tmt-steel-bars-2.jpg")
  },
  "option": {
   "name": "Diameter",
   "values": [
    "8 mm",
    "10 mm",
    "12 mm",
    "16 mm",
    "20 mm"
   ]
  },
  "moreOptions": [
   {
    "name": "Grade",
    "values": [
     "Fe 500",
     "Fe 550"
    ]
   }
  ],
  "details": [
   {
    "label": "Material",
    "value": "Steel"
   },
   {
    "label": "Surface",
    "value": "Ribbed"
   },
   {
    "label": "Supply",
    "value": "Bundles"
   },
   {
    "label": "Unit of measurement",
    "value": "Kilograms, Tonnes"
   },
   {
    "label": "Application",
    "value": "Columns"
   },
   {
    "label": "Application",
    "value": "Beams"
   },
   {
    "label": "Application",
    "value": "Slabs"
   }
  ]
 },
 {
  "name": "Clay Brick",
  "category": "Other Building Materials",
  "price": 9,
  "stock": 500,
  "priceMode": "request",
  "description": "Fired clay bricks for load-bearing walls.",
  "image": {
   "fileName": "material-depot-clay-bricks-1.jpg",
   "url": depotAsset("images/products/clay-bricks-1.jpg")
  },
  "option": {
   "name": "Finish",
   "values": [
    "Wire-cut",
    "Table-moulded"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "Clay"
   },
   {
    "label": "Edges",
    "value": "Square"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Loads"
   },
   {
    "label": "Application",
    "value": "Walls"
   },
   {
    "label": "Application",
    "value": "Boundary walls"
   }
  ]
 },
 {
  "name": "AAC Block",
  "category": "Other Building Materials",
  "price": 65,
  "stock": 500,
  "priceMode": "request",
  "description": "Lightweight blocks for quick partition walls.",
  "image": {
   "fileName": "material-depot-aac-blocks-1.jpg",
   "url": depotAsset("images/products/aac-blocks-1.jpg")
  },
  "option": {
   "name": "Thickness",
   "values": [
    "100 mm",
    "150 mm",
    "200 mm"
   ]
  },
  "details": [
   {
    "label": "Material",
    "value": "Concrete"
   },
   {
    "label": "Type",
    "value": "Autoclaved aerated concrete"
   },
   {
    "label": "Unit of measurement",
    "value": "Pieces, Cubic metres"
   },
   {
    "label": "Application",
    "value": "Partition walls"
   },
   {
    "label": "Application",
    "value": "External walls"
   }
  ]
 }
],
};
