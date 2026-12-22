/** How an offer looks: chosen by the owner per offer, stored as JSON on it and turned into classes and CSS variables. */
import Joi from "joi";
import { inkFor } from "../festivals/live-site-festival.js";

const LOOKS = ["solid", "gradient", "light", "ticket", "dark", "outline", "glass", "pattern"] as const;
/** White-ish faces: dark text, button in the main colour. */
const LIGHT_LOOKS: readonly string[] = ["light", "outline", "glass"];
const ANIMATIONS = ["slide", "fade", "zoom", "bounce", "none"] as const;
const BUTTON_EFFECTS = ["none", "pulse", "shine"] as const;
const POSITIONS = ["bottom", "top", "corner"] as const;
const SHAPES = ["square", "rounded", "round"] as const;
const SIZES = ["small", "medium", "large"] as const;
const IMAGE_PLACES = ["top", "side", "cover"] as const;

export type OfferDesign = {
  look: (typeof LOOKS)[number];
  /** Banners only. */
  position: (typeof POSITIONS)[number];
  shape: (typeof SHAPES)[number];
  size: (typeof SIZES)[number];
  /** Popups only. */
  imagePlace: (typeof IMAGE_PLACES)[number];
  /** Null = the website's own colour, or a readable one next to it. */
  color: string | null;
  textColor: string | null;
  buttonColor: string | null;
  /** How it comes on screen. */
  animation: (typeof ANIMATIONS)[number];
  /** A gentle loop on the button to draw the eye. */
  buttonEffect: (typeof BUTTON_EFFECTS)[number];
  /** "Ends in 2d 04:12:09" */
  countdown: boolean;
};

const HEX = /^#[0-9a-f]{6}$/i;
const color = Joi.string().pattern(HEX).allow(null).default(null).messages({ "string.pattern.base": "Pick a colour" });

export const offerDesignSchema = Joi.object({
  look: Joi.string().valid(...LOOKS).required(),
  position: Joi.string().valid(...POSITIONS).default("bottom"),
  shape: Joi.string().valid(...SHAPES).default("rounded"),
  size: Joi.string().valid(...SIZES).default("medium"),
  imagePlace: Joi.string().valid(...IMAGE_PLACES).default("top"),
  color,
  textColor: color,
  buttonColor: color,
  animation: Joi.string().valid(...ANIMATIONS).default("slide"),
  buttonEffect: Joi.string().valid(...BUTTON_EFFECTS).default("none"),
  countdown: Joi.boolean().default(false),
});

/** Stored design; offers made before designs existed keep their look: a solid banner or a white popup. */
export function readOfferDesign(value: unknown, display: string): OfferDesign {
  const { value: design, error } = offerDesignSchema.validate(value ?? undefined, { stripUnknown: true });
  if (design && !error) return design as OfferDesign;
  return { look: display === "popup" ? "light" : "solid", position: "bottom", shape: "rounded", size: "medium", imagePlace: "top", color: null, textColor: null, buttonColor: null, animation: "slide", buttonEffect: "none", countdown: false };
}

/** `class` and `style` values; every colour is a checked #rrggbb. */
export function designAttrs(design: OfferDesign): { className: string; style: string } {
  const vars: Record<string, string> = {};
  if (design.color) {
    vars["--wbo-c"] = design.color;
    vars["--wbo-on"] = inkFor(design.color);
    // A white button would disappear on a light colour.
    if (design.look !== "dark" && !LIGHT_LOOKS.includes(design.look) && vars["--wbo-on"] !== "#ffffff") Object.assign(vars, { "--wbo-b": "#111827", "--wbo-bt": "#ffffff" });
  }
  if (design.textColor) vars["--wbo-t"] = design.textColor;
  if (design.buttonColor) Object.assign(vars, { "--wbo-b": design.buttonColor, "--wbo-bt": inkFor(design.buttonColor) });
  return {
    className: `wbo-${design.look} wbo-${design.shape} wbo-s-${design.size} wbo-a-${design.animation} wbo-be-${design.buttonEffect}`,
    style: Object.entries(vars).map(([name, value]) => `${name}:${value}`).join(";"),
  };
}
