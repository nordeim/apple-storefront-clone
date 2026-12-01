/**
 * The chapternav chip icon inventory (F-24, live census 2026-12-02).
 *
 * The reference ships an icon on EVERY chapternav chip across all six
 * surfaces (mac/ipad/iphone/watch/home marketing pages + the store
 * accessories page): a product silhouette above the 14px/600 label — the
 * ChapterNav family's column chips. The icon's intrinsic box drives the
 * chip's width together with the label (the reference's own chips: mac
 * label-driven, watch icon-driven at 86, iphone narrow-tall at 37).
 *
 * The clone's icons are original two-tone SVG silhouettes (the standing
 * no-Apple-assets deviation, D1) — the inventory below records each
 * glyph's intrinsic size, aspect-matched to the reference's measured
 * icon boxes (widths measured on the reference's rendered ResponsivePicture
 * elements at 1440; heights 64 everywhere except the iphone family's 66).
 *
 * The glyphs are straight-command paths and axis-aligned rects/circles/
 * ellipses only (no curves, no strokes, no transforms) — the geometry
 * bounds spec samples every anchor exactly.
 */

export type ChapterIconId =
  | "macbook"
  | "imac"
  | "mac-mini"
  | "mac-studio"
  | "studio-display"
  | "compare"
  | "accessories"
  | "shop-bag"
  | "golden-gate"
  | "ipad"
  | "ipad-mini"
  | "apple-pencil"
  | "keyboard"
  | "os"
  | "iphone"
  | "iphone-duo"
  | "watch"
  | "straps"
  | "fitness"
  | "homeview"
  | "tv"
  | "homepod-mini"
  | "homepod"
  | "home-app"
  | "vision"
  | "airpods"
  | "airtag"
  | "beats";

/** Each glyph's intrinsic box (w × h, CSS px) — the measured icon aspects. */
export const CHAPTER_ICON_SIZES: Record<ChapterIconId, { w: number; h: number }> = {
  macbook: { w: 69, h: 64 },
  imac: { w: 73, h: 64 },
  "mac-mini": { w: 61, h: 64 },
  "mac-studio": { w: 77, h: 64 },
  "studio-display": { w: 79, h: 64 },
  compare: { w: 84, h: 64 },
  accessories: { w: 83, h: 64 },
  "shop-bag": { w: 92, h: 64 },
  "golden-gate": { w: 85, h: 64 },
  ipad: { w: 56, h: 64 },
  "ipad-mini": { w: 62, h: 64 },
  "apple-pencil": { w: 83, h: 64 },
  keyboard: { w: 72, h: 64 },
  os: { w: 69, h: 64 },
  iphone: { w: 37, h: 66 },
  "iphone-duo": { w: 76, h: 66 },
  watch: { w: 86, h: 64 },
  straps: { w: 62, h: 64 },
  fitness: { w: 101, h: 64 },
  homeview: { w: 51, h: 64 },
  tv: { w: 51, h: 64 },
  "homepod-mini": { w: 35, h: 64 },
  homepod: { w: 51, h: 64 },
  "home-app": { w: 65, h: 64 },
  vision: { w: 99, h: 64 },
  airpods: { w: 88, h: 64 },
  airtag: { w: 99, h: 64 },
  beats: { w: 99, h: 64 },
};
