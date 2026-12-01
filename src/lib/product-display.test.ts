import { describe, expect, it } from "vitest";
import { PRODUCTS, getProduct } from "./catalog";
import {
  PRODUCT_BUY_NAMES,
  PRODUCT_SHELF_NAMES,
  PRODUCT_TITLE_OVERRIDES,
  buyDisplayName,
  productPageTitleBase,
} from "./product-display";

/**
 * F-19 (s39, live census 2026-12-01): the reference's PER-PRODUCT name-form
 * corpus — two surfaces, deliberately different bytes for the same products
 * (the s37 lesson, re-confirmed at every measurement this cycle):
 *
 * - PRODUCT_BUY_NAMES — the product PAGE's h1 name form ("Buy iPhone\u00A018\u00A0Pro":
 *   the reference's own buy-page h1s carry "Buy " + NBSP joins while their TAB
 *   TITLES carry regular forms — the buy-watch title/h1 split precedent,
 *   extended to every product). 32 pages measured live; the three clone-only
 *   products (the WCC variant, the two accessories — the reference 404s on
 *   all three) carry DERIVED forms (the WCC name joins its family's NBSP; the
 *   accessories stay regular), documented per entry.
 * - PRODUCT_SHELF_NAMES — the buy pages' "All models." SHELF card label form
 *   (a THIRD surface with its own bytes: "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display"
 *   on the shelf vs "Buy MacBook Pro with PROLED XDR Display" on the product
 *   page vs the catalog's canonical "MacBook Pro with PROLED XDR Display").
 *
 * Both maps are PARTIAL overrides — the default is the catalog's canonical
 * (regular-spaced) name: every product not listed here measured REGULAR on
 * that surface, and a future catalog product ships the canonical form until
 * someone measures its reference counterpart.
 *
 * The anti-typo guard: every override's whitespace-normalized form MUST equal
 * its product's catalog name normalized (a mis-transcribed name fails loudly)
 * — the single documented exception is the iphone-18-pro shelf label, the
 * reference's own COMBINED two-Pro card (the clone's single 18 Pro product
 * keeps the reference's measured shelf label; the card routes and buys
 * iphone-18-pro).
 */

/** The tripwire's own normalization, mirrored (NBSP/WJ → space, U+2011 → "-"). */
const NORMALIZE = (label: string): string =>
  label.replace(/[\u00A0\u2060]/g, " ").replace(/[\u2011]/g, "-");

describe("PRODUCT_BUY_NAMES — the product-page h1 name forms (F-19a)", () => {
  it("carries exactly the twenty measured/derived overrides", () => {
    expect(Object.keys(PRODUCT_BUY_NAMES).sort()).toEqual([
      "airpods-5",
      "airpods-5-with-wireless-charging-case",
      "airpods-pro-3",
      "apple-tv-4k",
      "apple-vision-pro",
      "apple-watch-hermes-series-12",
      "apple-watch-se-3",
      "apple-watch-series-12",
      "apple-watch-ultra-4",
      "homepod-mini-2",
      "ipad-air",
      "ipad-mini",
      "iphone-16",
      "iphone-17",
      "iphone-17e",
      "iphone-18-pro",
      "iphone-air",
      "iphone-duo",
      "studio-display",
      "studio-display-xdr",
    ]);
  });

  it("carries the reference's own NBSP joins, byte-exact (live census 2026-12-01)", () => {
    expect(PRODUCT_BUY_NAMES["iphone-duo"]).toBe("iPhone\u00A0Duo");
    expect(PRODUCT_BUY_NAMES["iphone-18-pro"]).toBe("iPhone\u00A018\u00A0Pro");
    expect(PRODUCT_BUY_NAMES["iphone-air"]).toBe("iPhone\u00A0Air");
    expect(PRODUCT_BUY_NAMES["iphone-17"]).toBe("iPhone\u00A017");
    expect(PRODUCT_BUY_NAMES["iphone-17e"]).toBe("iPhone\u00A017e");
    expect(PRODUCT_BUY_NAMES["iphone-16"]).toBe("iPhone\u00A016");
    expect(PRODUCT_BUY_NAMES["studio-display"]).toBe("Studio\u00A0Display");
    expect(PRODUCT_BUY_NAMES["studio-display-xdr"]).toBe("Studio\u00A0Display XDR");
    expect(PRODUCT_BUY_NAMES["ipad-air"]).toBe("iPad\u00A0Air");
    expect(PRODUCT_BUY_NAMES["ipad-mini"]).toBe("iPad\u00A0mini");
    expect(PRODUCT_BUY_NAMES["apple-watch-series-12"]).toBe("Apple\u00A0Watch Series\u00A012");
    expect(PRODUCT_BUY_NAMES["apple-watch-ultra-4"]).toBe("Apple\u00A0Watch Ultra\u00A04");
    expect(PRODUCT_BUY_NAMES["apple-watch-se-3"]).toBe("Apple\u00A0Watch SE\u00A03");
    // the reference's own h1 joins ONLY Series\u00A012 — "Apple Watch Hermès"
    // itself stays regular here (measured), the inverse of the flyout form
    expect(PRODUCT_BUY_NAMES["apple-watch-hermes-series-12"]).toBe("Apple Watch Herm\u00E8s Series\u00A012");
    expect(PRODUCT_BUY_NAMES["apple-vision-pro"]).toBe("Apple\u00A0Vision\u00A0Pro");
    expect(PRODUCT_BUY_NAMES["apple-tv-4k"]).toBe("Apple\u00A0TV\u00A04K");
    expect(PRODUCT_BUY_NAMES["homepod-mini-2"]).toBe("HomePod\u00A0mini\u00A02");
    expect(PRODUCT_BUY_NAMES["airpods-5"]).toBe("AirPods\u00A05");
    expect(PRODUCT_BUY_NAMES["airpods-pro-3"]).toBe("AirPods\u00A0Pro\u00A03");
    // DERIVED (the reference has no separate WCC page — it is a model option
    // on the AirPods 5 page there; the family's NBSP join carries over)
    expect(PRODUCT_BUY_NAMES["airpods-5-with-wireless-charging-case"]).toBe("AirPods\u00A05 with Wireless Charging Case");
  });

  it("keeps the measured-regular products on the catalog form (the negative pins)", () => {
    // measured REGULAR on the reference's own product pages: the four mac
    // names, the PROLED "with" form, iPad Pro/iPad, the Hermès Ultra (the
    // inverse of its own Series 12 sibling), Apple HomeView (the inverse of
    // its own rail/shelf NBSP form), HomePod, AirPods Max 2 — and every
    // clone-only product (the two accessories) derives the canonical form
    for (const id of [
      "macbook-neo",
      "macbook-air",
      "macbook-pro-m6",
      "macbook-pro-proled",
      "imac",
      "mac-mini",
      "mac-studio",
      "ipad-pro",
      "ipad",
      "apple-watch-hermes-ultra-4",
      "apple-homeview",
      "homepod",
      "airpods-max-2",
      "airtag-4-pack",
      "magsafe-charger",
    ]) {
      expect(PRODUCT_BUY_NAMES[id], id).toBeUndefined();
      expect(buyDisplayName(getProduct(id)!)).toBe(getProduct(id)!.name);
    }
  });

  it("every override is a catalog product whose normalized form equals its catalog name (dead-key + typo guards)", () => {
    for (const [id, name] of Object.entries(PRODUCT_BUY_NAMES)) {
      const product = getProduct(id);
      expect(product, `PRODUCT_BUY_NAMES key "${id}" is not a catalog product id`).toBeDefined();
      expect(NORMALIZE(name), `${id}'s override is not a byte-variant of its catalog name`).toBe(
        NORMALIZE(product!.name),
      );
    }
  });

  it("buyDisplayName renders the h1 name form: Buy + the display name", () => {
    expect(buyDisplayName(getProduct("iphone-18-pro")!)).toBe("iPhone\u00A018\u00A0Pro");
    expect(buyDisplayName(getProduct("macbook-neo")!)).toBe("MacBook Neo");
  });
});

describe("PRODUCT_SHELF_NAMES — the buy-shelf card label forms (F-19b)", () => {
  it("carries exactly the ten measured overrides", () => {
    expect(Object.keys(PRODUCT_SHELF_NAMES).sort()).toEqual([
      "apple-homeview",
      "apple-vision-pro",
      "apple-watch-series-12",
      "iphone-16",
      "iphone-17",
      "iphone-17e",
      "iphone-18-pro",
      "iphone-duo",
      "macbook-pro-proled",
      "studio-display-xdr",
    ]);
  });

  it("carries the reference's own shelf bytes, byte-exact (live census 2026-12-01)", () => {
    expect(PRODUCT_SHELF_NAMES["iphone-duo"]).toBe("iPhone\u00A0Duo");
    // the reference's own COMBINED two-Pro card label (its shelf carries one
    // card for its two Pro models; the clone's single 18 Pro keeps the
    // measured label and the card routes/buys iphone-18-pro)
    expect(PRODUCT_SHELF_NAMES["iphone-18-pro"]).toBe("iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max");
    expect(PRODUCT_SHELF_NAMES["iphone-17"]).toBe("iPhone\u00A017");
    expect(PRODUCT_SHELF_NAMES["iphone-17e"]).toBe("iPhone\u00A017e");
    expect(PRODUCT_SHELF_NAMES["iphone-16"]).toBe("iPhone\u00A016");
    // a different NAME form than the product page's "with" form — the
    // shelf drops the "with" and joins with NBSPs (measured on both surfaces)
    expect(PRODUCT_SHELF_NAMES["macbook-pro-proled"]).toBe("MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display");
    expect(PRODUCT_SHELF_NAMES["studio-display-xdr"]).toBe("Studio\u00A0Display XDR");
    expect(PRODUCT_SHELF_NAMES["apple-watch-series-12"]).toBe("Apple\u00A0Watch Series\u00A012");
    // Vision REGULAR + only Pro joined — the inverse of the h1's Apple\u00A0Vision\u00A0Pro
    expect(PRODUCT_SHELF_NAMES["apple-vision-pro"]).toBe("Apple Vision\u00A0Pro");
    // the inverse of its own regular product-page h1 "Buy Apple HomeView"
    expect(PRODUCT_SHELF_NAMES["apple-homeview"]).toBe("Apple\u00A0HomeView");
  });

  it("keeps the measured-regular shelf labels on the catalog form (the negative pins)", () => {
    // measured REGULAR on the reference's shelves: the seven other mac
    // labels, ALL FOUR ipad labels (zero drift on the ipad shelf), the
    // iphone-air/others, the four other watch labels, the three other home
    // labels, and every airpods/accessories product (those shelves do not
    // exist — D13: their categories render other page families)
    for (const id of [
      "macbook-neo",
      "macbook-air",
      "macbook-pro",
      "imac",
      "mac-mini",
      "mac-studio",
      "studio-display",
      "ipad-pro",
      "ipad-air",
      "ipad",
      "ipad-mini",
      "iphone-air",
      "apple-watch-ultra-4",
      "apple-watch-se-3",
      "apple-watch-hermes-series-12",
      "apple-watch-hermes-ultra-4",
      "apple-tv-4k",
      "homepod-mini-2",
      "homepod",
      "airpods-5",
      "airpods-5-with-wireless-charging-case",
      "airpods-pro-3",
      "airpods-max-2",
    ]) {
      expect(PRODUCT_SHELF_NAMES[id], id).toBeUndefined();
    }
  });

  it("every override is a catalog product whose normalized form equals its catalog name — except the two measured name-form exceptions", () => {
    for (const [id, name] of Object.entries(PRODUCT_SHELF_NAMES)) {
      const product = getProduct(id);
      expect(product, `PRODUCT_SHELF_NAMES key "${id}" is not a catalog product id`).toBeDefined();
      if (id === "iphone-18-pro") {
        // the documented exception #1: the reference's combined two-Pro card —
        // its label names TWO models; the pin above owns its exact bytes
        continue;
      }
      if (id === "macbook-pro-proled") {
        // the documented exception #2: the reference's own shelf drops the
        // product page's "with" — a different NAME form, not a pure
        // byte-variant (both surfaces measured); the pins above own its bytes
        continue;
      }
      expect(NORMALIZE(name), `${id}'s override is not a byte-variant of its catalog name`).toBe(
        NORMALIZE(product!.name),
      );
    }
  });
});

describe("PRODUCT_TITLE_OVERRIDES — the product tab-title bases (F-19a)", () => {
  it("carries exactly the two measured structural exceptions", () => {
    expect(Object.keys(PRODUCT_TITLE_OVERRIDES).sort()).toEqual(["iphone-18-pro", "macbook-pro-m6"]);
    // the reference's own 18 Pro tab title: the SHOP prefix + its combined
    // two-model name (regular-spaced) — while its h1 carries "Buy iPhone\u00A018\u00A0Pro"
    expect(PRODUCT_TITLE_OVERRIDES["iphone-18-pro"]).toBe("Shop iPhone 18 Pro and iPhone 18 Pro Max");
    // the reference's own MacBook Pro tab title carries the Liquid Retina
    // XDR suffix its own h1 does not
    expect(PRODUCT_TITLE_OVERRIDES["macbook-pro-m6"]).toBe("Buy MacBook Pro with Liquid Retina XDR");
  });

  it("derives every other product's title as Buy + the canonical catalog name (regular)", () => {
    for (const product of PRODUCTS) {
      if (PRODUCT_TITLE_OVERRIDES[product.id]) continue;
      expect(productPageTitleBase(product), product.id).toBe(`Buy ${product.name}`);
    }
    expect(productPageTitleBase(getProduct("iphone-duo")!)).toBe("Buy iPhone Duo");
    expect(productPageTitleBase(getProduct("studio-display-xdr")!)).toBe("Buy Studio Display XDR");
  });

  it("every override key is a catalog product id (the dead-key guard)", () => {
    for (const id of Object.keys(PRODUCT_TITLE_OVERRIDES)) {
      expect(getProduct(id), `PRODUCT_TITLE_OVERRIDES key "${id}" is not a catalog product id`).toBeDefined();
    }
  });
});
