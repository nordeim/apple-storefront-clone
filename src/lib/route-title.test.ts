import { describe, expect, it } from "vitest";
import { routeTitle } from "./route-title";
import type { Route } from "./router";

const SITE = "Apple (Singapore)";

describe("routeTitle", () => {
  it("uses the site name alone for the home route", () => {
    expect(routeTitle({ name: "home" })).toBe(SITE);
  });

  it("titles the all-products store page 'Store'", () => {
    expect(routeTitle({ name: "store" })).toBe(`Store - ${SITE}`);
  });

  it("titles category store pages with the full-form label, matching the h1", () => {
    // The store page's h1 renders STORE_CATEGORY_LABELS; the tab title must
    // not diverge to the short category label. The h1's watch form carries
    // the reference's own NBSP join ("Shop Apple\u00A0Watch", F-17a) while
    // this TAB title stays regular — mirroring the reference's own split
    // (its `<title>` is regular, its h1 NBSP — both measured, the s38
    // audit's L-1; see the route-title.ts header comment).
    expect(routeTitle({ name: "store", category: "watch" })).toBe(`Shop Apple Watch - ${SITE}`);
    expect(routeTitle({ name: "store", category: "vision" })).toBe(`Shop Apple Vision Pro - ${SITE}`);
    expect(routeTitle({ name: "store", category: "mac" })).toBe(`Shop Mac - ${SITE}`);
  });

  it("titles every category with the same full-form label map as the h1 seam", () => {
    const cases: [Route, string][] = [
      [{ name: "store", category: "ipad" }, "Shop iPad"],
      [{ name: "store", category: "iphone" }, "Shop iPhone"],
      [{ name: "store", category: "home" }, "Shop Home"],
    ];
    for (const [route, expected] of cases) {
      expect(routeTitle(route)).toBe(`${expected} - ${SITE}`);
    }
  });

  it("titles the two non-store page families with their reference's own titles (D14/D15)", () => {
    // airpods renders the reference's marketing page (h1 "AirPods"), and
    // accessories renders its filtered grid (h1 "Accessories") — neither is a
    // "Shop X" store page, so neither title carries the prefix.
    expect(routeTitle({ name: "store", category: "airpods" })).toBe(`AirPods - ${SITE}`);
    expect(routeTitle({ name: "store", category: "accessories" })).toBe(`Accessories - ${SITE}`);
  });

  it("titles the per-category accessories views with the reference's measured titles (D16, S12-5)", () => {
    // The reference's /sg/shop/{cat}/accessories document titles, measured
    // live — including iPad's own lowercase "accessories".
    const cases: [Route, string][] = [
      [{ name: "store", category: "mac", view: "accessories" }, "Shop Mac Accessories"],
      [{ name: "store", category: "ipad", view: "accessories" }, "Shop iPad accessories"],
      [{ name: "store", category: "iphone", view: "accessories" }, "Shop iPhone Accessories"],
      [{ name: "store", category: "watch", view: "accessories" }, "Apple Watch Accessories"],
      [{ name: "store", category: "vision", view: "accessories" }, "Apple Vision Pro Accessories"],
      [{ name: "store", category: "airpods", view: "accessories" }, "Shop AirPods & Accessories"],
      [{ name: "store", category: "home", view: "accessories" }, "Home Accessories"],
    ];
    for (const [route, expected] of cases) {
      expect(routeTitle(route)).toBe(`${expected} - ${SITE}`);
    }
  });

  it("titles product pages 'Buy <catalogue name>' — with the reference's two measured exceptions (F-19a, s39)", () => {
    // The reference's own product-page tab titles carry REGULAR forms while
    // their h1s carry NBSP joins ("Buy iPhone 18 Pro and iPhone 18 Pro Max"
    // title vs "Buy iPhone\u00A018\u00A0Pro" h1 — the buy-watch title/h1 split
    // precedent, extended to every product at s39; the byte guarantee of the
    // h1 side lives in product-display.test.ts).
    expect(routeTitle({ name: "product", id: "iphone-duo" })).toBe(`Buy iPhone Duo - ${SITE}`);
    expect(routeTitle({ name: "product", id: "macbook-neo" })).toBe(`Buy MacBook Neo - ${SITE}`);
    expect(routeTitle({ name: "product", id: "studio-display-xdr" })).toBe(`Buy Studio Display XDR - ${SITE}`);
    // the two measured structural exceptions: the 18 Pro's own combined
    // two-model title (the SHOP prefix), the MacBook Pro's Liquid suffix
    expect(routeTitle({ name: "product", id: "iphone-18-pro" })).toBe(
      `Shop iPhone 18 Pro and iPhone 18 Pro Max - ${SITE}`,
    );
    expect(routeTitle({ name: "product", id: "macbook-pro-m6" })).toBe(
      `Buy MacBook Pro with Liquid Retina XDR - ${SITE}`,
    );
  });

  it("falls back to 'Product' for an unknown product id", () => {
    // parseHash rejects unknown ids, but the title seam degrades gracefully too.
    expect(routeTitle({ name: "product", id: "no-such-product" })).toBe(`Product - ${SITE}`);
  });

  it("titles the transactional routes", () => {
    expect(routeTitle({ name: "bag" })).toBe(`Bag - ${SITE}`);
    expect(routeTitle({ name: "checkout" })).toBe(`Check Out - ${SITE}`);
    expect(routeTitle({ name: "confirmation", orderNo: "EL-ABCDEFGH" })).toBe(`Order confirmed - ${SITE}`);
  });

  it("titles search with the trimmed query and degrades when empty", () => {
    expect(routeTitle({ name: "search", query: "macbook pro" })).toBe(`Search results for macbook pro - ${SITE}`);
    expect(routeTitle({ name: "search", query: "   " })).toBe(`Search - ${SITE}`);
  });

  it("titles the fixed pages", () => {
    // the reference's measured /sg/services/ document title (session-16 D20)
    expect(routeTitle({ name: "entertainment" })).toBe(`Entertainment - Services - ${SITE}`);
    expect(routeTitle({ name: "support" })).toBe(`Support - ${SITE}`);
    expect(routeTitle({ name: "not-found" })).toBe(`Page not found - ${SITE}`);
  });

  it("titles info pages from the INFO_TITLES derivation", () => {
    expect(routeTitle({ name: "info", slug: "compare-mac" })).toBe(`Compare Mac - ${SITE}`);
    expect(routeTitle({ name: "info", slug: "no-such-slug" })).toBe(`Page not found - ${SITE}`);
  });

  it("titles the six marketing pages with the reference's measured document titles (S13-6, D17)", () => {
    expect(routeTitle({ name: "marketing", category: "mac" })).toBe(`Mac - ${SITE}`);
    expect(routeTitle({ name: "marketing", category: "ipad" })).toBe(`iPad - ${SITE}`);
    expect(routeTitle({ name: "marketing", category: "iphone" })).toBe(`iPhone - ${SITE}`);
    expect(routeTitle({ name: "marketing", category: "watch" })).toBe(`Apple Watch - ${SITE}`);
    expect(routeTitle({ name: "marketing", category: "vision" })).toBe(`Apple Vision Pro - ${SITE}`);
    expect(routeTitle({ name: "marketing", category: "home" })).toBe(`Home - ${SITE}`);
  });

  it("titles the five goto pages with the reference's measured document titles (S15-2, D18)", () => {
    // The reference's /sg/shop/{...} document titles, measured live —
    // "Help - Apple (SG)" for the shopping-help hub; the site suffix is the
    // clone's own "Apple (Singapore)" as everywhere.
    expect(routeTitle({ name: "goto", page: "trade-in" })).toBe(`Apple\u00A0Trade\u00A0In - ${SITE}`);
    expect(routeTitle({ name: "goto", page: "financing" })).toBe(`0% Interest Instalments for Apple Products - ${SITE}`);
    expect(routeTitle({ name: "goto", page: "personal-setup" })).toBe(`Personal Setup - Online Personal Sessions - ${SITE}`);
    expect(routeTitle({ name: "goto", page: "shopping-help" })).toBe(`Help - ${SITE}`);
    expect(routeTitle({ name: "goto", page: "refurbished" })).toBe(`Certified Refurbished Products - ${SITE}`);
  });

  it("titles the per-service pages with the reference's measured document titles (S18-1, D21)", () => {
    // The reference's per-service document titles ("/sg/apple-tv/" is
    // "Apple TV - Apple (SG)") in the clone's site-suffix form — the L-2
    // unit pin (the titles were previously pinned only at e2e/smoke).
    expect(routeTitle({ name: "service", page: "apple-tv" })).toBe(`Apple TV - ${SITE}`);
    expect(routeTitle({ name: "service", page: "apple-books" })).toBe(`Apple Books - ${SITE}`);
  });
});
