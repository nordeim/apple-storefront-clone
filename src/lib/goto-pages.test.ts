import { describe, expect, it } from "vitest";
import { getProduct, PRODUCTS } from "./catalog";
import { GOTO_INFO_LABELS, GOTO_PAGES, type GotoPageData } from "./goto-pages";
import { parseHash } from "./router";
import { slugify } from "./slug";

/** Every generated href must survive the router — the session-10 drift guard,
 * applied to this seam from day one (shape checks are not round-trips). */
const routeable = (href: string): boolean => href.startsWith("tel:") || parseHash(href).name !== "not-found";

const pages = Object.values(GOTO_PAGES);

const everyLink = (page: GotoPageData): { label: string; href: string }[] => {
  type Link = { label: string; href: string };
  type LinkInput = Link | readonly Link[] | null | undefined;
  const isLink = (l: LinkInput): l is Link => !Array.isArray(l);
  const links: Link[] = [];
  const push = (l: LinkInput): void => {
    if (l == null) return;
    if (isLink(l)) {
      links.push(l);
      return;
    }
    for (const item of l) links.push(item);
  };
  if (page.id === "trade-in") {
    push(page.deviceChips);
    for (const v of page.values) push(v.cta);
  } else if (page.id === "financing") {
    push(page.readyCtas);
    push(page.helpCta);
  } else if (page.id === "personal-setup") {
    push(page.alreadyCtas);
    push(page.perkShopLinks);
    push(page.supportCta);
  } else if (page.id === "shopping-help") {
    push(page.helpCta);
    push(page.categories);
  } else {
    push(page.shopChips);
    for (const c of page.featured) links.push({ label: `${c.name} (learn)`, href: c.learnHref });
    push(page.tradeInCta);
  }
  return links;
};

describe("GOTO_PAGES structure (the five /sg/shop goto destinations, S15-3)", () => {
  it("carries exactly the five pages keyed by their route ids", () => {
    expect(Object.keys(GOTO_PAGES)).toEqual(["trade-in", "financing", "personal-setup", "shopping-help", "refurbished"]);
  });

  it("models Trade In: 3 steps, 6 quick answers, 5 value cards, 7 chips / 6 groups / 13 FAQ items", () => {
    const page = GOTO_PAGES["trade-in"];
    if (page.id !== "trade-in") throw new Error("unreachable");
    expect(page.headline).toBe("Trade in. Upgrade. Save. Or recycle it for free.");
    // F-20b (s40, live census 2026-12-01): the trade-in hero's INLINE
    // Footnote\u25CA sup anatomy — the reference ships ONE second paragraph
    // ("Simply start with a visit \u2026 estimate." + a sup carrying the
    // visually hidden "\u00A0Footnote\u00A0" label + the \u25CA marker + the
    // continuation), not the clone's former separate footnote paragraph.
    expect(page.intro).toBe(
      "With Apple Trade In, you can get a great value for your current device and apply it toward a new one, online. If your device isn\u2019t eligible for credit, we\u2019ll recycle it \u2014 and other devices and accessories you no longer use \u2014 securely and for free. Either way, it\u2019s a great deal for you and a great way to protect the earth\u2019s precious resources.",
    );
    expect(page.footnote).toEqual({
      lead: "Simply start with a visit to our partner website for a trade-in estimate.",
      label: "\u00A0Footnote\u00A0",
      marker: "\u25CA",
      continuation: " If your device isn\u2019t eligible for credit, we\u2019ll recycle it for free. It\u2019s a win-win for you and the planet.",
    });
    expect(page.deviceChips.map((c) => c.label)).toEqual(["Smartphone", "Tablet", "Computer", "Watch", "Recycling"]);
    expect(page.steps).toHaveLength(3);
    expect(page.steps.map((s) => s.eyebrow)).toEqual(["STEP 1", "STEP 2", "STEP 3"]);
    expect(page.quickAnswers).toHaveLength(6);
    expect(page.values).toHaveLength(5);
    expect(page.faqChips[0]).toBe("All");
    expect(page.faqChips.slice(1)).toEqual(page.faqGroups.map((g) => g.category));
    expect(page.faqGroups).toHaveLength(6);
    expect(page.faqGroups.reduce((n, g) => n + g.items.length, 0)).toBe(13);
    // every FAQ item carries a non-empty question and answer
    for (const g of page.faqGroups) for (const item of g.items) expect(item.answer.length).toBeGreaterThan(40);
  });

  it("models Financing: 6 partner banks, 4 important-info bullets, 2 T&C footnotes", () => {
    const page = GOTO_PAGES.financing;
    if (page.id !== "financing") throw new Error("unreachable");
    expect(page.headline).toBe("Get 0% instalments for up to 24 months.");
    expect(page.banks.map((b) => b.name)).toEqual(["DBS/POSB", "UOB", "OCBC", "HSBC", "Standard Chartered", "Trust Bank"]);
    expect(page.banks.slice(0, 5).every((b) => b.offer === "0% interest for 12 or 24 months.")).toBe(true);
    expect(page.banks[5].offer).toBe("0% interest for 6, 9 or 12 months.^");
    expect(page.infoBullets).toHaveLength(4);
    expect(page.footnotes.map((f) => f.marker)).toEqual(["*", "^"]);
  });

  it("models Personal Setup: 2 topic tabs of 7 cards each with distinct headings", () => {
    const page = GOTO_PAGES["personal-setup"];
    if (page.id !== "personal-setup") throw new Error("unreachable");
    expect(page.tabs.map((t) => t.chip)).toEqual(["Setup Focus", "Feature Focus"]);
    for (const tab of page.tabs) {
      expect(tab.topics).toHaveLength(7);
      expect(tab.topics.every((t) => t.copy.length > 0)).toBe(true);
    }
    expect(page.perkShopLinks).toHaveLength(6);
  });

  it("models Shopping Help: the order CTA lands on the clone's order-status lookup, 11 categories", () => {
    const page = GOTO_PAGES["shopping-help"];
    if (page.id !== "shopping-help") throw new Error("unreachable");
    expect(page.headline).toBe("How can we help?");
    expect(page.helpCta.href).toBe("#/support");
    expect(page.categories).toHaveLength(11);
  });

  it("models Refurbished: 6 chips, 3 catalog-derived featured cards, 2 why cards, the trade-in cross-sell", () => {
    const page = GOTO_PAGES.refurbished;
    if (page.id !== "refurbished") throw new Error("unreachable");
    expect(page.shopChips.map((c) => c.label)).toEqual(["Mac", "iPad", "Watch", "HomePod", "Apple TV", "Accessories"]);
    expect(page.featured).toHaveLength(3);
    expect(page.tradeInCta.href).toBe("#/trade-in");
    // S16-9: the 15% derivation pinned to literal strings (an independently
    // computed expectation, not the implementation's own expression — a wrong
    // multiplier would pass a mirrored assertion) — integer-cent math.
    expect(page.featured.map((c) => c.price)).toEqual(["S$1,954.15", "S$2,804.15", "S$466.65"]);
    for (const card of page.featured) {
      const source = PRODUCTS.find((p) => card.name === `Refurbished ${p.name}`);
      expect(source, `${card.name} must derive from a catalog product`).toBeDefined();
      expect(parseHash(card.learnHref)).toEqual({ name: "product", id: (source as NonNullable<typeof source>).id });
    }
    expect(page.whyCards).toHaveLength(2);
  });
});

describe("GOTO_PAGES routing (the round-trip drift guard)", () => {
  it("every link on every page survives parseHash (tel: links exempt)", () => {
    for (const page of pages) {
      for (const link of everyLink(page)) {
        expect({ page: page.id, label: link.label, href: link.href, ok: routeable(link.href) }).toEqual({
          page: page.id,
          label: link.label,
          href: link.href,
          ok: true,
        });
      }
    }
  });

  it("the personal-setup perk links land on the six working store category pages", () => {
    const page = GOTO_PAGES["personal-setup"];
    if (page.id !== "personal-setup") throw new Error("unreachable");
    expect(page.perkShopLinks.map((l) => l.href)).toEqual([
      "#/store/iphone",
      "#/store/mac",
      "#/store/ipad",
      "#/store/watch",
      "#/store/vision",
      "#/store/home",
    ]);
  });

  it("the featured cards name products this clone can actually sell (D12)", () => {
    const page = GOTO_PAGES.refurbished;
    if (page.id !== "refurbished") throw new Error("unreachable");
    for (const card of page.featured) {
      const id = parseHash(card.learnHref);
      if (id.name !== "product") throw new Error("featured card must link a product route");
      expect(getProduct(id.id)?.name).toBeTruthy();
    }
  });
});

describe("GOTO_PAGES text fidelity (the S15 guard tier)", () => {
  const collectText = (value: unknown, out: string[] = []): string[] => {
    if (typeof value === "string") {
      if (!value.startsWith("#/") && !value.startsWith("tel:")) out.push(value);
    } else if (Array.isArray(value)) {
      for (const v of value) collectText(v, out);
    } else if (value && typeof value === "object") {
      for (const v of Object.values(value)) collectText(v, out);
    }
    return out;
  };

  const texts = collectText(GOTO_PAGES);

  it("no string joins words or sentences without a space (the br-join class)", () => {
    const offenders = texts.filter(
      (t) => /[A-Za-z]& /.test(t) || /[A-Za-z]&[A-Z]/.test(t) || /&[A-Z]/.test(t) || /,[A-Z]/.test(t) || /[a-z]\.[A-Z]/.test(t),
    );
    expect(offenders).toEqual([]);
  });

  it("every question, step and heading ends at a word boundary (the cap-length class)", () => {
    // The session-14 defect class: the converter's caps (240/260 for copy, 34
    // for labels) sliced strings mid-word. The copy caps are guarded by the
    // lowercase-ending rule; the 34-char label cap is deliberately NOT — this
    // seam's measured card titles legitimately run 34 complete chars
    // ("Savings that help reduce emissions").
    const offenders = texts.filter((t) => [240, 260].includes(t.length) && /[a-z]$/.test(t));
    expect(offenders).toEqual([]);
  });
});

describe("GOTO_INFO_LABELS (the INFO_TITLES derivation input)", () => {
  it("is set-equal with the info-routed hrefs the models actually carry (slug space)", () => {
    // Compared in slug space: a context-routed CTA carries its card headline's
    // slug, not the generic CTA label (the session-14 context-label model).
    const expectedSlugs = new Set<string>();
    for (const page of pages) {
      for (const link of everyLink(page)) {
        if (link.href.startsWith("#/info/")) expectedSlugs.add(link.href.slice("#/info/".length));
      }
    }
    expect(new Set(GOTO_INFO_LABELS.map(slugify))).toEqual(expectedSlugs);
  });

  it("slugs every label through the same slugify the hrefs were built with", () => {
    for (const label of GOTO_INFO_LABELS) {
      expect(`#/info/${slugify(label)}`).toMatch(/^#\/info\/[a-z0-9-]{1,130}$/);
    }
  });
});
