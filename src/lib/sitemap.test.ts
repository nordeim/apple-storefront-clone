import { describe, expect, it } from "vitest";
import { CATEGORIES, PRODUCTS } from "./catalog";
import { INFO_TITLES } from "./site-content";
import { SERVICE_PAGE_IDS } from "./router";
import { buildSitemapXml, renderRobots, siteRoutes } from "./sitemap";

describe("siteRoutes", () => {
  it("enumerates the real route set: home, store, categories, products, bag, entertainment, support, info pages", () => {
    const routes = siteRoutes();
    const paths = routes.map((r) => r.path);
    expect(paths).toContain("/");
    expect(paths).toContain("/store");
    for (const c of CATEGORIES) expect(paths).toContain(`/store/${c.id}`);
    for (const p of PRODUCTS) expect(paths).toContain(`/product/${p.id}`);
    expect(paths).toContain("/bag");
    expect(paths).toContain("/entertainment");
    expect(paths).toContain("/support");
    for (const slug of INFO_TITLES.keys()) expect(paths).toContain(`/info/${slug}`);
  });

  it("enumerates the six nav-main marketing pages (session-13 D17)", () => {
    const routes = siteRoutes();
    const paths = routes.map((r) => r.path);
    for (const c of ["mac", "ipad", "iphone", "watch", "vision", "home"]) {
      expect(paths).toContain(`/${c}`);
    }
    // airpods has no separate marketing route (its family lives at /store/airpods)
    expect(paths).not.toContain("/airpods");
    // the marketing pages carry near-top priority (below home, beside the store)
    expect(routes.find((r) => r.path === "/mac")?.priority).toBe(0.9);
  });

  it("enumerates the five goto marketing pages (session-15 D18; the S16-3 pin)", () => {
    const routes = siteRoutes();
    const paths = routes.map((r) => r.path);
    for (const p of ["trade-in", "financing", "personal-setup", "shopping-help", "refurbished"]) {
      expect(paths).toContain(`/${p}`);
    }
    // the goto pages are monthly-cycled marketing destinations at 0.6
    for (const p of ["trade-in", "refurbished"]) {
      const route = routes.find((r) => r.path === `/${p}`);
      expect(route?.priority, p).toBe(0.6);
      expect(route?.changefreq, p).toBe("monthly");
    }
  });

  it("enumerates the per-service pages and de-lists their old info routes (session-17 D21 through D25)", () => {
    const routes = siteRoutes();
    const paths = routes.map((r) => r.path);
    // the service routes — looped from the router's own ID set (the I-6 fix:
    // a future id added to SERVICE_PAGE_IDS without router/sitemap wiring
    // fails this pin instead of silently de-listing), the entertainment
    // family's 0.6/weekly convention
    for (const p of SERVICE_PAGE_IDS) {
      expect(paths, p).toContain(`/${p}`);
      const route = routes.find((r) => r.path === `/${p}`);
      expect(route?.priority, p).toBe(0.6);
      expect(route?.changefreq, p).toBe("weekly");
    }
    // the de-listed info slugs — the seeds all re-routed, so the derivation
    // no longer carries them (the sweeps de-listed one slug per landing)
    expect(paths).not.toContain("/info/apple-tv");
    expect(paths).not.toContain("/info/apple-books");
    expect(paths).not.toContain("/info/apple-arcade");
    expect(paths).not.toContain("/info/apple-podcasts");
    expect(paths).not.toContain("/info/apple-fitness-plus");
    expect(paths).not.toContain("/info/apple-music");
    expect(paths).not.toContain("/info/icloud");
    // the F-2 s23 de-lists: the 11 service-card sentence slugs (the rails +
    // the accessories promos re-routed to the measured destinations)
    expect(paths).not.toContain("/info/get-3-months-of-apple-music-free");
    expect(paths).not.toContain("/info/get-3-months-of-apple-tv-free-when-you-buy-an-eligible-apple-device");
    expect(paths).not.toContain("/info/get-3-months-of-apple-arcade-free");
    expect(paths).not.toContain("/info/all-the-storage-you-need-now-with-apple-tv-and-apple-arcade-included");
    expect(paths).not.toContain("/info/bundle-multiple-apple-services-and-enjoy-more-for-less");
    expect(paths).not.toContain("/info/get-three-months-of-apple-fitness-free-when-you-buy-an-apple-watch");
    expect(paths).not.toContain("/info/get-3-months-of-apple-music-free-with-your-apple-watch");
    expect(paths).not.toContain("/info/watch-new-apple-originals-every-month");
    expect(paths).not.toContain("/info/upgrade-to-icloud-today");
    expect(paths).not.toContain("/info/get-3-months-free-when-you-buy-a-mac");
    expect(paths).not.toContain("/info/get-3-months-free-when-you-buy-an-ipad");
    // NOTE (F-4, s24 → landed in F-5, s25): the Only-at-Apple store-rail
    // drops did NOT de-list their sentence slugs at s24 because the category
    // pages' "Only at Apple." shelves still seeded both — the s25 F-5
    // category-shelf re-measurement dropped them there too, so the slugs
    // de-list NOW, alongside the three this sweep measured (the AT-WORK pair
    // and the Hermès strap).
    expect(paths).not.toContain("/info/pay-in-full-or-pay-over-time-your-choice");
    expect(paths).not.toContain("/info/set-up-your-new-device-with-help-from-a-specialist");
    expect(paths).not.toContain("/info/power-your-workplace-with-apple-hardware-software-and-services");
    expect(paths).not.toContain("/info/breeze-through-your-workflow");
    expect(paths).not.toContain("/info/apple-watch-herm-s-42mm-bleu-nuit-orange-rocabar-club");
    // the ZEISS Optical Inserts card added by F-5 routes to the slug the
    // accessories-category seam already seeds — no new route, no duplicate.
    expect(paths.filter((p) => p === "/info/zeiss-optical-inserts")).toHaveLength(1);
    // s26 F-6: the seven new mac catalog products join the product routes —
    // every one carries the working configurator the Buy pills deep-link.
    for (const id of ["macbook-neo", "macbook-air", "imac", "mac-mini", "mac-studio", "studio-display", "studio-display-xdr"]) {
      expect(paths, id).toContain(`/product/${id}`);
    }
    // s27 F-7: the three new ipad catalog products join the product routes —
    // every one carries the working configurator the Buy pills deep-link.
    for (const id of ["ipad-pro", "ipad-air", "ipad-mini"]) {
      expect(paths, id).toContain(`/product/${id}`);
    }
    // s28 F-8: the four new iphone catalog products join the product routes —
    // every one carries the working configurator the Buy pills deep-link.
    for (const id of ["iphone-air", "iphone-17", "iphone-17e", "iphone-16"]) {
      expect(paths, id).toContain(`/product/${id}`);
    }
    // s29 F-9: the four new watch catalog products join the product routes —
    // every one carries the working configurator the Buy pills deep-link.
    for (const id of ["apple-watch-ultra-4", "apple-watch-se-3", "apple-watch-hermes-series-12", "apple-watch-hermes-ultra-4"]) {
      expect(paths, id).toContain(`/product/${id}`);
    }
    // s30 F-10: the two new home catalog products join the product routes —
    // every one carries the working configurator the Buy pills deep-link.
    for (const id of ["homepod-mini-2", "homepod"]) {
      expect(paths, id).toContain(`/product/${id}`);
    }
    // s31 F-11: the three new airpods catalog products join the product
    // routes — every one carries the working configurator the Buy pills
    // deep-link.
    for (const id of ["airpods-5", "airpods-5-with-wireless-charging-case", "airpods-max-2"]) {
      expect(paths, id).toContain(`/product/${id}`);
    }
    // …and the SEVEN airpods info routes the conversions abandon de-list
    // (the marketing page's chapternav + heroes + compare module, the
    // flyout's two shop rows, the accessories landing promo, the four
    // accessories-grid gallery cards, the six exact-name curated cards, the
    // two WCC curated cards, the store-rail "- New" alias — every seeding
    // surface enumerated in .scratch/s31/f-11-measurement.md, all converting
    // in this change). Collision-checked by natural-label grep: the
    // colour-suffixed "AirPods Max 2 - Midnight/-Starlight/-Blue" and the
    // "AirPods Pro 3" index-nav entries are different strings with different
    // slugs, stay seeded.
    for (const slug of [
      "airpods-5",
      "shop-airpods-5",
      "airpods-max-2",
      "shop-airpods-max-2",
      "airpods-5-wireless-charging-case",
      "airpods-5-with-wireless-charging-case",
      "airpods-5-new",
    ]) {
      expect(paths, slug).not.toContain(`/info/${slug}`);
    }
    // …and the one home info route the conversions abandon de-lists (the
    // marketing tiles/directory + the MARKETING_INFO_LABELS sweep; the flyout
    // family links, the store-rail card and the accessories landing rail card
    // re-route via the exact-name rule; the accessories landing promo CTA and
    // the home accessories grid gallery card convert by hand — nine seeding
    // surfaces, all converting in this change). Collision-checked by
    // natural-label grep: "HomePod mini 2 - Pink" and "HomePod - Midnight"
    // are longer different strings with different slugs, stay seeded.
    expect(paths).not.toContain("/info/homepod-mini-2");
    // /info/homepod STAYS seeded by the two goto surfaces (the refurbished
    // shop chip + the GOTO_INFO_LABELS static entry) — the F-9 "family label
    // stays seeded" pattern repeating
    expect(paths).toContain("/info/homepod");
    // …and the two watch info routes the conversions abandon de-list (the
    // marketing chapternav/tiles/directory + the MARKETING_INFO_LABELS sweep;
    // the flyout family links and the store-rail "Apple Watch Ultra 4" card
    // re-route via the exact-name rule — five seeding surfaces, all converting
    // in this change). Collision-checked by natural-label grep: the watch
    // accessories grid labels are longer different strings with different slugs.
    // NOT net-zero this time: the two Hermès models add product routes without
    // abandoning info slugs — their family label "Apple Watch Hermès" stays
    // seeded by four non-converting surfaces (flyout, chapternav, directory,
    // MARKETING_INFO_LABELS), so it stays seeded.
    expect(paths).not.toContain("/info/apple-watch-ultra-4");
    expect(paths).not.toContain("/info/apple-watch-se-3");
    // the family labels carry no exact catalog names — they stay seeded
    expect(paths).toContain("/info/apple-watch-nike");
    expect(paths).toContain("/info/apple-watch-herm-s");
    // …and the four iphone info routes the conversions abandon de-list (the
    // marketing chapternav/tiles/directory + the MARKETING_INFO_LABELS sweep;
    // the flyout family links and the store-rail "iPhone 17" card re-route
    // via the exact-name rule — five seeding surfaces, all converting in this
    // change). Collision-checked by natural-label grep: the accessories
    // labels ("iPhone Air MagSafe Battery", the Tech21 iPhone 17 case) are
    // longer different strings with different slugs.
    expect(paths).not.toContain("/info/iphone-air");
    expect(paths).not.toContain("/info/iphone-17");
    expect(paths).not.toContain("/info/iphone-17e");
    expect(paths).not.toContain("/info/iphone-16");
    // the iPhone Air MagSafe Battery label is a different string — it stays seeded
    expect(paths).toContain("/info/iphone-air-magsafe-battery");
    // …and the three ipad info routes the conversions abandon de-list (the
    // marketing chapternav/tiles/directory + the MARKETING_INFO_LABELS sweep;
    // the flyout family links and the store-rail iPad mini card re-route via
    // the exact-name rule). Collision-checked by natural-label grep: the
    // accessories-category labels ("Smart Folio for iPad Pro …") are longer
    // different strings with different slugs.
    expect(paths).not.toContain("/info/ipad-pro");
    expect(paths).not.toContain("/info/ipad-air");
    expect(paths).not.toContain("/info/ipad-mini");
    // Apple Pencil/Keyboards carry no exact catalog names — they stay seeded
    expect(paths).toContain("/info/apple-pencil");
    expect(paths).toContain("/info/keyboards");
    // …and the eight mac info routes their conversions abandon de-list (the
    // marketing chapternav/tiles/directory now route to the products; the
    // flyout family links re-route via the exact-name rule). Collision-checked
    // by natural-label grep: no other seam seeds these slugs.
    expect(paths).not.toContain("/info/macbook-neo");
    expect(paths).not.toContain("/info/macbook-air");
    expect(paths).not.toContain("/info/macbook-air-13-a-n-d-1-5");
    expect(paths).not.toContain("/info/imac");
    expect(paths).not.toContain("/info/mac-mini");
    expect(paths).not.toContain("/info/mac-studio");
    expect(paths).not.toContain("/info/studio-display");
    expect(paths).not.toContain("/info/studio-display-xdr");
    // the Displays family label carries no exact catalog name — it stays seeded
    expect(paths).toContain("/info/displays");
  });

  it("enumerates the seven per-category accessories grids (session-12 D16)", () => {
    const paths = siteRoutes().map((r) => r.path);
    for (const c of CATEGORIES) {
      if (c.id === "accessories") {
        // the accessories category IS the all-accessories page — no grid of its own
        expect(paths).not.toContain("/store/accessories/accessories");
        continue;
      }
      expect(paths).toContain(`/store/${c.id}/accessories`);
    }
    expect(paths.filter((p) => /^\/store\/(?!accessories\/accessories$)[a-z-]+\/accessories$/.test(p))).toHaveLength(7);
  });

  it("is unique and sorted deterministically", () => {
    const paths = siteRoutes().map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
    // same comparator as the seam's sort — locale-safe, not code-unit order
    const sorted = [...paths].sort((a, b) => a.localeCompare(b));
    expect(paths).toEqual(sorted);
  });

  it("pins the route total — the count-lockstep sentinel (session-18 L-4)", () => {
    // The docs' route count machine-guarded: the last-cycle 613-vs-612 catch
    // was a human comparison. A change here means the docs' route count is
    // stale the same commit it lands in — update all six docs together.
    // s23 F-2: 612 → 601 (the 11 service-card sentence slugs de-listed as the
    // rails + accessories promos re-routed to the measured destinations).
    // s24 F-4: unchanged at 601 — the two dropped Only-at-Apple store cards'
    // slugs stay seeded by the category shelves' own "Only at Apple."
    // card sets (collision measured after the change; the category-shelf
    // re-measurement is the next cycle's candidate).
    // s25 F-5: 601 → 596 — the category-shelf re-measurement landed (the
    // four Only-at-Apple card sets re-measured, the AT-WORK/Hermès cards
    // dropped); the two s24-anticipated slugs de-list NOW, plus the three
    // this sweep measured (collision-checked by natural-sentence grep;
    // the ZEISS Optical Inserts card's slug was already seeded).
    // s26 F-6: 596 → 595 — the mac catalog line-up expansion: the seven new
    // product routes join (+7) and the eight abandoned mac info routes
    // de-list (−8: the marketing chapternav/tiles/directory converted to
    // the product routes; the flyout family links re-route automatically).
    // The info split is machine-pinned too (the s26 audit's I-1: the 546
    // figure was doc prose only — the sentinel now guards both numbers).
    // s27 F-7: 595 → 595 — the ipad catalog line-up expansion is NET-ZERO on
    // the total: the three new product routes join (+3) and the three
    // abandoned ipad info routes de-list (−3) — all three seeding surfaces
    // (MARKETING_INFO_LABELS, the flyout family row, the store-rail card)
    // convert in the same change. The info split drops 538 → 535.
    // s28 F-8: 595 → 595 — the iphone catalog line-up expansion is NET-ZERO
    // on the total: the four new product routes join (+4) and the four
    // abandoned iphone info routes de-list (−4) — all five seeding surfaces
    // (MARKETING_INFO_LABELS, the chapternav/tiles/directory, the flyout
    // family row, the store-rail "iPhone 17" card) convert in the same
    // change. The info split drops 535 → 531.
    // s29 F-9: 595 → 597 — the watch catalog line-up expansion is NOT
    // net-zero: the four new product routes join (+4) and only the two
    // abandoned watch info routes de-list (−2) — the Hermès models carry no
    // dedicated info slugs to abandon (their family label "Apple Watch
    // Hermès" stays seeded by four non-converting surfaces). The info split
    // drops 531 → 529; the product split grows 26 → 30.
    // s30 F-10: 597 → 598 — the home catalog line-up expansion: the two new
    // product routes join (+2) and one info route de-lists (−1) —
    // homepod-mini-2's nine seeding surfaces all convert in this change, but
    // /info/homepod stays seeded by the two goto surfaces (the refurbished
    // shop chip + the GOTO_INFO_LABELS static entry — the F-9 "family label
    // stays seeded" pattern repeating). The info split drops 529 → 528; the
    // product split grows 30 → 32.
    // s31 F-11: 598 → 594 — the airpods catalog line-up expansion: the three
    // new product routes join (+3) and SEVEN info routes de-list (−7): the
    // airpods-5, shop-airpods-5, airpods-max-2, shop-airpods-max-2 and
    // airpods-5-wireless-charging-case slugs (the marketing page's chapternav
    // + heroes + compare module, the flyout's two shop rows, the accessories
    // landing promo, the four accessories-grid gallery cards) plus the
    // airpods-5-with-wireless-charging-case slug (the two curated grid cards)
    // plus the airpods-5-new slug (the store-rail accessories card, via the
    // new "- New" alias). The colour-suffixed Max 2 variant slugs stay seeded
    // (the colour-suffix convention). The info split drops 528 → 521; the
    // product split grows 32 → 35.
    // s34 F-14: 594 → 597 — the store index re-model: the old five-label
    // quick-links strip de-lists its unique info slug (apple-intelligence —
    // Shop Gifts and Find a Store stay seeded via the flyout/goto seams)
    // while the new surfaces seed four (connect-with-a-specialist,
    // find-an-apple-store, returns, your-saves — the top band's two CTAs +
    // the bottom Quick Links' two info-routed buttons; Order Status routes
    // to the Support lookup and Shopping Help to the goto page, no new
    // routes). The info split grows 521 → 524.
    // s35 F-15: 597 → 591 — the (RED) seasonal re-model: the "Colourful
    // finds." rail de-lists its info slugs while the "(RED)." rail seeds
    // two (join-us-in-the-fight-to-end-aids — the editorial promo, the same
    // destination as the home (RED) tile's Learn more — and
    // airtag-with-airtag-finewoven-key-ring-red-new — the AirTag-with-key-
    // ring card that names no catalog product; the four product-naming
    // (RED) cards route to product pages via the new alias spellings, no
    // new routes). MEASURED delta (the sentinel fired on the predicted 589 —
    // the s34 lesson again: measure, don't predict): only 8 of the old
    // rail's 10 info labels de-list — "Lots of bright ideas." stays seeded
    // via the Accessories page's promo card (accessories-page) and the Beats
    // 360 Pink-with-Pink card via the per-category accessories grids
    // (accessories-category-pages). The info split drops 524 → 518.
    // s36 F-16d: 591 → 592 — the search overlay's measured Quick Links join
    // the INFO_TITLES derivation: "Apple Intelligence" is the one label not
    // already seeded by another seam (Shop Gifts via the flyout/goto seams,
    // Find a Store via the flyouts, AirPods is a category route, Apple Trade
    // In via the goto page) — PREDICTED +1 info route, MEASURED at gate time
    // (the s34/s35 lesson: measure, don't predict).
    // s38 F-18d: 592 → 590 — the reference's own Green/Orange cards route to
    // PRODUCT pages (measured hrefs, the (RED) card 1/3 precedent), so their
    // two info slugs de-list ("homepod-mini-2-green-new" and
    // "airpods-max-2-orange-free-engraving" — seeded by no other seam,
    // verified): PREDICTED −2 info routes, MEASURED at gate time.
    expect(siteRoutes()).toHaveLength(590);
    const info = siteRoutes().filter((r) => r.path.startsWith("/info/"));
    expect(info).toHaveLength(517);
  });

  it("routes carry a priority in (0, 1] and a changefreq", () => {
    for (const r of siteRoutes()) {
      expect(r.priority).toBeGreaterThan(0);
      expect(r.priority).toBeLessThanOrEqual(1);
      expect(["daily", "weekly", "monthly"]).toContain(r.changefreq);
    }
  });
});

describe("buildSitemapXml", () => {
  it("emits a valid urlset document with absolute URLs joined to the base", () => {
    const xml = buildSitemapXml("https://clone.example");
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain("<loc>https://clone.example/</loc>");
    expect(xml).toContain("<loc>https://clone.example/#/store/mac</loc>");
    expect(xml).toContain("<loc>https://clone.example/#/product/iphone-18-pro</loc>");
    expect((xml.match(/<url>/g) ?? []).length).toBe(siteRoutes().length);
    expect(xml.endsWith("</urlset>\n")).toBe(true);
  });

  it("escapes XML-significant characters in the base URL", () => {
    const xml = buildSitemapXml('https://x.example/?a=1&b="w"');
    expect(xml).toContain("&amp;");
    expect(xml).not.toContain("&b=");
    expect(xml).toContain("&quot;w&quot;");
  });

  it("normalizes a trailing slash on the base", () => {
    expect(buildSitemapXml("https://x.example/")).toBe(buildSitemapXml("https://x.example"));
  });
});

describe("renderRobots", () => {
  it("stamps the Sitemap directive with the base origin joined to sitemap.xml", () => {
    const txt = renderRobots("https://clone.example");
    expect(txt).toContain("User-agent: *");
    expect(txt).toContain("Allow: /");
    expect(txt).toContain("Sitemap: https://clone.example/sitemap.xml");
  });

  it("normalizes a trailing slash on the base like the sitemap renderer", () => {
    expect(renderRobots("https://clone.example/")).toContain("Sitemap: https://clone.example/sitemap.xml");
  });

  it("documents the hash-routing caveat to crawlers (the honest SEO posture)", () => {
    const txt = renderRobots("https://clone.example");
    expect(txt.toLowerCase()).toContain("hash");
  });
});
