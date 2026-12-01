import { describe, expect, it } from "vitest";
import {
  STORE_PAGE_QUICK_LINKS,
  STORE_RAILS,
  STORE_TOP_BAND,
  productPriceLabel,
  railCardHref,
} from "./store-rails";
import { PRODUCTS, getProduct } from "./catalog";
import { parseHash } from "./router";

/** The hash-route grammar every rail card href must satisfy — routeHref factories only.
 * F-14 (s34): the goto pages joined the grammar (the Only at Apple. two-link
 * cards route to the clone's working trade-in/financing/personal-setup pages). */
const ROUTE_RE = /^#\/(product\/[a-z0-9-]+|info\/[a-z0-9-]+|store(\/[a-z0-9-]+)?|entertainment|support|trade-in|financing|personal-setup|shopping-help|refurbished)$/;

describe("generated hrefs round-trip the router (the S10-1 drift guard)", () => {
  it("parses every rail and quick-link href to a real route — never not-found", () => {
    // Session-10 audit M-1: the href-shape regex alone let 9 over-long slugs
    // ship (the router's 60-char cap 404'd them). Every generated href must
    // survive parseHash — content, sitemap and router can never drift again.
    // The F-2 split (s23): the three service cards carry the reference's
    // measured external destinations — they join the tracking-strip tier
    // instead of the parseHash walk (the service-pages convention).
    const hrefs = [
      ...STORE_RAILS.flatMap((rail) =>
        rail.cards.flatMap((card) => [
          card.href,
          // F-14: the two-link card anatomy — the second headline link joins
          // the round-trip walk
          ...(card.sublink ? [card.sublink.href] : []),
        ]),
      ),
      ...STORE_TOP_BAND.ctas.map((c) => c.href),
      ...STORE_PAGE_QUICK_LINKS.map((l) => l.href),
    ];
    expect(hrefs.length).toBeGreaterThan(60);
    for (const href of hrefs) {
      if (href.startsWith("https://")) {
        expect(href).not.toMatch(/[?&](itscg|itsct|cmp|emc|cid|ct|pt|srid|campaign_id)=/);
        continue;
      }
      expect(parseHash(href).name).not.toBe("not-found");
    }
  });
});

describe("STORE_TOP_BAND (the reference's measured seasonal top band, F-14)", () => {
  it("carries the measured NBSP subhead and the two info-routed CTAs", () => {
    // F-14 (s34): the live reference replaced the s9-measured five-label
    // quick-links strip with a right-aligned seasonal band beside the h1 —
    // a burgundy 28px/600 subhead (the reference's own NBSP typography) over
    // two 14px external-link CTAs. The reference's chat widget (href="#")
    // and /sg/retail destinations have no clone equivalents — both CTAs
    // route to generated info pages (the placeholder convention).
    expect(STORE_TOP_BAND.subhead).toBe("Find gifts they\u2019ll love this\u00A0holiday.");
    expect(STORE_TOP_BAND.ctas.map((c) => c.label)).toEqual([
      "Connect with a Specialist",
      "Find an Apple Store",
    ]);
    for (const cta of STORE_TOP_BAND.ctas) {
      expect(cta.href).toMatch(/^#\/info\//);
      expect(parseHash(cta.href).name).not.toBe("not-found");
    }
  });
});

const OrderStatusOrShoppingHelp = ["Order Status", "Shopping Help"];

describe("STORE_PAGE_QUICK_LINKS (the reference's measured bottom Quick Links section, F-14)", () => {
  it("routes the five buttons to the clone's measured destinations", () => {
    // F-14 (s34): after "Savings and offers.", before the footer — the
    // reference's own quick-links section. Order Status routes to the
    // Support page's working lookup (the F-2/s23 precedent); Shopping Help
    // to the goto page; the rest to generated info pages.
    expect(STORE_PAGE_QUICK_LINKS.map((l) => l.label)).toEqual([
      "Find a Store",
      "Order Status",
      "Shopping Help",
      "Returns",
      "Your Saves",
    ]);
    expect(STORE_PAGE_QUICK_LINKS.find((l) => l.label === "Find a Store")?.href).toBe("#/info/find-a-store");
    expect(STORE_PAGE_QUICK_LINKS.find((l) => l.label === "Order Status")?.href).toBe("#/support");
    expect(STORE_PAGE_QUICK_LINKS.find((l) => l.label === "Shopping Help")?.href).toBe("#/shopping-help");
    for (const link of STORE_PAGE_QUICK_LINKS.filter(
      (l) => !OrderStatusOrShoppingHelp.includes(l.label),
    )) {
      expect(link.href).toMatch(/^#\/info\//);
    }
  });
});

describe("STORE_RAILS (the reference's measured store editorial rails)", () => {
  it("carries the F-14 measured second headline links on the Only at Apple. two-link cards", () => {
    // F-14 (s34): the live reference added a second 24px/600 headline link to
    // the trade-in and returns cards (both links stack inside the same
    // card; the s24 model carried the main labels only, and the absence was
    // pinned). The clone routes the sub-links to its OWN working goto pages.
    const only = STORE_RAILS.find((r) => r.header === "Only at Apple.");
    // S35-1 I-4 (the s34 audit): exactly TWO cards carry the two-link
    // anatomy — a third card silently flipping to it (a copy/paste of the
    // sublink branch) must fail here, not ship.
    expect(only?.cards.filter((c) => c.sublink !== undefined)).toHaveLength(2);
    const tradeIn = only?.cards.find(
      (c) => c.label === "Trade in your device, get credit towards a new one.",
    );
    expect(tradeIn?.sublink).toEqual({
      label: "Pay in full or pay over time. Your choice.",
      href: "#/financing",
    });
    const returns = only?.cards.find(
      (c) => c.label === "Free extended returns between now and 8/1/2027.",
    );
    expect(returns?.sublink).toEqual({
      label: "Set up your new device with help from a Specialist.",
      href: "#/personal-setup",
    });
    // the main labels route to the clone's working goto pages (S35-1 I-4:
    // the trade-in main was pinned at s34; the returns main joins it — a
    // slugify change would otherwise drift the href silently)
    expect(tradeIn?.href).toBe("#/trade-in");
    expect(returns?.href).toBe("#/info/free-extended-returns-between-now-and-8-1-2027");
  });

  it("routes the Home essentials. service cards to the reference's measured destinations (F-2, s23)", () => {
    // Fresh as_loc=SG captures (.scratch/s23/rail-tiles.json): the reference
    // routes the MUSIC/TV/ARCADE trio to deep content (the seasonal playlist/
    // movie/game), not to the service marketing pages.
    const home = STORE_RAILS.find((r) => r.header === "Home essentials.");
    const byEyebrow = (eb: string) => home?.cards.find((c) => c.eyebrow === eb);
    expect(byEyebrow("APPLE MUSIC")?.href).toBe(
      "https://music.apple.com/sg/playlist/carols-covered/pl.bf978d2a2be54842a241d8dc5b0332fe",
    );
    expect(byEyebrow("APPLE TV")?.href).toBe(
      "https://tv.apple.com/sg/movie/a-charlie-brown-christmas/umc.cmc.mbxalimrwrtq72wj4h601pyf",
    );
    expect(byEyebrow("APPLE ARCADE")?.href).toBe(
      "https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019",
    );
  });

  it("carries the seven measured rail headers and subheads, in order", () => {
    // F-15 (s35, live capture 2026-11-30): the (RED) seasonal state — the
    // "(RED)." rail renders in slot 2 (World AIDS Day) and "Colourful
    // finds." is GONE. The other six rails' text is byte-stable.
    expect(STORE_RAILS.map((r) => r.header)).toEqual([
      "The latest.",
      "(RED).",
      "Personalisation.",
      "Holiday picks.",
      "Home essentials.",
      "Only at Apple.",
      "Savings and offers.",
    ]);
    expect(STORE_RAILS.map((r) => r.subhead)).toEqual([
      "Wonderful and colourful choices.",
      "Make a purchase with purpose.",
      "Leave a lasting impression.",
      "Get them all decked out.",
      "More room to amaze.",
      "The total package.",
      "Exclusive deals, special stores and more.",
    ]);
  });

  it("routes every card through the routeHref grammar", () => {
    for (const rail of STORE_RAILS) {
      for (const card of rail.cards) {
        // the F-2 measured external destinations are not routeHref grammar —
        // only the internal hrefs walk the shape regex
        if (!card.href.startsWith("https://")) {
          expect(card.href).toMatch(ROUTE_RE);
        }
      }
    }
  });

  it("models 'The latest.' on the reference's twelve measured product cards", () => {
    const latest = STORE_RAILS[0];
    expect(latest.cards).toHaveLength(12);
    // the reference's measured card order and eyebrows (live capture, 2026-11-28)
    expect(latest.cards.map((c) => c.label)).toEqual([
      "iPhone 18 Pro",
      "Apple Watch Series 12",
      "MacBook Pro",
      "Apple HomeView",
      "iPad mini",
      "iPhone Duo",
      "Apple Watch Ultra 4",
      "MacBook Pro PROLED XDR Display",
      "Apple TV 4K",
      "AirPods 5",
      "HomePod mini 2",
      "iMac",
    ]);
    expect(latest.cards.map((c) => c.eyebrow ?? "")).toEqual([
      "NEW",
      "NEW",
      "NEW 14” WITH M6",
      "NEW",
      "NEW",
      "NEW",
      "NEW",
      "NEW",
      "NEW",
      "NEW",
      "NEW",
      "NEW",
    ]);
    // the catalog-matched cards route to THIS clone's product pages (F-6:
    // iMac joins the catalog — its latest-rail card converts too)
    const productCards = latest.cards.filter((c) => c.href.startsWith("#/product/"));
    expect(productCards.map((c) => c.label)).toEqual([
      "iPhone 18 Pro",
      "Apple Watch Series 12",
      "MacBook Pro",
      "Apple HomeView",
      "iPad mini",
      "iPhone Duo",
      "Apple Watch Ultra 4",
      "MacBook Pro PROLED XDR Display",
      "Apple TV 4K",
      // F-11 (session 31): AirPods 5 joins the catalog — its latest-rail
      // card converts to the product route too (the dead measured-price
      // desc dropped)
      "AirPods 5",
      // F-10 (session 30): HomePod mini 2 joins the catalog — its
      // latest-rail card converts to the product route too
      "HomePod mini 2",
      "iMac",
    ]);
    expect(productCards.every((c) => c.productId !== undefined)).toBe(true);
    // F-7 (session 27): the iPad mini card is a catalog product now — the
    // measured price text drops in favour of the catalog-derived render
    // price (the D12 rule; the same flip the iMac card made in F-6)
    const ipadMini = latest.cards.find((c) => c.label === "iPad mini");
    expect(ipadMini?.productId).toBe("ipad-mini");
    expect(ipadMini?.desc).toBeUndefined();
    expect(ipadMini?.href).toBe("#/product/ipad-mini");
    // F-9 (session 29): the Apple Watch Ultra 4 card is a catalog product now —
    // the measured "From S$1,199" text drops in favour of the catalog-derived
    // render price (the D12 rule; the same flip iPad mini made in F-7)
    const ultraCard = latest.cards.find((c) => c.label === "Apple Watch Ultra 4");
    expect(ultraCard?.productId).toBe("apple-watch-ultra-4");
    expect(ultraCard?.desc).toBeUndefined();
    expect(ultraCard?.href).toBe("#/product/apple-watch-ultra-4");
    // F-10 (session 30): the HomePod mini 2 card is a catalog product now —
    // the measured "S$199" text drops in favour of the catalog-derived render
    // price (the D12 rule; the same flip the watch cards made)
    const mini2Card = latest.cards.find((c) => c.label === "HomePod mini 2");
    expect(mini2Card?.productId).toBe("homepod-mini-2");
    expect(mini2Card?.desc).toBeUndefined();
    expect(mini2Card?.href).toBe("#/product/homepod-mini-2");
    // F-6: the iMac card is a catalog product now — the measured price text
    // drops in favour of the catalog-derived render price (the D12 rule)
    const imac = latest.cards.find((c) => c.label === "iMac");
    expect(imac?.productId).toBe("imac");
    expect(imac?.desc).toBeUndefined();
    expect(imac?.href).toBe("#/product/imac");
  });

  it("models the six editorial rails' card sets on the measured capture", () => {
    const byHeader = (h: string) => STORE_RAILS.find((r) => r.header === h);
    expect(byHeader("(RED).")?.cards).toHaveLength(6);
    expect(byHeader("Personalisation.")?.cards).toHaveLength(10);
    expect(byHeader("Holiday picks.")?.cards).toHaveLength(12);
    expect(byHeader("Colourful finds.")).toBeUndefined();
    expect(byHeader("Home essentials.")?.cards).toHaveLength(12);
    expect(byHeader("Only at Apple.")?.cards).toHaveLength(7);
    expect(byHeader("Savings and offers.")?.cards).toHaveLength(3);
    // eyebrow content is the measured capture, byte-equal on the first cards
    const personalisation = byHeader("Personalisation.");
    expect(personalisation?.cards[0].eyebrow).toBe("FREE ENGRAVING");
    expect(personalisation?.cards[0].label).toBe("It’s your thought that counts.");
    // F-6: the MacBook Neo card names a catalog product now — it converts to
    // a productId card (the price derives from the catalog at render)
    const neoCard = personalisation?.cards.find((c) => c.label === "MacBook Neo");
    expect(neoCard?.productId).toBe("macbook-neo");
    expect(neoCard?.desc).toBeUndefined();
    const savings = byHeader("Savings and offers.");
    expect(savings?.cards.map((c) => c.eyebrow ?? "")).toEqual(["EDUCATION", "CERTIFIED REFURBISHED", "SMALL BUSINESS"]);
  });

  it("keeps catalog-matched cards' desc empty (price derives at render)", () => {
    // the seam stores no price text for catalog-matched cards — the component
    // derives the price from the clone's own catalog (deviation D10).
    for (const rail of STORE_RAILS) {
      for (const card of rail.cards) {
        if (card.productId) expect(card.desc).toBeUndefined();
      }
    }
  });

  it("models the (RED). rail on the measured capture (F-15)", () => {
    // F-15 (s35, live capture 2026-11-30): the reference's World AIDS Day
    // rail — five rf-recommcard product cards (badge "New", the accessory
    // recommendation anatomy) plus the editorial promo, in the measured
    // order. The four product-naming cards route to the clone's product
    // pages via the (RED) alias spellings (prices derive from this clone's
    // catalog per D10); the AirTag-with-key-ring card names no catalog
    // product and carries the measured S$89.00 as editorial content; the
    // editorial promo routes to the (RED) info page (the reference's /sg/red/
    // has no clone equivalent — the placeholder convention, the same
    // destination as the home (RED) tile's Learn more).
    // F-17f (s37, live capture 2026-12-01): the fifth card's title carries
    // the reference's own NBSP joins ("AirPods\u00A0Pro\u00A03\u00A0with
    // Wrist\u00A0Strap\u00A0(RED)" — the other four cards measured regular).
    const red = STORE_RAILS.find((r) => r.header === "(RED).");
    expect(red?.cards.map((c) => c.label)).toEqual([
      "HomePod mini 2 (RED) - Red - New",
      "Apple Watch Series 12 with Sport Band (RED) - New",
      "AirPods Max 2 - Silver (RED) - New",
      "AirTag with AirTag FineWoven Key Ring (RED) - New",
      "AirPods\u00A0Pro\u00A03\u00A0with Wrist\u00A0Strap\u00A0(RED) - New",
      "Join us in the fight to end AIDS.",
    ]);
    expect(red?.cards.map((c) => c.eyebrow)).toEqual(["New", "New", "New", "New", "New", undefined]);
    expect(red?.cards.map((c) => c.variant)).toEqual([
      "accessory",
      "accessory",
      "accessory",
      "accessory",
      "accessory",
      "editorial",
    ]);
    const [homepodRed, watchRed, maxRed, airTagRed, proRed, promoRed] = red?.cards ?? [];
    expect(homepodRed?.productId).toBe("homepod-mini-2");
    expect(homepodRed?.href).toBe("#/product/homepod-mini-2");
    expect(watchRed?.productId).toBe("apple-watch-series-12");
    expect(watchRed?.href).toBe("#/product/apple-watch-series-12");
    expect(maxRed?.productId).toBe("airpods-max-2");
    expect(maxRed?.href).toBe("#/product/airpods-max-2");
    expect(proRed?.productId).toBe("airpods-pro-3");
    expect(proRed?.href).toBe("#/product/airpods-pro-3");
    expect(airTagRed?.productId).toBeUndefined();
    expect(airTagRed?.desc).toBe("S$89.00");
    expect(airTagRed?.href).toBe("#/info/airtag-with-airtag-finewoven-key-ring-red-new");
    expect(promoRed?.href).toBe("#/info/join-us-in-the-fight-to-end-aids");
  });

  // F-4 (s24): the reference's seasonal rail placement re-measured live
  // (fresh as_loc=SG capture under .scratch/s24/, 1440×900; DOM order
  // verified monotonic against the cards' bounding boxes). The rail
  // headers/subheads and the RAIL_HEADER_COLOR were byte-stable; the card
  // ORDER drifted in three rails and the Only at Apple. card SET shrank
  // 9 → 7 (the reference dropped the pay-over-time and specialist-setup
  // cards this season).
  it("carries the reference's re-measured card order (F-4, s24)", () => {
    const byHeader = (h: string) => STORE_RAILS.find((r) => r.header === h);
    // Personalisation. — the editorial pair now interleaves with the
    // accessory cards instead of leading the rail in a block
    expect(byHeader("Personalisation.")?.cards.map((c) => c.label)).toEqual([
      "It’s your thought that counts.",
      "AirPods Pro 3 - Free engraving",
      "iPad",
      "AirTag 4 pack - Free engraving",
      "Style an Apple Watch just for them.",
      "46mm Magenta Sport Loop - New",
      "Belkin BoostCharge Pro Power Bank 10K with Apple Watch Charger",
      "Customise their Mac.",
      "MacBook Neo",
      "Belkin UltraCharge Pro 20K Power Bank with Integrated Cable",
    ]);
    // Holiday picks. — the ALL ACCESSORIES editorial moved to the rail's end
    expect(byHeader("Holiday picks.")?.cards.map((c) => c.label)).toEqual([
      "Everything’s better together.",
      "iPhone 18 Pro - New",
      "Tech21 FlexPulse Fauxven Art Case for iPhone 17 (MagSafe compatible)",
      "iPhone 17",
      "MOFT Snap Field MagSafe Wallet Stand - Only at Apple",
      "Powerbeats Pro 2 – High-Performance Earbuds – Quick Sand",
      "AirTag FineWoven Key Ring – Dark Olive - New",
      "ShiftCam SnapPocket Light 2 Magnetic LED Ring Light - New",
      "mophie Knit Air Folio Case for 11‑inch iPad Air - Only at Apple",
      "Smart Folio for iPad mini (A20 Pro) - Taupe - New",
      "Rains 14” Utility Sleeve for MacBook and iPad - Only at Apple",
      "Make their joy full.",
    ]);
    // F-8 (session 28): the iPhone 17 card joins the catalog — the measured
    // price text drops in favour of the catalog-derived render price (the
    // D12 rule; the same flip the iMac/iPad mini cards made in F-6/F-7)
    const iphone17 = byHeader("Holiday picks.")?.cards.find((c) => c.label === "iPhone 17");
    expect(iphone17?.productId).toBe("iphone-17");
    expect(iphone17?.desc).toBeUndefined();
    expect(iphone17?.href).toBe("#/product/iphone-17");
    // s31 (the s30 audit L-1 dead-arg sweep): the three aliased accessory
    // cards carry no measured price string — the helper's productId branch
    // discards it, so the call sites stopped passing it; the render price
    // derives from the catalog (D12), pinned here like the iPhone 17 card
    for (const [label, id] of [
      ["Apple HomeView - New", "apple-homeview"],
      ["AirPods Pro 3 - Free engraving", "airpods-pro-3"],
      ["Apple TV 4K - New", "apple-tv-4k"],
    ] as const) {
      const card = byHeader("Home essentials.")?.cards.find((c) => c.label === label)
        ?? byHeader("Holiday picks.")?.cards.find((c) => c.label === label)
        ?? byHeader("Personalisation.")?.cards.find((c) => c.label === label);
      expect(card, label).toBeDefined();
      expect(card?.productId, label).toBe(id);
      expect(card?.desc, label).toBeUndefined();
      expect(card?.href, label).toBe(`#/product/${id}`);
    }
    // F-11 (session 31): "AirPods 5 - New" joins the alias class — the rail
    // card converts to the product route and its measured price arg drops
    // (the Apple HomeView - New pattern; the colour-suffixed Max 2 card
    // stays info-routed with its measured price — the colour-suffix
    // convention)
    const airpods5 = byHeader("Home essentials.")?.cards.find((c) => c.label === "AirPods 5 - New");
    expect(airpods5?.productId).toBe("airpods-5");
    expect(airpods5?.desc).toBeUndefined();
    expect(airpods5?.href).toBe("#/product/airpods-5");
    const max2Orange = byHeader("Home essentials.")?.cards.find((c) => c.label === "AirPods Max 2 - Orange - Free engraving");
    expect(max2Orange?.productId).toBeUndefined();
    expect(max2Orange?.desc).toBe("S$749.00");
    expect(max2Orange?.href.startsWith("#/info/")).toBe(true);
    // Home essentials. — the four service-editorial cards interleave with
    // the accessory cards instead of following the HOME APP card as a block
    expect(byHeader("Home essentials.")?.cards.map((c) => c.label)).toEqual([
      "See how one app can control your entire home.",
      "Apple HomeView - New",
      "HomePod mini 2 - Green - New",
      "HomePod - White",
      "Get 3 months of Apple Music free.",
      "AirPods 5 - New",
      "AirPods Pro 3 - Free engraving",
      "AirPods Max 2 - Orange - Free engraving",
      "Get 3 months of Apple TV free when you buy an eligible Apple device.",
      "Apple TV 4K - New",
      "Get 3 months of Apple Arcade free.",
      "Backbone One Mobile Gaming Controller (USB-C) - 2nd Generation",
    ]);
  });

  it("carries the reference's re-measured Only at Apple. card set (F-4, s24)", () => {
    // 9 → 7: the reference dropped "Pay in full or pay over time. Your
    // choice." and "Set up your new device with help from a Specialist."
    // this season; the surviving seven keep their order and themes
    // (byte-stable vs the s9 measurement).
    const only = STORE_RAILS.find((r) => r.header === "Only at Apple.");
    expect(only?.cards.map((c) => c.label)).toEqual([
      "Put your bow on it.",
      "Trade in your device, get credit towards a new one.",
      "Free extended returns between now and 8/1/2027.",
      "Join the fun at Apple Camp",
      "Get gifts in time for the holidays with free delivery or easy pickup.",
      "Find gifts with an Apple Specialist in a store or online.",
      "Get expert service and support at the Genius Bar.",
    ]);
  });
});

describe("railCardHref", () => {
  it("routes an exact catalog product name to its product page", () => {
    expect(railCardHref("iPhone 18 Pro")).toBe("#/product/iphone-18-pro");
    expect(railCardHref("Apple HomeView")).toBe("#/product/apple-homeview");
    // F-7 (session 27): iPad mini joins the catalog — its rail card routes
    // to the product page now
    expect(railCardHref("iPad mini")).toBe("#/product/ipad-mini");
    // F-8 (session 28): iPhone 17 joins the catalog — its rail card routes
    // to the product page now
    expect(railCardHref("iPhone 17")).toBe("#/product/iphone-17");
    expect(railCardHref("iPhone Air")).toBe("#/product/iphone-air");
    expect(railCardHref("iPhone 16")).toBe("#/product/iphone-16");
  });

  it("routes every other measured label to an info page", () => {
    expect(railCardHref("It’s your thought that counts.")).toMatch(/^#\/info\//);
  });

  it("is the familyLink rule: exact-name catalog match, else info route", () => {
    for (const product of PRODUCTS) {
      expect(railCardHref(product.name)).toBe(`#/product/${product.id}`);
    }
  });
});

describe("productPriceLabel", () => {
  it("prefixes 'From' for products with options", () => {
    const withOptions = getProduct("iphone-18-pro");
    if (!withOptions) throw new Error("iphone-18-pro missing from catalog");
    expect(productPriceLabel(withOptions)).toBe("From S$1,799");
  });

  it("quotes the flat price for products without options", () => {
    const flat = getProduct("airpods-pro-3");
    if (!flat) throw new Error("airpods-pro-3 missing from catalog");
    expect(productPriceLabel(flat)).toBe("S$349");
  });
});

// The s9-measured five-label quick-links strip was replaced by the
// reference's seasonal top band (F-14, s34) — the strip's pins retired with
// it. STORE_TOP_BAND and STORE_PAGE_QUICK_LINKS carry the new model's pins
// (see the describes above).
