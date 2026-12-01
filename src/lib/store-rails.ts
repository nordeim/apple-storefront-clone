import { PRODUCTS, type Product } from "./catalog";
import { routeHref } from "./router";
import { formatSgd } from "./money";
import { slugify } from "./slug";

/**
 * The store index page's editorial rails — the reference's measured content
 * model (live capture 2026-11-28, apple.com/sg/store; the session-9 parity
 * surface named by the session-8 log). Seven rails: "The latest." /
 * "(RED)." / "Personalisation." / "Holiday picks." / "Home essentials." /
 * "Only at Apple." / "Savings and offers."
 *
 * F-15 (s35, live capture 2026-11-30): the (RED) seasonal state — the
 * "(RED)." rail renders in slot 2 (the World AIDS Day seasonal) and
 * "Colourful finds." is gone; the other six rails' text is byte-stable.
 *
 * F-4 (s24): the seasonal card placement re-measured live 2026-11-30 —
 * the headers/subheads and the RAIL_HEADER_COLOR were byte-stable, but the
 * card ORDER drifted in Personalisation./Holiday picks./Home essentials.
 * (the editorial cards now interleave with the accessory cards) and the
 * Only at Apple. card SET shrank 9 → 7 (the reference dropped the
 * pay-over-time and specialist-setup cards this season).
 *
 * Routing follows the flyout rule (deviation D4/D6, the `familyLink` pattern):
 * a reference label that names one of THIS clone's catalog products routes to
 * its product page — everything else routes to a generated info page. Prices on
 * catalog-matched cards derive from THIS clone's catalog at render time
 * (deviation D10: the clone's illustrative prices stay internally consistent —
 * a rail card never quotes a number its product page contradicts); every other
 * card carries the reference's measured price/desc text as editorial content.
 *
 * The reference's accessory recommendation cards (`.rf-recommcard`, third-party
 * accessories) are carried with their measured labels and prices, info-routed —
 * the reference's own rotating recommendations, modeled as content (D11).
 */

export interface StoreRailTheme {
  /** Measured card background (the reference's paired colour themes). */
  bg: string;
  /** Measured text colour on that background. */
  fg: string;
}

export interface StoreRailCard {
  /** The reference's measured eyebrow ("NEW", "FREE ENGRAVING", ...); absent when it carries none. */
  eyebrow?: string;
  label: string;
  /** Measured desc/price for non-catalog cards; undefined for catalog-matched cards (the price derives at render). */
  desc?: string;
  href: string;
  /** Set when the reference's card names one of this clone's catalog products. */
  productId?: string;
  /** The reference's two card anatomies: product/editorial cards are 400×500 with a 28px name; accessory recommendation cards are narrower with a 17px name. */
  variant: "product" | "editorial" | "accessory";
  /** Measured theme for editorial cards (product cards are white; accessory cards are white). */
  theme?: StoreRailTheme;
  /** F-14 (s34): the reference's two-link card anatomy — the "Only at Apple."
   * trade-in and returns cards carry a SECOND 24px/600 headline link stacked
   * under the main label inside the same card. */
  sublink?: { label: string; href: string };
  /** F-18 (s38, live census 2026-12-02): the reference's rail cards carry
   * inline footnote markers — real `<sup>` glyphs rendered after the label
   * (the trade-in card's ‡, the trial-offer TV card's §). `label` stays the
   * routing/plain key; the sup is a display-only suffix (the service-pages
   * Footnote pattern). */
  footnote?: string;
  /** The same marker at the end of the DESC line (the trial-offer Music ±
   * and Arcade † cards — the marker follows the sub-copy, not the label). */
  descFootnote?: string;
  /** The education card's MID-TEXT marker (※ after "Apple\u00A0Watch", before
   * " with education pricing.") plus its end-of-label #: rendered parts —
   * the service-pages ServiceTextPart pattern. When present the renderer
   * emits the parts instead of the bare label; `label` keeps the plain
   * routing/a11y text. */
  labelParts?: readonly (string | { footnote: string })[];
  /** F-18g (s38): the reference renders an "Includes GST of approx. S$X.∆"
   * line under the price on exactly FOUR cards (measured — MacBook Neo,
   * iPhone 18 Pro, iPhone 17, Apple HomeView). The amount derives from THIS
   * clone's catalog at render (D10: gstIncluded(product.basePrice)). */
  gstApprox?: boolean;
}

export interface StoreRail {
  header: string;
  subhead: string;
  cards: readonly StoreRailCard[];
}

export interface StoreQuickLink {
  label: string;
  href: string;
}

/** Reference rail-card labels that name a clone catalog product under a variant
 * spelling or a "- New"/"- Free engraving" annotation — the exact-name rule
 * alone can't see these (measured live capture). Exported since session 12:
 * the accessories-category-pages spec mirrors this rule for its D10 guard
 * (the session-11 PRODUCT_EYEBROWS precedent — a private map's keys are
 * unpinnable). */
export const PRODUCT_ALIASES: Readonly<Record<string, string>> = {
  "MacBook Pro PROLED XDR Display": "macbook-pro-proled",
  "AirTag 4 pack": "airtag-4-pack",
  "AirTag 4 pack - Free engraving": "airtag-4-pack",
  "AirPods Pro 3 - Free engraving": "airpods-pro-3",
  "Apple HomeView - New": "apple-homeview",
  "iPhone 18 Pro - New": "iphone-18-pro",
  "Apple TV 4K - New": "apple-tv-4k",
  // F-11 (session 31): the airpods family joins the catalog — the rail's
  // "- New" annotation alias (the Apple HomeView - New pattern), plus the
  // landing curated grid's NBSP-spelled label (the reference's own
  // no-wrap typography, the word-joiner alias precedent)
  "AirPods 5": "airpods-5",
  "AirPods 5 - New": "airpods-5",
  // the accessories grid quotes the charger with its cable length (session-11)
  "MagSafe Charger (1m)": "magsafe-charger",
  // F-15 (s35): the (RED) rail's variant spellings — the (RED) editions name
  // four catalog products under "(RED)" annotations (the "- New" alias
  // pattern, the reference's own label spellings, no variant bytes).
  "HomePod mini 2 (RED) - Red - New": "homepod-mini-2",
  "Apple Watch Series 12 with Sport Band (RED) - New": "apple-watch-series-12",
  "AirPods Max 2 - Silver (RED) - New": "airpods-max-2",
  "AirPods Pro 3 with Wrist Strap (RED) - New": "airpods-pro-3",
  // F-17f (s37, live capture 2026-12-01): the reference's own NBSP join on
  // the fifth card's title — the other four cards measured regular.
  "AirPods\u00A0Pro\u00A03\u00A0with Wrist\u00A0Strap\u00A0(RED) - New": "airpods-pro-3",
  // F-17a (s37): the flyout family rows carry the reference's NBSP no-wrap
  // joins (byte-measured per surface) — the raw-byte spellings join the
  // alias map so familyLink/railCardHref keep routing them to the catalog
  // products (the "AirPods\u00A05" s31 precedent).
  "MacBook\u00A0Air": "macbook-air",
  "MacBook\u00A0Pro": "macbook-pro-m6",
  "Mac\u00A0mini": "mac-mini",
  "Mac\u00A0Studio": "mac-studio",
  "iPad\u00A0Pro": "ipad-pro",
  "iPad\u00A0Air": "ipad-air",
  "iPad\u00A0mini": "ipad-mini",
  "Apple\u00A0TV\u00A04K": "apple-tv-4k",
  // F-17d: the chip row's own NBSP form (the chip is explicitly store-routed,
  // but the detector's rule is name-based — the alias documents the raw
  // spelling and keeps the walk's detector quiet, exactly as designed)
  "Apple Vision\u00A0Pro": "apple-vision-pro",
  // F-18a (s38, live census 2026-12-02): "The latest." rail's product-name
  // corpus — the reference's own NBSP no-wrap joins, byte-measured per card
  // ("iPad mini"/"Apple TV 4K"/"HomePod mini 2"/"iMac"/"MacBook Pro" stay
  // REGULAR on this rail, measured).
  "iPhone\u00A018\u00A0Pro": "iphone-18-pro",
  "Apple\u00A0Watch Series\u00A012": "apple-watch-series-12",
  "Apple\u00A0HomeView": "apple-homeview",
  "iPhone\u00A0Duo": "iphone-duo",
  "Apple Watch Ultra\u00A04": "apple-watch-ultra-4",
  "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display": "macbook-pro-proled",
  // F-18b/c/d: Personalisation's MacBook Neo, Holiday picks' iPhone 17 /
  // iPhone 18 Pro, Home essentials' Green/Orange cards (the reference routes
  // the colour-suffixed cards to PRODUCT pages — measured hrefs; the (RED)
  // card 1/3 precedent)
  "MacBook\u00A0Neo": "macbook-neo",
  "iPhone\u00A018\u00A0Pro - New": "iphone-18-pro",
  "iPhone\u00A017": "iphone-17",
  "HomePod\u00A0mini\u00A02 - Green - New": "homepod-mini-2",
  "AirPods Max\u00A02 - Orange - Free engraving": "airpods-max-2",
  // the marketing line-up quotes the two MacBook Pros with their display sizes
  // (session-13 D17) — the M6 card carries double primes U+2033, the PROLED
  // card right double quotes U+201D (the reference's own distinction), both
  // with U+2060 word joiners inside "a⁠n⁠d" and the sizes.
  "MacBook Pro 14″ a⁠n⁠d⁠ 1⁠6⁠″": "macbook-pro-m6",
  "MacBook Pro 14” a⁠n⁠d⁠ ⁠1⁠6⁠”": "macbook-pro-proled",
  // F-19a (s39, live census 2026-12-01): the product PAGE h1 name forms —
  // the reference's own per-product NBSP joins ("Buy <name>" on the page,
  // regular forms in the tab title — both measured; "iPad\u00A0Air"/"iPad\u00A0mini"/
  // "AirPods\u00A05" above already carry the same forms from the flyout/rail
  // landings). The WCC entry is DERIVED (the reference has no separate WCC
  // page — the family's NBSP join carries over).
  "iPhone\u00A0Air": "iphone-air",
  "Apple\u00A0Watch SE\u00A03": "apple-watch-se-3",
  "Apple Watch Herm\u00E8s Series\u00A012": "apple-watch-hermes-series-12",
  "Apple\u00A0Vision\u00A0Pro": "apple-vision-pro",
  "Studio\u00A0Display": "studio-display",
  "Studio\u00A0Display XDR": "studio-display-xdr",
  "iPhone\u00A017e": "iphone-17e",
  "iPhone\u00A016": "iphone-16",
  "AirPods\u00A0Pro\u00A03": "airpods-pro-3",
  "AirPods\u00A05 with Wireless Charging Case": "airpods-5-with-wireless-charging-case",
  // the FULL buy-h1 NBSP forms — two joins where the rail/flyout aliases above
  // carry only one (the reference's own per-surface inconsistency: the h1
  // joins Apple\u00A0Watch AND Ultra\u00A04 / mini\u00A02, while the rail card joins
  // only Ultra\u00A04 and the F-18d Green card joins mini\u00A02 with its suffix)
  "Apple\u00A0Watch Ultra\u00A04": "apple-watch-ultra-4",
  "HomePod\u00A0mini\u00A02": "homepod-mini-2",
  // F-19b: the reference's own COMBINED two-Pro shelf card label — the
  // normalized form is not a canonical name so the detector cannot fire on
  // it, but the alias keeps findProductId resolving + the blanket value pin
  // covering it (the single documented normalized-equality exception).
  "iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max": "iphone-18-pro",
  // F-20a (s40, live census 2026-12-01): the marketing line-up TILE forms —
  // "Apple\u00A0Watch" joined, the model words REGULAR (the inverse of the
  // rail forms' "Series\u00A012" joins — the reference's own per-surface
  // inconsistency; the tile names enter the NBSP tripwire's walked label
  // pool and fire the detector un-aliased, so they join the alias map)
  "Apple\u00A0Watch Series 12": "apple-watch-series-12",
  "Apple\u00A0Watch Ultra 4": "apple-watch-ultra-4",
  "Apple\u00A0Watch SE 3": "apple-watch-se-3",
};

function findProduct(label: string): Product | undefined {
  const exact = PRODUCTS.find((p) => p.name === label);
  if (exact) return exact;
  const aliasId = PRODUCT_ALIASES[label];
  return aliasId ? PRODUCTS.find((p) => p.id === aliasId) : undefined;
}

/** The catalog-name rule behind `railCardHref`, exported so sibling seams and
 * their specs share ONE matcher (session-13 S13-4 — the accessories-category
 * spec's private mirror dropped). */
export function findProductId(label: string): string | undefined {
  return findProduct(label)?.id;
}

/** The rail-card routing rule — the flyout `familyLink` pattern, exported for the seam spec. */
export function railCardHref(label: string): string {
  const product = findProduct(label);
  return product ? routeHref.product(product.id) : routeHref.info(slugify(label));
}

const productCard = (label: string, eyebrow: string, desc?: string): StoreRailCard => {
  const href = railCardHref(label);
  const productId = href.startsWith("#/product/") ? href.slice("#/product/".length) : undefined;
  return productId ? { label, eyebrow, href, productId, variant: "product" } : { label, eyebrow, desc, href, variant: "product" };
};

const accessoryCard = (label: string, price?: string): StoreRailCard => {
  const href = railCardHref(label);
  const productId = href.startsWith("#/product/") ? href.slice("#/product/".length) : undefined;
  return productId ? { label, href, productId, variant: "accessory" } : { label, desc: price, href, variant: "accessory" };
};

/** F-15 (s35): the (RED) rail's product cards — the reference's rf-recommcard
 * anatomy with the measured "New" badge. Product-matched labels route via the
 * (RED) alias spellings and their prices derive from this clone's catalog at
 * render (D10); the rest carry the measured price as editorial content. */
const redCard = (label: string, price: string): StoreRailCard => {
  const href = railCardHref(label);
  const productId = href.startsWith("#/product/") ? href.slice("#/product/".length) : undefined;
  return productId
    ? { label, eyebrow: "New", href, productId, variant: "accessory" }
    : { label, eyebrow: "New", desc: price, href, variant: "accessory" };
};

const editorialCard = (
  eyebrow: string | undefined,
  label: string,
  desc: string | undefined,
  theme: StoreRailTheme,
  href?: string,
  sublink?: { label: string; href: string },
): StoreRailCard => ({
  eyebrow,
  label,
  desc,
  // the F-2 sweep (s23): service-editorial cards carry the reference's
  // measured destinations (deep-content/service/marketing pages) instead of
  // the sentence-slug derivation — the optional override, undefined keeps it.
  href: href ?? routeHref.info(slugify(label)),
  variant: "editorial",
  theme,
  ...(sublink ? { sublink } : {}),
});

/** The rail header colour the reference ships on its store rails this season
 * (measured live: rgb(129, 8, 49) — the holiday theme's burgundy). */
export const RAIL_HEADER_COLOR = "#810831";

/** The F-2 (s23) measured deep-content destinations — the reference's seasonal
 * rails route the MUSIC/TV/ARCADE trio to a playlist/movie/game. Exported as
 * the one canonical source (the L-4 cleanup, s24): the category seam imports
 * them for its own service cards. Seasonal snapshots — re-measured per cycle. */
export const MUSIC_OFFER_HREF = "https://music.apple.com/sg/playlist/carols-covered/pl.bf978d2a2be54842a241d8dc5b0332fe";
export const TV_OFFER_HREF = "https://tv.apple.com/sg/movie/a-charlie-brown-christmas/umc.cmc.mbxalimrwrtq72wj4h601pyf";
export const ARCADE_OFFER_HREF = "https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019";

/** "From S$X" when the product carries options (its price varies with them);
 * the flat "S$X" otherwise — the reference's own price grammar, values from
 * this clone's catalog (deviation D10). */
export function productPriceLabel(product: Product): string {
  const price = formatSgd(product.basePrice);
  return product.options.length > 0 ? `From ${price}` : price;
}

const INK: StoreRailTheme = { bg: "#ffffff", fg: "#1d1d1f" };
const INK_ON_DARK: StoreRailTheme = { bg: "#1d1d1f", fg: "#f5f5f7" };
const WHITE_ON_BLACK: StoreRailTheme = { bg: "#000000", fg: "#ffffff" };

export const STORE_RAILS: readonly StoreRail[] = [
  {
    header: "The latest.",
    subhead: "Wonderful and colourful choices.",
    cards: [
      // F-18a (s38, live census 2026-12-02): the product-name corpus carries
      // the reference's own NBSP no-wrap joins, byte-measured per card —
      // "iPad mini"/"Apple TV 4K"/"HomePod mini 2"/"iMac" stay REGULAR on
      // this rail (measured; the reference's per-surface inconsistency).
      productCard("iPhone\u00A018\u00A0Pro", "NEW"),
      productCard("Apple\u00A0Watch Series\u00A012", "NEW"),
      productCard("MacBook Pro", "NEW 14” WITH\u00A0M6"),
      productCard("Apple\u00A0HomeView", "NEW"),
      productCard("iPad mini", "NEW"),
      productCard("iPhone\u00A0Duo", "NEW"),
      // F-9 (session 29): Apple Watch Ultra 4 joins the catalog — the measured
      // price string drops (the helper routes to the product page and the
      // render price derives from this clone's catalog; the s27 landing lesson)
      productCard("Apple Watch Ultra\u00A04", "NEW"),
      // the measured "From S$3,999" price string dropped (the alias resolves
      // to the product route and the render price derives from this clone's
      // catalog — the s29 audit L-1, the same dead-arg lesson as Ultra 4)
      productCard("MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display", "NEW"),
      productCard("Apple TV 4K", "NEW"),
      // F-11 (session 31): AirPods 5 joins the catalog — the measured price
      // string drops (the exact-name rule resolves the product route and the
      // render price derives from the catalog; the s29 L-1 dead-arg class)
      productCard("AirPods\u00A05", "NEW"),
      // F-10 (session 30): HomePod mini 2 joins the catalog — the measured
      // price string drops (the helper routes to the product page and the
      // render price derives from this clone's catalog; the s27 lesson)
      productCard("HomePod mini 2", "NEW"),
      productCard("iMac", "NEW"),
    ],
  },
  {
    // F-15 (s35, live capture 2026-11-30): the reference's World AIDS Day
    // seasonal rail (the s34 "Colourful finds." rail it replaced). Five
    // rf-recommcard product cards (badge "New") + the editorial promo, in
    // the measured order. Product-naming cards route to the clone's product
    // pages via the (RED) aliases (prices derive from this clone's catalog,
    // D10 — the clone's illustrative prices differ from the reference's by
    // design); the AirTag-with-key-ring card names no catalog product and
    // carries the measured S$89.00; the editorial promo routes to the (RED)
    // info page — the SAME destination as the home (RED) tile's Learn more
    // (the reference routes both to one /sg/red/ page).
    header: "(RED).",
    subhead: "Make a purchase with purpose.",
    cards: [
      redCard("HomePod mini 2 (RED) - Red - New", "S$199.00+"),
      redCard("Apple Watch Series 12 with Sport Band (RED) - New", "From S$1,049"),
      redCard("AirPods Max 2 - Silver (RED) - New", "S$749.00"),
      redCard("AirTag with AirTag FineWoven Key Ring (RED) - New", "S$89.00"),
      redCard("AirPods\u00A0Pro\u00A03\u00A0with Wrist\u00A0Strap\u00A0(RED) - New", "S$379.00"),
      editorialCard(undefined, "Join us in the fight to end AIDS.", undefined, INK),
    ],
  },
  {
    header: "Personalisation.",
    subhead: "Leave a lasting impression.",
    cards: [
      // F-4 (s24): the reference's seasonal placement — the editorial cards
      // interleave with the accessory cards (fresh capture, DOM order =
      // visual order verified monotonic)
      editorialCard("FREE ENGRAVING", "It’s your thought that counts.", undefined, INK_ON_DARK),
      accessoryCard("AirPods Pro 3 - Free engraving", "S$349.00"),
      accessoryCard("iPad", "From S$649"),
      accessoryCard("AirTag 4 pack - Free engraving", "S$149.00"),
      editorialCard(undefined, "Style an Apple Watch just for them.", "Select a case. Pick a strap. Make their Apple Watch unique.", INK),
      accessoryCard("46mm Magenta Sport Loop - New", "S$69.00"),
      accessoryCard("Belkin BoostCharge Pro Power Bank 10K with Apple Watch Charger", "S$139.00"),
      editorialCard(undefined, "Customise their Mac.", "Choose the chip, memory, storage and even colour.", INK_ON_DARK),
      // F-18b (s38): the label carries the reference's own NBSP join; the
      // F-18g GST-approximation line (∆) derives at render (D10).
      { ...accessoryCard("MacBook\u00A0Neo", "From S$999"), gstApprox: true },
      accessoryCard("Belkin UltraCharge Pro 20K Power Bank with Integrated Cable", "S$139.00"),
    ],
  },
  {
    header: "Holiday picks.",
    subhead: "Get them all decked out.",
    cards: [
      // F-4 (s24): the ALL ACCESSORIES editorial moved to the rail's end
      editorialCard("HOLIDAY ACCESSORIES", "Everything’s better together.", undefined, INK_ON_DARK),
      // F-18c (s38): the iPhone 18 Pro / iPhone 17 labels carry the
      // reference's own NBSP joins; both carry the F-18g GST-approximation
      // line (∆, derived at render — D10).
      { ...accessoryCard("iPhone\u00A018\u00A0Pro - New", "From S$1,899"), gstApprox: true },
      accessoryCard("Tech21 FlexPulse Fauxven Art Case for iPhone\u00A017 (MagSafe compatible)", "S$69.00"),
      // F-8 (session 28): iPhone 17 joins the catalog — the measured price
      // string drops (the helper routes to the product page and the render
      // price derives from this clone's catalog; the s27 landing lesson)
      { ...accessoryCard("iPhone\u00A017"), gstApprox: true },
      accessoryCard("MOFT Snap Field MagSafe Wallet Stand - Only at Apple", "S$69.00"),
      accessoryCard("Powerbeats Pro 2 – High-Performance Earbuds – Quick Sand", "S$329.00"),
      accessoryCard("AirTag FineWoven Key Ring – Dark Olive - New", "S$55.00"),
      accessoryCard("ShiftCam SnapPocket Light\u00A02 Magnetic LED Ring Light - New", "S$59.00"),
      accessoryCard("mophie Knit Air Folio Case for 11‑inch iPad\u00A0Air - Only at Apple", "S$109.00"),
      accessoryCard("Smart\u00A0Folio for iPad\u00A0mini (A20\u00A0Pro) - Taupe - New", "S$119.00"),
      accessoryCard("Rains 14” Utility Sleeve for MacBook and iPad - Only at Apple", "S$139.00"),
      editorialCard("ALL ACCESSORIES", "Make their joy full.", undefined, INK),
    ],
  },
  {
    header: "Home essentials.",
    subhead: "More room to amaze.",
    cards: [
      // F-4 (s24): the four service-editorial cards interleave with the
      // accessory cards instead of following the HOME APP card as a block
      editorialCard("APPLE HOME APP", "See how one app can control your entire home.", undefined, WHITE_ON_BLACK),
      // F-18g (s38): the HomeView card carries the GST-approximation line
      // (∆, derived at render — D10). Its label stays REGULAR here (measured
      // on THIS rail, the reference's per-surface inconsistency — "The
      // latest." rail's own HomeView card carries the NBSP join).
      { ...accessoryCard("Apple HomeView - New"), gstApprox: true },
      // F-18d (s38, live capture 2026-12-02): the Green card's label carries
      // the reference's own NBSP joins AND re-routes to the product page (the
      // measured href /sg/shop/product/mghl4zp/a/green — the (RED) card 1
      // precedent; measured WITHOUT a GST-approximation line — the four ∆
      // cards are enumerated in the F-18g comment below).
      accessoryCard("HomePod\u00A0mini\u00A02 - Green - New", "S$199.00"),
      accessoryCard("HomePod - White", "S$499.00"),
      // F-18h (s38): the trial-offer editorial markers — Music ± at the end
      // of the desc (a real <sup> — the service-pages Footnote pattern).
      { ...editorialCard("APPLE MUSIC", "Get 3 months of Apple Music free.", "Included with the purchase of selected Apple devices.", INK_ON_DARK, MUSIC_OFFER_HREF), descFootnote: "\u00B1" },
      accessoryCard("AirPods 5 - New"),
      accessoryCard("AirPods Pro 3 - Free engraving"),
      // F-18d (s38): the Orange card re-routes to the product page (the
      // measured href /sg/shop/product/mhwn4za/a/orange) with the
      // reference's own NBSP join "Max\u00A02".
      accessoryCard("AirPods Max\u00A02 - Orange - Free engraving", "S$749.00"),
      // F-18h (s38): the TV editorial's § at the end of the label.
      { ...editorialCard("APPLE TV", "Get 3 months of Apple TV free when you buy an eligible Apple device.", undefined, WHITE_ON_BLACK, TV_OFFER_HREF), footnote: "\u00A7" },
      accessoryCard("Apple TV 4K - New"),
      // F-18h (s38): the Arcade editorial's † at the end of the desc.
      { ...editorialCard("APPLE ARCADE", "Get 3 months of Apple Arcade free.", "Play Sneaky Sasquatch and over 200 fun games with no ads. Included with the purchase of selected Apple devices.", INK, ARCADE_OFFER_HREF), descFootnote: "\u2020" },
      accessoryCard("Backbone One Mobile Gaming Controller (USB-C) - 2nd Generation", "S$190.75"),
    ],
  },
  {
    header: "Only at Apple.",
    subhead: "The total package.",
    cards: [
      // F-4 (s24): 9 → 7 — the reference dropped the pay-over-time and
      // specialist-setup cards this season (the surviving seven's themes are
      // byte-stable vs the s9 measurement).
      // F-14 (s34): the reference re-added the pay-over-time and
      // specialist-setup DESTINATIONS as second headline links ON the
      // trade-in/returns cards (the two-link card anatomy) — the clone
      // routes them to its own working goto pages.
      editorialCard("APPLE STORE APP", "Put your bow on it.", "Make the gift unmistakably theirs with a personalised message created especially for them.", { bg: "#fae492", fg: "#57161a" }),
      // F-18e (s38, live census 2026-12-02): the trade-in card carries the
      // measured end-of-label ‡ footnote marker (rendered as a real <sup>;
      // the destination footnote lives in STORE_FOOTNOTES[5]).
      {
        ...editorialCard(undefined, "Trade in your device, get credit towards a new one.", undefined, { bg: "#420052", fg: "#c4b8eb" }, routeHref.goto("trade-in"), {
          label: "Pay in full or pay over time. Your choice.",
          href: routeHref.goto("financing"),
        }),
        footnote: "\u2021",
      },
      editorialCard(undefined, "Free extended returns between now and 8/1/2027.", undefined, { bg: "#9bceaa", fg: "#1a4c44" }, undefined, {
        label: "Set up your new device with help from a Specialist.",
        href: routeHref.goto("personal-setup"),
      }),
      editorialCard("TODAY AT APPLE", "Join the fun at Apple\u00A0Camp", "Create a helpful superhero in a free session on iPad. For kids 6–10.", INK),
      editorialCard(undefined, "Get gifts in time for the holidays with free delivery or easy pickup.", undefined, { bg: "#71cfff", fg: "#00224d" }),
      editorialCard("APPLE SPECIALIST", "Find gifts with an Apple Specialist in a store or online.", undefined, { bg: "#ffc1db", fg: "#5a122c" }),
      editorialCard(undefined, "Get expert service and support at the Genius Bar.", undefined, INK),
    ],
  },
  {
    header: "Savings and offers.",
    subhead: "Exclusive deals, special stores and more.",
    cards: [
      // F-18f (s38, live census 2026-12-02): the education card carries the
      // reference's own NBSP join ("Apple\u00A0Watch"), the measured trailing
      // period, and TWO inline footnote markers — the mid-text ※ (after
      // "Apple\u00A0Watch") and the end-of-label # — modeled as labelParts
      // (the service-pages ServiceTextPart pattern; `label` keeps the plain
      // routing/a11y text and the slug is unchanged — NBSP folds to "-").
      {
        ...editorialCard("EDUCATION", "Save on a new Mac, iPad, and Apple\u00A0Watch with education pricing.", undefined, INK),
        labelParts: [
          "Save on a new Mac, iPad, and Apple\u00A0Watch",
          { footnote: "\u203B" },
          " with education pricing.",
          { footnote: "#" },
        ],
      },
      // F-18f (s38): the refurb card carries the reference's measured U+00AD
      // soft hyphens ("one\u00AD-\u00ADyear" — invisible joiners around the
      // hyphen; the slug is unchanged — slugify folds the whole
      // non-alnum run into one "-").
      editorialCard("CERTIFIED REFURBISHED", "Shop refurbished Apple products backed by a one\u00AD-\u00ADyear warranty.", undefined, INK),
      editorialCard("SMALL BUSINESS", "Simple solutions for all the ways you work.", undefined, WHITE_ON_BLACK),
    ],
  },
];

/** F-18i (s38, live census 2026-12-02): the reference's own store-page
 * footnotes block — the destination of the rail cards' inline footnote
 * markers (∆ ± § † ‡ ※ #), eight marker+text pairs in the measured order
 * (the reference's `.footnotes` region at the store-family bottom, above
 * the footer: 980px container, 12px/16 rgba(0,0,0,0.56) on the #f5f5f7
 * canvas — the ServiceFootnotes anatomy). The ◊ text carries the
 * reference's own NBSP joins (the same forms as the home footnotes' fn0);
 * the ‡ text carries U+2011 non-breaking hyphens ("Trade\u2011in" ×3,
 * "third\u2011party" ×6). Rendered by StoreFootnotes after the bottom
 * Quick Links section, on every route that renders the rails — the store
 * index + the seven per-category accessories views (StorePage's else
 * branch; the plain airpods/accessories routes take the if branch and
 * render their own page families, no rails — the s38-cycle audit's L-2).
 * The ◊ marker's footnote has no rail-card marker on the store index — the
 * reference ships it for its /sg/red/ family; the clone renders the set
 * verbatim (measured). */
export interface StoreFootnote {
  marker: string;
  text: string;
}

export const STORE_FOOTNOTES: readonly StoreFootnote[] = [
  {
    marker: "\u25C8",
    text: "From now until 4\u00A0December\u00A02026, Apple will donate US$5 for every purchase made with Apple\u00A0Pay at an Apple Store, in the Apple Store app or on apple.com. Donations are limited to a maximum of three million US dollars (US$3,000,000). The donation goes to Fund for the Global Fund, a US charity, to fight AIDS and help fund critical health\u00A0programmes.",
  },
  { marker: "\u2206", text: "An approximation. Fees may vary over time." },
  {
    marker: "\u00A7",
    text: "New and qualified returning subscribers only. S$13.98/month after free trial. Apple TV subscription does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app. Only one offer per Apple Account and only one offer per family if you\u2019re part of a Family Sharing group, regardless of the number of devices that you or your family purchase. This offer is not available if you or your family have previously accepted an Apple TV subscription three-months-free or one-year-free offer. Offer valid for three months after eligible device has been activated. Plan automatically renews until cancelled. Restrictions and other terms apply.",
  },
  {
    marker: "\u00B1",
    text: "New subscribers only. S$11.98/month after trial. Offer is available for new Apple Music subscribers with a new eligible device for a limited time only. Offer redemption for eligible audio devices requires connecting or pairing to an Apple device running the latest iOS or iPadOS. Offer redemption for Apple Watch requires connecting or pairing to an iPhone running the latest iOS. Offer good for three months after eligible device activation. Only one offer per Apple Account, regardless of the number of eligible devices you purchase. Plan automatically renews until cancelled. Restrictions and other terms apply.",
  },
  {
    marker: "\u2020",
    text: "New and qualified returning subscribers only. S$9.98/month after free trial. Only one offer per Apple Account and only one offer per family if you\u2019re part of a Family Sharing group, regardless of the number of devices that you or your family purchase. This offer is not available if you or your family have previously accepted an Apple Arcade three-months-free offer. Offer valid for three months after eligible device activation. Plan automatically renews until cancelled. Restrictions and other terms apply. Game availability for the hundreds of titles across devices varies based on hardware and software compatibility. Some content may not be available in all areas.",
  },
  {
    marker: "\u2021",
    text: "Trade\u2011in values determined by Apple\u2019s approved third\u2011party partner may vary based on the condition and model of your trade\u2011in device. Offer is only available via Apple\u2019s approved third\u2011party partner, and not all devices are eligible for credit. You must be at least the age of majority to trade in your device. Actual value awarded is based on Apple\u2019s approved third\u2011party partner receiving a qualifying device matching the description provided when estimate was made. Apple\u2019s approved third\u2011party partner reserves the right to refuse, cancel or limit the quantity of any device for any reason. To see if your device is eligible, please visit Apple\u2019s approved third\u2011party partner for trade\u2011in and recycling partner for recycling of eligible devices. Restrictions and limitations may apply. You will be required to agree to the full terms and conditions available at Apple\u2019s approved third\u2011party partner website. You are solely responsible for removing all data, including confidential and personal data, from the device prior to shipping. Neither Apple nor the approved partner accepts any responsibility or liability for any lost files or data.",
  },
  { marker: "\u203B", text: "Apple Watch Herm\u00E8s is not eligible for education savings." },
  {
    marker: "#",
    text: "Available to current and newly accepted eligible students in higher education, as well as teachers and staff at all levels. See Terms for more information.",
  },
];

/** The reference's measured seasonal top band beside the store h1 (F-14,
 * live capture 2026-11-30): the s9-measured five-label quick-links strip was
 * replaced by a right-aligned burgundy subhead (the reference's own NBSP
 * typography) over two 14px external-link CTAs. The reference's chat widget
 * (href="#") and /sg/retail destinations have no clone equivalents — both
 * CTAs route to generated info pages (the placeholder convention).
 * Seasonal snapshots — re-measured per cycle. */
export interface StoreTopBandCta {
  label: string;
  href: string;
}

/** F-25 (live census 2026-12-01/02): the reference ships these two links on
 *  BOTH the store index's seasonal top band AND the accessories header's
 *  right-section (measured 17px/400 #06c beside the accessories h1) — one
 *  shared constant keeps the two surfaces from drifting apart. The labels
 *  already join the INFO_TITLES derivation (the sitemap stays untouched). */
export const SPECIALIST_CTAS: readonly StoreTopBandCta[] = [
  { label: "Connect with a Specialist", href: routeHref.info(slugify("Connect with a Specialist")) },
  { label: "Find an Apple Store", href: routeHref.info(slugify("Find an Apple Store")) },
];

export const STORE_TOP_BAND: { subhead: string; ctas: readonly StoreTopBandCta[] } = {
  subhead: "Find gifts they\u2019ll love this\u00A0holiday.",
  ctas: SPECIALIST_CTAS,
};

/** The reference's measured bottom Quick Links section (F-14, live capture
 * 2026-11-30): after the "Savings and offers." rail, before the footer — a
 * 28px/600 head over five 14px secondary buttons in a 980px wrap row.
 * "Order Status" routes to the Support page's working order lookup (the
 * F-2/s23 precedent) and "Shopping Help" to the goto page; the rest to
 * generated info pages.
 *
 * Render reach (S35-1 I-5, measured live): rendered with the whole store
 * family on the StorePage else-branch — the store index AND the seven
 * per-category accessories views' superset store layer (riding StoreRails'
 * pre-existing session-12 reach). The reference's own per-category
 * accessories pages carry NEITHER the editorial rails NOR this section —
 * the clone's full store layer there is the documented superset play. */
export const STORE_PAGE_QUICK_LINKS: readonly StoreQuickLink[] = [
  { label: "Find a Store", href: routeHref.info(slugify("Find a Store")) },
  { label: "Order Status", href: routeHref.support },
  { label: "Shopping Help", href: routeHref.goto("shopping-help") },
  { label: "Returns", href: routeHref.info(slugify("Returns")) },
  { label: "Your Saves", href: routeHref.info(slugify("Your Saves")) },
];

/** Every info-routed rail/section label — feeds the INFO_TITLES derivation so
 * the sitemap's info routes and the rail content can never drift apart.
 * F-14 (s34): the top band's CTAs and the bottom Quick Links' info-routed
 * labels join the derivation (the old strip's labels left it with the strip). */
export const RAIL_INFO_LABELS: readonly { label: string; href: string }[] = [
  ...STORE_RAILS.flatMap((rail) => rail.cards),
  ...STORE_TOP_BAND.ctas,
  ...STORE_PAGE_QUICK_LINKS,
].filter((card) => card.href.startsWith(routeHref.info("")));
