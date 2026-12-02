import { memo, type ReactNode } from "react";
import { VALUE_PROP_ART_SIZE, type ValuePropArtId } from "@/lib/valueprop-art";

/**
 * The valueprops card art set (F-26, live census 2026-12-02): the reference
 * ships a lifestyle photo per "Why Apple is the best place to..." card
 * (bottom-anchored, full card width). These are the clone's own original
 * scene compositions (the standing no-Apple-assets deviation, D1): light
 * tinted panels with ink #1d1d1f subjects and muted #86868b details — the
 * same two-tone grammar as the ChapterIcon set, extended with a soft
 * per-scene panel tint. Straight-command paths and axis-aligned
 * rects/circles/ellipses only (the exact-sampling grammar the component
 * spec pins); every scene anchors its weight to the bottom edge (the art
 * region slices xMidYMax, so the composition survives the per-card height
 * variance).
 */

const INK = "#1d1d1f";
const MUTED = "#86868b";
const PAPER = "#ececf1";
const BLUE = "#dfe7f2";
const WARM = "#f1e9e0";
const GREEN = "#e1ece4";

const SCENES: Record<ValuePropArtId, ReactNode> = {
  /* a payment card above an instalment tick row */
  financing: (
    <>
      <rect x="0" y="0" width="372" height="296" fill={PAPER} />
      <rect x="76" y="52" width="220" height="120" rx="12" fill={INK} />
      <rect x="76" y="90" width="220" height="16" fill={MUTED} />
      <rect x="96" y="126" width="46" height="12" rx="6" fill={MUTED} />
      <rect x="76" y="172" width="220" height="10" rx="5" fill="#fff" />
      <circle cx="112" cy="236" r="14" fill={INK} />
      <rect x="106" y="230" width="12" height="3" rx="1.5" fill="#fff" />
      <rect x="110" y="226" width="3" height="12" rx="1.5" fill="#fff" />
      <rect x="142" y="222" width="154" height="8" rx="4" fill={MUTED} />
      <rect x="142" y="242" width="116" height="8" rx="4" fill={BLUE} />
    </>
  ),
  /* two devices trading places through an arrow */
  "trade-in": (
    <>
      <rect x="0" y="0" width="372" height="296" fill={BLUE} />
      <rect x="52" y="70" width="88" height="150" rx="12" fill={INK} />
      <rect x="60" y="82" width="72" height="126" rx="2" fill={MUTED} />
      <rect x="232" y="70" width="88" height="150" rx="12" fill={MUTED} />
      <rect x="240" y="82" width="72" height="126" rx="2" fill={INK} />
      <path d="M150,138 L216,138 L216,126 L240,145 L216,164 L216,152 L150,152 Z" fill={INK} />
      <rect x="66" y="236" width="240" height="12" rx="6" fill={PAPER} />
    </>
  ),
  /* a book + a graduation cap on a study desk */
  education: (
    <>
      <rect x="0" y="0" width="372" height="296" fill={GREEN} />
      <rect x="86" y="150" width="200" height="18" rx="3" fill={MUTED} />
      <rect x="96" y="168" width="180" height="14" rx="3" fill="#fff" />
      <path d="M186,64 L292,104 L186,144 L80,104 Z" fill={INK} />
      <path d="M120,118 L120,148 L186,172 L252,148 L252,118 L186,142 Z" fill={MUTED} />
      <circle cx="292" cy="140" r="5" fill={INK} />
      <rect x="289" y="140" width="6" height="52" rx="3" fill={INK} />
    </>
  ),
  /* a device met by a specialist speech bubble */
  setup: (
    <>
      <rect x="0" y="0" width="372" height="296" fill={PAPER} />
      <rect x="66" y="86" width="160" height="104" rx="8" fill={INK} />
      <rect x="78" y="98" width="136" height="80" rx="2" fill={MUTED} />
      <rect x="120" y="190" width="52" height="10" rx="5" fill={INK} />
      <rect x="92" y="18" width="212" height="86" rx="16" fill="#fff" />
      <path d="M240,104 L240,130 L266,104 Z" fill="#fff" />
      <circle cx="130" cy="61" r="14" fill={MUTED} />
      <rect x="156" y="47" width="120" height="8" rx="4" fill={BLUE} />
      <rect x="156" y="66" width="96" height="8" rx="4" fill={PAPER} />
    </>
  ),
  /* chip + memory + storage choices as toggles and sliders */
  customise: (
    <>
      <rect x="0" y="0" width="372" height="296" fill={WARM} />
      <rect x="56" y="46" width="76" height="76" rx="12" fill={INK} />
      <rect x="72" y="62" width="44" height="44" rx="6" fill={MUTED} />
      <rect x="156" y="46" width="76" height="76" rx="12" fill="#fff" />
      <rect x="172" y="62" width="44" height="44" rx="6" fill={BLUE} />
      <rect x="256" y="46" width="76" height="76" rx="12" fill="#fff" />
      <rect x="272" y="62" width="44" height="44" rx="6" fill={PAPER} />
      <rect x="62" y="168" width="248" height="8" rx="4" fill={MUTED} />
      <circle cx="130" cy="172" r="16" fill={INK} />
      <rect x="62" y="214" width="248" height="8" rx="4" fill={MUTED} />
      <circle cx="242" cy="218" r="16" fill={INK} />
      <rect x="62" y="258" width="248" height="8" rx="4" fill={MUTED} />
      <circle cx="180" cy="262" r="16" fill={INK} />
    </>
  ),
  /* a delivery box with a route pin */
  delivery: (
    <>
      <rect x="0" y="0" width="372" height="296" fill={BLUE} />
      <rect x="92" y="120" width="188" height="122" rx="6" fill={INK} />
      <rect x="92" y="120" width="188" height="26" rx="6" fill={MUTED} />
      <rect x="168" y="146" width="36" height="96" fill={PAPER} />
      <rect x="160" y="196" width="52" height="34" rx="4" fill="#fff" />
      <circle cx="236" cy="70" r="30" fill={INK} />
      <circle cx="236" cy="70" r="12" fill="#fff" />
      <path d="M218,88 L236,120 L254,88 Z" fill={INK} />
    </>
  ),
  /* one-on-one chat bubbles */
  guided: (
    <>
      <rect x="0" y="0" width="372" height="296" fill={GREEN} />
      <rect x="42" y="42" width="168" height="86" rx="18" fill={INK} />
      <path d="M76,128 L76,156 L104,128 Z" fill={INK} />
      <rect x="60" y="64" width="132" height="8" rx="4" fill={MUTED} />
      <rect x="60" y="84" width="104" height="8" rx="4" fill={MUTED} />
      <rect x="150" y="150" width="180" height="100" rx="18" fill="#fff" />
      <path d="M296,250 L296,282 L264,250 Z" fill="#fff" />
      <rect x="174" y="176" width="132" height="8" rx="4" fill={BLUE} />
      <rect x="174" y="196" width="100" height="8" rx="4" fill={PAPER} />
      <rect x="174" y="216" width="116" height="8" rx="4" fill={PAPER} />
    </>
  ),
  /* a phone carrying the store bag on screen */
  "store-app": (
    <>
      <rect x="0" y="0" width="372" height="296" fill={PAPER} />
      <rect x="120" y="24" width="132" height="248" rx="22" fill={INK} />
      <rect x="132" y="46" width="108" height="204" rx="8" fill="#fff" />
      <rect x="164" y="32" width="44" height="6" rx="3" fill={MUTED} />
      <rect x="172" y="90" width="28" height="26" rx="14" fill={INK} />
      <rect x="150" y="106" width="72" height="58" rx="8" fill={INK} />
      <rect x="158" y="178" width="76" height="8" rx="4" fill={MUTED} />
      <rect x="166" y="194" width="60" height="8" rx="4" fill={PAPER} />
      <circle cx="186" cy="230" r="12" fill={MUTED} />
    </>
  ),
  /* a pencil engraving a nameplate */
  engraving: (
    <>
      <rect x="0" y="0" width="372" height="296" fill={WARM} />
      <rect x="56" y="160" width="260" height="80" rx="10" fill="#fff" />
      <rect x="88" y="192" width="132" height="10" rx="5" fill={BLUE} />
      <rect x="88" y="212" width="88" height="8" rx="4" fill={PAPER} />
      <path d="M236,36 L292,92 L272,112 L216,56 Z" fill={INK} />
      <path d="M216,56 L208,48 L212,40 L220,44 Z" fill={MUTED} />
      <path d="M292,92 L304,104 L288,120 L272,112 Z" fill={MUTED} />
      <path d="M304,104 L316,116 L300,132 L288,120 Z" fill={INK} />
      <rect x="196" y="128" width="16" height="38" rx="8" fill={INK} />
    </>
  ),
};

export const ValuePropArt = memo(function ValuePropArt({ id }: { id: ValuePropArtId }) {
  return (
    <svg
      viewBox={`0 0 ${VALUE_PROP_ART_SIZE.w} ${VALUE_PROP_ART_SIZE.h}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      {SCENES[id]}
    </svg>
  );
});
