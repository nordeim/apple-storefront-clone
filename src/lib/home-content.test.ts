import { describe, expect, it } from "vitest";
import { HERO_TILES, HOME_FOOTNOTES, PROMO_TILES, RIBBON, TV_GALLERY, type TileSpec } from "./home-content";
import { getProduct } from "./catalog";
import { parseHash } from "./router";

/** Every tile CTA href must satisfy the hash-route grammar and route somewhere real. */
const CTA_ROUTE_RE =
  /^#\/(store(\/[a-z0-9-]+)?|product\/[a-z0-9-]+(\?buy)?|info\/[a-z0-9-]+|entertainment|support|bag|mac|ipad|iphone|watch|vision|home|trade-in|financing|personal-setup|shopping-help|refurbished|apple-tv|apple-books|apple-arcade|apple-podcasts|apple-fitness|apple-music|icloud)$/;

const allTiles: readonly TileSpec[] = [...HERO_TILES, ...PROMO_TILES];

describe("home tiles", () => {
  it("gives every tile at least one CTA with a router-grammar href", () => {
    expect(allTiles.length).toBeGreaterThanOrEqual(9);
    for (const tile of allTiles) {
      expect(tile.ctas.length, tile.id).toBeGreaterThanOrEqual(1);
      for (const cta of tile.ctas) {
        expect(cta.href, `${tile.id} / ${cta.label}`).toMatch(CTA_ROUTE_RE);
        // F-15 (s35): the merged iPhone tile's Learn more routes to the
        // marketing family — every CTA must also round-trip the router (the
        // grammar alone cannot see a de-listed family member).
        expect(parseHash(cta.href).name, `${tile.id} / ${cta.label}`).not.toBe("not-found");
      }
    }
  });

  it("routes every product CTA to a real catalog product (Learn more and Buy deep link)", () => {
    for (const tile of allTiles) {
      for (const cta of tile.ctas) {
        const productMatch = cta.href.match(/^#\/product\/([a-z0-9-]+)/);
        if (!productMatch) continue;
        const [, id] = productMatch;
        expect(getProduct(id), `${tile.id} / ${cta.label} -> ${id}`).toBeTruthy();
      }
    }
  });

  it("keeps the hero count and the holiday tile's store CTA stable", () => {
    // F-15 (s35): the reference's hero row is the (RED) seasonal state —
    // hero: Gifts, then the (RED) Collection tile, then the MERGED iPhone
    // tile (the iPhone Duo and iPhone 18 Pro tiles became one). The hero
    // count stays 3.
    expect(HERO_TILES.map((t) => t.id)).toEqual(["holiday-2026", "red-collection", "iphone"]);
    expect(HERO_TILES[0].ctas[0].href).toBe("#/store");
    expect(PROMO_TILES.length).toBe(6);
  });

  it("models the holiday hero tile's subhead on the measured capture (F-16a)", () => {
    // F-16a (s36, live capture 2026-12-01): the reference's own NBSP
    // typography — "holiday\u00A0season" (the clone had shipped a regular
    // space; every other byte of the sentence is unchanged).
    const holiday = HERO_TILES.find((t) => t.id === "holiday-2026");
    expect(holiday?.headline).toBe("Gifts they\u2019ll love.");
    expect(holiday?.subhead).toBe("Find their perfect match this holiday\u00A0season.");
  });

  it("models the (RED) Collection hero tile on the measured capture (F-15)", () => {
    // F-15 (s35, live capture 2026-11-30): tile 2 is the reference's (RED)
    // Collection tile — light theme, the reference's own NBSP typography in
    // the subhead ("end\u00A0AIDS.") plus the literal footnote marker "1".
    // Learn more routes to the one (RED) info page (the reference's /sg/red/
    // has no clone equivalent — the placeholder convention); Shop routes to
    // the store index (the reference's /sg/shop/goto/store).
    const red = HERO_TILES.find((t) => t.id === "red-collection");
    expect(red?.theme).toBe("light");
    expect(red?.headline).toBe("(RED) Collection");
    expect(red?.subhead).toBe("Join us in the fight to end\u00A0AIDS.1");
    expect(red?.ctas.map((c) => [c.label, c.href])).toEqual([
      ["Learn more", "#/info/join-us-in-the-fight-to-end-aids"],
      ["Shop", "#/store"],
    ]);
    expect(parseHash(red?.ctas[0].href ?? "")).toEqual({ name: "info", slug: "join-us-in-the-fight-to-end-aids" });
  });

  it("models the merged iPhone hero tile on the measured capture (F-15)", () => {
    // F-15 (s35): the reference merged the iPhone Duo and iPhone 18 Pro
    // tiles into ONE "iPhone" tile — light theme, the subhead carrying the
    // reference's own 2x U+2060 word joiners around the hyphen
    // ("line⁠-⁠up"). Learn more routes to the clone's iPhone marketing
    // page (the reference's /sg/iphone/); Shop iPhone to the working store
    // category (the reference's /sg/shop/goto/buy_iphone).
    const iphone = HERO_TILES.find((t) => t.id === "iphone");
    expect(iphone?.theme).toBe("light");
    expect(iphone?.headline).toBe("iPhone");
    // F-16b (s36, live capture 2026-12-01): the reference also joins "up" to
    // "ever" with an NBSP — "up\u00A0ever" (the clone had shipped a regular
    // space there; the 2x U+2060 word joiners around the hyphen stay).
    expect(iphone?.subhead).toBe("Meet the most powerful iPhone line\u2060-\u2060up\u00A0ever.");
    expect(iphone?.ctas.map((c) => [c.label, c.href])).toEqual([
      ["Learn more", "#/iphone"],
      ["Shop iPhone", "#/store/iphone"],
    ]);
    expect(parseHash(iphone?.ctas[0].href ?? "")).toEqual({ name: "marketing", category: "iphone" });
  });

  it("carries the reference's measured footnotes with the seasonal (RED) set (F-15)", () => {
    // F-15 (s35, live capture): the home footnote set is the (RED) seasonal
    // state — the Apple Pay donation footnote (*) + the (RED) proceeds
    // footnote (1) + the heart-rate study footnote (now "2", and it gained
    // the apple.com/HRAccuracy tail) + the TV/Features pair. The Watch
    // tile's subhead marker follows ("wearable.2").
    // F-17e (s37, live capture 2026-12-01): the sentences carry the
    // reference's own NBSP joins — fn0 "4\u00A0December\u00A02026" +
    // "Apple\u00A0Pay" + "Apple\u00A0Store" x2 + "health\u00A0programmes",
    // fn2 "August\u00A02026" + "June\u00A02026" +
    // "visit\u00A0apple.com/HRAccuracy", fn3 "Apple\u00A0TV", fn4
    // "all\u00A0languages" (fn1 measured NBSP-free).
    expect(HOME_FOOTNOTES).toHaveLength(5);
    expect(HOME_FOOTNOTES[0].startsWith("* Until 4\u00A0December\u00A02026, Apple will donate US$5")).toBe(true);
    expect(HOME_FOOTNOTES[0].includes("with Apple\u00A0Pay at an Apple\u00A0Store, in the Apple\u00A0Store app")).toBe(true);
    expect(HOME_FOOTNOTES[0].endsWith(
      "The donation goes to the Fund for the Global Fund, a US charity, to fight AIDS and help fund critical health\u00A0programmes.",
    )).toBe(true);
    expect(HOME_FOOTNOTES[1]).toBe(
      "1 A portion of the proceeds from every (RED) purchase goes to the Fund for the Global Fund, a US charity, to fight AIDS and help fund critical health programmes.",
    );
    expect(HOME_FOOTNOTES[2].startsWith("2 Based on data from an Apple-conducted study")).toBe(true);
    expect(HOME_FOOTNOTES[2].endsWith("during July and August\u00A02026, utilising commercially available best-selling wearables available as of June\u00A02026. For more information, visit\u00A0apple.com/HRAccuracy.")).toBe(true);
    expect(HOME_FOOTNOTES[3]).toBe("A subscription is required for Apple\u00A0TV.");
    expect(HOME_FOOTNOTES[4]).toBe(
      "Features are subject to change. Some features, applications and services may not be available in all regions or all\u00A0languages.",
    );
    const watch = PROMO_TILES.find((t) => t.id === "apple-watch-series-12");
    expect(watch?.subhead).toBe("The most accurate heart rate sensing in a wearable.2");
  });
});

describe("TV gallery", () => {
  it("carries the reference's nine titles with absolute TV+ hrefs", () => {
    expect(TV_GALLERY.length).toBe(9);
    for (const item of TV_GALLERY) {
      expect(item.href, item.title).toMatch(/^https:\/\/tv\.apple\.com\/sg$/);
      expect(item.title.length).toBeGreaterThan(0);
    }
  });
});

describe("home ribbon (F-16c — the (RED) Apple Pay donation ribbon)", () => {
  it("carries the measured (RED) sentence with the reference's own NBSP typography", () => {
    // F-16c (s36, live capture 2026-12-01): the reference's ribbon is the
    // (RED) Apple Pay donation ribbon — "Apple\u00A0Pay at\u00A0Apple",
    // "end\u00A0AIDS.", "Until\u00A04\u00A0December." with the reference's own
    // NBSPs/U+2019s, closed by the "*" footnote marker (HOME_FOOTNOTES[0]
    // — the marker's anchor lives on the ribbon; the s35 audit's L-2 paid).
    expect(RIBBON.sentence).toBe(
      "For every purchase made with Apple\u00A0Pay at\u00A0Apple, we\u2019re making a donation to the Global Fund\u2019s fight to end\u00A0AIDS. Until\u00A04\u00A0December.",
    );
    expect(RIBBON.footnoteMarker).toBe("*");
  });

  it("routes the Shop CTA to the store index (the reference's /sg/shop/goto/store)", () => {
    expect(RIBBON.shopLabel).toBe("Shop");
    expect(RIBBON.shopHref).toBe("#/store");
    expect(parseHash(RIBBON.shopHref).name).not.toBe("not-found");
  });
});
