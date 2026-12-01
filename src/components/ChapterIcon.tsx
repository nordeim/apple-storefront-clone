import { memo, type ReactNode } from "react";
import { CHAPTER_ICON_SIZES, type ChapterIconId } from "@/lib/chapter-icons";

/**
 * The chapternav chip icon set (F-24, live census 2026-12-02): the
 * reference ships an icon on EVERY chapternav chip across all six surfaces —
 * a product silhouette above the 14px/600 label. These are the clone's own
 * original two-tone silhouettes (the standing no-Apple-assets deviation,
 * D1): ink #1d1d1f bodies with muted #86868b details, straight-command
 * paths and axis-aligned rects/circles/ellipses only (no curves, no
 * strokes, no transforms — the exact-sampling grammar the component spec
 * pins). Each glyph renders at its inventory-measured intrinsic size so the
 * chip widths track the reference's own icon/label balance.
 */

const INK = "#1d1d1f";
const MUTED = "#86868b";

const ART: Record<ChapterIconId, ReactNode> = {
  /* laptops — the wide family (lid + base) */
  macbook: (
    <>
      <rect x="8" y="4" width="53" height="36" rx="3" fill={INK} />
      <rect x="13" y="9" width="43" height="26" rx="1" fill={MUTED} />
      <rect x="0" y="44" width="69" height="6" rx="3" fill={INK} />
    </>
  ),
  /* desktops */
  imac: (
    <>
      <rect x="4" y="2" width="65" height="42" rx="4" fill={INK} />
      <rect x="9" y="7" width="55" height="32" rx="1" fill={MUTED} />
      <rect x="33" y="44" width="7" height="10" fill={INK} />
      <rect x="18" y="54" width="37" height="6" rx="3" fill={INK} />
    </>
  ),
  "mac-mini": (
    <>
      <rect x="4" y="14" width="53" height="36" rx="5" fill={INK} />
      <rect x="13" y="40" width="22" height="3" rx="1.5" fill={MUTED} />
      <circle cx="46" cy="41.5" r="2" fill={MUTED} />
    </>
  ),
  "mac-studio": (
    <>
      <rect x="8" y="8" width="61" height="48" rx="7" fill={INK} />
      <rect x="16" y="44" width="32" height="3" rx="1.5" fill={MUTED} />
      <circle cx="60" cy="45.5" r="2" fill={MUTED} />
    </>
  ),
  "studio-display": (
    <>
      <rect x="6" y="2" width="67" height="46" rx="4" fill={INK} />
      <rect x="11" y="7" width="57" height="36" rx="1" fill={MUTED} />
      <rect x="34" y="48" width="11" height="7" fill={INK} />
      <rect x="22" y="55" width="35" height="5" rx="2.5" fill={INK} />
    </>
  ),
  /* service glyphs */
  compare: (
    <>
      <rect x="2" y="8" width="46" height="38" rx="4" fill={MUTED} />
      <rect x="34" y="16" width="48" height="44" rx="4" fill={INK} />
      <rect x="40" y="22" width="36" height="28" rx="1" fill={MUTED} />
    </>
  ),
  accessories: (
    <>
      <rect x="4" y="22" width="34" height="28" rx="6" fill={INK} />
      <rect x="11" y="30" width="20" height="3" rx="1.5" fill={MUTED} />
      <circle cx="60" cy="36" r="14" fill={INK} />
      <circle cx="60" cy="36" r="6" fill={MUTED} />
    </>
  ),
  "shop-bag": (
    <>
      <rect x="32" y="8" width="7" height="18" rx="3.5" fill={MUTED} />
      <rect x="53" y="8" width="7" height="18" rx="3.5" fill={MUTED} />
      <rect x="14" y="22" width="64" height="38" rx="5" fill={INK} />
      <rect x="24" y="32" width="44" height="3" rx="1.5" fill={MUTED} />
    </>
  ),
  "golden-gate": (
    <>
      <path d="M0,40 L13,14 L17,14 L5,40 Z" fill={INK} />
      <path d="M68,14 L85,40 L80,40 L64,14 Z" fill={INK} />
      <rect x="13" y="12" width="7" height="28" fill={INK} />
      <rect x="65" y="12" width="7" height="28" fill={INK} />
      <rect x="0" y="40" width="85" height="5" rx="2" fill={INK} />
    </>
  ),
  /* tablets */
  ipad: (
    <>
      <rect x="5" y="2" width="46" height="60" rx="6" fill={INK} />
      <rect x="10" y="7" width="36" height="50" rx="2" fill={MUTED} />
    </>
  ),
  "ipad-mini": (
    <>
      <rect x="8" y="6" width="46" height="52" rx="6" fill={INK} />
      <rect x="13" y="11" width="36" height="42" rx="2" fill={MUTED} />
    </>
  ),
  "apple-pencil": (
    <>
      <path d="M16,50 L58,8 L68,18 L26,60 Z" fill={INK} />
      <path d="M26,60 L16,50 L6,58 Z" fill={INK} />
      <path d="M56,10 L58,8 L62,12 L60,14 Z" fill={MUTED} />
    </>
  ),
  keyboard: (
    <>
      <rect x="2" y="20" width="68" height="26" rx="4" fill={INK} />
      <rect x="8" y="26" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="16" y="26" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="24" y="26" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="32" y="26" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="40" y="26" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="48" y="26" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="56" y="26" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="8" y="34" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="16" y="34" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="24" y="34" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="32" y="34" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="40" y="34" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="48" y="34" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="56" y="34" width="5" height="5" rx="1.2" fill={MUTED} />
      <rect x="24" y="40" width="24" height="3" rx="1.5" fill={MUTED} />
    </>
  ),
  os: (
    <>
      <rect x="6" y="4" width="52" height="52" rx="13" fill={INK} />
      <rect x="14" y="12" width="36" height="26" rx="3" fill={MUTED} />
      <rect x="14" y="42" width="36" height="4" rx="2" fill={MUTED} />
    </>
  ),
  /* phones — the narrow-tall family (h 66) */
  iphone: (
    <>
      <rect x="4" y="2" width="29" height="62" rx="6" fill={INK} />
      <rect x="8" y="8" width="21" height="44" rx="2" fill={MUTED} />
      <circle cx="18.5" cy="58" r="2.5" fill={MUTED} />
    </>
  ),
  "iphone-duo": (
    <>
      <rect x="8" y="4" width="28" height="58" rx="5" fill={MUTED} />
      <rect x="40" y="4" width="28" height="58" rx="5" fill={INK} />
      <rect x="44" y="10" width="20" height="46" rx="2" fill={MUTED} />
    </>
  ),
  /* watch + straps */
  watch: (
    <>
      <rect x="30" y="0" width="26" height="12" rx="3" fill={MUTED} />
      <rect x="30" y="52" width="26" height="12" rx="3" fill={MUTED} />
      <rect x="16" y="8" width="54" height="48" rx="14" fill={INK} />
      <rect x="22" y="14" width="42" height="36" rx="9" fill={MUTED} />
    </>
  ),
  straps: (
    <>
      <rect x="6" y="0" width="12" height="64" rx="6" fill={INK} />
      <rect x="44" y="0" width="12" height="64" rx="6" fill={INK} />
      <rect x="17" y="25" width="28" height="14" rx="5" fill={MUTED} />
    </>
  ),
  fitness: (
    <>
      <circle cx="50.5" cy="32" r="28" fill={INK} />
      <circle cx="50.5" cy="32" r="19" fill={MUTED} />
      <circle cx="50.5" cy="32" r="10" fill={INK} />
    </>
  ),
  /* home */
  homeview: (
    <>
      <rect x="6" y="4" width="39" height="56" rx="5" fill={INK} />
      <rect x="11" y="9" width="29" height="46" rx="2" fill={MUTED} />
    </>
  ),
  tv: (
    <>
      <rect x="3" y="4" width="45" height="36" rx="3" fill={INK} />
      <rect x="8" y="9" width="35" height="26" rx="1" fill={MUTED} />
      <rect x="22" y="40" width="7" height="8" fill={INK} />
      <rect x="12" y="48" width="27" height="5" rx="2.5" fill={INK} />
    </>
  ),
  "homepod-mini": (
    <>
      <circle cx="17.5" cy="26" r="16" fill={INK} />
      <ellipse cx="17.5" cy="14" rx="9" ry="3" fill={MUTED} />
      <ellipse cx="17.5" cy="58" rx="14" ry="4" fill={MUTED} />
    </>
  ),
  homepod: (
    <>
      <rect x="8" y="4" width="35" height="52" rx="17" fill={INK} />
      <ellipse cx="25.5" cy="60" rx="20" ry="3" fill={MUTED} />
    </>
  ),
  "home-app": (
    <>
      <path d="M32,4 L61,30 L54,30 L54,58 L10,58 L10,30 L3,30 Z" fill={INK} />
      <rect x="25" y="36" width="14" height="22" rx="2" fill={MUTED} />
    </>
  ),
  /* wearables + audio */
  vision: (
    <>
      <rect x="43" y="6" width="13" height="12" rx="4" fill={MUTED} />
      <rect x="0" y="24" width="10" height="12" rx="4" fill={MUTED} />
      <rect x="89" y="24" width="10" height="12" rx="4" fill={MUTED} />
      <rect x="6" y="18" width="87" height="26" rx="13" fill={INK} />
      <rect x="14" y="24" width="71" height="14" rx="7" fill={MUTED} />
    </>
  ),
  airpods: (
    <>
      <circle cx="22" cy="14" r="10" fill={INK} />
      <rect x="18" y="16" width="8" height="32" rx="4" fill={INK} />
      <circle cx="60" cy="14" r="10" fill={INK} />
      <rect x="56" y="16" width="8" height="32" rx="4" fill={INK} />
    </>
  ),
  airtag: (
    <>
      <circle cx="49.5" cy="32" r="24" fill={INK} />
      <circle cx="49.5" cy="32" r="16" fill={MUTED} />
      <circle cx="49.5" cy="32" r="7" fill={INK} />
    </>
  ),
  beats: (
    <>
      <path d="M22,32 L28,10 L71,10 L77,32 L69,32 L65,18 L34,18 L30,32 Z" fill={INK} />
      <rect x="12" y="30" width="20" height="24" rx="9" fill={INK} />
      <rect x="67" y="30" width="20" height="24" rx="9" fill={INK} />
      <rect x="16" y="34" width="12" height="16" rx="6" fill={MUTED} />
      <rect x="71" y="34" width="12" height="16" rx="6" fill={MUTED} />
    </>
  ),
};

export const ChapterIcon = memo(function ChapterIcon({ id }: { id: ChapterIconId }) {
  const { w, h } = CHAPTER_ICON_SIZES[id];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      {ART[id]}
    </svg>
  );
});
