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

describe("ServiceSections session-20 fixes (the S20-1 renderers)", () => {
  it("renders the localnav: the wordmark link + the green pill (M-2)", () => {
    const model: ServicePageData = {
      id: "apple-fitness",
      title: "Apple Fitness+",
      localnav: {
        wordmark: "Apple Fitness+",
        cta: { label: "Try it free*", href: "https://fitness.apple.com/sg/subscribe" },
        pill: "green",
      },
      sections: [hero(1)],
      footnotes: [],
    };
    const container = render(<ServiceSections page={model} />);
    const nav = container.querySelector("nav.service-localnav");
    if (!nav) throw new Error("localnav missing");
    expect(nav.getAttribute("aria-label")).toBe("Local");
    const wordmark = nav.querySelector("a.service-localnav-title");
    expect(wordmark?.textContent?.trim()).toBe("Apple Fitness+");
    expect(wordmark?.getAttribute("href")).toBe("#/apple-fitness");
    const pill = nav.querySelector("a.service-localnav-cta");
    expect(pill?.textContent?.trim()).toBe("Try it free*");
    expect(pill?.getAttribute("href")).toBe("https://fitness.apple.com/sg/subscribe");
    expect(pill?.className).toContain("service-ln-pill-green");
    // the localnav renders BEFORE the page sections
    expect(container.firstElementChild).toBe(nav);
  });

  it("renders the light promo strip with the rings icon (M-1)", () => {
    const model = page("apple-fitness", [
      { kind: "promo", copy: "Find it in the Fitness app.", theme: "light", icon: "rings", footnote: null, cta: null },
      hero(1),
    ]);
    const container = render(<ServiceSections page={model} />);
    const promo = container.querySelector("section.service-promo");
    if (!promo) throw new Error("promo missing");
    expect(promo.className).toContain("service-promo-light");
    expect(promo.querySelector("svg.service-promo-rings")).toBeTruthy();
    expect(promo.textContent).toContain("Find it in the Fitness app.");
  });

  it("renders the Fitness closing marker inside the pill + the compact scale (M-3/M-4)", () => {
    const model = page("apple-fitness", [
      hero(1),
      {
        kind: "closing",
        mark: "Apple Music",
        heading: "Access over 100 million songs.",
        footnote: "4",
        footnoteOn: "cta",
        scale: "compact",
        cta: { label: "Try Apple Music free", href: "https://music.apple.com/sg/subscribe" },
        link: { label: "Learn more", href: "#/apple-music" },
      },
    ]);
    const container = render(<ServiceSections page={model} />);
    const band = container.querySelector("section.service-closing");
    if (!band) throw new Error("closing missing");
    expect(band.className).toContain("service-closing-compact");
    const head = band.querySelector(".service-closing-head");
    expect(head?.textContent).not.toContain("4");
    const pill = band.querySelector("a.service-closing-pill");
    if (!pill) throw new Error("pill missing");
    expect(pill.textContent).toContain("Try Apple Music free");
    expect(pill.querySelector("sup")).toBeTruthy();
    expect(pill.querySelector("sup")?.textContent).toBe("4");
  });

  it("keeps the TV/Arcade closing marker on the heading (the default position)", () => {
    const model = page("apple-tv", [
      hero(1),
      {
        kind: "closing",
        heading: "All the storage you need.",
        footnote: "*",
        cta: { label: "Learn more", href: "#/icloud" },
      },
    ]);
    const container = render(<ServiceSections page={model} />);
    const band = container.querySelector("section.service-closing");
    if (!band) throw new Error("closing missing");
    expect(band.className).not.toContain("service-closing-compact");
    const head = band.querySelector(".service-closing-head");
    expect(head?.querySelector("sup")?.textContent).toBe("*");
    const pill = band.querySelector("a.service-closing-pill");
    expect(pill?.querySelector("sup")).toBeNull();
  });

  it("renders a standalone group's cta even when its first rail has no heading (L-7)", () => {
    const noHead: Extract<ServiceSection, { kind: "rail" }> = {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "dark",
      cards: [{ title: "one", subtitle: null, badge: null, cta: null, art: "rgb(1,2,3)", href: "https://example.com/x" }],
      cta: { label: "Follow us", href: "https://www.instagram.com/applefitnessplus/" },
    };
    const model = page("apple-fitness", [hero(1), noHead, rail("a1"), faq()]);
    const container = render(<ServiceSections page={model} />);
    const cta = container.querySelector(".service-rail-cta");
    if (!cta) throw new Error("standalone cta dropped by a headless first rail");
    expect(cta.textContent).toBe("Follow us");
  });
});

describe("ServiceSections session-22 fixes (the s22 renderers)", () => {
  it("renders the mosaic lead marker INSIDE the strong lead (M-3)", () => {
    const model = page("icloud", [
      hero(1),
      {
        kind: "mosaic",
        heading: "Stay connected.",
        tiles: [
          {
            wide: true,
            lead: "Apple\u00a0Invites.",
            leadFootnote: "6",
            copy: ["Create unique invitations for your biggest moments."],
          },
        ],
      },
    ]);
    const container = render(<ServiceSections page={model} />);
    const copy = container.querySelector(".service-mosaic-copy");
    if (!copy) throw new Error("mosaic copy missing");
    const strong = copy.querySelector("strong");
    if (!strong) throw new Error("lead strong missing");
    // the marker rides inside the strong, right after the lead
    expect(strong.textContent?.replace(/\u00a0/g, " ")).toBe("Apple Invites.6 ");
    expect(strong.querySelector("sup")?.textContent).toBe("6");
  });

  it("renders the mosaic section intro with its Visit link (M-4)", () => {
    const model = page("icloud", [
      hero(1),
      {
        kind: "mosaic",
        heading: "Your everyday essentials, available everywhere.",
        intro: {
          lead: "iCloud.com.",
          copy: ["Easily view, manage, edit and share what you have stored in iCloud."],
          link: { label: "Visit iCloud.com", href: "https://www.icloud.com" },
        },
        tiles: [{ lead: "Notes.", copy: ["Jot down a quick to-do list."] }],
      },
    ]);
    const container = render(<ServiceSections page={model} />);
    const intro = container.querySelector(".service-mosaic-intro");
    if (!intro) throw new Error("intro missing");
    expect(intro.querySelector(".service-mosaic-copy strong")?.textContent).toBe("iCloud.com. ");
    const link = intro.querySelector("a.service-mosaic-intro-link");
    expect(link?.textContent).toBe("Visit iCloud.com");
    expect(link?.getAttribute("href")).toBe("https://www.icloud.com");
  });

  it("renders the FAQ answer's step list (M-5)", () => {
    const model = page("icloud", [
      hero(1),
      {
        kind: "faq",
        heading: "Questions.",
        rows: [
          {
            q: "What is Apple Arcade?",
            a: "You can find Apple Arcade on the Arcade tab of the App Store.",
            footnote: null,
            ctas: [],
            steps: ["On your Mac: Open the App Store or Games app."],
          },
        ],
      },
    ]);
    const container = render(<ServiceSections page={model} />);
    const button = container.querySelector("button.service-faq-row");
    if (!button) throw new Error("faq row missing");
    act(() => { button.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
    const steps = container.querySelectorAll("ul.service-faq-steps li");
    expect(steps.length).toBe(1);
    expect(steps[0]?.textContent).toBe("On your Mac: Open the App Store or Games app.");
  });

  it("renders the 700-weight plan-table head only when the model pins it (M-2)", () => {
    const plantable = (headWeight?: 700): Extract<ServiceSection, { kind: "plantable" }> => ({
      kind: "plantable",
      ...(headWeight ? { headWeight } : {}),
      heading: "Choose the plan.",
      lead: "Share with your family.",
      columns: [{ name: "Free", price: "Free", bullets: [["Back up your data"]] }],
    });
    const with700 = render(<ServiceSections page={model2([plantable(700)])} />);
    const head = with700.querySelector(".service-plantable-head");
    expect(head?.className).toContain("service-plantable-head-700");
    const without = render(<ServiceSections page={model2([plantable()])} />);
    const head2 = without.querySelector(".service-plantable-head");
    expect(head2?.className).not.toContain("service-plantable-head-700");
  });
});

const model2 = (sections: readonly ServiceSection[]): ServicePageData => ({
  id: "apple-music",
  title: "Apple Music",
  sections,
  footnotes: [],
});

describe("ServiceSections F-3 localnav sweep (session-22)", () => {
  it("renders the four measured pill variants + the dark band classes", () => {
    const variants: Array<{ pill: NonNullable<ServicePageData["localnav"]>["pill"]; theme?: "dark"; cls: string }> = [
      { pill: "white", theme: "dark", cls: "service-ln-pill-white" },
      { pill: "orange", cls: "service-ln-pill-orange" },
      { pill: "red", theme: "dark", cls: "service-ln-pill-red" },
      { pill: "purple", theme: "dark", cls: "service-ln-pill-purple" },
    ];
    for (const v of variants) {
      const model = page("apple-tv", [
        hero(1),
      ]);
      model.localnav = { wordmark: "Apple TV", cta: { label: "Go", href: "https://example.com/x" }, pill: v.pill, ...(v.theme ? { theme: v.theme } : {}) };
      const container = render(<ServiceSections page={model} />);
      const nav = container.querySelector("nav.service-localnav");
      if (!nav) throw new Error("localnav missing for " + String(v.pill));
      expect(nav.className, String(v.pill)).toContain(v.theme === "dark" ? "service-localnav-dark" : "service-localnav");
      expect(nav.querySelector("a.service-localnav-cta")?.className, String(v.pill)).toContain(v.cls);
    }
  });

  it("intercepts the scroll-target pill: no navigation, scrollIntoView on the hero (Arcade)", () => {
    const scrolls: Element[] = [];
    const spy = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (this: Element) { scrolls.push(this); };
    try {
      const model = page("apple-arcade", [
        hero(1),
        {
          kind: "faq",
          heading: "Questions.",
          rows: [],
        },
      ]);
      model.localnav = {
        wordmark: "Apple Arcade",
        cta: { label: "Get started", href: "#/apple-arcade" },
        pill: "red",
        theme: "dark",
        scrollTarget: "service-hero",
      };
      const container = render(<ServiceSections page={model} />);
      const heroEl = container.querySelector("section#service-hero");
      if (!heroEl) throw new Error("hero id missing");
      const pill = container.querySelector("a.service-localnav-cta");
      if (!pill) throw new Error("pill missing");
      expect(pill.className).toContain("service-ln-pill-red");
      act(() => {
        pill.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
      });
      expect(scrolls.length).toBe(1);
      expect(scrolls[0]?.id).toBe("service-hero");
    } finally {
      Element.prototype.scrollIntoView = spy;
    }
  });
});
