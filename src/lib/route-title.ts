import { getProduct, type CategoryId } from "./catalog";
import { productPageTitleBase } from "./product-display";
import type { GotoPageId, MarketingCategoryId, Route, ServicePageId } from "./router";
import { SERVICE_PAGES, type ServicePageData } from "./service-pages";
import { INFO_TITLES } from "./site-content";

const SITE = "Apple (Singapore)";

/**
 * The document title for a route — the tab-title contract. Store category
 * pages use the same full-form label map as the store page's h1, so the tab
 * and the page never disagree in WORDS. Their BYTES deliberately diverge on
 * watch (the s38 audit's L-1, both measured on the reference's own
 * /sg/shop/buy-watch): the reference's `<title>` ships the regular form
 * ("Buy or Trade In Apple Watch - Apple (SG)") while its h1 ships the NBSP
 * join ("Shop Apple\u00A0Watch") — the clone mirrors that split (title
 * regular, h1 NBSP via STORE_CATEGORY_LABELS). Every other route derives
 * from the catalogue or the INFO_TITLES map and degrades to honest
 * fallbacks rather than throwing.
 *
 * Two categories render their reference's own page families, not the "Shop X"
 * store family: airpods is the marketing page (h1 "AirPods", the reference's
 * document title) and accessories is the filtered grid (h1 "Accessories") —
 * session-11's D14/D15. The per-category accessories views carry the
 * reference's own measured titles (session-12 D16) — including iPad's
 * lowercase "accessories".
 */
const STORE_PAGE_TITLES: Readonly<Record<CategoryId, string>> = {
  mac: "Shop Mac",
  ipad: "Shop iPad",
  iphone: "Shop iPhone",
  watch: "Shop Apple Watch",
  vision: "Shop Apple Vision Pro",
  airpods: "AirPods",
  home: "Shop Home",
  accessories: "Accessories",
};

const ACCESSORIES_VIEW_TITLES: Readonly<Record<CategoryId, string>> = {
  mac: "Shop Mac Accessories",
  ipad: "Shop iPad accessories",
  iphone: "Shop iPhone Accessories",
  watch: "Apple Watch Accessories",
  vision: "Apple Vision Pro Accessories",
  airpods: "Shop AirPods & Accessories",
  home: "Home Accessories",
  accessories: "Accessories",
};

/** The nav-main marketing pages' measured document titles (session-13 D17 —
 * the reference's `/sg/{x}/` pages, each "… - Apple (SG)" there). */
const MARKETING_PAGE_TITLES: Readonly<Record<MarketingCategoryId, string>> = {
  mac: "Mac",
  ipad: "iPad",
  iphone: "iPhone",
  watch: "Apple Watch",
  vision: "Apple Vision Pro",
  home: "Home",
};

/** The goto marketing pages' measured document titles (session-15 D18 — the
 * reference's /sg/shop/{...} pages: "Apple Trade In - Apple (SG)", "0% Interest
 * Instalments for Apple Products - Apple (SG)", "Personal Setup - Online
 * Personal Sessions - Apple (SG)", "Help - Apple (SG)", "Certified Refurbished
 * Products - Apple (SG)"). */
const GOTO_PAGE_TITLES: Readonly<Record<GotoPageId, string>> = {
  // F-20b (s40, live census 2026-12-01): the reference's trade-in TITLE ships
  // the NBSP form "Apple\u00A0Trade\u00A0In - Apple (SG)" — the INVERSE of the
  // F-19a regular-title pattern (measured on /sg/shop/trade-in)
  "trade-in": "Apple Trade In",
  financing: "0% Interest Instalments for Apple Products",
  "personal-setup": "Personal Setup - Online Personal Sessions",
  "shopping-help": "Help",
  refurbished: "Certified Refurbished Products",
};

/** The per-service pages' reference document titles ("Apple Arcade - Apple
 * (SG)" — /sg/apple-arcade/) in the clone's site-suffix form, derived from
 * the measured models themselves (the session-18 I-3 fix: the titles are
 * SERVICE_PAGES' own title fields, so a new page's title can't drift from
 * its model). */
const SERVICE_PAGE_TITLES: Readonly<Record<ServicePageId, string>> = Object.fromEntries(
  (Object.entries(SERVICE_PAGES) as [ServicePageId, ServicePageData][]).map(([id, page]) => [id, page.title]),
) as Readonly<Record<ServicePageId, string>>;

export function routeTitle(route: Route): string {
  switch (route.name) {
    case "home":
      return SITE;
    case "store":
      if (route.view === "accessories" && route.category) {
        return `${ACCESSORIES_VIEW_TITLES[route.category]} - ${SITE}`;
      }
      return `${route.category ? STORE_PAGE_TITLES[route.category] : "Store"} - ${SITE}`;
    case "marketing":
      return `${MARKETING_PAGE_TITLES[route.category]} - ${SITE}`;
    case "goto":
      return `${GOTO_PAGE_TITLES[route.page]} - ${SITE}`;
    case "service":
      return `${SERVICE_PAGE_TITLES[route.page]} - ${SITE}`;
    case "product": {
      // F-19a (s39): the reference's own product-page tab titles carry
      // REGULAR forms while their h1s carry NBSP joins — the per-product
      // extension of the watch title/h1 split above, measured on all 32
      // product pages (the two structural exceptions live in
      // PRODUCT_TITLE_OVERRIDES: the 18 Pro's combined two-model title with
      // the SHOP prefix, the MacBook Pro's Liquid suffix).
      const product = getProduct(route.id);
      return `${product ? productPageTitleBase(product) : "Product"} - ${SITE}`;
    }
    case "bag":
      return `Bag - ${SITE}`;
    case "checkout":
      return `Check Out - ${SITE}`;
    case "confirmation":
      return `Order confirmed - ${SITE}`;
    case "search":
      return `${route.query.trim() ? `Search results for ${route.query.trim()}` : "Search"} - ${SITE}`;
    case "entertainment":
      // the reference's measured document title for /sg/services/ ("Entertainment - Services - Apple (SG)")
      return `Entertainment - Services - ${SITE}`;
    case "support":
      return `Support - ${SITE}`;
    case "info":
      return `${INFO_TITLES.get(route.slug) ?? "Page not found"} - ${SITE}`;
    case "not-found":
      return `Page not found - ${SITE}`;
  }
}
