import { describe, expect, it } from "vitest";
import { PRODUCTS, productsByCategory } from "./catalog";
import { parseHash } from "./router";
import { railCardHref } from "./store-rails";
import { CATEGORY_RAIL_INFO_LABELS, CATEGORY_RAILS, PRODUCT_EYEBROWS, categoryAccessoryCard, type CategoryRail, type CategoryRailCard } from "./category-rails";

/** Every card href must survive the router — the session-10 drift guard. */
const routeable = (href: string): boolean => parseHash(href).name !== "not-found";

const allCards: readonly CategoryRailCard[] = (Object.values(CATEGORY_RAILS) as unknown as readonly (readonly CategoryRail[])[]).flatMap(
  (shelves) => shelves.flatMap((s) => s.cards),
);

describe("CATEGORY_RAILS (the reference's measured category-page shelves)", () => {
  it("routes the service-editorial cards to the reference's measured destinations (F-2, s23)", () => {
    // Fresh as_loc=SG captures over the reference's buy-page family
    // (.scratch/s23/buy-pages-service-cards.json): the MUSIC/TV/ARCADE trio
    // routes to deep content; the ICLOUD+/FITNESS+ cards route to the service
    // pages (the clone's own destinations); the CREATOR/ONE cards route to
    // their marketing pages (tracking-stripped); the watch overlay card (the
    // reference's /sg/shop/browse/overlay/watch/music) routes to the clone's
    // Apple Music page — the overlay's content is the service's offer detail.
    const byLabel = (label: string): CategoryRailCard | undefined =>
      allCards.find((c) => c.label === label);
    // the deep-content trio (shared across mac/ipad/iphone)
    expect(byLabel("Get 3 months of Apple Music free.")?.href).toBe(
      "https://music.apple.com/sg/playlist/carols-covered/pl.bf978d2a2be54842a241d8dc5b0332fe",
    );
    expect(byLabel("Get 3 months of Apple TV free when you buy an eligible Apple device.")?.href).toBe(
      "https://tv.apple.com/sg/movie/a-charlie-brown-christmas/umc.cmc.mbxalimrwrtq72wj4h601pyf",
    );
    expect(byLabel("Get 3 months of Apple Arcade free.")?.href).toBe(
      "https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019",
    );
    // the service destinations the clone models
    expect(byLabel("All the storage you need. Now with Apple TV and Apple Arcade included.")?.href).toBe("#/icloud");
    expect(byLabel("Get three months of Apple Fitness+ free when you buy an Apple Watch.")?.href).toBe("#/apple-fitness");
    expect(byLabel("Upgrade to iCloud+ today.")?.href).toBe("#/icloud");
    // the watch overlay card → the clone's Apple Music page
    expect(byLabel("Get 3 months of Apple Music free with your Apple Watch.")?.href).toBe("#/apple-music");
    // the marketing pages the clone does not model (measured, tracking-stripped)
    expect(byLabel("Get 3 months free when you buy a Mac.")?.href).toBe("https://www.apple.com/sg/apple-creator-studio/");
    expect(byLabel("Get 3 months free when you buy an iPad.")?.href).toBe("https://www.apple.com/sg/apple-creator-studio/");
    expect(byLabel("Bundle multiple Apple services. And enjoy more for less.")?.href).toBe("https://www.apple.com/sg/apple-one");
    // the home page's TV card → the measured Ted Lasso show link (stripped)
    expect(byLabel("Watch new Apple Originals every month.")?.href).toBe(
      "https://tv.apple.com/sg/show/ted-lasso/umc.cmc.vtoh0mn0xn7t3c643xqonfzy",
    );
    // the re-routed service cards: 20 sites (5 mac + 6 ipad + 4 iphone +
    // 3 watch + 2 home) — everything else keeps the sentence-slug info
    // derivation or product-routes by label (Apple HomeView)
    const rerouted = allCards.filter((c) => !c.href.startsWith("#/info/") && !c.href.startsWith("#/product/"));
    expect(rerouted.length).toBe(20);
  });

  it("models the six device category pages with the measured shelf counts", () => {
    expect(Object.keys(CATEGORY_RAILS)).toEqual(["mac", "ipad", "iphone", "watch", "vision", "home", "airpods", "accessories"]);
    expect(CATEGORY_RAILS.mac.map((s) => s.header)).toEqual([
      "All models.",
      "Mac picks.",
      "Ways to save.",
      "Only at Apple.",
      "Setup and support.",
      "The Mac experience.",
      "Savings and offers.",
    ]);
    expect(CATEGORY_RAILS.mac).toHaveLength(7);
    expect(CATEGORY_RAILS.ipad).toHaveLength(7);
    expect(CATEGORY_RAILS.iphone).toHaveLength(6);
    expect(CATEGORY_RAILS.watch.map((s) => s.header)).toEqual([
      "All models.",
      "Apple Watch picks.",
      "Ways to save.",
      "Only at Apple.",
      "Apple Watch charging essentials.",
      "The Apple Watch experience.",
      "Setup and support.",
      "Special stores.",
    ]);
    expect(CATEGORY_RAILS.watch).toHaveLength(8);
    expect(CATEGORY_RAILS.vision).toHaveLength(7);
    expect(CATEGORY_RAILS.home).toHaveLength(5);
  });

  it("carries the measured subheads (the page-level marketing lines)", () => {
    expect(CATEGORY_RAILS.mac[0]?.subhead).toBe("Take your pick.");
    expect(CATEGORY_RAILS.watch[1]?.subhead).toBe("Time to celebrate.");
    expect(CATEGORY_RAILS.vision[0]).toMatchObject({ header: "Apple Vision Pro.", subhead: "Welcome to the era of spatial computing." });
    expect(CATEGORY_RAILS.home[0]).toMatchObject({ header: "Apple Home.", subhead: "Explore the lineup." });
    expect(CATEGORY_RAILS.iphone[4]?.subhead).toBe("Our Specialists are here to help.");
  });

  it("leaves airpods and accessories empty (D13→session-11: each renders its own measured page-family seam)", () => {
    // The airpods page is the reference's marketing family (airpods-page.ts)
    // and the accessories page is its filtered grid (accessories-page.ts);
    // neither is a shelf sequence, so the shelf seam stays empty for both.
    expect(CATEGORY_RAILS.airpods).toEqual([]);
    expect(CATEGORY_RAILS.accessories).toEqual([]);
  });

  it("derives the first shelf's product cards from THIS clone's catalog (D12) with working buy deep links", () => {
    for (const category of ["mac", "ipad", "iphone", "watch", "vision", "home"] as const) {
      const shelf = CATEGORY_RAILS[category][0];
      if (!shelf) throw new Error(`${category} has no first shelf`);
      const products = productsByCategory(category);
      const productCards = shelf.cards.filter((c) => c.productId !== undefined);
      expect(productCards, category).toHaveLength(products.length);
      for (const card of productCards) {
        expect(card.href, `${category} ${card.label}`).toBe(`#/product/${card.productId}`);
        expect(card.buyHref, `${category} ${card.label}`).toBe(`#/product/${card.productId}?buy`);
        expect(routeable(card.href)).toBe(true);
        expect(routeable(card.buyHref ?? "")).toBe(true);
      }
    }
    // the measured per-product eyebrows carry onto the catalog-matched cards.
    // F-18a (s38, live capture 2026-12-02): the eyebrow carries the
    // reference's own NBSP join ("WITH\u00A0M6" — measured on BOTH the
    // buy-mac shelf card and the store index rail's card, byte-equal forms)
    const macPro = CATEGORY_RAILS.mac[0]?.cards.find((c) => c.productId === "macbook-pro-m6");
    expect(macPro?.eyebrow).toBe("NEW 14\u201d WITH\u00A0M6");
    const homeview = CATEGORY_RAILS.home[0]?.cards.find((c) => c.productId === "apple-homeview");
    expect(homeview?.eyebrow).toBe("NEW");
    // the vision hero renders at the measured wide geometry
    const visionHero = CATEGORY_RAILS.vision[0]?.cards.find((c) => c.productId === "apple-vision-pro");
    expect(visionHero?.variant).toBe("product-wide");
  });

  // F-6 (session 26): the mac first shelf carries the reference's full
  // measured buy-mac line-up — the nine catalog models in the reference's
  // card order, closed by the measured COMPARE editorial card (ten cards;
  // fresh .scratch/s26 capture).
  it("renders the reference's full ten-card mac line-up on the first shelf (F-6)", () => {
    const first = CATEGORY_RAILS.mac[0];
    if (!first) throw new Error("mac first shelf missing");
    expect(first.cards.map((c) => c.label)).toEqual([
      "MacBook Neo",
      "MacBook Air",
      "MacBook Pro",
      // F-19b (s39, live census 2026-12-01): the reference's own shelf drops
      // the product page's "with" and joins with NBSPs — a different NAME
      // form than its own product-page h1 (both measured)
      "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display",
      "iMac",
      "Mac mini",
      "Mac Studio",
      "Studio Display",
      "Studio\u00A0Display XDR",
      "Which Mac is right for you?",
    ]);
    // the measured NEW tags land on the three new-model cards
    expect(CATEGORY_RAILS.mac[0]?.cards.find((c) => c.productId === "imac")?.eyebrow).toBe("NEW");
    expect(CATEGORY_RAILS.mac[0]?.cards.find((c) => c.productId === "mac-mini")?.eyebrow).toBe("NEW");
    expect(CATEGORY_RAILS.mac[0]?.cards.find((c) => c.productId === "mac-studio")?.eyebrow).toBe("NEW");
    // the untagged new models carry no eyebrow (the reference's cards carry none)
    expect(CATEGORY_RAILS.mac[0]?.cards.find((c) => c.productId === "macbook-neo")?.eyebrow).toBeUndefined();
    expect(CATEGORY_RAILS.mac[0]?.cards.find((c) => c.productId === "studio-display-xdr")?.eyebrow).toBeUndefined();
  });

  // F-7 (session 27): the ipad first shelf carries the reference's full
  // measured buy-ipad line-up — the four catalog models in the reference's
  // card order, closed by the measured COMPARE + accessories editorial
  // cards (six cards; fresh .scratch/s27 capture).
  it("renders the reference's full six-card ipad line-up on the first shelf (F-7)", () => {
    const first = CATEGORY_RAILS.ipad[0];
    if (!first) throw new Error("ipad first shelf missing");
    expect(first.cards.map((c) => c.label)).toEqual([
      "iPad Pro",
      "iPad Air",
      "iPad",
      "iPad mini",
      "Which iPad is right for you?",
      "Explore all iPad accessories.",
    ]);
    // the measured NEW tag lands on the iPad mini card (the reference's
    // "- NEW" shelf card); Pro/Air carry none
    expect(CATEGORY_RAILS.ipad[0]?.cards.find((c) => c.productId === "ipad-mini")?.eyebrow).toBe("NEW");
    expect(CATEGORY_RAILS.ipad[0]?.cards.find((c) => c.productId === "ipad-pro")?.eyebrow).toBeUndefined();
    expect(CATEGORY_RAILS.ipad[0]?.cards.find((c) => c.productId === "ipad-air")?.eyebrow).toBeUndefined();
    // every product card is a working configurator card (the derivation test
    // covers the href shape; this pins the count)
    expect(first.cards.filter((c) => c.productId !== undefined)).toHaveLength(4);
  });

  // F-8 (session 28): the iphone first shelf carries the reference's full
  // measured buy-iphone line-up — the six catalog models in the reference's
  // card order, closed by the measured COMPARE + accessories editorial
  // cards (eight cards; fresh .scratch/s28 capture).
  it("renders the reference's full eight-card iphone line-up on the first shelf (F-8)", () => {
    const first = CATEGORY_RAILS.iphone[0];
    if (!first) throw new Error("iphone first shelf missing");
    expect(first.cards.map((c) => c.label)).toEqual([
      "iPhone\u00A0Duo",
      // F-19b (s39): the reference's own COMBINED two-Pro card — its shelf
      // carries one card for its two Pro models; the clone's single 18 Pro
      // keeps the measured label (the card routes/buys iphone-18-pro)
      "iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max",
      "iPhone Air",
      "iPhone\u00A017",
      "iPhone\u00A017e",
      "iPhone\u00A016",
      "Which iPhone is right for you?",
      "Explore iPhone accessories.",
    ]);
    // the measured NEW tags land on Duo/18 Pro (the reference's shelf cards
    // carry them); the four new models carry none
    expect(first.cards.find((c) => c.productId === "iphone-duo")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "iphone-18-pro")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "iphone-air")?.eyebrow).toBeUndefined();
    expect(first.cards.find((c) => c.productId === "iphone-17")?.eyebrow).toBeUndefined();
    expect(first.cards.find((c) => c.productId === "iphone-17e")?.eyebrow).toBeUndefined();
    expect(first.cards.find((c) => c.productId === "iphone-16")?.eyebrow).toBeUndefined();
    // every product card is a working configurator card (the derivation test
    // covers the href shape; this pins the count)
    expect(first.cards.filter((c) => c.productId !== undefined)).toHaveLength(6);
  });

  // F-9 (session 29): the watch first shelf carries the reference's full
  // measured buy-watch line-up — the five catalog models in the reference's
  // card order, closed by the measured COMPARE + accessories editorial
  // cards (seven cards; fresh .scratch/s29 capture).
  it("renders the reference's full seven-card watch line-up on the first shelf (F-9)", () => {
    const first = CATEGORY_RAILS.watch[0];
    if (!first) throw new Error("watch first shelf missing");
    expect(first.cards.map((c) => c.label)).toEqual([
      "Apple\u00A0Watch Series\u00A012",
      "Apple Watch Ultra 4",
      "Apple Watch SE 3",
      "Apple Watch Herm\u00E8s Series 12",
      "Apple Watch Herm\u00E8s Ultra 4",
      "Which Apple Watch is right for you?",
      "Explore all Apple Watch accessories.",
    ]);
    // the measured NEW tags land on Series 12 / Ultra 4 / the two Hermès
    // models (the reference's shelf cards carry them); SE 3 carries none
    expect(first.cards.find((c) => c.productId === "apple-watch-series-12")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "apple-watch-ultra-4")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "apple-watch-se-3")?.eyebrow).toBeUndefined();
    expect(first.cards.find((c) => c.productId === "apple-watch-hermes-series-12")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "apple-watch-hermes-ultra-4")?.eyebrow).toBe("NEW");
    // every product card is a working configurator card (the derivation test
    // covers the href shape; this pins the count)
    expect(first.cards.filter((c) => c.productId !== undefined)).toHaveLength(5);
  });

  // F-10 (session 30): the home first shelf carries the reference's full
  // measured buy-home "Apple Home." line-up — the four catalog models in the
  // reference's card order, closed by the measured accessories editorial
  // card (five cards; NO compare card — the reference's home shelf carries
  // none; fresh .scratch/s30 capture).
  it("renders the reference's full five-card home line-up on the first shelf (F-10)", () => {
    const first = CATEGORY_RAILS.home[0];
    if (!first) throw new Error("home first shelf missing");
    expect(first.cards.map((c) => c.label)).toEqual([
      // F-19b (s39, live census 2026-12-01): the HomeView card's shelf label
      // carries the NBSP join — the inverse of its own REGULAR product-page
      // h1 "Buy Apple HomeView" (both measured)
      "Apple\u00A0HomeView",
      "Apple TV 4K",
      "HomePod mini 2",
      "HomePod",
      "Explore all smart home accessories.",
    ]);
    // the measured NEW tags land on HomeView / TV 4K / mini 2 (the
    // reference's shelf cards carry them); HomePod carries none
    expect(first.cards.find((c) => c.productId === "apple-homeview")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "apple-tv-4k")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "homepod-mini-2")?.eyebrow).toBe("NEW");
    expect(first.cards.find((c) => c.productId === "homepod")?.eyebrow).toBeUndefined();
    // every product card is a working configurator card (the derivation test
    // covers the href shape; this pins the count)
    expect(first.cards.filter((c) => c.productId !== undefined)).toHaveLength(4);
  });

  it("carries the measured trailing editorial cards on the first shelves", () => {
    const macCompare = CATEGORY_RAILS.mac[0]?.cards.find((c) => c.eyebrow === "COMPARE ALL MODELS");
    expect(macCompare).toMatchObject({ label: "Which Mac is right for you?", variant: "editorial-wide" });
    const watchCompare = CATEGORY_RAILS.watch[0]?.cards.find((c) => c.eyebrow === "COMPARE ALL MODELS");
    expect(watchCompare).toMatchObject({ label: "Which Apple Watch is right for you?" });
    const iphoneExplore = CATEGORY_RAILS.iphone[0]?.cards.find((c) => c.label === "Explore iPhone accessories.");
    expect(iphoneExplore).toBeDefined();
    const visionExplore = CATEGORY_RAILS.vision[0]?.cards.find((c) => c.label === "Explore all Apple Vision Pro accessories.");
    expect(visionExplore).toBeDefined();
  });

  it("models the measured content shelves (picks, service rails) with the measured card sets", () => {
    const macPicks = CATEGORY_RAILS.mac[1];
    if (!macPicks) throw new Error("mac picks missing");
    expect(macPicks.cards).toHaveLength(10);
    expect(macPicks.cards[0]).toMatchObject({ eyebrow: "HOLIDAY ACCESSORIES", label: "Everything\u2019s better together." });
    const macPicksAccessories = macPicks.cards.filter((c) => c.variant === "accessory");
    expect(macPicksAccessories).toHaveLength(9);
    expect(macPicksAccessories[0]).toMatchObject({ eyebrow: "Only at Apple", label: "Rains 14\u201d Utility Sleeve for MacBook and iPad", desc: "S$139.00" });

    const watchPicks = CATEGORY_RAILS.watch[1];
    if (!watchPicks) throw new Error("watch picks missing");
    expect(watchPicks.cards).toHaveLength(10);

    const ways = CATEGORY_RAILS.mac[2];
    if (!ways) throw new Error("mac ways missing");
    expect(ways.cards.map((c) => c.eyebrow)).toEqual(["APPLE TRADE IN", "LOW MONTHLY PAYMENTS", "CERTIFIED REFURBISHED", "EDUCATION"]);
    expect(ways.cards.every((c) => c.variant === "editorial-wide")).toBe(true);

    const onlyAtApple = CATEGORY_RAILS.mac[3];
    if (!onlyAtApple) throw new Error("mac only missing");
    expect(onlyAtApple.cards).toHaveLength(6);
    // the measured short cards carry the reference's themed pairs
    const shortCard = onlyAtApple.cards.find((c) => c.variant === "editorial-short");
    expect(shortCard?.theme).toEqual({ bg: "#420052", fg: "#c4b8eb" });

    const experience = CATEGORY_RAILS.mac[5];
    if (!experience) throw new Error("mac experience missing");
    expect(experience.cards).toHaveLength(10);
    const music = experience.cards.find((c) => c.eyebrow === "APPLE MUSIC");
    expect(music).toMatchObject({ label: "Get 3 months of Apple Music free.", desc: "Included with the purchase of selected Apple devices.", theme: { bg: "#1d1d1f", fg: "#f5f5f7" } });

    const savings = CATEGORY_RAILS.mac[6];
    if (!savings) throw new Error("mac savings missing");
    expect(savings.cards.map((c) => c.eyebrow)).toEqual(["EDUCATION", "SMALL BUSINESS"]);
  });

  it("re-measures the seasonal category-shelf card sets (F-5, session 25)", () => {
    // Fresh as_loc=SG captures over the reference's buy-page family
    // (.scratch/s25/, 2026-11-30, DOM order verified monotonic): the four
    // Only-at-Apple shelves dropped this season's pay/set-up cards (the
    // same two sentence families the s24 store-rail sweep measured), the
    // Mac/iPad experience shelves dropped the APPLE AT WORK cards, the
    // watch picks dropped the Hermès Rocabar strap, and the vision line-up
    // shelf gained the ZEISS Optical Inserts card.
    const shelfBy = (cat: "mac" | "ipad" | "iphone" | "watch" | "vision", header: string): CategoryRail | undefined =>
      CATEGORY_RAILS[cat].find((s) => s.header === header);
    const labels = (shelf: CategoryRail | undefined): string[] => (shelf?.cards ?? []).map((c) => c.label);

    expect(labels(shelfBy("mac", "Only at Apple."))).toEqual([
      "Get gifts in time for the holidays with free delivery or easy pickup.",
      "Trade in your device, get credit towards a new one.",
      "Customise their Mac.",
      "Find gifts with an Apple Specialist in a store or online.",
      "Put your bow on it.",
      "Free extended returns between now and 8/1/2027.",
    ]);
    expect(labels(shelfBy("ipad", "Only at Apple."))).toEqual([
      "Get gifts in time for the holidays with free delivery or easy pickup.",
      "Make it theirs. Engrave a mix of emoji, names and numbers for free.",
      "Find gifts with an Apple Specialist in a store or online.",
      "Put your bow on it.",
      "Free extended returns between now and 8/1/2027.",
    ]);
    expect(labels(shelfBy("iphone", "Only at Apple."))).toEqual([
      "Get gifts in time for the holidays with free delivery or easy pickup.",
      "Trade in your device, get credit towards a new one.",
      "Find gifts with an Apple Specialist in a store or online.",
      "Put your bow on it.",
      "Free extended returns between now and 8/1/2027.",
    ]);
    expect(labels(shelfBy("watch", "Only at Apple."))).toEqual([
      "Get gifts in time for the holidays with free delivery or easy pickup.",
      "Trade in your device, get credit towards a new one.",
      "Find gifts with an Apple Specialist in a store or online.",
      "Put your bow on it.",
      "Free extended returns between now and 8/1/2027.",
    ]);
    expect(labels(shelfBy("mac", "The Mac experience."))).not.toContain(
      "Power your workplace with Apple hardware, software and services.",
    );
    expect(labels(shelfBy("ipad", "The iPad experience."))).not.toContain("Breeze through your workflow.");
    expect(labels(shelfBy("watch", "Apple Watch picks."))).not.toContain(
      "Apple Watch Hermès - 42mm Bleu Nuit/Orange Rocabar Club",
    );
    const visionFirst = CATEGORY_RAILS.vision[0];
    if (!visionFirst) throw new Error("vision first shelf missing");
    expect(visionFirst.cards.map((c) => c.label)).toEqual([
      // F-19b (s39): Vision REGULAR + only Pro joined on the shelf — the
      // inverse of the product-page h1's Apple\u00A0Vision\u00A0Pro (both measured)
      "Apple Vision\u00A0Pro",
      "ZEISS Optical Inserts",
      "Explore all Apple Vision Pro accessories.",
    ]);
    const zeiss = visionFirst.cards.find((c) => c.label === "ZEISS Optical Inserts");
    expect(zeiss).toMatchObject({
      eyebrow: "FREE ENGRAVING",
      desc: "From S$149",
      variant: "accessory",
      href: "#/info/zeiss-optical-inserts",
    });
  });

  it("routes every content card through the established rule and round-trips the router", () => {
    // The F-2 split (s23): the service-editorial cards carry the reference's
    // measured external destinations (deep-content trio + creator-studio +
    // apple-one + the Ted Lasso show link) — the two-tier guard mirrors the
    // service-pages convention: internal hrefs round-trip parseHash, external
    // hrefs are https and carry no campaign tracking.
    const isExternal = (href: string): boolean => /^https:\/\//.test(href);
    expect(allCards.length).toBeGreaterThan(200);
    for (const card of allCards) {
      if (isExternal(card.href)) {
        expect(card.href, card.label).not.toMatch(/[?&](itscg|itsct|cmp|emc|cid|ct|pt|srid|campaign_id)=/);
        continue;
      }
      expect(card.href).toMatch(/^#\/(product\/[a-z0-9-]+|info\/[a-z0-9-]+|icloud|apple-fitness|apple-music)$/);
      expect(routeable(card.href), card.label).toBe(true);
    }
    // catalog-matched content cards route to product pages; the rest to info pages
    // (the reference's label carries a U+2011 non-breaking hyphen in "USB‑C")
    const accessory = CATEGORY_RAILS.mac[1]?.cards.find((c) => c.label.startsWith("Magic Mouse (USB"));
    expect(accessory?.href).toBe("#/info/magic-mouse-usb-c-white-multi-touch-surface");
    const longLabel = allCards.find((c) => c.label.startsWith("Protect your iPad, Apple Pencil"));
    expect(longLabel?.href).toMatch(/^#\/info\/protect-your-ipad/);
    expect(longLabel && longLabel.href.length).toBeLessThanOrEqual("#/info/".length + 130);
  });

  it("exposes the info-routed labels for the INFO_TITLES derivation (sitemap lockstep)", () => {
    expect(CATEGORY_RAIL_INFO_LABELS.length).toBeGreaterThan(150);
    for (const { label, href } of CATEGORY_RAIL_INFO_LABELS) {
      expect(href.startsWith("#/info/")).toBe(true);
      expect(routeable(href)).toBe(true);
      expect(label.length).toBeGreaterThan(0);
    }
    // every info-routed card appears in the export
    const infoCards = allCards.filter((c) => c.href.startsWith("#/info/"));
    expect(new Set(CATEGORY_RAIL_INFO_LABELS.map((l) => l.href)).size).toBe(new Set(infoCards.map((c) => c.href)).size);
  });

  it("keeps the measured card geometry per variant", () => {
    const variants = new Set(allCards.map((c) => c.variant));
    expect(variants).toContain("product");
    expect(variants).toContain("product-wide");
    expect(variants).toContain("accessory");
    expect(variants).toContain("editorial");
    expect(variants).toContain("editorial-wide");
    expect(variants).toContain("editorial-short");
    expect(variants).toContain("editorial-short-wide");
    // product cards are the only ones with buy deep links. Since S11-2 a
    // content card may carry productId WITHOUT a Buy pill (a product-linked
    // editorial card whose price derives from the catalog — D10), so the
    // precise D12 invariant is: a Buy pill only ever appears on a card that
    // IS a catalog product, and every first-shelf product card carries one.
    for (const card of allCards) {
      if (card.buyHref) expect(card.productId, `"${card.label}" carries a Buy pill without being a catalog product`).toBeDefined();
    }
    for (const category of ["mac", "ipad", "iphone", "watch", "vision", "home"] as const) {
      const shelf = CATEGORY_RAILS[category][0];
      if (!shelf) throw new Error(`${category} has no first shelf`);
      for (const card of shelf.cards.filter((c) => c.variant === "product" || c.variant === "product-wide")) {
        expect(card.buyHref, `${category} ${card.label}`).toBeDefined();
      }
    }
  });

  it("keys every measured product eyebrow by a real catalog id (the S11-1 dead-key guard)", () => {
    // A lookup key that is not a catalog product id is a silent dead key: the
    // card never receives its measured tag and no gate sees it (the session-11
    // audit's M-1 — the map carried the Watch card's ArtId, not its catalog id).
    const catalogIds = new Set(PRODUCTS.map((p) => p.id));
    for (const key of Object.keys(PRODUCT_EYEBROWS)) {
      expect(catalogIds.has(key), `PRODUCT_EYEBROWS key "${key}" is not a catalog product id`).toBe(true);
    }
    // the measured tags land on the first-shelf product cards
    const watchCard = CATEGORY_RAILS.watch[0]?.cards.find((c) => c.productId === "apple-watch-series-12");
    expect(watchCard?.eyebrow).toBe("NEW");
  });

  it("never quotes a measured price on a card whose label names a catalog product (the S11-2 D10 guard)", () => {
    // D10/D12: a card that routes to a product page must derive its price from
    // the catalog at render (productId set, desc absent) — a measured price
    // string beside a contradicting configurator is a functional lie (the
    // session-11 audit's L-1: "Apple HomeView" quoted S$399 vs From S$449).
    for (const card of allCards) {
      if (card.productId) continue; // product cards derive by construction
      const routesToProduct = railCardHref(card.label).startsWith("#/product/");
      if (routesToProduct) {
        expect(card.productId, `"${card.label}" names a catalog product but is not a productId card`).toBeDefined();
        expect(card.desc, `"${card.label}" carries a measured price beside a catalog-matched route`).toBeUndefined();
      }
    }
  });
});

describe("categoryAccessoryCard (the store-rails accessoryCard rule mirrored — the s32 audit's I-2)", () => {
  it("drops the measured price when the label names a catalog product", () => {
    const card = categoryAccessoryCard("New", "AirPods 5", "S$199");
    expect(card).toEqual({
      eyebrow: "New",
      label: "AirPods 5",
      href: "#/product/airpods-5",
      productId: "airpods-5",
      variant: "accessory",
    });
  });

  it("keeps the measured price for an info-routed accessory label", () => {
    const card = categoryAccessoryCard(undefined, "AirPods Max 2 - Blue", "S$749.00");
    expect(card).toEqual({
      eyebrow: undefined,
      label: "AirPods Max 2 - Blue",
      desc: "S$749.00",
      href: "#/info/airpods-max-2-blue",
      variant: "accessory",
    });
  });
});
