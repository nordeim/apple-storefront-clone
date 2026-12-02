import { afterEach, describe, expect, it } from "vitest";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { ValuePropArt } from "./ValuePropArt";
import { VALUE_PROP_ART_IDS, VALUE_PROP_ART_SIZE, type ValuePropArtId } from "@/lib/valueprop-art";

// The valueprops card art contract (F-26, live census 2026-12-02): the
// reference ships a bottom-anchored photo per card; the clone ships these
// original scene compositions (the standing no-Apple-assets deviation, D1).
// This spec pins, per scene:
//   1. the render — exactly one svg, aria-hidden, focusable off, the shared
//      viewBox, and the xMidYMax slice anchoring (the per-card height
//      variance crops from the top, never the bottom);
//   2. the geometry bounds — every painted element stays inside the viewBox
//      (the exact-sampling grammar: axis-aligned rects and rounded rects,
//      circles and ellipses, straight-command paths only);
//   3. the palette — only the scene tones (ink, muted, the four soft tints
//      and white) so the art stays the clone's own original work.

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

/** The vertices of a straight-command path (M/L/H/V/Z — the scene grammar). */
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
      throw new Error(`ValuePropArt path uses non-straight command: ${cmd} in "${d}"`);
    }
  }
  return pts;
}

describe("ValuePropArt (the F-26 valueprops card scene set)", () => {
  afterEach(() => {
    while (cleanups.length) cleanups.pop()?.();
  });

  it("renders every inventory scene as one aria-hidden svg at the shared viewBox", () => {
    expect(VALUE_PROP_ART_IDS).toHaveLength(9);
    for (const id of VALUE_PROP_ART_IDS as readonly ValuePropArtId[]) {
      const { w, h } = VALUE_PROP_ART_SIZE;
      const host = render(<ValuePropArt id={id} />);
      const svg = host.querySelector("svg");
      expect(svg, id).not.toBeNull();
      expect(svg!.getAttribute("aria-hidden"), id).toBe("true");
      expect(svg!.getAttribute("focusable"), id).toBe("false");
      expect(svg!.getAttribute("viewBox"), id).toBe(`0 0 ${w} ${h}`);
      expect(svg!.getAttribute("preserveAspectRatio"), id).toBe("xMidYMax slice");
      expect(svg!.querySelectorAll("svg").length, `${id} nests no svg`).toBe(0);
    }
  });

  it("keeps every scene's painted geometry inside its viewBox (exact sampling)", () => {
    const { w, h } = VALUE_PROP_ART_SIZE;
    for (const id of VALUE_PROP_ART_IDS as readonly ValuePropArtId[]) {
      const host = render(<ValuePropArt id={id} />);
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
      // no strokes, no transforms, no text — the grammar the bounds spec samples
      expect(host.querySelectorAll("[stroke]").length, `${id} stroke-free`).toBe(0);
      expect(host.querySelectorAll("[transform]").length, `${id} transform-free`).toBe(0);
      expect(host.querySelectorAll("text").length, `${id} text-free`).toBe(0);
    }
  });

  it("paints only the scene tones (the clone's own original art, D1)", () => {
    const tones = new Set(["#1d1d1f", "#86868b", "#ececf1", "#dfe7f2", "#f1e9e0", "#e1ece4", "#fff"]);
    for (const id of VALUE_PROP_ART_IDS as readonly ValuePropArtId[]) {
      const host = render(<ValuePropArt id={id} />);
      const fills = [...host.querySelectorAll<SVGElement>("[fill]")].map((el) => el.getAttribute("fill"));
      expect(fills.length, `${id} carries fills`).toBeGreaterThan(0);
      for (const f of fills) expect(tones.has(f!), `${id} fill ${f}`).toBe(true);
    }
  });
});
