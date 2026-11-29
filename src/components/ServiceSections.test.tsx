import { afterEach, describe, expect, it } from "vitest";
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { ServiceSections } from "./ServiceSections";
import type { ServicePageData, ServicePageId, ServiceSection } from "@/lib/service-pages";

/**
 * The rails-grouping walk's hostile-shape guards (session-19 S19-1, the audit
 * M-4): the walk that pairs featured sections with their following rails —
 * and renders every other run of rails standalone — must render every rail
 * exactly once for ANY section sequence, including the two shapes the next
 * pages (iCloud+/Music/Fitness+) are expected to contain:
 *
 *  1. a standalone rail run BEFORE a featured (the walk used to silently drop
 *     it — the featured branch reset the pending run without flushing it);
 *  2. two featured sections each with their own rails (the unbounded global
 *     set used to render the second featured's rails under BOTH wrappers).
 *
 * The harness is the ErrorBoundary test's act() contract (React 19).
 */

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom ships no matchMedia implementation; the marquee's reduced-motion hook
// (src/hooks/browser.ts) needs it. The default non-matching stub mirrors the
// SSR getServerSnapshot (`false` — motion allowed), so the rails render fully.
if (typeof window !== "undefined" && !window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string): MediaQueryList =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList,
  });
}

const cleanups: Array<() => void> = [];

function render(node: ReactNode): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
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

afterEach(() => {
  while (cleanups.length) cleanups.pop()?.();
});

const hero = (i: number): Extract<ServiceSection, { kind: "hero" }> => ({
  kind: "hero",
  theme: "dark",
  pill: "white",
  h1: `Mark ${i}`,
  statement: `Statement ${i}`,
  intro: null,
  ctas: [],
});

const rail = (id: string, heading: string | null = null): Extract<ServiceSection, { kind: "rail" }> => ({
  kind: "rail",
  heading,
  intro: null,
  theme: "dark",
  cards: [
    { title: `${id} one`, subtitle: null, badge: null, cta: null, art: "rgb(1,2,3)", href: `https://example.com/${id}-1` },
    { title: `${id} two`, subtitle: null, badge: null, cta: null, art: "rgb(4,5,6)", href: `https://example.com/${id}-2` },
  ],
  cta: null,
});

const featured = (heading: string, card: string): Extract<ServiceSection, { kind: "featured" }> => ({
  kind: "featured",
  heading,
  intro: null,
  theme: "dark",
  wide: false,
  cards: [{ title: card, badge: null, genre: "G", tagline: null, ctaLabel: "Open", art: "rgb(7,8,9)", href: `https://example.com/${card}` }],
});

const faq = (): Extract<ServiceSection, { kind: "faq" }> => ({
  kind: "faq",
  heading: "Questions.",
  rows: [],
});

const page = (id: ServicePageId, sections: readonly ServiceSection[]): ServicePageData => ({
  id,
  title: id,
  sections,
  footnotes: [],
});

describe("ServiceSections rails grouping (the M-4 hostile shapes, session-19 S19-1)", () => {
  it("renders a standalone rail run that precedes a featured section (not dropped)", () => {
    const model = page("apple-tv", [
      hero(1),
      rail("a1", "Standalone head."),
      rail("a2"),
      featured("Featured head A", "fa"),
      rail("f1"),
      faq(),
    ]);
    const container = render(<ServiceSections page={model} />);

    // the standalone band renders its heading + both rails (4 cards total)
    const standaloneHeads = container.querySelectorAll(".service-rails-head");
    expect([...standaloneHeads].map((h) => h.textContent)).toContain("Standalone head.");
    const standaloneBand = [...container.querySelectorAll("section.service-rails")].find((s) =>
      s.querySelector(".service-rails-head")?.textContent === "Standalone head.",
    );
    if (!standaloneBand) throw new Error("standalone band missing — the leading rail run was dropped");
    // 2 rails × 2 cards × 2 (the marquee's cloned track) = 8 rendered cards
    expect(standaloneBand.querySelectorAll(".service-rail-card").length).toBe(8);

    // every rail renders exactly once: standalone 8 + featured's rail 4 = 12
    expect(container.querySelectorAll(".service-rail-card").length).toBe(12);
  });

  it("bounds each featured's rails at the next featured (no double render)", () => {
    const model = page("apple-tv", [
      featured("Featured head A", "fa"),
      rail("f1"),
      featured("Featured head B", "fb"),
      rail("f2"),
      faq(),
    ]);
    const container = render(<ServiceSections page={model} />);

    const bands = [...container.querySelectorAll("section.service-rails")];
    expect(bands).toHaveLength(2);
    const bandA = bands[0];
    const bandB = bands[1];
    if (!bandA || !bandB) throw new Error("unreachable");
    expect(bandA.querySelector(".service-featured-title")?.textContent).toBe("fa");
    expect(bandB.querySelector(".service-featured-title")?.textContent).toBe("fb");
    // band A renders exactly its own rail (2 cards × 2 tracks), band B its own
    expect(bandA.querySelectorAll(".service-rail-card").length).toBe(4);
    expect(bandB.querySelectorAll(".service-rail-card").length).toBe(4);
    expect(container.querySelectorAll(".service-rail-card").length).toBe(8);
  });

  it("opens a new band at every headed rail (three consecutive rail bands — the Fitness+ shape)", () => {
    const model = page("apple-tv", [
      hero(1),
      rail("a1", "Metrics head."),
      rail("a2"),
      rail("a3"),
      rail("a4", "Activities head."),
      rail("a5"),
      rail("a6", "Instagram head."),
      faq(),
    ]);
    const container = render(<ServiceSections page={model} />);
    // three separate bands, each under its own heading
    const heads = [...container.querySelectorAll(".service-rails-head")].map((h) => h.textContent);
    expect(heads).toEqual(["Metrics head.", "Activities head.", "Instagram head."]);
    const bands = [...container.querySelectorAll("section.service-rails")];
    expect(bands).toHaveLength(3);
    // 3 + 2 + 1 rails per band (each rail's 2 cards x2 for the cloned track)
    expect(bands[0]?.querySelectorAll(".service-rail-card").length).toBe(12);
    expect(bands[1]?.querySelectorAll(".service-rail-card").length).toBe(8);
    expect(bands[2]?.querySelectorAll(".service-rail-card").length).toBe(4);
  });

  it("keeps the shipped TV/Arcade/Podcasts shapes rendering as before (the regression tier)", () => {
    const model = page("apple-tv", [
      rail("s1", "Standalone head."),
      rail("s2"),
      faq(),
    ]);
    const container = render(<ServiceSections page={model} />);
    expect(container.querySelectorAll(".service-rails-head").length).toBe(1);
    expect(container.querySelectorAll(".service-rail-card").length).toBe(8);
  });
});
