import { afterEach, describe, expect, it } from "vitest";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { ProductArt } from "./ProductArt";
import { PRODUCTS, type ArtId } from "../lib/catalog";
import { HERO_TILES, PROMO_TILES } from "../lib/home-content";

// The SVG art geometry bounds contract (the session-30 audit's I-1 — two
// consecutive increments shipped bottom-strap anchors past the Frame's
// viewBox floor, invisible to every gate): every rendered art component's
// geometry — path anchors, rect/circle corners, text anchors — after the
// element's OWN rotate() transform and every ancestor rotate() (SVG
// composition order: own first, then innermost-to-outermost ancestor) —
// must stay inside the 0 0 1000 700 viewBox.
//
// Sampling approximations (the s31 audit's I-1, documented): arcs are
// sampled at their endpoints only (the bulge is not sampled); text is
// checked at its anchor point only (no glyph metrics); circles and ellipses
// are sampled at their four cardinal extremes. None can hide a violation
// the anchor/corner sampling already sees; a future art that hinges its
// bounds on an unsampled extreme should extend ownPoints, not weaken this.
//
// Stroke extents (the s32 audit's L-1, modeled): every sampled point is
// padded by half the element's EFFECTIVE stroke-width — the nearest
// ancestor (or the element itself) that sets one, per SVG inheritance —
// on both axes. This is conservative (the true stroke extent around a
// point is a circle of radius sw/2, and axis padding covers its bounding
// square) and sound: no painted stroke can cross the viewBox without a
// padded point crossing it first.
//
// Stroke-width parse approximation (the s34 audit's I-2, documented):
// parseFloat takes the leading number of a unit/percentage value
// ("50%" → 50, "2em" → 2), under-padding relative to SVG's resolved
// viewport-percentage semantics. Latent only: every shipped stroke
// element carries a plain unitless number (87/87 stroke ⟺ strokeWidth
// pairs; zero painted-no-width, zero width-without-stroke), so the parse
// fallback paths never fire on the current corpus.
//
// Transform grammar (the s31 audit's M-1/L-1): only rotate(a px py) (and its
// pivot-less degenerate rotate(a)) is modeled — a transform string in any
// other grammar FAILS the spec instead of being silently skipped (a silent
// skip would be a false pass).

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const cleanups: Array<() => void> = [];

function render(node: ReactNode): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root: Root = createRoot(container);
  act(() => {
    root.render(node);
  });
  cleanups.push(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });
  return container;
}

interface Pt {
  x: number;
  y: number;
}

/** The numeric command-arity table for the d grammar subset this art uses. */
const ARITY: Record<string, number> = {
  M: 2, L: 2, T: 2, C: 6, S: 4, Q: 4, A: 7, H: 1, V: 1, Z: 0,
};

/** Parses every on-curve and control point of an SVG path's d string. */
function pathPoints(d: string): Pt[] {
  const tokens: Array<string | number> = [];
  const re = /([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d)) !== null) {
    tokens.push(m[1] !== undefined ? m[1] : parseFloat(m[2] as string));
  }
  const pts: Pt[] = [];
  let cmd = "";
  let nums: number[] = [];
  let cx = 0;
  let cy = 0;
  const isRel = (c: string) => c >= "a" && c <= "z";
  const flush = () => {
    if (cmd === "") return;
    const a = ARITY[cmd.toUpperCase()] ?? 0;
    for (let i = 0; a > 0 && i + a <= nums.length; i += a) {
      const seg = nums.slice(i, i + a);
      if (cmd.toUpperCase() === "H") {
        const x = isRel(cmd) ? cx + seg[0]! : seg[0]!;
        pts.push({ x, y: cy });
        cx = x;
      } else if (cmd.toUpperCase() === "V") {
        const y = isRel(cmd) ? cy + seg[0]! : seg[0]!;
        pts.push({ x: cx, y });
        cy = y;
      } else if (cmd.toUpperCase() === "A") {
        pts.push({ x: cx, y: cy });
        const x = isRel(cmd) ? cx + seg[5]! : seg[5]!;
        const y = isRel(cmd) ? cy + seg[6]! : seg[6]!;
        pts.push({ x, y });
        cx = x;
        cy = y;
      } else if (cmd.toUpperCase() === "Z") {
        // the close command draws back to the start point; the start point is
        // already collected.
      } else {
        for (let j = 0; j + 1 < seg.length; j += 2) {
          pts.push({
            x: isRel(cmd) ? cx + seg[j]! : seg[j]!,
            y: isRel(cmd) ? cy + seg[j + 1]! : seg[j + 1]!,
          });
        }
        cx = isRel(cmd) ? cx + seg[seg.length - 2]! : seg[seg.length - 2]!;
        cy = isRel(cmd) ? cy + seg[seg.length - 1]! : seg[seg.length - 1]!;
      }
    }
    nums = [];
  };
  for (const t of tokens) {
    if (typeof t === "string") {
      flush();
      cmd = t;
      nums = [];
    } else {
      nums.push(t);
    }
  }
  flush();
  return pts;
}

/** Parses the geometry-bearing node's own (pre-transform) points. */
function ownPoints(el: Element): Pt[] {
  const tag = el.tagName.toLowerCase();
  const num = (name: string, fallback = 0): number => {
    const v = el.getAttribute(name);
    return v === null ? fallback : parseFloat(v);
  };
  if (tag === "path") return pathPoints(el.getAttribute("d") ?? "");
  if (tag === "rect") {
    const [x, y, w, h] = [num("x"), num("y"), num("width"), num("height")];
    return [
      { x, y }, { x: x + w, y }, { x, y: y + h }, { x: x + w, y: y + h },
    ];
  }
  if (tag === "circle") {
    const [cx, cy, r] = [num("cx"), num("cy"), num("r")];
    return [
      { x: cx - r, y: cy }, { x: cx + r, y: cy }, { x: cx, y: cy - r }, { x: cx, y: cy + r },
    ];
  }
  if (tag === "ellipse") {
    const [cx, cy, rx, ry] = [num("cx"), num("cy"), num("rx"), num("ry")];
    return [
      { x: cx - rx, y: cy }, { x: cx + rx, y: cy }, { x: cx, y: cy - ry }, { x: cx, y: cy + ry },
    ];
  }
  if (tag === "line") {
    return [
      { x: num("x1"), y: num("y1") }, { x: num("x2"), y: num("y2") },
    ];
  }
  if (tag === "text") return [{ x: num("x"), y: num("y") }];
  if (tag === "polyline" || tag === "polygon") {
    const nums = (el.getAttribute("points") ?? "")
      .trim()
      .split(/[\s,]+/)
      .filter((s) => s.length > 0)
      .map(parseFloat);
    const pts: Pt[] = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push({ x: nums[i]!, y: nums[i + 1]! });
    return pts;
  }
  return [];
}

/** The only transform grammar this spec models. */
const ROTATE_GRAMMAR = /^rotate\(\s*(-?[\d.]+)(?:\s+(-?[\d.]+)\s+(-?[\d.]+))?\s*\)$/;

interface Rotate {
  a: number;
  px: number;
  py: number;
}

/** Collects the element's OWN rotate transform plus every ancestor's,
 * innermost-first (the walk starts at the element itself — the s31 audit's
 * M-1: an element carrying its own rotate() is bounds-checked unrotated
 * otherwise). Transform strings outside the modeled grammar are reported
 * as `unsupported` so the caller fails instead of silently skipping them. */
function transformChain(el: Element): { rotates: Rotate[]; unsupported: string[] } {
  const rotates: Rotate[] = [];
  const unsupported: string[] = [];
  let cur: Element | null = el;
  while (cur !== null && cur.tagName.toLowerCase() !== "svg") {
    const t = cur.getAttribute("transform");
    if (t !== null) {
      const m = ROTATE_GRAMMAR.exec(t);
      if (m === null) {
        unsupported.push(t);
      } else {
        // rotate(a) with no pivot rotates around the origin; this art always
        // carries the pivot form.
        rotates.push({
          a: parseFloat(m[1]!),
          px: m[2] !== undefined ? parseFloat(m[2]!) : 0,
          py: m[3] !== undefined ? parseFloat(m[3]!) : 0,
        });
      }
    }
    cur = cur.parentElement;
  }
  return { rotates, unsupported };
}

/** Applies the rotate chain in composition order — own first, then
 * innermost-to-outermost ancestor (the s31 audit's L-1: iterating the
 * collected order applies the innermost first; `.reverse()` applied the
 * outermost first, wrong for nested rotates). */
function applyRotates(pt: Pt, rotates: readonly Rotate[]): Pt {
  let { x, y } = pt;
  for (const r of rotates) {
    const rad = (r.a * Math.PI) / 180;
    const dx = x - r.px;
    const dy = y - r.py;
    x = r.px + dx * Math.cos(rad) - dy * Math.sin(rad);
    y = r.py + dx * Math.sin(rad) + dy * Math.cos(rad);
  }
  return { x, y };
}

const GEO_TAGS = ["path", "rect", "circle", "ellipse", "line", "text", "polyline", "polygon"];

/** True when a stroke is actually PAINTED on this element (per SVG
 * presentation-attribute inheritance: the nearest ancestor that sets
 * `stroke` wins; "none" and the initial value paint nothing). jsdom does
 * not inherit presentation attributes, so the walk is explicit. */
function strokePainted(el: Element, root: Element): boolean {
  let node: Element | null = el;
  while (node !== null && node !== root.parentElement) {
    const s = node.getAttribute("stroke");
    if (s !== null) return s !== "none";
    node = node.parentElement;
  }
  return false; // stroke's initial value is none — nothing paints by default
}

/** The element's effective stroke-width: the nearest ancestor (or the
 * element itself) that sets one, per SVG presentation-attribute inheritance.
 * An UNPARSEABLE value counts as unset (SVG 2 §5.1.2 ignores invalid
 * presentation values) — the walk continues instead of padding 0. When
 * nothing declares a width but a stroke is painted, the SVG default is 1.
 * jsdom's getComputedStyle does not inherit SVG presentation attributes,
 * so the walk is explicit. */
function effectiveStrokeWidth(el: Element, root: Element): number {
  let node: Element | null = el;
  while (node !== null && node !== root.parentElement) {
    const sw = node.getAttribute("stroke-width");
    if (sw !== null) {
      const v = parseFloat(sw);
      if (Number.isFinite(v) && v >= 0) return v;
      // invalid (NaN or negative) — treated as unset, keep walking
    }
    node = node.parentElement;
  }
  return strokePainted(el, root) ? 1 : 0;
}

function artViolations(container: HTMLElement): string[] {
  const violations: string[] = [];
  const svg = container.querySelector("svg");
  if (svg === null) return ["no <svg> rendered"];
  for (const tag of GEO_TAGS) {
    for (const el of svg.querySelectorAll(tag)) {
      const { rotates, unsupported } = transformChain(el);
      for (const t of unsupported) {
        violations.push(
          `<${tag} transform="${t}"> — a transform grammar this spec does not model (rotate(a px py) only); extend the spec before using it`,
        );
      }
      const pad = effectiveStrokeWidth(el, svg) / 2;
      for (const pt of ownPoints(el)) {
        const t = applyRotates(pt, rotates);
        if (t.x - pad < 0 || t.x + pad > 1000 || t.y - pad < 0 || t.y + pad > 700) {
          violations.push(
            `<${tag} d=${el.getAttribute("d") ?? ""} x=${el.getAttribute("x") ?? ""} y=${el.getAttribute("y") ?? ""}> point (${t.x.toFixed(1)}, ${t.y.toFixed(1)})${pad > 0 ? ` + stroke extent ±${pad.toFixed(1)}` : ""} outside the 0 0 1000 700 viewBox`,
          );
        }
      }
    }
  }
  return violations;
}

// The exhaustive id set, derived from every seam that names an ArtId: the
// catalog's art values plus every home-content tile art — the hero tiles'
// (incl. the standalone "holiday" art) and the promo tiles' (the s36 audit's
// M-1: the literal list shipped two F-15 hero arts outside the guard).
const ART_IDS: readonly ArtId[] = [
  ...new Set([...PRODUCTS.map((p) => p.art), ...HERO_TILES.map((t) => t.art), ...PROMO_TILES.map((t) => t.art)]),
];

describe("ProductArt geometry bounds (the viewBox floor contract)", () => {
  afterEach(() => {
    while (cleanups.length > 0) cleanups.pop()?.();
  });

  // The s36 audit's M-1: F-15 shipped two hero-tile arts outside this guard
  // (ART_IDS named only catalog arts + "holiday" while home-content.ts used
  // "iphone-lineup" and "red-collection"). The coverage pin's actual
  // contract: the DERIVATION above is the coverage — a tile art joins the
  // bounds loop by construction — and this pin fails only if ART_IDS ever
  // reverts to a literal list (verified by that mutation). A new SEAM that
  // names an ArtId outside PRODUCTS/HERO_TILES/PROMO_TILES escapes both the
  // derivation and this pin (the s37 audit's L-1) — extend both when one
  // lands.
  it("covers every home-content tile art in the exhaustive bounds set", () => {
    for (const tile of [...HERO_TILES, ...PROMO_TILES]) {
      expect(
        ART_IDS.includes(tile.art),
        `${tile.id} uses art "${tile.art}" which the bounds set does not cover`,
      ).toBe(true);
    }
  });

  for (const id of ART_IDS) {
    it(`keeps every ${id} geometry point inside the 0 0 1000 700 viewBox`, () => {
      const container = render(<ProductArt id={id} label={`art for ${id}`} />);
      const violations = artViolations(container);
      expect(violations, violations.join("\n")).toEqual([]);
    });
  }
});

describe("ProductArt geometry bounds — stroke extents (the s32 audit's L-1)", () => {
  afterEach(() => {
    while (cleanups.length > 0) cleanups.pop?.();
  });

  const rawSvg = (inner: string): HTMLElement => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    container.innerHTML = `<svg viewBox="0 0 1000 700">${inner}</svg>`;
    cleanups.push(() => container.remove());
    return container;
  };

  it("flags a stroked path whose anchor is in-bounds but whose stroke extent crosses the floor", () => {
    // anchor y=699 is inside; strokeWidth=30 extends the painted geometry to 699+15=714 > 700.
    const container = rawSvg(`<path d="M500 699 L600 699" stroke="#000" stroke-width="30" fill="none" />`);
    const violations = artViolations(container);
    expect(violations.some((v) => /outside the 0 0 1000 700 viewBox/.test(v))).toBe(true);
  });

  it("flags a stroked element whose stroke extent crosses the ceiling via an inherited stroke-width", () => {
    // the child rect sits at y=8 (in-bounds); the parent group's stroke-width=24 extends it to 8-12=-4 < 0.
    const container = rawSvg(
      `<g stroke="#000" stroke-width="24"><rect x="100" y="8" width="50" height="40" fill="none" /></g>`,
    );
    const violations = artViolations(container);
    expect(violations.some((v) => /outside the 0 0 1000 700 viewBox/.test(v))).toBe(true);
  });

  it("keeps a stroked path whose stroke extent stays in-bounds un-flagged", () => {
    // anchor y=680, strokeWidth=30 -> extent 695 <= 700: legal.
    const container = rawSvg(`<path d="M500 680 L600 680" stroke="#000" stroke-width="30" fill="none" />`);
    const violations = artViolations(container);
    expect(violations).toEqual([]);
  });

  it("ignores stroke-width=0 elements exactly (no zero-padding artifacts)", () => {
    const container = rawSvg(`<path d="M500 699 L600 699" stroke-width="0" fill="none" />`);
    const violations = artViolations(container);
    expect(violations).toEqual([]);
  });

  it("flags a painted stroke whose UNPARSEABLE stroke-width falls back to the SVG default 1 (the s33 audit's INFO-1)", () => {
    // stroke-width="garbage" is an invalid presentation value — SVG treats it
    // as unset, so a painted stroke falls back to the default width 1:
    // anchor y=699.75 in-bounds, extent 699.75+0.5=700.25 > 700 must flag.
    // The pre-s33 spec mapped garbage to 0 and false-passed this.
    const container = rawSvg(`<path d="M500 699.75 L600 699.75" stroke="#000" stroke-width="garbage" fill="none" />`);
    const violations = artViolations(container);
    expect(violations.some((v) => /outside the 0 0 1000 700 viewBox/.test(v))).toBe(true);
  });

  it("flags a painted stroke with NO stroke-width anywhere via the SVG default 1", () => {
    // stroke is painted but no ancestor declares a width: the default 1
    // paints half a unit each side — 699.75+0.5 crosses the floor.
    const container = rawSvg(`<path d="M500 699.75 L600 699.75" stroke="#000" fill="none" />`);
    const violations = artViolations(container);
    expect(violations.some((v) => /outside the 0 0 1000 700 viewBox/.test(v))).toBe(true);
  });
});
