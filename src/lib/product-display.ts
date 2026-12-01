import type { Product } from "./catalog";

/**
 * F-19 (s39, live census 2026-12-01): the reference's PER-PRODUCT name-form
 * corpus — the product PAGE's h1 + tab-title forms and the buy pages'
 * "All models." SHELF card labels. The reference's per-surface inconsistency
 * is total (the s37 lesson): the SAME product ships NBSP-joined on one
 * surface and regular on the next, so every surface here carries its own
 * measured bytes — never a canonical form:
 *
 * - The product page's h1 ships "Buy " + the per-product name form (32 pages
 *   measured: "Buy iPhone\u00A018\u00A0Pro" NBSP vs "Buy MacBook Neo" regular vs
 *   "Buy MacBook Pro with PROLED XDR Display" — the catalog's own name form).
 * - The product page's TAB TITLE ships REGULAR forms while its h1 ships NBSP
 *   joins (the buy-watch title/h1 split precedent, extended to every
 *   product) — with two structural exceptions measured: the 18 Pro's title
 *   carries the SHOP prefix + its combined two-model name, and the MacBook
 *   Pro's title carries a "with Liquid Retina XDR" suffix its own h1 lacks.
 * - The shelf card label is a THIRD surface with its own bytes:
 *   "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display" on the shelf (no "with", NBSP
 *   joins) vs the product page's "with" form vs the catalog's canonical name.
 *
 * Both partial-override maps (BUY/SHELF — TITLE_OVERRIDES is total over its
 * two structural exceptions) default to the catalog's canonical
 * (regular-spaced) name. Every product not listed measured REGULAR on that
 * surface, and a future catalog product ships the canonical form until
 * someone measures its reference counterpart. The three clone-only products
 * (the WCC variant + the two accessories — the reference 404s on all three)
 * carry DERIVED forms: the WCC joins its family's NBSP; the accessories stay
 * regular.
 *
 * The normalized-equality spec guard pins every override to a byte-variant
 * of its product's catalog name (a mis-transcribed name fails loudly), with
 * one documented exception: the iphone-18-pro shelf label — the reference's
 * own COMBINED two-Pro card (the clone's single 18 Pro product keeps the
 * measured label; the card routes and buys iphone-18-pro).
 *
 * These are DISPLAY fields — they never feed slugify, railCardHref or the
 * sitemap derivation (every product card routes by productId), so no slug
 * or route changes. The catalog's canonical names stay the single routing
 * key set; PRODUCT_ALIASES carries the raw-byte spellings the tripwire's
 * walk now collects from these seams.
 */

/** The product page's h1 name form (rendered "Buy <name>"). */
export const PRODUCT_BUY_NAMES: Readonly<Record<string, string>> = {
  "iphone-duo": "iPhone\u00A0Duo",
  "iphone-18-pro": "iPhone\u00A018\u00A0Pro",
  "iphone-air": "iPhone\u00A0Air",
  "iphone-17": "iPhone\u00A017",
  "iphone-17e": "iPhone\u00A017e",
  "iphone-16": "iPhone\u00A016",
  "studio-display": "Studio\u00A0Display",
  "studio-display-xdr": "Studio\u00A0Display XDR",
  "ipad-air": "iPad\u00A0Air",
  "ipad-mini": "iPad\u00A0mini",
  "apple-watch-series-12": "Apple\u00A0Watch Series\u00A012",
  "apple-watch-ultra-4": "Apple\u00A0Watch Ultra\u00A04",
  "apple-watch-se-3": "Apple\u00A0Watch SE\u00A03",
  // "Apple Watch Herm\u00E8s" itself stays REGULAR here (measured) — the NBSP
  // joins only Series\u00A012; the inverse of the flyout's own family form
  "apple-watch-hermes-series-12": "Apple Watch Herm\u00E8s Series\u00A012",
  "apple-vision-pro": "Apple\u00A0Vision\u00A0Pro",
  "apple-tv-4k": "Apple\u00A0TV\u00A04K",
  "homepod-mini-2": "HomePod\u00A0mini\u00A02",
  "airpods-5": "AirPods\u00A05",
  // DERIVED: the reference has no separate WCC page (it is a model option on
  // the AirPods 5 page there); the family's NBSP join carries over
  "airpods-5-with-wireless-charging-case": "AirPods\u00A05 with Wireless Charging Case",
  "airpods-pro-3": "AirPods\u00A0Pro\u00A03",
};

/** The buy pages' "All models." shelf card label form. */
export const PRODUCT_SHELF_NAMES: Readonly<Record<string, string>> = {
  "iphone-duo": "iPhone\u00A0Duo",
  // the reference's own COMBINED two-Pro card (its shelf carries one card
  // for its two Pro models; the clone's single 18 Pro keeps the measured
  // label — the card routes and buys iphone-18-pro)
  "iphone-18-pro": "iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max",
  "iphone-17": "iPhone\u00A017",
  "iphone-17e": "iPhone\u00A017e",
  "iphone-16": "iPhone\u00A016",
  // a different NAME form than the product page's "with" form — the shelf
  // drops the "with" and joins with NBSPs (both surfaces measured)
  "macbook-pro-proled": "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display",
  "studio-display-xdr": "Studio\u00A0Display XDR",
  "apple-watch-series-12": "Apple\u00A0Watch Series\u00A012",
  // Vision REGULAR + only Pro joined — the inverse of the product page's
  // Apple\u00A0Vision\u00A0Pro (both measured)
  "apple-vision-pro": "Apple Vision\u00A0Pro",
  // the inverse of the product page's REGULAR "Buy Apple HomeView"
  "apple-homeview": "Apple\u00A0HomeView",
};

/** The product page's tab-title base — the measured structural exceptions
 * to the "Buy <catalogue name>" default (both REGULAR-spaced, measured:
 * the reference's own titles ship regular forms while their h1s ship NBSP
 * joins — the per-product extension of the buy-watch title/h1 split). */
export const PRODUCT_TITLE_OVERRIDES: Readonly<Record<string, string>> = {
  // the reference's own 18 Pro tab title: the SHOP prefix + its combined
  // two-model name (regular), while its h1 ships "Buy iPhone\u00A018\u00A0Pro"
  "iphone-18-pro": "Shop iPhone 18 Pro and iPhone 18 Pro Max",
  // the reference's own MacBook Pro tab title carries the Liquid Retina
  // XDR suffix its own h1 does not
  "macbook-pro-m6": "Buy MacBook Pro with Liquid Retina XDR",
};

/** The product page's h1 name form — the catalog name unless measured otherwise. */
export function buyDisplayName(product: Product): string {
  return PRODUCT_BUY_NAMES[product.id] ?? product.name;
}

/** The product page's tab-title base — "Buy <catalogue name>" unless measured otherwise. */
export function productPageTitleBase(product: Product): string {
  return PRODUCT_TITLE_OVERRIDES[product.id] ?? `Buy ${product.name}`;
}
