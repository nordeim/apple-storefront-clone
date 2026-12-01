import { describe, expect, it } from "vitest";
import {
  STORE_FOOTNOTES,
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
    // the reference's measured card order and eyebrows (live capture,
    // re-measured 2026-12-02). F-18a (s38): the product-name corpus carries
    // the reference's own NBSP no-wrap joins, byte-measured per card — while
    // "iPad mini"/"Apple TV 4K"/"HomePod mini 2"/"iMac"/"MacBook Pro" stay
    // REGULAR on this rail (measured, per-surface inconsistent).
    expect(latest.cards.map((c) => c.label)).toEqual([
      "iPhone\u00A018\u00A0Pro",
      "Apple\u00A0Watch Series\u00A012",
      "MacBook Pro",
      "Apple\u00A0HomeView",
      "iPad mini",
      "iPhone\u00A0Duo",
      "Apple Watch Ultra\u00A04",
      "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display",
      "Apple TV 4K",
      "AirPods\u00A05",
      "HomePod mini 2",
      "iMac",
    ]);
    expect(latest.cards.map((c) => c.eyebrow ?? "")).toEqual([
      "NEW",
      "NEW",
      // F-18a: the eyebrow carries the reference's own NBSP join
      // ("WITH\u00A0M6" — measured on BOTH the store rail and the buy-mac
      // shelf's card, byte-equal forms)
      "NEW 14” WITH\u00A0M6",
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
    // iMac joins the catalog — its latest-rail card converts too). F-18a:
    // the seven NBSP spellings route via the raw-byte alias keys.
    const productCards = latest.cards.filter((c) => c.href.startsWith("#/product/"));
    expect(productCards.map((c) => c.label)).toEqual([
      "iPhone\u00A018\u00A0Pro",
      "Apple\u00A0Watch Series\u00A012",
      "MacBook Pro",
      "Apple\u00A0HomeView",
      "iPad mini",
      "iPhone\u00A0Duo",
      "Apple Watch Ultra\u00A04",
      "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display",
      "Apple TV 4K",
      // F-11 (session 31): AirPods 5 joins the catalog — its latest-rail
      // card converts to the product route too (the dead measured-price
      // desc dropped)
      "AirPods\u00A05",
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
    // render price (the D12 rule; the same flip iPad mini made in F-7).
    // F-18a (s38): the label carries the reference's own NBSP join
    // ("Ultra\u00A04").
    const ultraCard = latest.cards.find((c) => c.label === "Apple Watch Ultra\u00A04");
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
    // a productId card (the price derives from the catalog at render).
    // F-18b (s38): the label carries the reference's own NBSP join
    // ("MacBook\u00A0Neo" — measured; the buy-mac page's own h1 stays
    // REGULAR, the reference's per-surface inconsistency).
    const neoCard = personalisation?.cards.find((c) => c.label === "MacBook\u00A0Neo");
    expect(neoCard?.productId).toBe("macbook-neo");
    expect(neoCard?.desc).toBeUndefined();
    expect(neoCard?.gstApprox).toBe(true);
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
    // accessory cards instead of leading the rail in a block. F-18b (s38):
    // "MacBook\u00A0Neo" carries the reference's own NBSP join.
    expect(byHeader("Personalisation.")?.cards.map((c) => c.label)).toEqual([
      "It’s your thought that counts.",
      "AirPods Pro 3 - Free engraving",
      "iPad",
      "AirTag 4 pack - Free engraving",
      "Style an Apple Watch just for them.",
      "46mm Magenta Sport Loop - New",
      "Belkin BoostCharge Pro Power Bank 10K with Apple Watch Charger",
      "Customise their Mac.",
      "MacBook\u00A0Neo",
      "Belkin UltraCharge Pro 20K Power Bank with Integrated Cable",
    ]);
    // Holiday picks. — the ALL ACCESSORIES editorial moved to the rail's
    // end. F-18c (s38): the reference's own NBSP joins byte-measured per
    // label ("iPhone\u00A017", "Light\u00A02", "iPad\u00A0Air",
    // "Smart\u00A0Folio"/"iPad\u00A0mini"/"A20\u00A0Pro").
    expect(byHeader("Holiday picks.")?.cards.map((c) => c.label)).toEqual([
      "Everything’s better together.",
      "iPhone\u00A018\u00A0Pro - New",
      "Tech21 FlexPulse Fauxven Art Case for iPhone\u00A017 (MagSafe compatible)",
      "iPhone\u00A017",
      "MOFT Snap Field MagSafe Wallet Stand - Only at Apple",
      "Powerbeats Pro 2 – High-Performance Earbuds – Quick Sand",
      "AirTag FineWoven Key Ring – Dark Olive - New",
      "ShiftCam SnapPocket Light\u00A02 Magnetic LED Ring Light - New",
      "mophie Knit Air Folio Case for 11‑inch iPad\u00A0Air - Only at Apple",
      "Smart\u00A0Folio for iPad\u00A0mini (A20\u00A0Pro) - Taupe - New",
      "Rains 14” Utility Sleeve for MacBook and iPad - Only at Apple",
      "Make their joy full.",
    ]);
    // F-8 (session 28): the iPhone 17 card joins the catalog — the measured
    // price text drops in favour of the catalog-derived render price (the
    // D12 rule; the same flip the iMac/iPad mini cards made in F-6/F-7).
    // F-18c (s38): the label carries the reference's own NBSP join.
    const iphone17 = byHeader("Holiday picks.")?.cards.find((c) => c.label === "iPhone\u00A017");
    expect(iphone17?.productId).toBe("iphone-17");
    expect(iphone17?.desc).toBeUndefined();
    expect(iphone17?.href).toBe("#/product/iphone-17");
    expect(iphone17?.gstApprox).toBe(true);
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
    // (the Apple HomeView - New pattern). The colour-suffixed Max 2 card
    // was believed to stay info-routed until F-18d re-measured it — see
    // the re-route block below.
    const airpods5 = byHeader("Home essentials.")?.cards.find((c) => c.label === "AirPods 5 - New");
    expect(airpods5?.productId).toBe("airpods-5");
    expect(airpods5?.desc).toBeUndefined();
    expect(airpods5?.href).toBe("#/product/airpods-5");
    // F-18d (s38, live capture 2026-12-02): the colour-suffixed Max 2 card
    // RE-ROUTES — the reference's own card routes to the AirPods Max 2
    // PRODUCT page (measured href /sg/shop/product/mhwn4za/a/orange; the
    // label gains the reference's own NBSP join "Max\u00A02" with it). The
    // colour-suffix convention's info-routing was measured drift, not a
    // rule — the (RED) card 1/3 precedent pays this.
    const max2Orange = byHeader("Home essentials.")?.cards.find((c) => c.label === "AirPods Max\u00A02 - Orange - Free engraving");
    expect(max2Orange?.productId).toBe("airpods-max-2");
    expect(max2Orange?.desc).toBeUndefined();
    expect(max2Orange?.href).toBe("#/product/airpods-max-2");
    // Home essentials. — the four service-editorial cards interleave with
    // the accessory cards instead of following the HOME APP card as a
    // block. F-18d (s38): "HomePod\u00A0mini\u00A02 - Green" and
    // "AirPods Max\u00A02" carry the reference's own NBSP joins; the
    // Green card re-routes to the product page with them (the measured
    // href /sg/shop/product/mghl4zp/a/green — the Orange card's fix).
    expect(byHeader("Home essentials.")?.cards.map((c) => c.label)).toEqual([
      "See how one app can control your entire home.",
      "Apple HomeView - New",
      "HomePod\u00A0mini\u00A02 - Green - New",
      "HomePod - White",
      "Get 3 months of Apple Music free.",
      "AirPods 5 - New",
      "AirPods Pro 3 - Free engraving",
      "AirPods Max\u00A02 - Orange - Free engraving",
      "Get 3 months of Apple TV free when you buy an eligible Apple device.",
      "Apple TV 4K - New",
      "Get 3 months of Apple Arcade free.",
      "Backbone One Mobile Gaming Controller (USB-C) - 2nd Generation",
    ]);
    const green = byHeader("Home essentials.")?.cards.find((c) => c.label === "HomePod\u00A0mini\u00A02 - Green - New");
    expect(green?.productId).toBe("homepod-mini-2");
    expect(green?.desc).toBeUndefined();
    expect(green?.href).toBe("#/product/homepod-mini-2");
  });

  it("carries the reference's re-measured Only at Apple. card set (F-4, s24)", () => {
    // 9 → 7: the reference dropped "Pay in full or pay over time. Your
    // choice." and "Set up your new device with help from a Specialist."
    // this season; the surviving seven keep their order and themes
    // (byte-stable vs the s9 measurement — re-verified s38: the two
    // rf-ccard-17 PAIRS per scroller slot confirm the two-link anatomy).
    const only = STORE_RAILS.find((r) => r.header === "Only at Apple.");
    // F-18e (s38): "Apple\u00A0Camp" carries the reference's own NBSP join;
    // the trade-in card carries the measured end-of-label ‡ footnote
    // marker (rendered as a real <sup> — the service-pages Footnote
    // pattern; the destination footnote lives in STORE_FOOTNOTES).
    expect(only?.cards.map((c) => c.label)).toEqual([
      "Put your bow on it.",
      "Trade in your device, get credit towards a new one.",
      "Free extended returns between now and 8/1/2027.",
      "Join the fun at Apple\u00A0Camp",
      "Get gifts in time for the holidays with free delivery or easy pickup.",
      "Find gifts with an Apple Specialist in a store or online.",
      "Get expert service and support at the Genius Bar.",
    ]);
    const tradeIn = only?.cards.find((c) => c.label === "Trade in your device, get credit towards a new one.");
    expect(tradeIn?.footnote).toBe("\u2021");
    expect(tradeIn?.sublink).toEqual({
      label: "Pay in full or pay over time. Your choice.",
      href: "#/financing",
    });
  });

  it("models the footnote-marker corpus the reference's rails carry (F-18e/f/g/h, s38)", () => {
    const byHeader = (h: string) => STORE_RAILS.find((r) => r.header === h);
    // F-18f: the education card's mid-text ※ (after "Apple\u00A0Watch") and
    // end-of-label # markers — labelParts (the service-pages
    // ServiceTextPart pattern; `label` stays the routing/plain key with the
    // measured trailing period).
    const education = byHeader("Savings and offers.")?.cards[0];
    expect(education?.label).toBe("Save on a new Mac, iPad, and Apple\u00A0Watch with education pricing.");
    expect(education?.labelParts).toEqual([
      "Save on a new Mac, iPad, and Apple\u00A0Watch",
      { footnote: "\u203B" },
      " with education pricing.",
      { footnote: "#" },
    ]);
    // F-18f: the refurb card's measured U+00AD soft hyphens (invisible —
    // slug-stable: slugify folds the U+00AD+hyphen run into one "-")
    const refurb = byHeader("Savings and offers.")?.cards[1];
    expect(refurb?.label).toBe("Shop refurbished Apple products backed by a one\u00AD-\u00ADyear warranty.");
    // F-18h: the trial-offer editorial markers — Music ± (end-of-desc), TV
    // § (end-of-label), Arcade † (end-of-desc)
    const home = byHeader("Home essentials.");
    const music = home?.cards.find((c) => c.label === "Get 3 months of Apple Music free.");
    expect(music?.descFootnote).toBe("\u00B1");
    const tv = home?.cards.find((c) => c.label === "Get 3 months of Apple TV free when you buy an eligible Apple device.");
    expect(tv?.footnote).toBe("\u00A7");
    const arcade = home?.cards.find((c) => c.label === "Get 3 months of Apple Arcade free.");
    expect(arcade?.descFootnote).toBe("\u2020");
    // F-18g: the GST-approximation lines — exactly FOUR cards measured, the
    // amounts derive from THIS clone's catalog (D10: 899→S$74.23,
    // 1799→S$148.54, 1349→S$111.39, 449→S$37.07 — gstIncluded + formatSgd,
    // rounded to the cent; the Green card carries NO approximation line,
    // measured)
    expect(byHeader("Personalisation.")?.cards.find((c) => c.label === "MacBook\u00A0Neo")?.gstApprox).toBe(true);
    expect(byHeader("Holiday picks.")?.cards.find((c) => c.label === "iPhone\u00A018\u00A0Pro - New")?.gstApprox).toBe(true);
    expect(byHeader("Holiday picks.")?.cards.find((c) => c.label === "iPhone\u00A017")?.gstApprox).toBe(true);
    expect(byHeader("Home essentials.")?.cards.find((c) => c.label === "Apple HomeView - New")?.gstApprox).toBe(true);
    // the other price-bearing cards carry NO approximation line (measured)
    const GST_CARDS = [
      "MacBook\u00A0Neo",
      "iPhone\u00A018\u00A0Pro - New",
      "iPhone\u00A017",
      "Apple HomeView - New",
    ];
    for (const rail of STORE_RAILS) {
      for (const card of rail.cards) {
        // The s38 audit's I-3: the negative sweep covered productId cards
        // only — a future gstApprox on a non-product card would render
        // nothing (the renderer guards on product) and escape both sweeps.
        // Every card outside the measured four now asserts false, product
        // card or not.
        if (!GST_CARDS.includes(card.label)) {
          expect(card.gstApprox ?? false, card.label).toBe(false);
        }
      }
    }
  });

  it("models the store footnotes section — the markers' destination (F-18i, s38)", () => {
    // The reference's own store-page footnotes block (live capture
    // 2026-12-02): eight marker+text pairs, in the measured order. The ◊
    // text carries the reference's own NBSP joins (the same forms as the
    // home footnotes' fn0); the ‡ text carries U+2011 non-breaking
    // hyphens ("Trade\u2011in", "third\u2011party").
    expect(STORE_FOOTNOTES.map((f) => f.marker)).toEqual(["\u25C8", "\u2206", "\u00A7", "\u00B1", "\u2020", "\u2021", "\u203B", "#"]); 
    const diamond = STORE_FOOTNOTES[0];
    expect(diamond?.text).toBe("From now until 4\u00A0December\u00A02026, Apple will donate US$5 for every purchase made with Apple\u00A0Pay at an Apple Store, in the Apple Store app or on apple.com. Donations are limited to a maximum of three million US dollars (US$3,000,000). The donation goes to Fund for the Global Fund, a US charity, to fight AIDS and help fund critical health\u00A0programmes.");
    expect(STORE_FOOTNOTES[1]?.text).toBe("An approximation. Fees may vary over time.");
    // The s38 audit's M-1: the §/±/† trial-offer bodies (the destinations of
    // the F-18h markers) were the three unpinned texts — every other body
    // carries a full byte-exact pin, so these three join the same class.
    expect(STORE_FOOTNOTES[2]?.text).toBe("New and qualified returning subscribers only. S$13.98/month after free trial. Apple TV subscription does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app. Only one offer per Apple Account and only one offer per family if you\u2019re part of a Family Sharing group, regardless of the number of devices that you or your family purchase. This offer is not available if you or your family have previously accepted an Apple TV subscription three-months-free or one-year-free offer. Offer valid for three months after eligible device has been activated. Plan automatically renews until cancelled. Restrictions and other terms apply.");
    expect(STORE_FOOTNOTES[3]?.text).toBe("New subscribers only. S$11.98/month after trial. Offer is available for new Apple Music subscribers with a new eligible device for a limited time only. Offer redemption for eligible audio devices requires connecting or pairing to an Apple device running the latest iOS or iPadOS. Offer redemption for Apple Watch requires connecting or pairing to an iPhone running the latest iOS. Offer good for three months after eligible device activation. Only one offer per Apple Account, regardless of the number of eligible devices you purchase. Plan automatically renews until cancelled. Restrictions and other terms apply.");
    expect(STORE_FOOTNOTES[4]?.text).toBe("New and qualified returning subscribers only. S$9.98/month after free trial. Only one offer per Apple Account and only one offer per family if you\u2019re part of a Family Sharing group, regardless of the number of devices that you or your family purchase. This offer is not available if you or your family have previously accepted an Apple Arcade three-months-free offer. Offer valid for three months after eligible device activation. Plan automatically renews until cancelled. Restrictions and other terms apply. Game availability for the hundreds of titles across devices varies based on hardware and software compatibility. Some content may not be available in all areas.");
    // the ‡ text: 9 measured U+2011s ("Trade\u2011in" ×3, "third\u2011party" ×6)
    const tradeInFootnote = STORE_FOOTNOTES[5]?.text ?? "";
    expect(tradeInFootnote.startsWith("Trade\u2011in values determined by Apple\u2019s approved third\u2011party partner")).toBe(true);
    expect((tradeInFootnote.match(/\u2011/g) ?? []).length).toBe(9);
    expect(STORE_FOOTNOTES[6]?.text).toBe("Apple Watch Herm\u00E8s is not eligible for education savings.");
    expect(STORE_FOOTNOTES[7]?.text).toBe("Available to current and newly accepted eligible students in higher education, as well as teachers and staff at all levels. See Terms for more information.");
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
