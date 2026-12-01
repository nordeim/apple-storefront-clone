import { describe, expect, it } from "vitest";
import { PRODUCTS, getProduct } from "./catalog";
import { PRODUCT_ALIASES, STORE_PAGE_QUICK_LINKS, STORE_RAILS, STORE_TOP_BAND, findProductId } from "./store-rails";
import { NAV_LINKS, flyoutSections, FOOTER_GROUPS, INFO_TITLES, LEGAL_LINKS, SEARCH_QUICK_LINKS, STORE_CATEGORY_LABELS, STORE_CHIPS } from "./site-content";
import { CATEGORY_RAILS, CATEGORY_RAIL_INFO_LABELS } from "./category-rails";
import { PRODUCT_BUY_NAMES, PRODUCT_SHELF_NAMES } from "./product-display";
import { ACCESSORIES_CHAPTERNAV, ACCESSORIES_GALLERY, ACCESSORIES_CURATED } from "./accessories-page";
import { ACCESSORIES_CATEGORY_PAGES, ACCESSORIES_CATEGORY_INFO_LABELS } from "./accessories-category-pages";
import { MARKETING_PAGES, MARKETING_INFO_LABELS } from "./marketing-pages";
import { SERVICE_PAGES, SERVICE_INFO_LABELS } from "./service-pages";
import { AIRPODS_CHAPTERNAV, AIRPODS_HEROES, AIRPODS_COMPARE, AIRPODS_CONSIDER, AIRPODS_INFO_LABELS, AIRPODS_MUSIC } from "./airpods-page";
import { HERO_TILES, PROMO_TILES, TV_GALLERY } from "./home-content";
import { ENTERTAINMENT_PAGE, ENTERTAINMENT_INFO_LABELS } from "./entertainment-page";
import { GOTO_PAGES, GOTO_INFO_LABELS } from "./goto-pages";
import { ACCESSORIES_VALUE_PROPS, ACCESSORIES_INDEX_NAV, ACCESSORIES_INFO_LABELS } from "./accessories-page";

// The s32 audit's I-4 — the cross-seam tripwire for the s31 lesson
// ("reference typography hides in the bytes"): a label that names a
// catalog product modulo whitespace but carries NBSP/U+2060 silently
// info-routes unless the alias map covers the exact byte spelling. The
// store-rails alias map is the only seam that normalizes; every other
// seam compares raw strings. This guard walks the label-bearing seams and
// fails on any un-aliased variant-byte product spelling BEFORE it ships.
//
// S33 (the s33 audit's L-1/L-2): the s32 walk claimed "every label-bearing
// seam" while it missed entertainment-page, goto-pages, the footer/
// store-category/info-title groups, the accessories value-props/index-nav,
// the airpods consider block and the TV gallery — and the collector read
// only `label` fields, leaving the marketing line-up's WJ `name:` fields
// invisible. The walk now covers every routing-label seam the audit listed
// (string[]/Record/Map exports are pushed explicitly — the deep walk only
// sees object fields), the collector reads label/name/title/headline
// (routing + display fields; prose stays out), and the detector's variant-
// byte net extends to U+2011 (the non-breaking hyphen the reference's own
// typography uses in "USB‑C"/"11‑inch") — normalized to "-", not " ".
// The walk's reach is pinned by sentinels (the marketing WJ name, the TV
// gallery title, the goto cta) so the coverage claim is a tested spec,
// not a comment.
//
// S34 (the s34 audit's M-1): the store-rails seam — the alias map's HOME
// seam — joined the walk (its labels were invisible to the s33 walk;
// "AirPods 5 - New" pins its reach). The F-14 re-model split the old strip
// into STORE_TOP_BAND + STORE_PAGE_QUICK_LINKS — both joined the walk.
//
// S35 (the s35 audit's M-1): the s34 sentinel pair was VACUOUS — "Connect
// with a Specialist" and "Your Saves" are info-routed, so RAIL_INFO_LABELS
// derives them into INFO_TITLES and the pool receives them even with the
// seams' own walk calls deleted (the "unique to it" claim was false). No
// full-power label sentinel exists for either seam: every non-info label
// of STORE_PAGE_QUICK_LINKS is duplicated in the walk ("Order Status" in
// the Store flyout + the footer, "Shopping Help" in the footer), and ALL
// STORE_TOP_BAND labels are info-routed. Those two seams are therefore
// pinned by SHAPE (their exact measured labels below), not by label
// sentinels; their walk calls stay as the alias map's home-seam
// future-proofing — a future product-matched or variant-byte label in
// either seam joins the pool only through them.
//
// S37 (the s36 audit's L-2): SEARCH_QUICK_LINKS joined the walk. Its
// labels are all duplicated in the pool ("Shop Gifts" via the Store
// flyout, "Find a Store"/"Apple Intelligence" via INFO_TITLES which
// SEARCH_QUICK_LINKS itself seeds, "Apple Trade In" via the flyout shop
// rows), so a label sentinel would be vacuous — the s35 M-1 lesson; the
// seam is pinned by SHAPE below (its exact measured labels, which carry
// the reference's own NBSP bytes since F-17c) and the walk call is the
// detector's future-proofing reach for the seam.
//
// Deliberate exclusions (documented, s34 — the s34 audit's I-4): NAV_LINKS'
// own `label` fields (they carry explicit hrefs — the label-derived-misroute
// bug class does not apply; only flyoutSections(nav) is walked), CATEGORIES'
// `label` fields (catalog.ts — the same explicit-href rule transitively: they
// feed NAV_LINKS' rows, never a routing lookup; documented s38, the
// s37-cycle audit's I-1), PRODUCT_EYEBROWS (a non-routing display field) and
// HOME_FOOTNOTES (prose) are not walked. RIBBON stays excluded the same way
// (s37, the s36 audit's L-2: `sentence`/`shopLabel`/`footnoteMarker` are
// prose/display fields the label/name/title/headline collector never reads —
// its SHOP href is explicit). RAIL_INFO_LABELS is derived from STORE_RAILS +
// STORE_TOP_BAND.ctas + STORE_PAGE_QUICK_LINKS (walking it would only
// duplicate labels).

const NBSP_OR_WJ = /[\u00A0\u2060\u2011]/;
const NORMALIZE = (label: string): string =>
  label.replace(/[\u00A0\u2060]/g, " ").replace(/[\u2011]/g, "-");

/** Deep-walks a seam export collecting every routing/display string field:
 * label (links, chips, cards), name (line-up/marketing cards), title (tiles,
 * gallery items) and headline (value props, features). Prose fields stay
 * out — the detector only fires on exact product-name matches. */
function collectLabels(node: unknown, out: string[], seen = new Set<unknown>()): void {
  if (node === null || typeof node !== "object" || seen.has(node)) return;
  seen.add(node);
  if (Array.isArray(node)) {
    for (const item of node) collectLabels(item, out, seen);
    return;
  }
  const record = node as Record<string, unknown>;
  for (const key of ["label", "name", "title", "headline"]) {
    const v = record[key];
    if (typeof v === "string") out.push(v);
  }
  for (const key of Object.keys(record)) {
    if (key === "label" || key === "name" || key === "title" || key === "headline") continue;
    collectLabels(record[key], out, seen);
  }
}

/** The detector: a variant-byte label (NBSP/WJ/U+2011) is a violation iff
 * the normalized spelling routes to a catalog product or alias but the raw
 * byte spelling does not — it would silently info-route. */
function unAliasedProductSpellings(labels: readonly string[]): string[] {
  const canonicalProductNames = new Set<string>([
    ...PRODUCTS.map((p) => p.name),
    ...Object.keys(PRODUCT_ALIASES),
  ].map(NORMALIZE));
  return labels
    .filter((label) => NBSP_OR_WJ.test(label))
    .filter((label) => canonicalProductNames.has(NORMALIZE(label)))
    .filter((label) => findProductId(label) === undefined);
}

describe("the NBSP/WJ/U+2011 product-spelling tripwire (the s32 audit's I-4, hardened s33)", () => {
  it("detector self-check: a synthetic un-aliased NBSP product spelling fires it", () => {
    // "AirPods\u00A0Max 2" names a product modulo whitespace but
    // (deliberately) has no alias covering this raw NBSP spelling — the
    // s37-era "iPhone\u00A0Duo" spelling joined the alias map at s38's
    // F-18a landing, "Apple\u00A0Watch Ultra 4" (the s38 probe) joined at
    // s40's F-20a landing (the marketing line-up tile form), so the
    // synthetic probe moved here (the nearest un-shipped NBSP form of a
    // measured label word-join).
    const bad = unAliasedProductSpellings(["AirPods\u00A0Max 2"]);
    expect(bad).toEqual(["AirPods\u00A0Max 2"]);
  });

  it("detector self-check: an ALIASED NBSP spelling does not fire it", () => {
    // "AirPods\u00A05" is covered by the store-rails alias map (the s31 fix).
    const ok = unAliasedProductSpellings(["AirPods\u00A05"]);
    expect(ok).toEqual([]);
  });

  it("every PRODUCT_ALIASES VALUE resolves through getProduct (the s38 audit's I-2)", () => {
    // The walk's detector only fires on labels whose NORMALIZED spelling
    // matches a product/alias name — a typo'd alias VALUE on a regular-spaced
    // key silently info-routes with no detector fire (the map grew 16 → 26
    // keys at s37; the s38 F-18 landing grows it again).
    for (const [key, id] of Object.entries(PRODUCT_ALIASES)) {
      expect(getProduct(id), `alias "${key}" -> "${id}" resolves to no catalog product`).toBeDefined();
    }
  });

  it("detector self-check: every F-18 store-rail NBSP spelling is aliased (the s38 re-model)", () => {
    // F-18a/b/c/d: the NBSP-joined rail labels that name catalog products
    // (the latest rail's seven, Personalisation's MacBook Neo, Holiday
    // picks' iPhone 17/18 Pro, Home essentials' Green/Orange cards) each
    // carry a raw-byte alias — the walk's detector proof that none of them
    // silently info-routes (the s37 F-17a precedent).
    // s40 (the F-20 re-model): the watch line-up TILE forms — "Apple\u00A0Watch"
    // joined with REGULAR model words (the inverse of the rail forms' own
    // joins, measured on the same pass) — aliased with the F-20a landing.
    const f20TileLabels = [
      "Apple\u00A0Watch Series 12",
      "Apple\u00A0Watch Ultra 4",
      "Apple\u00A0Watch SE 3",
    ];
    for (const label of f20TileLabels) {
      expect(findProductId(label), `un-aliased: ${label}`).toBeDefined();
    }
    expect(unAliasedProductSpellings(f20TileLabels)).toEqual([]);
    const nbLabels = [
      "iPhone\u00A018\u00A0Pro",
      "iPhone\u00A018\u00A0Pro - New",
      "Apple\u00A0Watch Series\u00A012",
      "Apple\u00A0HomeView",
      "iPhone\u00A0Duo",
      "Apple Watch Ultra\u00A04",
      "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display",
      "MacBook\u00A0Neo",
      "iPhone\u00A017",
      "HomePod\u00A0mini\u00A02 - Green - New",
      "AirPods Max\u00A02 - Orange - Free engraving",
    ];
    for (const label of nbLabels) {
      expect(findProductId(label), `un-aliased: ${label}`).toBeDefined();
    }
    expect(unAliasedProductSpellings(nbLabels)).toEqual([]);
  });

  it("detector self-check: every F-19 per-product name-form spelling is aliased (the s39 re-model)", () => {
    // F-19a/b: the NBSP-joined product-page h1 name forms + buy-shelf label
    // forms that name catalog products each carry a raw-byte alias — the
    // walk's detector proof that none of them silently info-routes (the
    // s37 F-17a / s38 F-18 precedents). The combined 18 Pro shelf label's
    // normalized form is not a canonical name so the detector cannot fire
    // on it, but the alias keeps findProductId resolving + the blanket
    // value pin covering it.
    const nbLabels = [
      "iPhone\u00A017e",
      "iPhone\u00A016",
      "iPhone\u00A0Air",
      "Studio\u00A0Display",
      "Studio\u00A0Display XDR",
      "iPad\u00A0Air",
      "iPad\u00A0mini",
      "Apple\u00A0Watch SE\u00A03",
      "Apple Watch Herm\u00E8s Series\u00A012",
      "Apple\u00A0Vision\u00A0Pro",
      "AirPods\u00A05 with Wireless Charging Case",
      "AirPods\u00A0Pro\u00A03",
      "iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max",
      // s40 (the s39-cycle audit's I-1): the two full two-join buy-h1 forms
      // the s39 list omitted — they were walk-covered but list-absent, so
      // the "every F-19 spelling" claim slightly overstated its own list.
      "Apple\u00A0Watch Ultra\u00A04",
      "HomePod\u00A0mini\u00A02",
    ];
    for (const label of nbLabels) {
      expect(findProductId(label), `un-aliased: ${label}`).toBeDefined();
    }
    expect(unAliasedProductSpellings(nbLabels)).toEqual([]);
  });

  it("detector self-check: every F-17 flyout family NBSP spelling is aliased (the s37 re-model)", () => {
    // F-17a/f: the NBSP-joined family labels that name catalog products
    // (mac, ipad, the home flyout's Apple TV 4K, the (RED) rail's fifth
    // card) each carry a raw-byte alias — the walk's detector proof that
    // none of them silently info-routes.
    const nbLabels = [
      "MacBook\u00A0Air",
      "MacBook\u00A0Pro",
      "Mac\u00A0mini",
      "Mac\u00A0Studio",
      "iPad\u00A0Pro",
      "iPad\u00A0Air",
      "iPad\u00A0mini",
      "Apple\u00A0TV\u00A04K",
      "AirPods\u00A0Pro\u00A03\u00A0with Wrist\u00A0Strap\u00A0(RED) - New",
    ];
    for (const label of nbLabels) {
      expect(findProductId(label), `un-aliased: ${label}`).toBeDefined();
    }
    expect(unAliasedProductSpellings(nbLabels)).toEqual([]);
  });

  it("detector self-check: an un-aliased U+2011 (non-breaking hyphen) product spelling fires it", () => {
    // "AirPods 5 \u2011 New" names the aliased "AirPods 5 - New" label modulo
    // the hyphen variant but (deliberately) has no raw-byte alias covering it.
    const bad = unAliasedProductSpellings(["AirPods 5 \u2011 New"]);
    expect(bad).toEqual(["AirPods 5 \u2011 New"]);
  });

  it("detector self-check: the U+2011 normalization direction is the hyphen, not the space", () => {
    // "AirTag 4 pack \u2011 Free engraving" normalizes (U+2011 → "-") onto the
    // alias key "AirTag 4 pack - Free engraving" — pinning the direction:
    // a wrong " " normalization matches no canonical name and the pin fails.
    const bad = unAliasedProductSpellings(["AirTag 4 pack \u2011 Free engraving"]);
    expect(bad).toEqual(["AirTag 4 pack \u2011 Free engraving"]);
  });

  it("detector self-check: a raw ASCII alias key does not fire it", () => {
    // A full-power ALIASED U+2011 pin is not writable with real data — the
    // alias map carries no U+2011-spelled key (its only variant-byte key is
    // the NBSP "AirPods\u00A05", pinned above). This pin documents the raw
    // ASCII alias key's non-firing (no variant bytes → the first filter
    // drops it; findProductId also resolves it). Add the U+2011-aliased pin
    // when a measured alias key carries the hyphen variant.
    const ok = unAliasedProductSpellings(["AirTag 4 pack - Free engraving"]);
    expect(ok).toEqual([]);
  });

  it("every label-bearing seam is free of un-aliased NBSP/WJ product spellings", () => {
    const labels: string[] = [];
    for (const nav of NAV_LINKS) {
      for (const section of flyoutSections(nav)) collectLabels(section, labels);
    }
    collectLabels(STORE_CHIPS, labels);
    collectLabels(CATEGORY_RAILS, labels);
    collectLabels(CATEGORY_RAIL_INFO_LABELS, labels);
    collectLabels(ACCESSORIES_CHAPTERNAV, labels);
    collectLabels(ACCESSORIES_GALLERY, labels);
    collectLabels(ACCESSORIES_CURATED, labels);
    collectLabels(ACCESSORIES_CATEGORY_PAGES, labels);
    collectLabels(ACCESSORIES_CATEGORY_INFO_LABELS, labels);
    collectLabels(MARKETING_PAGES, labels);
    collectLabels(MARKETING_INFO_LABELS, labels);
    collectLabels(SERVICE_PAGES, labels);
    collectLabels(SERVICE_INFO_LABELS, labels);
    collectLabels(AIRPODS_CHAPTERNAV, labels);
    collectLabels(AIRPODS_HEROES, labels);
    collectLabels(AIRPODS_COMPARE, labels);
    collectLabels(AIRPODS_MUSIC, labels);
    collectLabels(HERO_TILES, labels);
    collectLabels(PROMO_TILES, labels);
    collectLabels(TV_GALLERY, labels);
    collectLabels(STORE_RAILS, labels);
    collectLabels(STORE_TOP_BAND, labels);
    collectLabels(STORE_PAGE_QUICK_LINKS, labels);
    collectLabels(ENTERTAINMENT_PAGE, labels);
    collectLabels(ENTERTAINMENT_INFO_LABELS, labels);
    collectLabels(GOTO_PAGES, labels);
    labels.push(...GOTO_INFO_LABELS);
    collectLabels(FOOTER_GROUPS, labels);
    collectLabels(LEGAL_LINKS, labels);
    // S37 (the s36 audit's L-2): the search overlay's seam joins the walk
    // (its labels reach the pool via other seams — the s35 M-1 lesson — so
    // the seam is pinned by SHAPE below, not by a label sentinel).
    collectLabels(SEARCH_QUICK_LINKS, labels);
    labels.push(...Object.values(STORE_CATEGORY_LABELS));
    labels.push(...INFO_TITLES.values());
    // S39 (the s38-cycle audit's walk extension): the F-19 per-product
    // name-form seams join the walk as flat value pushes — the deep walk
    // only reads label/name/title/headline object fields, so a
    // Record<string, string> export is invisible to it. The shelf labels
    // also reach the pool via CATEGORY_RAILS' cards; this direct push pins
    // the map exports themselves (a dropped or renamed export fails the
    // walk, the s35 SHAPE-pin rationale).
    labels.push(...Object.values(PRODUCT_BUY_NAMES));
    labels.push(...Object.values(PRODUCT_SHELF_NAMES));
    collectLabels(ACCESSORIES_VALUE_PROPS, labels);
    collectLabels(ACCESSORIES_INDEX_NAV, labels);
    collectLabels(ACCESSORIES_INFO_LABELS, labels);
    collectLabels(AIRPODS_CONSIDER, labels);
    collectLabels(AIRPODS_INFO_LABELS, labels);
    // S34 + S35 (the s34/s35 audits' M-1): the store-rails seam family — the
    // alias map's home seam. "AirPods 5 - New" is the one full-power walk-
    // reach sentinel (only STORE_RAILS cards carry it — verified: the label
    // leaves the pool entirely with the store-family walk calls deleted).
    // The other two seams are pinned by SHAPE below (their labels all reach
    // the pool via other sources — the s35 M-1 finding), so a deleted walk
    // call cannot fail a label pin; the shape pins at least fail a refactor
    // that drops or renames the exports themselves.
    expect(labels).toContain("AirPods 5 - New");
    expect(STORE_TOP_BAND.ctas.map((cta) => cta.label)).toEqual([
      "Connect with a Specialist",
      "Find an Apple Store",
    ]);
    expect(STORE_PAGE_QUICK_LINKS.map((link) => link.label)).toEqual([
      "Find a Store",
      "Order Status",
      "Shopping Help",
      "Returns",
      "Your Saves",
    ]);
    // S37 (the s36 audit's L-2): the search overlay's seam-SHAPE pin —
    // every label reaches the pool via other seams, so a label sentinel
    // would be vacuous; the shape at least fails a refactor that drops or
    // renames the export, and the walk call above keeps the detector's
    // reach over the seam. F-17c: the label set carries the reference's
    // own NBSP bytes.
    expect(SEARCH_QUICK_LINKS.map((link) => link.label)).toEqual([
      "Shop Gifts",
      "Find a Store",
      "AirPods",
      "Apple Intelligence",
      "Apple Trade\u00A0In",
    ]);
    expect(labels.length).toBeGreaterThan(3000); // the walk reached every seam incl. the s33/s34/s35 + s39 + s40 + s41 + s42 extensions (measured 3179 on the s42 tree — the F-22 home chapternav's 7 chips; the s41's 3172 via the watch directory's added "Apple Fitness+" row; the s40's 3171 via the F-20 trade-in footnote's label field; the s39's 3170, the s38's 3140, the s34's 3139, the s35's 3136 and the s37's 3142 never reproduced on their successors — the s35 audit's L-2 precedent: re-measure, don't inherit)
    // S33 (the s33 audit's L-1): the walk's reach is pinned by sentinels that
    // only the extended collector + the missing seam walks can contribute —
    // the marketing line-up's WJ `name` (name-collection), the TV gallery
    // title (title-collection + the new seam), the goto cta (the goto seam).
    expect(labels).toContain("MacBook Pro 14″ a\u2060n\u2060d\u2060 1\u20606\u2060″");
    expect(labels).toContain("The Family Plan 2");
    expect(labels).toContain("Recycle your device");
    const bad = unAliasedProductSpellings(labels);
    expect(bad, `un-aliased NBSP/WJ product spellings: ${bad.join(" | ")}`).toEqual([]);
  });
});
