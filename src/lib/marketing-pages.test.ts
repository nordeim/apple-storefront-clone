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

/** The display heading of any section (the F-26 re-shape: the valueprops
 * sections carry headingLines; every other kind keeps its heading). */
const headOf = (s: MarketingSection): string | null =>
  s.kind === "valueprops" ? s.headingLines.join(" ") : s.heading;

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
    } else if (section.kind === "cards") {
      for (const t of section.tiles) for (const c of t.ctas) hrefs.push(c.href);
    } else if (section.kind === "accordion") {
      for (const it of section.items) for (const c of it.ctas) hrefs.push(c.href);
    } else if (section.kind === "directory") {
      for (const group of section.groups) for (const l of group.links) hrefs.push(l.href);
    } else {
      for (const c of section.ctas) hrefs.push(c.href);
    }
  }
  return hrefs;
};

describe("MARKETING_PAGES (the reference's measured /sg/{x}/ marketing pages)", () => {
  it("carries the six nav-main pages with their measured titles and h1s (D17; F-20a the title/h1 byte split)", () => {
    expect(PAGES.map((p) => p.id)).toEqual(["mac", "ipad", "iphone", "watch", "vision", "home"]);
    expect(MARKETING_PAGES.mac.title).toBe("Mac");
    expect(MARKETING_PAGES.watch.title).toBe("Apple Watch");
    expect(MARKETING_PAGES.vision.title).toBe("Apple Vision Pro");
    // F-20a (s40, live census 2026-12-01): the reference's own titles ship
    // REGULAR forms while the watch/vision h1s ship NBSP joins (the F-19a
    // title/h1 split, measured on /sg/watch/ "Apple Watch - Apple (SG)"
    // + h1 "Apple\u00A0Watch" and /sg/vision/ "Apple Vision Pro - Apple
    // (SG)" + h1 "Apple\u00A0Vision\u00A0Pro") — the other four pages'
    // h1s equal their titles (measured).
    expect(MARKETING_PAGES.mac.h1).toBe("Mac");
    expect(MARKETING_PAGES.ipad.h1).toBe("iPad");
    expect(MARKETING_PAGES.iphone.h1).toBe("iPhone");
    expect(MARKETING_PAGES.watch.h1).toBe("Apple\u00A0Watch");
    expect(MARKETING_PAGES.vision.h1).toBe("Apple\u00A0Vision\u00A0Pro");
    expect(MARKETING_PAGES.home.h1).toBe("Home");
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
    expect(MARKETING_PAGES.vision.sections.map((s) => headOf(s))).toEqual([
      "New powerful M5\u00A0chip and comfortable\u00A0Dual\u00A0Knit\u00A0Band.",
      null,
      "Take a closer\u00A0look.",
      "Entertainment", "Productivity", "Photos and Videos", "Connection", "Apps",
      "visionOS", "Technology", "Values",
      "Explore Apple\u00A0Vision\u00A0Pro accessories.",
      "An exciting new platform. A world of new opportunities for\u00A0developers.",
    ]);
    expect(MARKETING_PAGES.home.sections.map((s) => s.kind)).toEqual([
      "lineup", "valueprops", "statement", "cards", "directory",
    ]);
  });

  it("carries the measured chapternav chips (mac 11, ipad 10, iphone 10, watch 11, home 7; vision has none)", () => {
    expect(MARKETING_PAGES.mac.chapternav).toHaveLength(11);
    expect(MARKETING_PAGES.ipad.chapternav).toHaveLength(10);
    expect(MARKETING_PAGES.iphone.chapternav).toHaveLength(10);
    expect(MARKETING_PAGES.watch.chapternav).toHaveLength(11);
    // F-22 (s42, live census 2026-12-01): the reference's home page NOW
    // ships a 7-chip chapternav (nav[aria-label="Home family"]) — the D17-era
    // "home carries none" record was stale; vision stays none (re-verified).
    expect(MARKETING_PAGES.home.chapternav).toHaveLength(7);
    expect(MARKETING_PAGES.vision.chapternav).toHaveLength(0);
    // badge extraction: the reference's "New" chips
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook\u00A0Pro")?.isNew).toBe(true);
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Apple Watch Nike")?.isNew).toBe(true);
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Compare")?.isNew).toBe(false);
  });

  it("F-22: the home chapternav carries the measured 7 chips (the NBSP forms + the three New badges + the mapped hrefs)", () => {
    // measured live on /sg/home/ (nav[aria-label="Home family"]): the first
    // three chips carry the reference's "New" badges; "Home app" ships a
    // REGULAR space (the reference's own inverse); every href maps to the
    // clone's existing home family routes (no new route — the Home app info
    // page is already seeded via the flyout seam).
    expect(MARKETING_PAGES.home.chapternav).toEqual([
      { label: "Apple\u00A0HomeView", isNew: true, href: "#/product/apple-homeview", icon: "homeview" },
      { label: "Apple\u00A0TV\u00A04K", isNew: true, href: "#/product/apple-tv-4k", icon: "tv" },
      { label: "HomePod\u00A0mini\u00A02", isNew: true, href: "#/product/homepod-mini-2", icon: "homepod-mini" },
      { label: "HomePod", isNew: false, href: "#/product/homepod", icon: "homepod" },
      { label: "Accessories", isNew: false, href: "#/store/home/accessories", icon: "accessories" },
      { label: "Shop\u00A0Home", isNew: false, href: "#/store/home", icon: "shop-bag" },
      { label: "Home app", isNew: false, href: "#/info/home-app", icon: "home-app" },
    ]);
  });

  it("routes the chapternav's special families (Accessories -> the grid, Shop X -> the store, catalog names -> products)", () => {
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Accessories")?.href).toBe("#/store/mac/accessories");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Shop Mac")?.href).toBe("#/store/mac");
    expect(MARKETING_PAGES.watch.chapternav.find((c) => c.label === "Accessories")?.href).toBe("#/store/watch/accessories");
    // the family labels that name clone catalog products route to them (D6)
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook\u00A0Pro")?.href).toBe("#/product/macbook-pro-m6");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone\u00A0Duo")?.href).toBe("#/product/iphone-duo");
    // F-6 (session 26): the seven new mac catalog products convert their
    // chapternav chips from generated info pages to the clone's own product
    // routes (the familyLink rule).
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook\u00A0Neo")?.href).toBe("#/product/macbook-neo");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "MacBook\u00A0Air")?.href).toBe("#/product/macbook-air");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "iMac")?.href).toBe("#/product/imac");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Mac\u00A0mini")?.href).toBe("#/product/mac-mini");
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Mac\u00A0Studio")?.href).toBe("#/product/mac-studio");
    // the Displays family carries no exact catalog name — it stays an info route
    expect(MARKETING_PAGES.mac.chapternav.find((c) => c.label === "Displays")?.href).toBe("#/info/displays");
    // F-7 (session 27): the three new ipad catalog products convert their
    // chapternav chips from generated info pages to the clone's own product
    // routes (the familyLink rule); iPad keeps its product route
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad\u00A0Pro")?.href).toBe("#/product/ipad-pro");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad\u00A0Air")?.href).toBe("#/product/ipad-air");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad\u00A0mini")?.href).toBe("#/product/ipad-mini");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "iPad")?.href).toBe("#/product/ipad");
    // Apple Pencil/Keyboards carry no exact catalog names — they stay info routes
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "Apple\u00A0Pencil")?.href).toBe("#/info/apple-pencil");
    expect(MARKETING_PAGES.ipad.chapternav.find((c) => c.label === "Keyboards")?.href).toBe("#/info/keyboards");
  });

  // F-8 (session 28): the four new iphone catalog products convert their
  // chapternav chips from generated info pages to the clone's own product
  // routes (the familyLink rule); Duo/18 Pro keep theirs
  it("routes the iphone chapternav chips to the clone's own product routes (F-8)", () => {
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone\u00A0Duo")?.href).toBe("#/product/iphone-duo");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone\u00A018\u00A0Pro")?.href).toBe("#/product/iphone-18-pro");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone\u00A0Air")?.href).toBe("#/product/iphone-air");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone\u00A017")?.href).toBe("#/product/iphone-17");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone\u00A017e")?.href).toBe("#/product/iphone-17e");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "iPhone\u00A016")?.href).toBe("#/product/iphone-16");
    // Compare/Accessories/Shop iPhone carry no exact catalog names — they keep their routes
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "Compare")?.href).toBe("#/info/compare");
    expect(MARKETING_PAGES.iphone.chapternav.find((c) => c.label === "Shop\u00A0iPhone")?.href).toBe("#/store/iphone");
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
    const links = directory.groups.flatMap((g) => g.links);
    expect(links.find((l) => l.label === "Apple Watch Series 12")?.href).toBe("#/product/apple-watch-series-12");
    expect(links.find((l) => l.label === "Apple Watch Ultra 4")?.href).toBe("#/product/apple-watch-ultra-4");
    expect(links.find((l) => l.label === "Apple Watch SE 3")?.href).toBe("#/product/apple-watch-se-3");
    // F-21: the family rows re-byted to the measured NBSP join forms
    expect(links.find((l) => l.label === "Apple\u00A0Watch\u00A0Nike")?.href).toBe("#/info/apple-watch-nike");
    expect(links.find((l) => l.label === "Apple\u00A0Watch\u00A0Hermès")?.href).toBe("#/info/apple-watch-herm-s");
  });

  // F-10 (session 30): the home page's closing links directory routes the two
  // converted model rows to the product pages
  it("routes the home directory rows to the clone's own product routes (F-10)", () => {
    const directory = sectionsOf(MARKETING_PAGES.home, "directory")[0];
    const links = directory.groups.flatMap((g) => g.links);
    expect(links.find((l) => l.label === "Apple HomeView")?.href).toBe("#/product/apple-homeview");
    // F-21: the row re-byted to the measured NBSP join form
    expect(links.find((l) => l.label === "Apple\u00A0TV\u00A04K")?.href).toBe("#/product/apple-tv-4k");
    expect(links.find((l) => l.label === "HomePod mini 2")?.href).toBe("#/product/homepod-mini-2");
    expect(links.find((l) => l.label === "HomePod")?.href).toBe("#/product/homepod");
    expect(links.find((l) => l.label === "Shop Home")?.href).toBe("#/store/home");
  });

  // F-21 (s41, live census 2026-12-01): the closing-directory GROUP shapes —
  // the D44 caution note ("the census cut at the first 10 links per
  // directory") paid with the FULL-directory census: the reference ships a
  // grouped, large-type directory (a VISIBLE 48px h2 + three h3-headed group
  // columns of 28px links — see the renderer/CSS re-model), not the clone's
  // former flat one-hidden-heading strip. Pinned per page: the h2 form, the
  // group headings, the FULL per-group link lists (byte-exact — \u00A0 joins
  // where the reference ships them), and the measured variant fields.
  it("F-21: the mac closing directory carries the measured 3-group shape (10/5/11 links)", () => {
    const directory = sectionsOf(MARKETING_PAGES.mac, "directory")[0];
    expect(directory.heading).toBe("Mac");
    expect(directory.groups.map((g) => g.heading)).toEqual(["Explore Mac", "Shop Mac", "More from Mac"]);
    expect(directory.groups.map((g) => g.links.map((l) => l.label))).toEqual([
      ["Explore All Mac", "MacBook Neo", "MacBook\u00A0Air", "MacBook\u00A0Pro", "iMac", "Mac\u00A0mini", "Mac\u00A0Studio", "Displays", "Compare Mac", "Switch from PC to Mac"],
      ["Shop Mac", "Mac Accessories", "Apple Trade In", "Financing", "Personal Setup"],
      ["Mac Support", "AppleCare", "macOS 27", "Apple Intelligence and Siri", "Apps by Apple", "Apple Creator Studio", "Better with iPhone", "iCloud+", "Mac for Business", "Education", "Apple at Work"],
    ]);
    expect(directory.pad).toBeUndefined();
    expect(directory.gap).toBeUndefined();
  });

  it("F-21: the ipad closing directory carries the measured 3-group shape (8/5/9 links)", () => {
    const directory = sectionsOf(MARKETING_PAGES.ipad, "directory")[0];
    expect(directory.heading).toBe("iPad");
    expect(directory.groups.map((g) => g.heading)).toEqual(["Explore iPad", "Shop iPad", "More from iPad"]);
    expect(directory.groups.map((g) => g.links.map((l) => l.label))).toEqual([
      ["Explore All iPad", "iPad\u00A0Pro", "iPad\u00A0Air", "iPad", "iPad\u00A0mini", "Apple\u00A0Pencil", "Keyboards", "Compare\u00A0iPad"],
      ["Shop iPad", "iPad Accessories", "Apple Trade In", "Financing", "Personal Setup"],
      ["iPad Support", "AppleCare", "iPadOS 27", "Apple Intelligence and Siri", "Apps by Apple", "Apple Creator Studio", "iCloud+", "Education", "Apple at Work"],
    ]);
    expect(directory.pad).toBeUndefined();
    expect(directory.gap).toBeUndefined();
  });

  it("F-21: the iphone closing directory carries the measured 3-group shape (9/5/10 links, the NBSP in the group heading)", () => {
    const directory = sectionsOf(MARKETING_PAGES.iphone, "directory")[0];
    expect(directory.heading).toBe("iPhone");
    // the reference's own inverse: every iphone link stays REGULAR while the
    // group heading carries the NBSP join
    expect(directory.groups.map((g) => g.heading)).toEqual(["Explore\u00A0iPhone", "Shop iPhone", "More from iPhone"]);
    expect(directory.groups.map((g) => g.links.map((l) => l.label))).toEqual([
      ["Explore All iPhone", "iPhone Duo", "iPhone 18 Pro", "iPhone Air", "iPhone 17", "iPhone 17e", "iPhone 16", "Compare iPhone", "Switch from Android"],
      ["Shop iPhone", "iPhone Accessories", "Apple Trade In", "Financing", "Personal Setup"],
      ["iPhone Support", "AppleCare", "iOS 27", "Apple Intelligence and Siri", "Apps by Apple", "iPhone Privacy", "Better with Mac", "iCloud+", "Wallet, Pay", "Apple at Work"],
    ]);
    expect(directory.pad).toBeUndefined();
    expect(directory.gap).toBe("compact");
  });

  it("F-21: the watch closing directory carries the measured 3-group shape (8/6/7 links, the NBSP h2 + the family links regular)", () => {
    const directory = sectionsOf(MARKETING_PAGES.watch, "directory")[0];
    // the reference's own h2 carries the NBSP join while the family links
    // (Series 12 / Ultra 4 / SE 3 / Straps / Accessories / For Your Kids)
    // stay REGULAR — the inverse of the rail forms' joins
    expect(directory.heading).toBe("Apple\u00A0Watch");
    expect(directory.groups.map((g) => g.heading)).toEqual(["Explore Watch", "Shop Watch", "More from Watch"]);
    expect(directory.groups.map((g) => g.links.map((l) => l.label))).toEqual([
      ["Explore All Apple\u00A0Watch", "Apple Watch Series 12", "Apple Watch Ultra 4", "Apple Watch SE 3", "Apple\u00A0Watch\u00A0Nike", "Apple\u00A0Watch\u00A0Hermès", "Compare Watch", "Why Apple\u00A0Watch"],
      ["Shop Apple\u00A0Watch", "Apple Watch Straps", "Apple Watch Accessories", "Apple Trade In", "Financing", "Personal Setup"],
      ["Apple\u00A0Watch Support", "AppleCare", "watchOS 27", "Apple Watch For Your Kids", "Apps by Apple", "Apple Fitness+", "Education"],
    ]);
    expect(directory.pad).toBeUndefined();
    expect(directory.gap).toBeUndefined();
  });

  it("F-21: the home closing directory carries the measured 3-group shape (5/3/8 links, the compact variants)", () => {
    const directory = sectionsOf(MARKETING_PAGES.home, "directory")[0];
    expect(directory.heading).toBe("Home");
    expect(directory.groups.map((g) => g.heading)).toEqual(["Explore Home", "Shop Home", "More from Home"]);
    expect(directory.groups.map((g) => g.links.map((l) => l.label))).toEqual([
      ["Explore Home", "Apple HomeView", "Apple\u00A0TV\u00A04K", "HomePod", "HomePod mini 2"],
      ["Shop Home", "Shop Home Accessories", "Personal Setup"],
      ["Home Support", "AppleCare for Apple TV", "AppleCare for HomePod", "Apple\u00A0TV app", "Apple TV", "Home app", "Apple Music", "AirPlay"],
    ]);
    // the home page ships BOTH measured compact variants (the 112/96/56px
    // section padding + the 14/6/−2px header gap + the 26px mobile group gap)
    expect(directory.pad).toBe("compact");
    expect(directory.gap).toBe("compact");
  });

  it("F-21: the vision page ships NO closing directory (the reference's own shape — verified live: no Index/index-groups nav)", () => {
    expect(sectionsOf(MARKETING_PAGES.vision, "directory")).toEqual([]);
  });

  // F-21 (s41, the second census pass): the reference's own ITEM-LEVEL
  // typography split, measured per item — the Explore group's product rows
  // ship the BIG form (the reference's "itemElevated" 28/24/21px scale) while
  // the Compare row + the utility rows and the ENTIRE Shop/More-from groups
  // ship the SMALL form (17/17/14px), and the Compare row carries the
  // measured separator gap above it (30/22/19px per breakpoint — the iphone
  // page's own 31px desktop form).
  it("F-21: the mac directory's big/small split + the compare separator (8 big, Compare + Switch small)", () => {
    const [g0, g1, g2] = sectionsOf(MARKETING_PAGES.mac, "directory")[0].groups;
    expect(g0.links.map((l) => l.big ?? false)).toEqual([true, true, true, true, true, true, true, true, false, false]);
    expect(g0.links.map((l) => l.sep)).toEqual([undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, "default", undefined]);
    expect(g1.links.every((l) => !l.big && l.sep === undefined)).toBe(true);
    expect(g2.links.every((l) => !l.big && l.sep === undefined)).toBe(true);
  });

  it("F-21: the ipad directory's big/small split (7 big, Compare small)", () => {
    const [g0, g1, g2] = sectionsOf(MARKETING_PAGES.ipad, "directory")[0].groups;
    expect(g0.links.map((l) => l.big ?? false)).toEqual([true, true, true, true, true, true, true, false]);
    expect(g0.links.map((l) => l.sep)).toEqual([undefined, undefined, undefined, undefined, undefined, undefined, undefined, "default"]);
    expect(g1.links.every((l) => !l.big)).toBe(true);
    expect(g2.links.every((l) => !l.big)).toBe(true);
  });

  it("F-21: the iphone directory's big/small split (7 big) + the TALL 31px compare separator", () => {
    const [g0] = sectionsOf(MARKETING_PAGES.iphone, "directory")[0].groups;
    expect(g0.links.map((l) => l.big ?? false)).toEqual([true, true, true, true, true, true, true, false, false]);
    expect(g0.links.map((l) => l.sep)).toEqual([undefined, undefined, undefined, undefined, undefined, undefined, undefined, "tall", undefined]);
  });

  it("F-21: the watch directory's big/small split (6 big, Compare + Why small)", () => {
    const [g0] = sectionsOf(MARKETING_PAGES.watch, "directory")[0].groups;
    expect(g0.links.map((l) => l.big ?? false)).toEqual([true, true, true, true, true, true, false, false]);
    expect(g0.links.map((l) => l.sep)).toEqual([undefined, undefined, undefined, undefined, undefined, undefined, "default", undefined]);
  });

  it("F-21: the home directory ships the big form on every Explore row (no compare row, no separator)", () => {
    const [g0, g1, g2] = sectionsOf(MARKETING_PAGES.home, "directory")[0].groups;
    expect(g0.links.every((l) => l.big === true && l.sep === undefined)).toBe(true);
    expect(g1.links.every((l) => !l.big && l.sep === undefined)).toBe(true);
    expect(g2.links.every((l) => !l.big && l.sep === undefined)).toBe(true);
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

describe("MARKETING_PAGES F-20 name-form corpus (s40, live census 2026-12-01)", () => {
  // The reference's own no-wrap typography per surface: the chapternav
  // labels, the h1s, the section heads, the hero card headlines, the
  // line-up tile names, the valueprops row titles and the continuity
  // accordion heads each carry their own measured bytes — the reference's
  // per-surface inconsistency is total (the same product ships
  // "iPhone␣Duo" on its chapternav, regular "iPhone Duo" on its closing
  // directory), so every surface pins its own forms; never promote one
  // surface's form to a canonical form (the F-18 lesson). The `title`
  // fields stay REGULAR (the measured title/h1 split, pinned above).

  it("carries the measured chapternav label forms (the NBSP joins)", () => {
    expect(MARKETING_PAGES.mac.chapternav.map((c) => c.label)).toEqual([
      "MacBook\u00A0Neo",
      "MacBook\u00A0Air",
      "MacBook\u00A0Pro",
      "iMac",
      "Mac\u00A0mini",
      "Mac\u00A0Studio",
      "Compare",
      "Displays",
      "Accessories",
      "Shop Mac",
      "Golden\u00A0Gate",
    ]);
    expect(MARKETING_PAGES.ipad.chapternav.map((c) => c.label)).toEqual([
      "iPad\u00A0Pro",
      "iPad\u00A0Air",
      "iPad",
      "iPad\u00A0mini",
      "Compare",
      "Apple\u00A0Pencil",
      "Keyboards",
      "Accessories",
      "iPadOS\u00A027",
      "Shop\u00A0iPad",
    ]);
    expect(MARKETING_PAGES.iphone.chapternav.map((c) => c.label)).toEqual([
      "iPhone\u00A0Duo",
      "iPhone\u00A018\u00A0Pro",
      "iPhone\u00A0Air",
      "iPhone\u00A017",
      "iPhone\u00A017e",
      "iPhone\u00A016",
      "Compare",
      "Accessories",
      "Shop\u00A0iPhone",
      "iOS\u00A027",
    ]);
    // the watch family labels ship REGULAR "Apple Watch …" on the
    // chapternav (the two-span chapternav label anatomy — its own form,
    // the inverse of the line-up tiles' "Apple\u00A0Watch …" below)
    expect(MARKETING_PAGES.watch.chapternav.map((c) => c.label)).toEqual([
      "Apple Watch Series 12",
      "Apple Watch Ultra 4",
      "Apple Watch SE 3",
      "Apple Watch Nike",
      "Apple Watch Herm\u00E8s",
      "Compare",
      "Straps",
      "Accessories",
      "Apple\u00A0Fitness+",
      "Shop Watch",
      "watchOS\u00A027",
    ]);
  });

  it("carries the measured section-head forms (the NBSP-bearing heads)", () => {
    // mac: the "Unlock the world of␣Apple." head
    expect(sectionsOf(MARKETING_PAGES.mac, "cards")[0].heading).toBe("Switch to Mac.");
    expect(sectionsOf(MARKETING_PAGES.mac, "cards")[2].heading).toBe("Unlock the world of\u00A0Apple.");
    // iphone: "Upgrade to␣iPhone."
    expect(MARKETING_PAGES.iphone.sections.map((s) => headOf(s))).toContain("Upgrade to\u00A0iPhone.");
    // watch: the four NBSP-bearing heads + the final directory band
    expect(MARKETING_PAGES.watch.sections.map((s) => headOf(s))).toEqual([
      "Explore the line-up.",
      "Why Apple is the best place to buy Apple\u00A0Watch.",
      "Apple\u00A0Watch essentials.",
      "Made for each\u00A0other.",
      "Apple\u00A0Watch",
    ]);
    // vision: the Revolutionary head (the Technology statement's first
    // paragraph pin lives in the statement corpus below)
    // home: the two statement heads
    expect(MARKETING_PAGES.home.sections.map((s) => headOf(s))).toEqual([
      "Explore the lineup.",
      "Why Apple is the best place to shop Apple\u00A0Home.",
      "Get to know Apple\u00A0Home.",
      "Home accessories.",
      "Home",
    ]);
  });

  it("carries the measured hero card headlines + line-up tile names", () => {
    // iphone: the two hero cards + the six line-up tiles all ship the
    // NBSP-joined product forms
    const hero = sectionsOf(MARKETING_PAGES.iphone, "cards")[0];
    expect(hero.tiles.map((t) => t.headline)).toEqual(["iPhone\u00A0Duo", "iPhone\u00A018\u00A0Pro"]);
    expect(lineupTiles(MARKETING_PAGES.iphone).map((t) => t.name)).toEqual([
      "iPhone\u00A0Duo",
      "iPhone\u00A018\u00A0Pro",
      "iPhone\u00A0Air",
      "iPhone\u00A017",
      "iPhone\u00A017e",
      "iPhone\u00A016",
    ]);
    // watch: the tiles join "Apple␣Watch" and leave the model words regular
    expect(lineupTiles(MARKETING_PAGES.watch).map((t) => t.name)).toEqual([
      "Apple\u00A0Watch Series 12",
      "Apple\u00A0Watch Ultra 4",
      "Apple\u00A0Watch SE 3",
    ]);
    // home: the tiles join every product family ("HomePod" is single-word)
    expect(lineupTiles(MARKETING_PAGES.home).map((t) => t.name)).toEqual([
      "Apple\u00A0HomeView",
      "Apple\u00A0TV\u00A04K",
      "HomePod\u00A0mini\u00A02",
      "HomePod",
    ]);
    // the other pages' tiles stay regular (unmeasured mac/ipad tile forms —
    // the D45 candidates): the mac/ipad line-ups keep their catalog names
    expect(lineupTiles(MARKETING_PAGES.ipad).map((t) => t.name)).toEqual([
      "iPad Pro",
      "iPad Air",
      "iPad",
      "iPad mini",
    ]);
  });

  it("carries the measured valueprops card titles + continuity accordion heads", () => {
    // iphone: BOTH valueprops sections ship the NBSP-joined feature-card
    // labels (the reference's own forms — the inverse of watch/ipad/mac's
    // regular cards, measured on the same pass)
    const iphoneProps = MARKETING_PAGES.iphone.sections.filter(
      (s): s is Extract<MarketingSection, { kind: "valueprops" }> => s.kind === "valueprops",
    );
    expect(iphoneProps).toHaveLength(2);
    for (const section of iphoneProps) {
      expect(section.cards.map((r) => r.title)).toContain("Apple\u00A0Trade\u00A0In");
      expect(section.cards.map((r) => r.title)).toContain("Apple\u00A0Store App");
    }
    // watch/ipad/mac cards stay REGULAR (measured — the inverse of iphone)
    expect(sectionsOf(MARKETING_PAGES.watch, "valueprops")[0].cards.map((r) => r.title)).toContain("Apple Trade In");
    expect(sectionsOf(MARKETING_PAGES.watch, "valueprops")[0].cards.map((r) => r.title)).toContain("Apple Store App");
    expect(sectionsOf(MARKETING_PAGES.mac, "valueprops")[0].cards.map((r) => r.title)).toContain("Apple Store App");
    expect(sectionsOf(MARKETING_PAGES.ipad, "valueprops")[0].cards.map((r) => r.title)).toContain("Apple Trade In");
    // home: the "Apple␣Store App" row (measured NBSP)
    expect(sectionsOf(MARKETING_PAGES.home, "valueprops")[0].cards.map((r) => r.title)).toContain("Apple\u00A0Store App");
    // the continuity accordion heads: watch joins both words, mac/iphone
    // join only the product name, ipad stays regular (all measured)
    const accordion = sectionsOf(MARKETING_PAGES.iphone, "accordion")[0];
    expect(accordion.items.map((i) => i.headline)).toEqual([
      "iPhone and Mac",
      "iPhone and Apple\u00A0Watch",
      "iPhone and AirPods",
    ]);
    expect(sectionsOf(MARKETING_PAGES.watch, "cards")[1].tiles.map((t) => t.headline)).toEqual([
      "Apple\u00A0Watch and\u00A0iPhone",
      "Apple\u00A0Watch and\u00A0AirPods",
      "Apple\u00A0Watch and Apple\u00A0Fitness+",
    ]);
    expect(sectionsOf(MARKETING_PAGES.mac, "cards")[2].tiles.map((t) => t.headline)).toEqual([
      "Mac and iPhone",
      "Mac and iPad",
      "Mac and Apple\u00A0Watch",
    ]);
  });

  it("carries the measured top structure — the per-page chapternav aria forms + the top/gap variant matrix (F-23, live census 2026-12-01)", () => {
    // The reference's per-page aria-label forms, byte-exact (measured live on
    // /sg/{x}/ at 1440/834/390): the uniform "{h1} family" convention is
    // corrected — mac carries the capital-F "Mac Family of products", ipad
    // the lowercase "iPad family of products", iphone the short "iPhone
    // family" (no "of products"), watch the full "Apple Watch family of
    // products"; home's "Home family" coincides with the uniform form.
    // Vision ships no chapternav, so it carries null.
    expect(MARKETING_PAGES.mac.chapternavLabel).toBe("Mac Family of products");
    expect(MARKETING_PAGES.ipad.chapternavLabel).toBe("iPad family of products");
    expect(MARKETING_PAGES.iphone.chapternavLabel).toBe("iPhone family");
    expect(MARKETING_PAGES.watch.chapternavLabel).toBe("Apple Watch family of products");
    expect(MARKETING_PAGES.home.chapternavLabel).toBe("Home family");
    expect(MARKETING_PAGES.vision.chapternavLabel).toBeNull();
    // The measured top-band variants: `top` — the gnav-bottom→h1-top box
    // gap (default 148/124/92px mac/ipad; tall 148/144/132px iphone/watch;
    // flush 112/112/132px home); `gap` — the h1-bottom→chapternav-top box
    // gap + band-bottom + the mobile h1 family (default 52/36/28px + the
    // 40px mobile h1 mac/ipad/watch; tall 73/57/49px + 21px + the 48px
    // mobile h1 iphone; flush 0px + 16/0/8px + the 48px mobile h1 home).
    expect(MARKETING_PAGES.mac).toMatchObject({ top: "default", gap: "default" });
    expect(MARKETING_PAGES.ipad).toMatchObject({ top: "default", gap: "default" });
    expect(MARKETING_PAGES.iphone).toMatchObject({ top: "tall", gap: "tall" });
    expect(MARKETING_PAGES.watch).toMatchObject({ top: "tall", gap: "default" });
    expect(MARKETING_PAGES.home).toMatchObject({ top: "flush", gap: "flush" });
    // The coupling guards (the F-22 lesson): a label exists exactly when
    // chips do, and the re-modelled top band exists exactly when chips do —
    // vision keeps its legacy top (its 34px hero h1 family is the recorded
    // D48 arc, not this one).
    for (const p of PAGES) {
      expect(p.chapternavLabel !== null).toBe(p.chapternav.length > 0);
      expect(p.top !== undefined).toBe(p.chapternav.length > 0);
      expect(p.gap !== undefined).toBe(p.chapternav.length > 0);
    }
  });

  it("carries the measured chapternav chip visual family (F-24, live census 2026-12-02) — the icon corpus, the watch 2-line labels, the home overview family", () => {
    // The reference ships an ICON on every chip (measured live on
    // /sg/{x}/ at 1440/834/390 — the ChapterNav family's column chips: the
    // icon (h 64, iphone 66) above the 14px/600 label, the "New" badge
    // BELOW the label). The per-page icon corpus:
    expect(MARKETING_PAGES.mac.chapternav.map((c) => c.icon)).toEqual([
      "macbook", "macbook", "macbook", "imac", "mac-mini", "mac-studio",
      "compare", "studio-display", "accessories", "shop-bag", "golden-gate",
    ]);
    expect(MARKETING_PAGES.ipad.chapternav.map((c) => c.icon)).toEqual([
      "ipad", "ipad", "ipad", "ipad-mini",
      "compare", "apple-pencil", "keyboard", "accessories", "os", "shop-bag",
    ]);
    expect(MARKETING_PAGES.iphone.chapternav.map((c) => c.icon)).toEqual([
      "iphone-duo", "iphone", "iphone", "iphone", "iphone", "iphone",
      "compare", "accessories", "shop-bag", "os",
    ]);
    expect(MARKETING_PAGES.watch.chapternav.map((c) => c.icon)).toEqual([
      "watch", "watch", "watch", "watch", "watch",
      "compare", "straps", "accessories", "fitness", "shop-bag", "os",
    ]);
    expect(MARKETING_PAGES.home.chapternav.map((c) => c.icon)).toEqual([
      "homeview", "tv", "homepod-mini", "homepod", "accessories", "shop-bag", "home-app",
    ]);
    // The watch page's five product chips ship the reference's own 2-line
    // label family (<span>Apple Watch<br>Series 12</span>, REGULAR spaces,
    // measured live); every other chip ships none. The single-line `label`
    // stays the concatenation (the tripwire pool + the keys ride it).
    expect(MARKETING_PAGES.watch.chapternav.map((c) => c.labelLines ?? null)).toEqual([
      ["Apple Watch", "Series 12"],
      ["Apple Watch", "Ultra 4"],
      ["Apple Watch", "SE 3"],
      ["Apple Watch", "Nike"],
      ["Apple Watch", "Hermès"],
      null, null, null, null, null, null,
    ]);
    for (const p of PAGES) {
      for (const c of p.chapternav) {
        if (c.labelLines) expect(c.label).toBe(c.labelLines.join(" "));
      }
    }
    // The home page ships the reference's own overview chip family (the a
    // is a flex column of centered icon + label with the badge INSIDE the
    // label — the reference's /sg/home/ overview family); every other
    // chapternav page ships the ChapterNav family; vision ships no
    // chapternav at all, so it carries no family.
    expect(MARKETING_PAGES.home.chapternavFamily).toBe("overview");
    for (const p of [MARKETING_PAGES.mac, MARKETING_PAGES.ipad, MARKETING_PAGES.iphone, MARKETING_PAGES.watch]) {
      expect(p.chapternavFamily).toBe("chapter");
    }
    expect(MARKETING_PAGES.vision.chapternavFamily).toBeUndefined();
    // The iphone page ships the reference's own 66px icon family (every chip
    // on /sg/iphone/ — its own component generation); every other page 64.
    expect(MARKETING_PAGES.iphone.chapternavIconHeight).toBe(66);
    expect(MARKETING_PAGES.home.chapternavIconHeight).toBeUndefined();
    // The reference's badge text forms (measured live on /sg/watch/): the
    // Nike + Straps chips ship "New Colours"; every other badged chip "New".
    expect(MARKETING_PAGES.watch.chapternav.map((c) => c.badgeText ?? (c.isNew ? "New" : null))).toEqual([
      "New", "New", null, "New Colours", "New", null, "New Colours", null, null, null, null,
    ]);
  });

  it("carries the vision statement's Revolutionary head + the home statement heads", () => {
    // the vision Technology statement's head (measured
    // "Revolutionary dual‑chip performance. Now␣powered by M5.")
    const tech = MARKETING_PAGES.vision.sections.find(
      (s): s is Extract<MarketingSection, { kind: "statement" }> => s.kind === "statement" && s.heading === "Technology",
    );
    expect(tech?.paragraphs).toContain("Revolutionary dual\u2011chip performance. Now\u00A0powered by M5.");
    // the home statement's heading + first paragraph (both NBSP-joined)
    const statement = sectionsOf(MARKETING_PAGES.home, "statement")[0];
    expect(statement.heading).toBe("Get to know Apple\u00A0Home.");
    expect(statement.paragraphs[0]).toBe("Get to know Apple\u00A0Home.");
  });

  // ---- F-26: the valueprops card-gallery re-model (live census 2026-12-02) ----
  // The pins below are written against the F-26 model shape (headingLines +
  // cards: {title, head, body, footnote, artId, artHeight}); the RED run casts
  // through unknown so the assertions themselves carry the contract.

  it("carries the measured valueprops heading lines — the five <br> anatomies (F-26)", () => {
    // The reference's per-page h2 line forms, byte-exact (each entry one
    // <br>-separated line): the NBSP joins inside "Apple Watch"/"Apple Home"
    // are the reference's own bytes; the home double-br (large/medium
    // classes) renders as the same 2-line form at every breakpoint — the
    // conditional classes are the reference's responsive-break control.
    const lines = (page: MarketingPage): readonly string[] =>
      (sectionsOf(page, "valueprops")[0] as unknown as { headingLines: readonly string[] }).headingLines;
    expect(lines(MARKETING_PAGES.mac)).toEqual(["Why Apple is the best", "place to shop Mac."]);
    expect(lines(MARKETING_PAGES.ipad)).toEqual(["Why Apple is the best", "place to buy iPad."]);
    // iphone ships TWO valueprops sections — both carry the same form
    const iphoneProps = sectionsOf(MARKETING_PAGES.iphone, "valueprops");
    expect(iphoneProps).toHaveLength(2);
    for (const section of iphoneProps) {
      expect((section as unknown as { headingLines: readonly string[] }).headingLines).toEqual([
        "Why Apple is the best",
        "place to buy iPhone.",
      ]);
    }
    expect(lines(MARKETING_PAGES.watch)).toEqual(["Why Apple is the best", "place to buy Apple\u00A0Watch."]);
    expect(lines(MARKETING_PAGES.home)).toEqual(["Why Apple is the best", "place to shop Apple\u00A0Home."]);
  });

  it("carries the measured valueprops card corpus — titles in order, all five pages (F-26)", () => {
    const titles = (page: MarketingPage): readonly string[] =>
      (sectionsOf(page, "valueprops")[0] as unknown as { cards: readonly { title: string }[] }).cards.map(
        (c) => c.title,
      );
    expect(titles(MARKETING_PAGES.mac)).toEqual([
      "Financing", "Education Pricing", "Personal Setup", "Customise Your Mac",
      "Delivery and Pickup", "Guided Shopping", "Apple Store App",
    ]);
    expect(titles(MARKETING_PAGES.ipad)).toEqual([
      "Financing", "Apple Trade In", "Education", "Personal Setup",
      "Delivery and Pickup", "Engraving", "Guided Shopping", "Apple Store App",
    ]);
    expect(titles(MARKETING_PAGES.iphone)).toEqual([
      "Apple\u00A0Trade\u00A0In", "Financing", "Personal Setup",
      "Delivery and Pickup", "Guided Shopping", "Apple\u00A0Store App",
    ]);
    expect(titles(MARKETING_PAGES.watch)).toEqual([
      "Financing", "Apple Trade In", "Education", "Delivery and Pickup",
      "Personal Setup", "Guided Shopping", "Apple Store App",
    ]);
    expect(titles(MARKETING_PAGES.home)).toEqual([
      "Guided Shopping", "Personal Setup", "Delivery and Pickup", "Apple\u00A0Store App",
    ]);
  });

  it("carries the measured two-sentence card corpus — head + body + footnote bytes (F-26)", () => {
    // The reference's cards ship the bold head sentence (28px/600) + the
    // description sentence (17px/400), with the reference's own NBSP/WJ
    // bytes and the per-sentence footnote sup marks (Financing carries **
    // on the body; the Education cards carry * on both sentences; watch
    // Education carries the numbered 2 + *** on the head). Anchor cases per
    // page — the full corpus ships in the model.
    const cards = (
      page: MarketingPage,
    ): readonly { title: string; head: string; body: string; footnotes: { head: readonly string[]; body: readonly string[] } }[] =>
      (sectionsOf(page, "valueprops")[0] as unknown as { cards: readonly { title: string; head: string; body: string; footnotes: { head: readonly string[]; body: readonly string[] } }[] }).cards;
    const byTitle = (page: MarketingPage, title: string) => cards(page).find((c) => c.title === title);
    // mac: the WJ-joined education head (the reference's own bytes)
    const macEducation = byTitle(MARKETING_PAGES.mac, "Education Pricing");
    expect(macEducation?.head).toBe("Save on a new Mac with e\u2060d\u2060u\u2060c\u2060a\u2060t\u2060i\u2060o\u2060n\u2060 \u2060p\u2060r\u2060i\u2060c\u2060i\u2060n\u2060g\u2060.");
    expect(macEducation?.footnotes).toEqual({ head: ["*"], body: ["*"] });
    expect(byTitle(MARKETING_PAGES.mac, "Financing")?.footnotes).toEqual({ head: [], body: ["**"] });
    expect(byTitle(MARKETING_PAGES.mac, "Personal Setup")?.body).toBe(
      "Get one-on-one guidance with data transfer, the latest features and\u00A0more.",
    );
    expect(byTitle(MARKETING_PAGES.mac, "Delivery and Pickup")?.head).toBe("Free delivery and\u00A0pickup.");
    // watch: the numbered + starred Education head + the 1-marked trade-in body
    expect(byTitle(MARKETING_PAGES.watch, "Education")?.footnotes).toEqual({ head: ["2", "***"], body: ["***"] });
    expect(byTitle(MARKETING_PAGES.watch, "Apple Trade In")?.footnotes).toEqual({ head: [], body: ["1"] });
    expect(byTitle(MARKETING_PAGES.watch, "Delivery and Pickup")?.body).toBe(
      "Get free delivery or pick up at your Apple\u00A0Store.",
    );
    // iphone: the NBSP-joined trade-in head + the non-breaking hyphen
    expect(byTitle(MARKETING_PAGES.iphone, "Apple\u00A0Trade\u00A0In")?.head).toBe(
      "Save on a new iPhone with a trade\u2011in.",
    );
    expect(byTitle(MARKETING_PAGES.iphone, "Financing")?.footnotes).toEqual({ head: [], body: ["**"] });
    // ipad: the S$ figures + the engraving NBSP anatomy + the 1-marked trade-in
    expect(byTitle(MARKETING_PAGES.ipad, "Apple Trade In")?.head).toBe(
      "Save up to S$1,880 with Apple\u00A0Trade\u00A0In.",
    );
    expect(byTitle(MARKETING_PAGES.ipad, "Apple Trade In")?.footnotes).toEqual({ head: [], body: ["1"] });
    expect(byTitle(MARKETING_PAGES.ipad, "Engraving")?.body).toBe(
      "Engrave your new iPad with a mix\u00A0of emoji, names, initials and\u00A0numbers.",
    );
    // home: the NBSP-joined HomeView head
    expect(byTitle(MARKETING_PAGES.home, "Personal Setup")?.head).toBe(
      "Get your new Apple\u00A0HomeView set up with help from a Specialist.",
    );
  });

  it("carries the measured headCta presence matrix — ipad ships none (F-26)", () => {
    // The reference's valueprops head CTA ships on mac/iphone/watch/home
    // (17px #06c, top-right at the band edge); the ipad page's valueprops
    // section carries NO CTA (its "Shop iPad" link lives in the next
    // MarcomSection — measured live 2026-12-02).
    expect(sectionsOf(MARKETING_PAGES.mac, "valueprops")[0].headCta?.href).toBe("#/store/mac");
    expect(sectionsOf(MARKETING_PAGES.iphone, "valueprops")[0].headCta?.href).toBe("#/store/iphone");
    expect(sectionsOf(MARKETING_PAGES.watch, "valueprops")[0].headCta?.label).toBe("Shop Apple\u00A0Watch");
    expect(sectionsOf(MARKETING_PAGES.home, "valueprops")[0].headCta?.href).toBe("#/store/home");
    expect(sectionsOf(MARKETING_PAGES.ipad, "valueprops")[0].headCta).toBeNull();
  });
});
