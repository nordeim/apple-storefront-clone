import { describe, expect, it } from "vitest";
import { PRODUCTS } from "./catalog";
import { MARKETING_ROUTE_CATEGORIES, parseHash, routeHref } from "./router";
import {
  MARKETING_INFO_LABELS,
  MARKETING_PAGES,
  type MarketingLineupTile,
  type MarketingPage,
  type MarketingSection,
} from "./marketing-pages";
import { slugify } from "./slug";

/** Every generated href must survive the router — the session-10 drift guard,
 * applied to this seam from day one (the S13-2 lesson: shape checks are not
 * round-trips). */
const routeable = (href: string): boolean => parseHash(href).name !== "not-found";

const PAGES = MARKETING_ROUTE_CATEGORIES.map((id) => MARKETING_PAGES[id]);

type SectionOfKind<K extends MarketingSection["kind"]> = Extract<MarketingSection, { kind: K }>;

const sectionsOf = <K extends MarketingSection["kind"]>(page: MarketingPage, kind: K): SectionOfKind<K>[] =>
  page.sections.filter((s): s is SectionOfKind<K> => s.kind === kind);

const lineupTiles = (page: MarketingPage): MarketingLineupTile[] => {
  const out: MarketingLineupTile[] = [];
  for (const section of sectionsOf(page, "lineup")) {
    for (const tab of section.tabs) out.push(...tab.tiles);
  }
  return out;
};

const everyHref = (page: MarketingPage): string[] => {
  const hrefs: string[] = [];
  for (const chip of page.chapternav) hrefs.push(chip.href);
  for (const section of page.sections) {
    if (section.kind === "lineup") {
      for (const tab of section.tabs) for (const t of tab.tiles) hrefs.push(t.learnHref, t.buyHref);
    } else if (section.kind === "valueprops") {
      if (section.headCta) hrefs.push(section.headCta.href);
      for (const r of section.rows) if (r.cta) hrefs.push(r.cta.href);
    } else if (section.kind === "cards") {
      for (const t of section.tiles) for (const c of t.ctas) hrefs.push(c.href);
    } else if (section.kind === "accordion") {
      for (const it of section.items) for (const c of it.ctas) hrefs.push(c.href);
    } else if (section.kind === "directory") {
      for (const l of section.links) hrefs.push(l.href);
    } else {
      for (const c of section.ctas) hrefs.push(c.href);
    }
  }
  return hrefs;
};

describe("MARKETING_PAGES (the reference's measured /sg/{x}/ marketing pages)", () => {
  it("carries the six nav-main pages with their measured titles and h1s (D17)", () => {
    expect(PAGES.map((p) => p.id)).toEqual(["mac", "ipad", "iphone", "watch", "vision", "home"]);
    expect(MARKETING_PAGES.mac.title).toBe("Mac");
    expect(MARKETING_PAGES.watch.title).toBe("Apple Watch");
    expect(MARKETING_PAGES.vision.title).toBe("Apple Vision Pro");
    for (const page of PAGES) expect(page.h1).toBe(page.title);
  });

  it("models each page's measured section sequence", () => {
    expect(MARKETING_PAGES.mac.sections.map((s) => s.kind)).toEqual([
      "lineup", "valueprops", "cards", "cards", "cards", "directory",
    ]);
    expect(MARKETING_PAGES.ipad.sections.map((s) => s.kind)).toEqual([
      "lineup", "valueprops", "cards", "cards", "directory",
    ]);
    expect(MARKETING_PAGES.iphone.sections.map((s) => s.kind)).toEqual([
      "cards", "lineup", "valueprops", "valueprops", "cards", "cards", "accordion", "directory",
    ]);
    expect(MARKETING_PAGES.watch.sections.map((s) => s.kind)).toEqual([
      "lineup", "valueprops", "cards", "cards", "directory",
    ]);
    // the vision page is hero-led: no line-up. S14-8 rebuilt it to the
    // measured reference structure: hero, foundation (3 intro statements),
    // design, the five experiences subsections (Entertainment / Productivity /
    // Photos and Videos / Connection / Apps), visionOS, technology, values,
    // and the two routers (accessories + developer) — 13 statements.
    expect(MARKETING_PAGES.vision.sections.map((s) => s.kind)).toEqual([
      "statement", "statement", "statement", "statement", "statement", "statement",
      "statement", "statement", "statement", "statement", "statement", "statement", "statement",
    ]);
    expect(MARKETING_PAGES.vision.sections.map((s) => s.heading)).toEqual([
      "New powerful M5 chip and comfortable Dual Knit Band.",
      null,
      "Take a closer look.",
      "Entertainment", "Productivity", "Photos and Videos", "Connection", "Apps",
      "visionOS", "Technology", "Values",
      "Explore Apple Vision Pro accessories.",
      "An exciting new platform. A world of new opportunities for developers.",
    ]);
    expect(MARKETING_PAGES.home.sections.map((s) => s.kind)).toEqual([
      "lineup", "valueprops", "statement", "cards", "directory",
    ]);
  });

  it("carries the measured chapternav chips (mac 11, ipad 10, iphone 10, watch 11; vision/home have none)", () => {
    expect(MARKETING_PAGES.mac.chapternav).toHaveLength(11);
    expect(MARKETING_PAGES.ipad.chapternav).toHaveLength(10);
    expect(MARKETING_PAGES.iphone.chapternav).toHaveLength(10);
    expect(MARKETING_PAGES.watch.chapternav).toHaveLength(11);
    expect(MARKETING_PAGES.vision.chapternav).toHaveLength(0);
    expect(MARKETING_PAGES.home.chapternav).toHaveLength(0);
    // badge extraction: the reference's "New" chips
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook Pro")?.isNew).toBe(true);
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Apple Watch Nike")?.isNew).toBe(true);
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Compare")?.isNew).toBe(false);
  });

  it("routes the chapternav's special families (Accessories -> the grid, Shop X -> the store, catalog names -> products)", () => {
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Accessories")?.href).toBe("#/store/mac/accessories");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Shop Mac")?.href).toBe("#/store/mac");
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Accessories")?.href).toBe("#/store/watch/accessories");
    // the family labels that name clone catalog products route to them (D6)
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook Pro")?.href).toBe("#/product/macbook-pro-m6");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone Duo")?.href).toBe("#/product/iphone-duo");
    // F-6 (session 26): the seven new mac catalog products convert their
    // chapternav chips from generated info pages to the clone's own product
    // routes (the familyLink rule).
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook Neo")?.href).toBe("#/product/macbook-neo");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook Air")?.href).toBe("#/product/macbook-air");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "iMac")?.href).toBe("#/product/imac");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Mac mini")?.href).toBe("#/product/mac-mini");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Mac Studio")?.href).toBe("#/product/mac-studio");
    // the Displays family carries no exact catalog name — it stays an info route
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Displays")?.href).toBe("#/info/displays");
    // F-7 (session 27): the three new ipad catalog products convert their
    // chapternav chips from generated info pages to the clone's own product
    // routes (the familyLink rule); iPad keeps its product route
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad Pro")?.href).toBe("#/product/ipad-pro");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad Air")?.href).toBe("#/product/ipad-air");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad mini")?.href).toBe("#/product/ipad-mini");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad")?.href).toBe("#/product/ipad");
    // Apple Pencil/Keyboards carry no exact catalog names — they stay info routes
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "Apple Pencil")?.href).toBe("#/info/apple-pencil");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "Keyboards")?.href).toBe("#/info/keyboards");
  });

  // F-8 (session 28): the four new iphone catalog products convert their
  // chapternav chips from generated info pages to the clone's own product
  // routes (the familyLink rule); Duo/18 Pro keep theirs
  it("routes the iphone chapternav chips to the clone's own product routes (F-8)", () => {
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone Duo")?.href).toBe("#/product/iphone-duo");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone 18 Pro")?.href).toBe("#/product/iphone-18-pro");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone Air")?.href).toBe("#/product/iphone-air");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone 17")?.href).toBe("#/product/iphone-17");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone 17e")?.href).toBe("#/product/iphone-17e");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone 16")?.href).toBe("#/product/iphone-16");
    // Compare/Accessories/Shop iPhone carry no exact catalog names — they keep their routes
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "Compare")?.href).toBe("#/info/compare");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "Shop iPhone")?.href).toBe("#/store/iphone");
  });

  // F-9 (session 29): the two new watch catalog products convert their
  // chapternav chips from generated info pages to the clone's own product
  // routes (the familyLink rule); Nike/Hermès carry no exact catalog names —
  // they keep their info routes (the reference's own family rows)
  it("routes the watch chapternav chips to the clone's own product routes (F-9)", () => {
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Apple Watch Series 12")?.href).toBe("#/product/apple-watch-series-12");
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Apple Watch Ultra 4")?.href).toBe("#/product/apple-watch-ultra-4");
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Apple Watch SE 3")?.href).toBe("#/product/apple-watch-se-3");
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Apple Watch Nike")?.href).toBe("#/info/apple-watch-nike");
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Apple Watch Hermès")?.href).toBe("#/info/apple-watch-herm-s");
  });

  // F-9 (session 29): the watch page's closing links directory routes the two
  // converted model rows to the product pages; the family rows stay info
  it("routes the watch directory rows to the clone's own product routes (F-9)", () => {
    const directory = sectionsOf(MARKETING_PAGES.watch, "directory")[0];
    expect(directory.links.find((l) => l.label === "Apple Watch Series 12")?.href).toBe("#/product/apple-watch-series-12");
    expect(directory.links.find((l) => l.label === "Apple Watch Ultra 4")?.href).toBe("#/product/apple-watch-ultra-4");
    expect(directory.links.find((l) => l.label === "Apple Watch SE 3")?.href).toBe("#/product/apple-watch-se-3");
    expect(directory.links.find((l) => l.label === "Apple Watch Nike")?.href).toBe("#/info/apple-watch-nike");
    expect(directory.links.find((l) => l.label === "Apple Watch Hermès")?.href).toBe("#/info/apple-watch-herm-s");
  });

  // F-10 (session 30): the home page's closing links directory routes the two
  // converted model rows to the product pages
  it("routes the home directory rows to the clone's own product routes (F-10)", () => {
    const directory = sectionsOf(MARKETING_PAGES.home, "directory")[0];
    expect(directory.links.find((l) => l.label === "Apple HomeView")?.href).toBe("#/product/apple-homeview");
    expect(directory.links.find((l) => l.label === "Apple TV 4K")?.href).toBe("#/product/apple-tv-4k");
    expect(directory.links.find((l) => l.label === "HomePod mini 2")?.href).toBe("#/product/homepod-mini-2");
    expect(directory.links.find((l) => l.label === "HomePod")?.href).toBe("#/product/homepod");
    expect(directory.links.find((l) => l.label === "Shop Home")?.href).toBe("#/store/home");
  });

  it("carries the measured line-up galleries (mac 4 tabs 9/4/3/2; the others single-tab)", () => {
    const macLineup = sectionsOf(MARKETING_PAGES.mac, "lineup")[0];
    expect(macLineup.tabs.map((t) => t.chip)).toEqual(["All products", "Laptops", "Desktops", "Displays"]);
    expect(macLineup.tabs.map((t) => t.tiles.length)).toEqual([9, 4, 3, 2]);
    expect(lineupTiles(MARKETING_PAGES.ipad)).toHaveLength(4);
    expect(lineupTiles(MARKETING_PAGES.iphone)).toHaveLength(6);
    expect(lineupTiles(MARKETING_PAGES.watch)).toHaveLength(3);
    expect(lineupTiles(MARKETING_PAGES.home)).toHaveLength(4);
  });

  it("D10: a productId tile never carries a measured price — the rendered price derives from this clone's catalog", () => {
    for (const page of PAGES) {
      for (const tile of lineupTiles(page)) {
        if (tile.productId) {
          expect(tile.measuredPrice, `${page.id}: ${tile.name}`).toBeNull();
          expect(PRODUCTS.find((p) => p.id === tile.productId), `${page.id}: ${tile.productId}`).toBeTruthy();
        }
      }
      for (const section of sectionsOf(page, "cards")) {
        for (const tile of section.tiles) {
          if (tile.productId) {
            expect(tile.measuredPrice, `${page.id}: ${tile.headline}`).toBeNull();
            expect(PRODUCTS.find((p) => p.id === tile.productId), `${page.id}: ${tile.productId}`).toBeTruthy();
          }
        }
      }
    }
  });

  it("D12: every productId tile's Buy CTA deep-links the working configurator of THAT product", () => {
    for (const page of PAGES) {
      for (const tile of lineupTiles(page)) {
        if (!tile.productId) continue;
        expect(tile.buyHref, `${page.id}: ${tile.name}`).toBe(routeHref.productBuy(tile.productId));
        expect(tile.learnHref).toBe(routeHref.product(tile.productId));
      }
    }
  });

  it("derives the catalog matches the reference's line-up actually names (the D17 conversion map)", () => {
    // the "All products" tab (index 0) is the canonical line-up; the Laptops
    // tab repeats the two MacBook Pros. F-6 (session 26): the seven new mac
    // catalog products convert their tiles — the full nine-model line-up now
    // routes to the clone's own product pages.
    const macAll = sectionsOf(MARKETING_PAGES.mac, "lineup")[0].tabs[0].tiles.filter((t) => t.productId).map((t) => t.productId);
    expect(macAll).toEqual([
      "macbook-neo",
      "macbook-air",
      "macbook-pro-m6",
      "macbook-pro-proled",
      "imac",
      "mac-mini",
      "mac-studio",
      "studio-display",
      "studio-display-xdr",
    ]);
    const iphone = lineupTiles(MARKETING_PAGES.iphone).filter((t) => t.productId).map((t) => t.productId);
    // F-8 (session 28): the iphone line-up converts fully — the six tiles are
    // productId cards in the measured order (Duo/18 Pro/Air/17/17e/16)
    expect(iphone).toEqual(["iphone-duo", "iphone-18-pro", "iphone-air", "iphone-17", "iphone-17e", "iphone-16"]);
    const airTile = lineupTiles(MARKETING_PAGES.iphone).find((t) => t.productId === "iphone-air");
    expect(airTile?.measuredPrice).toBeNull();
    expect(airTile?.badge).toBeNull();
    const home = lineupTiles(MARKETING_PAGES.home).filter((t) => t.productId).map((t) => t.productId);
    // F-10 (session 30): the home line-up converts fully — the four tiles are
    // productId cards in the measured order (HomeView/TV 4K/mini 2/HomePod)
    expect(home).toEqual(["apple-homeview", "apple-tv-4k", "homepod-mini-2", "homepod"]);
    const mini2Tile = lineupTiles(MARKETING_PAGES.home).find((t) => t.productId === "homepod-mini-2");
    expect(mini2Tile?.measuredPrice).toBeNull();
    expect(mini2Tile?.badge).toBe("New");
    const homepodTile = lineupTiles(MARKETING_PAGES.home).find((t) => t.productId === "homepod");
    expect(homepodTile?.measuredPrice).toBeNull();
    expect(homepodTile?.badge).toBeNull();
    const watch = lineupTiles(MARKETING_PAGES.watch).filter((t) => t.productId).map((t) => t.productId);
    // F-9 (session 29): the watch line-up converts fully — the three tiles are
    // productId cards in the measured order (Series 12/Ultra 4/SE 3)
    expect(watch).toEqual(["apple-watch-series-12", "apple-watch-ultra-4", "apple-watch-se-3"]);
    const ultraTile = lineupTiles(MARKETING_PAGES.watch).find((t) => t.productId === "apple-watch-ultra-4");
    expect(ultraTile?.measuredPrice).toBeNull();
    expect(ultraTile?.badge).toBe("New");
    const seTile = lineupTiles(MARKETING_PAGES.watch).find((t) => t.productId === "apple-watch-se-3");
    expect(seTile?.measuredPrice).toBeNull();
    expect(seTile?.badge).toBeNull();
    const ipad = lineupTiles(MARKETING_PAGES.ipad).filter((t) => t.productId).map((t) => t.productId);
    // F-7 (session 27): the ipad line-up converts fully — the four tiles are
    // productId cards in the measured order (iPad Pro/Air/iPad/mini)
    expect(ipad).toEqual(["ipad-pro", "ipad-air", "ipad", "ipad-mini"]);
    const miniTile = lineupTiles(MARKETING_PAGES.ipad).find((t) => t.productId === "ipad-mini");
    expect(miniTile?.measuredPrice).toBeNull();
    expect(miniTile?.badge).toBe("New");
    // the iPhone Duo hero tiles are productId cards too
    const hero = sectionsOf(MARKETING_PAGES.iphone, "cards")[0];
    expect(hero.tiles.filter((t) => t.productId).map((t) => t.productId)).toEqual(["iphone-duo", "iphone-18-pro"]);
  });

  it("MARKETING_INFO_LABELS set-equality: exactly every #/info/ label the pages render (the S10-1 guard)", () => {
    const expected = new Set<string>();
    for (const page of PAGES) {
      for (const href of everyHref(page)) {
        if (!href.startsWith("#/info/")) continue;
        const slug = href.replace("#/info/", "");
        const label = MARKETING_INFO_LABELS.find((l) => slugify(l.label) === slug);
        expect(label, `${page.id}: no label for ${slug}`).toBeTruthy();
        if (label) expected.add(label.label);
      }
    }
    expect(new Set(MARKETING_INFO_LABELS.map((l) => l.label))).toEqual(expected);
    // every entry's href is the info route of its own label (the shape the
    // INFO_TITLES derivation filters on)
    for (const l of MARKETING_INFO_LABELS) {
      expect(l.href).toBe(routeHref.info(slugify(l.label)));
    }
  });

  it("round-trips every generated href through parseHash (no dead routes, no sitemap pollution)", () => {
    for (const page of PAGES) {
      for (const href of everyHref(page)) {
        expect(routeable(href), `${page.id}: dead href ${href}`).toBe(true);
      }
    }
  });
});

describe("MARKETING_PAGES text fidelity (the S14-3 guard)", () => {
  /** The session-13 converter capped CTA labels at 34 chars and accordion copy
   *  at 240/260 — 20 strings shipped cut mid-word, and its textContent capture
   *  joined the reference's <br>-split words and sentences ("bestplace",
   *  "see.In"). A seam string is display text: this guard makes that artifact
   *  class unshippable. */
  const collectText = (value: unknown, out: string[] = []): string[] => {
    if (typeof value === "string") {
      if (!value.startsWith("#/")) out.push(value);
    } else if (Array.isArray(value)) {
      for (const v of value) collectText(v, out);
    } else if (value && typeof value === "object") {
      for (const v of Object.values(value)) collectText(v, out);
    }
    return out;
  };

  const texts = collectText([MARKETING_PAGES, MARKETING_INFO_LABELS]);

  it("S14-2: every line-up section carries at least one tab (the LineupGallery single-tab branch reads tabs[0])", () => {
    for (const page of PAGES) {
      for (const section of sectionsOf(page, "lineup")) {
        expect(section.tabs.length, `${page.id}: empty tabs`).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("no string ends mid-word at a converter cap length (34/240/260 — the F1 class)", () => {
    const offenders = texts.filter(
      (t) => [34, 240, 260].includes(t.trimEnd().length) && /[a-z]$/.test(t.trimEnd()),
    );
    expect(offenders).toEqual([]);
  });

  it("no string joins two sentences without a space (the br-capture class, e.g. 'see.In')", () => {
    const offenders = texts.filter((t) => /[a-z]\.[A-Z]/.test(t));
    expect(offenders).toEqual([]);
  });

  it("no string carries the known word joins ('bestplace', 'towatch', 'sportsand', 'soundin', 'loveto')", () => {
    const offenders = texts.filter((t) => /bestplace|towatch|sportsand|soundin|loveto/.test(t));
    expect(offenders).toEqual([]);
  });
});
