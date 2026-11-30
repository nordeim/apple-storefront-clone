import { afterEach, describe, expect, it } from "vitest";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { ProductArt } from "./ProductArt";
import { PRODUCTS, type ArtId } from "../lib/catalog";

// The SVG art geometry bounds contract (the session-30 audit's I-1 — two
// consecutive increments shipped bottom-strap anchors past the Frame's
// viewBox floor, invisible to every gate): every rendered art component's
// geometry — path anchors, rect/circle corners, text anchors, after ancestor
// rotate() transforms — must stay inside the 0 0 1000 700 viewBox.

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

/** Applies every ancestor rotate(a px py) transform, innermost first. */
function applyAncestorTransforms(pt: Pt, el: Element): Pt {
  let { x, y } = pt;
  const rotates: Array<{ a: number; px: number; py: number }> = [];
  let cur: Element | null = el.parentElement;
  while (cur !== null && cur.tagName.toLowerCase() !== "svg") {
    const t = cur.getAttribute("transform");
    if (t !== null) {
      const m = /rotate\(\s*(-?[\d.]+)(?:\s+(-?[\d.]+)\s+(-?[\d.]+))?\s*\)/.exec(t);
      if (m !== null) {
        // rotate(a) with no pivot rotates around the origin; this art always
        // carries the pivot form.
        const px = m[2] !== undefined ? parseFloat(m[2]) : 0;
        const py = m[3] !== undefined ? parseFloat(m[3]) : 0;
        rotates.push({ a: parseFloat(m[1]!), px, py });
      }
    }
    cur = cur.parentElement;
  }
  for (const r of [...rotates].reverse()) {
    const rad = (r.a * Math.PI) / 180;
    const dx = x - r.px;
    const dy = y - r.py;
    x = r.px + dx * Math.cos(rad) - dy * Math.sin(rad);
    y = r.py + dx * Math.sin(rad) + dy * Math.cos(rad);
  }
  return { x, y };
}

const GEO_TAGS = ["path", "rect", "circle", "ellipse", "line", "text", "polyline", "polygon"];

function artViolations(container: HTMLElement): string[] {
  const violations: string[] = [];
  const svg = container.querySelector("svg");
  if (svg === null) return ["no <svg> rendered"];
  for (const tag of GEO_TAGS) {
    for (const el of svg.querySelectorAll(tag)) {
      for (const pt of ownPoints(el)) {
        const t = applyAncestorTransforms(pt, el);
        if (t.x < 0 || t.x > 1000 || t.y < 0 || t.y > 700) {
          violations.push(
            `<${tag} d=${el.getAttribute("d") ?? ""} x=${el.getAttribute("x") ?? ""} y=${el.getAttribute("y") ?? ""}> point (${t.x.toFixed(1)}, ${t.y.toFixed(1)}) outside the 0 0 1000 700 viewBox`,
          );
        }
      }
    }
  }
  return violations;
}

// The exhaustive id set: every catalog art value plus the standalone holiday
// tile art (the only ArtId used outside the catalog, via home-content.ts).
const ART_IDS: readonly ArtId[] = [
  ...new Set(PRODUCTS.map((p) => p.art)),
  "holiday",
];

describe("ProductArt geometry bounds (the viewBox floor contract)", () => {
  afterEach(() => {
    while (cleanups.length > 0) cleanups.pop()?.();
  });

  for (const id of ART_IDS) {
    it(`keeps every ${id} geometry point inside the 0 0 1000 700 viewBox`, () => {
      const container = render(<ProductArt id={id} label={`art for ${id}`} />);
      const violations = artViolations(container);
      expect(violations, violations.join("\n")).toEqual([]);
    });
  }
});
