import { afterEach, describe, expect, it } from "vitest";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { ChapterIcon } from "./ChapterIcon";
import { CHAPTER_ICON_SIZES, type ChapterIconId } from "../lib/chapter-icons";

// The chapternav chip icon contract (F-24, live census 2026-12-02): the
// reference ships an icon on every chapternav chip — an intrinsic-sized
// decorative silhouette above the label. This spec pins, per glyph:
//   1. the render — exactly one svg, aria-hidden, focusable off, with the
//      inventory's intrinsic width/height and a matching viewBox;
//   2. the geometry bounds — every painted element stays inside the
//      viewBox. The glyph grammar is exact-sample: axis-aligned rects and
//      rounded rects (corners), circles and ellipses (cardinal extremes)
//      and straight-command paths (every vertex) — no curves, no strokes,
//      no transforms (the lib inventory's documented grammar), so every
//      sampled point IS the true bounds, not an approximation.
//   3. the palette — only the two glyph tones (ink #1d1d1f, muted #86868b)
//      so the icons stay the clone's own original art (D1).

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

const IDS = Object.keys(CHAPTER_ICON_SIZES) as ChapterIconId[];

/** The bounds of a rounded rect's geometry (the rx rounds inside the box). */
function rectBounds(el: SVGRectElement): Pt[] {
  const x = Number.parseFloat(el.getAttribute("x") ?? "0");
  const y = Number.parseFloat(el.getAttribute("y") ?? "0");
  const w = Number.parseFloat(el.getAttribute("width") ?? "0");
  const h = Number.parseFloat(el.getAttribute("height") ?? "0");
  return [
    { x, y },
    { x: x + w, y },
    { x, y: y + h },
    { x: x + w, y: y + h },
  ];
}

interface Pt {
  x: number;
  y: number;
}

/** The vertices of a straight-command path (M/L/H/V/Z — the glyph grammar). */
function pathPoints(el: SVGPathElement): Pt[] {
  const d = el.getAttribute("d") ?? "";
  const pts: Pt[] = [];
  let cx = 0;
  let cy = 0;
  const tokens = d.match(/[MLHVZmlhvz]|-?(?:\d+\.?\d*|\.\d+)/g) ?? [];
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i];
    if (cmd === "Z" || cmd === "z") {
      i += 1;
      continue;
    }
    if (cmd === "M" || cmd === "m" || cmd === "L" || cmd === "l") {
      const rel = cmd === cmd.toLowerCase();
      const x = Number.parseFloat(tokens[i + 1] ?? "0");
      const y = Number.parseFloat(tokens[i + 2] ?? "0");
      cx = rel ? cx + x : x;
      cy = rel ? cy + y : y;
      pts.push({ x: cx, y: cy });
      i += 3;
    } else if (cmd === "H" || cmd === "h") {
      const x = Number.parseFloat(tokens[i + 1] ?? "0");
      cx = cmd === "h" ? cx + x : x;
      pts.push({ x: cx, y: cy });
      i += 2;
    } else if (cmd === "V" || cmd === "v") {
      const y = Number.parseFloat(tokens[i + 1] ?? "0");
      cy = cmd === "v" ? cy + y : y;
      pts.push({ x: cx, y: cy });
      i += 2;
    } else {
      // any other command letter means the grammar contract is broken —
      // fail loudly rather than silently under-sample
      throw new Error(`ChapterIcon path uses non-straight command: ${cmd} in "${d}"`);
    }
  }
  return pts;
}

describe("ChapterIcon (the F-24 chapternav chip glyph set)", () => {
  afterEach(() => {
    while (cleanups.length) cleanups.pop()?.();
  });

  it("renders every inventory glyph as one aria-hidden svg at its intrinsic size", () => {
    expect(IDS).toHaveLength(28);
    for (const id of IDS) {
      const { w, h } = CHAPTER_ICON_SIZES[id];
      const host = render(<ChapterIcon id={id} />);
      const svg = host.querySelector("svg");
      expect(svg, id).not.toBeNull();
      expect(svg!.getAttribute("aria-hidden"), id).toBe("true");
      expect(svg!.getAttribute("focusable"), id).toBe("false");
      expect(svg!.getAttribute("width"), id).toBe(String(w));
      expect(svg!.getAttribute("height"), id).toBe(String(h));
      expect(svg!.getAttribute("viewBox"), id).toBe(`0 0 ${w} ${h}`);
      expect(svg!.querySelectorAll("svg").length, `${id} nests no svg`).toBe(0);
    }
  });

  it("keeps every glyph's painted geometry inside its viewBox (exact sampling)", () => {
    for (const id of IDS) {
      const { w, h } = CHAPTER_ICON_SIZES[id];
      const host = render(<ChapterIcon id={id} />);
      const points: Pt[] = [];
      for (const el of host.querySelectorAll<SVGRectElement>("rect")) points.push(...rectBounds(el));
      for (const el of host.querySelectorAll<SVGCircleElement>("circle")) {
        const cx = Number.parseFloat(el.getAttribute("cx") ?? "0");
        const cy = Number.parseFloat(el.getAttribute("cy") ?? "0");
        const r = Number.parseFloat(el.getAttribute("r") ?? "0");
        points.push({ x: cx - r, y: cy }, { x: cx + r, y: cy }, { x: cx, y: cy - r }, { x: cx, y: cy + r });
      }
      for (const el of host.querySelectorAll<SVGEllipseElement>("ellipse")) {
        const cx = Number.parseFloat(el.getAttribute("cx") ?? "0");
        const cy = Number.parseFloat(el.getAttribute("cy") ?? "0");
        const rx = Number.parseFloat(el.getAttribute("rx") ?? "0");
        const ry = Number.parseFloat(el.getAttribute("ry") ?? "0");
        points.push({ x: cx - rx, y: cy }, { x: cx + rx, y: cy }, { x: cx, y: cy - ry }, { x: cx, y: cy + ry });
      }
      for (const el of host.querySelectorAll<SVGPathElement>("path")) points.push(...pathPoints(el));
      expect(points.length, `${id} paints geometry`).toBeGreaterThan(0);
      for (const p of points) {
        expect(p.x, `${id} x-bounds`).toBeGreaterThanOrEqual(0);
        expect(p.x, `${id} x-bounds`).toBeLessThanOrEqual(w);
        expect(p.y, `${id} y-bounds`).toBeGreaterThanOrEqual(0);
        expect(p.y, `${id} y-bounds`).toBeLessThanOrEqual(h);
      }
    }
  });

  it("paints only the two glyph tones (the clone's own original art, D1)", () => {
    const tones = new Set(["#1d1d1f", "#86868b"]);
    for (const id of IDS) {
      const host = render(<ChapterIcon id={id} />);
      const fills = [...host.querySelectorAll<SVGElement>("[fill]")].map((el) => el.getAttribute("fill"));
      expect(fills.length, `${id} carries fills`).toBeGreaterThan(0);
      for (const f of fills) expect(tones.has(f!), `${id} fill ${f}`).toBe(true);
      // no strokes, no transforms, no text — the grammar the bounds spec samples
      expect(host.querySelectorAll("[stroke]").length, `${id} stroke-free`).toBe(0);
      expect(host.querySelectorAll("[transform]").length, `${id} transform-free`).toBe(0);
      expect(host.querySelectorAll("text").length, `${id} text-free`).toBe(0);
    }
  });
});
