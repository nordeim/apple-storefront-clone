/**
 * The valueprops card art inventory (F-26, live census 2026-12-02): the
 * reference's valueprops cards ship a photo per card (bottom-anchored, full
 * card width, measured heights 284–369 at desktop). The clone ships original
 * SVG scene art instead (the standing no-Apple-assets deviation, D1) — one
 * scene archetype per card topic, parameterized by the per-card art height
 * the model carries. All scenes share one intrinsic viewBox (372×296 — the
 * family's base aspect); the art region slices to fill (xMidYMax), anchored
 * bottom like the reference's bottom-anchored imagery.
 *
 * The glyph grammar matches the ChapterIcon set: axis-aligned rects and
 * rounded rects, circles and ellipses, and straight-command paths only —
 * no curves, no strokes, no transforms — so the component spec's exact
 * sampling holds.
 */

export type ValuePropArtId =
  | "financing"
  | "trade-in"
  | "education"
  | "setup"
  | "customise"
  | "delivery"
  | "guided"
  | "store-app"
  | "engraving";

/** The shared intrinsic scene size (the 372×296 base aspect — the family's
 * desktop card width and the shortest measured art height). */
export const VALUE_PROP_ART_SIZE = { w: 372, h: 296 } as const;

export const VALUE_PROP_ART_IDS: readonly ValuePropArtId[] = [
  "financing",
  "trade-in",
  "education",
  "setup",
  "customise",
  "delivery",
  "guided",
  "store-app",
  "engraving",
];
