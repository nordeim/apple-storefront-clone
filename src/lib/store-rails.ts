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
  // the marketing line-up quotes the two MacBook Pros with their display sizes
  // (session-13 D17) — the M6 card carries double primes U+2033, the PROLED
  // card right double quotes U+201D (the reference's own distinction), both
  // with U+2060 word joiners inside "a⁠n⁠d" and the sizes.
  "MacBook Pro 14″ a⁠n⁠d⁠ 1⁠6⁠″": "macbook-pro-m6",
  "MacBook Pro 14” a⁠n⁠d⁠ ⁠1⁠6⁠”": "macbook-pro-proled",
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
      productCard("iPhone 18 Pro", "NEW"),
      productCard("Apple Watch Series 12", "NEW"),
      productCard("MacBook Pro", "NEW 14” WITH M6"),
      productCard("Apple HomeView", "NEW"),
      productCard("iPad mini", "NEW"),
      productCard("iPhone Duo", "NEW"),
      // F-9 (session 29): Apple Watch Ultra 4 joins the catalog — the measured
      // price string drops (the helper routes to the product page and the
      // render price derives from this clone's catalog; the s27 landing lesson)
      productCard("Apple Watch Ultra 4", "NEW"),
      // the measured "From S$3,999" price string dropped (the alias resolves
      // to the product route and the render price derives from this clone's
      // catalog — the s29 audit L-1, the same dead-arg lesson as Ultra 4)
      productCard("MacBook Pro PROLED XDR Display", "NEW"),
      productCard("Apple TV 4K", "NEW"),
      // F-11 (session 31): AirPods 5 joins the catalog — the measured price
      // string drops (the exact-name rule resolves the product route and the
      // render price derives from the catalog; the s29 L-1 dead-arg class)
      productCard("AirPods 5", "NEW"),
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
      accessoryCard("MacBook Neo", "From S$999"),
      accessoryCard("Belkin UltraCharge Pro 20K Power Bank with Integrated Cable", "S$139.00"),
    ],
  },
  {
    header: "Holiday picks.",
    subhead: "Get them all decked out.",
    cards: [
      // F-4 (s24): the ALL ACCESSORIES editorial moved to the rail's end
      editorialCard("HOLIDAY ACCESSORIES", "Everything’s better together.", undefined, INK_ON_DARK),
      accessoryCard("iPhone 18 Pro - New", "From S$1,899"),
      accessoryCard("Tech21 FlexPulse Fauxven Art Case for iPhone 17 (MagSafe compatible)", "S$69.00"),
      // F-8 (session 28): iPhone 17 joins the catalog — the measured price
      // string drops (the helper routes to the product page and the render
      // price derives from this clone's catalog; the s27 landing lesson)
      accessoryCard("iPhone 17"),
      accessoryCard("MOFT Snap Field MagSafe Wallet Stand - Only at Apple", "S$69.00"),
      accessoryCard("Powerbeats Pro 2 – High-Performance Earbuds – Quick Sand", "S$329.00"),
      accessoryCard("AirTag FineWoven Key Ring – Dark Olive - New", "S$55.00"),
      accessoryCard("ShiftCam SnapPocket Light 2 Magnetic LED Ring Light - New", "S$59.00"),
      accessoryCard("mophie Knit Air Folio Case for 11‑inch iPad Air - Only at Apple", "S$109.00"),
      accessoryCard("Smart Folio for iPad mini (A20 Pro) - Taupe - New", "S$119.00"),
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
      // the three aliased cards' measured price strings dropped (the helper's
      // productId branch discards `desc` — the s31 sweep of the s30 audit L-1
      // dead-arg class; the render price derives from the catalog, D12)
      accessoryCard("Apple HomeView - New"),
      accessoryCard("HomePod mini 2 - Green - New", "S$199.00"),
      accessoryCard("HomePod - White", "S$499.00"),
      editorialCard("APPLE MUSIC", "Get 3 months of Apple Music free.", "Included with the purchase of selected Apple devices.", INK_ON_DARK, MUSIC_OFFER_HREF),
      accessoryCard("AirPods 5 - New"),
      accessoryCard("AirPods Pro 3 - Free engraving"),
      accessoryCard("AirPods Max 2 - Orange - Free engraving", "S$749.00"),
      editorialCard("APPLE TV", "Get 3 months of Apple TV free when you buy an eligible Apple device.", undefined, WHITE_ON_BLACK, TV_OFFER_HREF),
      accessoryCard("Apple TV 4K - New"),
      editorialCard("APPLE ARCADE", "Get 3 months of Apple Arcade free.", "Play Sneaky Sasquatch and over 200 fun games with no ads. Included with the purchase of selected Apple devices.", INK, ARCADE_OFFER_HREF),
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
      editorialCard(undefined, "Trade in your device, get credit towards a new one.", undefined, { bg: "#420052", fg: "#c4b8eb" }, routeHref.goto("trade-in"), {
        label: "Pay in full or pay over time. Your choice.",
        href: routeHref.goto("financing"),
      }),
      editorialCard(undefined, "Free extended returns between now and 8/1/2027.", undefined, { bg: "#9bceaa", fg: "#1a4c44" }, undefined, {
        label: "Set up your new device with help from a Specialist.",
        href: routeHref.goto("personal-setup"),
      }),
      editorialCard("TODAY AT APPLE", "Join the fun at Apple Camp", "Create a helpful superhero in a free session on iPad. For kids 6–10.", INK),
      editorialCard(undefined, "Get gifts in time for the holidays with free delivery or easy pickup.", undefined, { bg: "#71cfff", fg: "#00224d" }),
      editorialCard("APPLE SPECIALIST", "Find gifts with an Apple Specialist in a store or online.", undefined, { bg: "#ffc1db", fg: "#5a122c" }),
      editorialCard(undefined, "Get expert service and support at the Genius Bar.", undefined, INK),
    ],
  },
  {
    header: "Savings and offers.",
    subhead: "Exclusive deals, special stores and more.",
    cards: [
      editorialCard("EDUCATION", "Save on a new Mac, iPad, and Apple Watch with education pricing", undefined, INK),
      editorialCard("CERTIFIED REFURBISHED", "Shop refurbished Apple products backed by a one-year warranty.", undefined, INK),
      editorialCard("SMALL BUSINESS", "Simple solutions for all the ways you work.", undefined, WHITE_ON_BLACK),
    ],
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

export const STORE_TOP_BAND: { subhead: string; ctas: readonly StoreTopBandCta[] } = {
  subhead: "Find gifts they\u2019ll love this\u00A0holiday.",
  ctas: [
    { label: "Connect with a Specialist", href: routeHref.info(slugify("Connect with a Specialist")) },
    { label: "Find an Apple Store", href: routeHref.info(slugify("Find an Apple Store")) },
  ],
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
