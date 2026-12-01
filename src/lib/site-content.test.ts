import { describe, expect, it } from "vitest";
import { NAV_LINKS } from "./site-content";
import { FOOTER_GROUPS, flyoutSections, INFO_TITLES, LEGAL_LINKS, SEARCH_QUICK_LINKS, STORE_CHIPS, type FlyoutSection } from "./site-content";
import { parseHash, routeHref } from "./router";

const nav = (id: string) => {
  const link = NAV_LINKS.find((l) => l.id === id);
  if (!link) throw new Error(`no nav link ${id}`);
  return link;
};

const headings = (sections: FlyoutSection[]) => sections.map((s) => s.heading);

/** The hash-route grammar every flyout href must satisfy — routeHref factories only. */
// session-12: the store head gains the per-category accessories second segment
// The goto family's single-segment routes (session-15 D18) join the grammar.
const ROUTE_RE = /^#\/(store(\/[a-z0-9-]+)?(\/accessories)?|product\/[a-z0-9-]+|info\/[a-z0-9-]+|entertainment|support|bag|trade-in|financing|personal-setup|shopping-help|refurbished|apple-tv|apple-books|apple-arcade|apple-podcasts|apple-fitness|apple-music|icloud|search\?.+)$/;
// The service family's single-segment routes (session-17 D21) join the grammar.

describe("flyoutSections", () => {
  it("gives the device categories the reference's three-section structure", () => {
    // F-17a (s37, live capture 2026-12-01): the reference NBSP-joins the
    // iphone flyout's Explore heading ("Explore\u00A0iPhone" — the only
    // variant-byte heading); the other headings are regular.
    const exploreHead = (id: string) => (id === "iphone" ? "Explore\u00A0iPhone" : `Explore ${nav(id).label}`);
    for (const id of ["mac", "ipad", "iphone", "watch", "vision", "airpods"]) {
      expect(headings(flyoutSections(nav(id)))).toEqual([exploreHead(id), `Shop ${nav(id).label}`, `More from ${nav(id).label}`]);
    }
  });

  it("models the Store flyout on the captured live sections", () => {
    expect(headings(flyoutSections(nav("store")))).toEqual(["Shop", "Quick Links", "Shop Special Stores"]);
    const shop = flyoutSections(nav("store"))[0].links.map((l) => l.label);
    // F-17a: the watch row carries the reference's own NBSP join; the
    // vision row stays regular (measured).
    expect(shop).toEqual(["Shop Gifts", "Mac", "iPad", "iPhone", "Apple\u00A0Watch", "Apple Vision Pro", "AirPods", "Home", "Accessories"]);
    const quick = flyoutSections(nav("store"))[1].links.map((l) => l.label);
    expect(quick).toEqual(["Find a Store", "Order Status", "Apple Trade In", "Financing", "Personal Setup"]);
    const special = flyoutSections(nav("store"))[2].links.map((l) => l.label);
    expect(special).toEqual(["Certified Refurbished", "Education", "Business"]);
  });

  it("models the Support flyout on the captured live sections (9 Explore rows, no Home)", () => {
    expect(headings(flyoutSections(nav("support")))).toEqual(["Explore Support", "Get Help", "Helpful Topics"]);
    const explore = flyoutSections(nav("support"))[0].links.map((l) => l.label);
    expect(explore).toEqual(["iPhone", "Mac", "iPad", "Watch", "Apple Vision Pro", "AirPods", "Music", "TV", "Explore Support"]);
    const getHelp = flyoutSections(nav("support"))[1].links.map((l) => l.label);
    expect(getHelp).toEqual(["Community", "Check Coverage", "Genius Bar", "Repair"]);
    const topics = flyoutSections(nav("support"))[2].links.map((l) => l.label);
    expect(topics).toEqual(["Get AppleCare", "Apple\u00A0Account and Password", "Billing & Subscriptions", "Accessibility"]);
  });

  it("models the Home flyout on the reference's measured three-section structure", () => {
    // session-4 capture: the live reference restructured Home from the single
    // Quick-Links row (session 3) to the full category model.
    expect(headings(flyoutSections(nav("home")))).toEqual(["Explore Home", "Shop Home", "More from Home"]);
    const [explore, shop, more] = flyoutSections(nav("home"));
    expect(explore.links.map((l) => l.label)).toEqual(["Explore Home", "Apple HomeView", "Apple\u00A0TV\u00A04K", "HomePod", "HomePod mini 2"]);
    expect(explore.links[0]).toEqual({ label: "Explore Home", href: "#/store/home" });
    expect(explore.links[1]).toEqual({ label: "Apple HomeView", href: "#/product/apple-homeview" });
    expect(explore.links[2]).toEqual({ label: "Apple\u00A0TV\u00A04K", href: "#/product/apple-tv-4k" });
    // F-10 (session 30): the two new home catalog products re-route their
    // flyout family links from generated info pages to the product pages
    // (the familyLink exact-name rule)
    expect(explore.links[3]).toEqual({ label: "HomePod", href: "#/product/homepod" });
    expect(explore.links[4]).toEqual({ label: "HomePod mini 2", href: "#/product/homepod-mini-2" });
    expect(shop.links.map((l) => l.label)).toEqual(["Shop Home", "Shop Home Accessories", "Personal Setup"]);
    expect(shop.links[0]).toEqual({ label: "Shop Home", href: "#/store/home" });
    expect(shop.links[1]).toEqual({ label: "Shop Home Accessories", href: "#/store/home/accessories" });
    expect(more.links.map((l) => l.label)).toEqual([
      "Home Support",
      "AppleCare for Apple TV",
      "AppleCare for HomePod",
      "Apple\u00A0TV app",
      "Apple TV",
      "Home app",
      "Apple Music",
      "AirPlay",
    ]);
  });

  it("models the Entertainment flyout (Explore Entertainment + Support)", () => {
    expect(headings(flyoutSections(nav("entertainment")))).toEqual(["Explore Entertainment", "Support"]);
    const explore = flyoutSections(nav("entertainment"))[0].links;
    // F-17a: the reference NBSP-joins five of the seven service labels —
    // "Apple TV" and "Apple Fitness+" stay regular (measured, per-surface).
    expect(explore.map((l) => l.label)).toEqual([
      "Explore Entertainment",
      "Apple TV",
      "Apple\u00A0Music",
      "Apple\u00A0Arcade",
      "Apple Fitness+",
      "Apple\u00A0Podcasts",
      "Apple\u00A0Books",
      "App\u00A0Store",
    ]);
    expect(explore[0]).toEqual({ label: "Explore Entertainment", href: "#/entertainment" });
    const support = flyoutSections(nav("entertainment"))[1].links.map((l) => l.label);
    expect(support).toEqual(["Apple\u00A0TV Support", "Apple\u00A0Music\u00A0Support"]);
  });

  it("models the Accessories flyout (Shop Accessories + Explore Accessories)", () => {
    expect(headings(flyoutSections(nav("accessories")))).toEqual(["Shop Accessories", "Explore Accessories"]);
    const shop = flyoutSections(nav("accessories"))[0].links;
    expect(shop.map((l) => l.label)).toEqual([
      "Shop All Accessories",
      "Mac",
      "iPad",
      "iPhone",
      "Apple\u00A0Watch",
      "Apple Vision Pro",
      "AirPods",
      "Home",
    ]);
    expect(shop[0]).toEqual({ label: "Shop All Accessories", href: "#/store/accessories" });
    const explore = flyoutSections(nav("accessories"))[1].links.map((l) => l.label);
    expect(explore).toEqual(["Made by Apple", "Beats", "AirTag"]);
  });

  it("lists the reference's measured product family in the Explore section (D6 revised)", () => {
    const explore = flyoutSections(nav("mac"))[0].links;
    expect(explore[0]).toEqual({ label: "Explore All Mac", href: "#/store/mac" });
    expect(explore.map((l) => l.label)).toEqual([
      "Explore All Mac",
      "MacBook Neo",
      "MacBook\u00A0Air",
      "MacBook\u00A0Pro",
      "iMac",
      "Mac\u00A0mini",
      "Mac\u00A0Studio",
      "Displays",
      "Compare Mac",
      "Switch from PC to Mac",
    ]);
    // the label that matches a catalog product routes to its product page
    expect(explore.find((l) => l.label === "MacBook\u00A0Pro")).toEqual({ label: "MacBook\u00A0Pro", href: "#/product/macbook-pro-m6" });
  });

  it("carries the reference's measured family rows for iPad", () => {
    const explore = flyoutSections(nav("ipad"))[0].links;
    expect(explore.map((l) => l.label)).toEqual([
      "Explore All iPad",
      "iPad\u00A0Pro",
      "iPad\u00A0Air",
      "iPad",
      "iPad\u00A0mini",
      "Apple\u00A0Pencil",
      "Keyboards",
      "Compare\u00A0iPad",
    ]);
    expect(explore.find((l) => l.label === "iPad")).toEqual({ label: "iPad", href: "#/product/ipad" });
    // F-7 (session 27): the three new ipad catalog products re-route their
    // flyout family links from generated info pages to the product pages
    // (the familyLink exact-name rule); Apple Pencil/Keyboards stay info
    expect(explore.find((l) => l.label === "iPad\u00A0Pro")).toEqual({ label: "iPad\u00A0Pro", href: "#/product/ipad-pro" });
    expect(explore.find((l) => l.label === "iPad\u00A0Air")).toEqual({ label: "iPad\u00A0Air", href: "#/product/ipad-air" });
    expect(explore.find((l) => l.label === "iPad\u00A0mini")).toEqual({ label: "iPad\u00A0mini", href: "#/product/ipad-mini" });
    expect(explore.find((l) => l.label === "Apple\u00A0Pencil")).toEqual({ label: "Apple\u00A0Pencil", href: "#/info/apple-pencil" });
    expect(explore.find((l) => l.label === "Keyboards")).toEqual({ label: "Keyboards", href: "#/info/keyboards" });
  });

  it("carries the reference's measured family rows for iPhone", () => {
    const explore = flyoutSections(nav("iphone"))[0].links;
    expect(explore.map((l) => l.label)).toEqual([
      "Explore All iPhone",
      "iPhone Duo",
      "iPhone 18 Pro",
      "iPhone Air",
      "iPhone 17",
      "iPhone 17e",
      "iPhone 16",
      "Compare iPhone",
      "Switch from Android",
    ]);
    expect(explore.find((l) => l.label === "iPhone Duo")).toEqual({ label: "iPhone Duo", href: "#/product/iphone-duo" });
    expect(explore.find((l) => l.label === "iPhone 18 Pro")).toEqual({ label: "iPhone 18 Pro", href: "#/product/iphone-18-pro" });
    // F-8 (session 28): the four new iphone catalog products re-route their
    // flyout family links from generated info pages to the product pages
    // (the familyLink exact-name rule); the non-model rows stay info
    expect(explore.find((l) => l.label === "iPhone Air")).toEqual({ label: "iPhone Air", href: "#/product/iphone-air" });
    expect(explore.find((l) => l.label === "iPhone 17")).toEqual({ label: "iPhone 17", href: "#/product/iphone-17" });
    expect(explore.find((l) => l.label === "iPhone 17e")).toEqual({ label: "iPhone 17e", href: "#/product/iphone-17e" });
    expect(explore.find((l) => l.label === "iPhone 16")).toEqual({ label: "iPhone 16", href: "#/product/iphone-16" });
    expect(explore.find((l) => l.label === "Compare iPhone")).toEqual({ label: "Compare iPhone", href: "#/info/compare-iphone" });
  });

  it("carries the reference's measured family rows for Watch", () => {
    const explore = flyoutSections(nav("watch"))[0].links;
    // F-17a: "Explore All Apple Watch" and the Nike/Hermès family rows
    // carry the reference's NBSP joins; Series 12/Ultra 4/SE 3 stay regular
    // (measured, per-surface).
    expect(explore.map((l) => l.label)).toEqual([
      "Explore All Apple\u00A0Watch",
      "Apple Watch Series 12",
      "Apple Watch Ultra 4",
      "Apple Watch SE 3",
      "Apple\u00A0Watch\u00A0Nike",
      "Apple\u00A0Watch\u00A0Hermès",
      "Compare Watch",
      "Why Apple\u00A0Watch",
    ]);
    expect(explore.find((l) => l.label === "Apple Watch Series 12")).toEqual({ label: "Apple Watch Series 12", href: "#/product/apple-watch-series-12" });
    // F-9 (session 29): the two new watch catalog products re-route their
    // flyout family links from generated info pages to the product pages
    // (the familyLink exact-name rule); the family rows stay info (the
    // reference's own family labels — no exact catalog names)
    expect(explore.find((l) => l.label === "Apple Watch Ultra 4")).toEqual({ label: "Apple Watch Ultra 4", href: "#/product/apple-watch-ultra-4" });
    expect(explore.find((l) => l.label === "Apple Watch SE 3")).toEqual({ label: "Apple Watch SE 3", href: "#/product/apple-watch-se-3" });
    expect(explore.find((l) => l.label === "Apple\u00A0Watch\u00A0Nike")).toEqual({ label: "Apple\u00A0Watch\u00A0Nike", href: "#/info/apple-watch-nike" });
    expect(explore.find((l) => l.label === "Apple\u00A0Watch\u00A0Hermès")).toEqual({ label: "Apple\u00A0Watch\u00A0Hermès", href: "#/info/apple-watch-herm-s" });
  });

  it("carries the captured More-from labels for Mac", () => {
    const more = flyoutSections(nav("mac"))[2].links;
    expect(more.map((l) => l.label)).toEqual([
      "Mac Support",
      "AppleCare",
      "macOS 27",
      "Apple Intelligence and Siri",
      "Apps by Apple",
      "Apple Creator Studio",
      "Better with iPhone",
      "iCloud+",
      "Mac for Business",
      "Education",
      "Apple at Work",
    ]);
  });

  it("carries the captured More-from labels for iPad", () => {
    const more = flyoutSections(nav("ipad"))[2].links;
    expect(more.map((l) => l.label)).toEqual([
      "iPad Support",
      "AppleCare",
      "iPadOS 27",
      "Apple Intelligence and Siri",
      "Apps by Apple",
      "Apple Creator Studio",
      "iCloud+",
      "Education",
      "Apple at Work",
    ]);
  });

  it("carries the captured More-from labels for iPhone (incl. Wallet, Pay)", () => {
    const more = flyoutSections(nav("iphone"))[2].links;
    expect(more.map((l) => l.label)).toEqual([
      "iPhone Support",
      "AppleCare",
      "iOS 27",
      "Apple Intelligence and Siri",
      "Apps by Apple",
      "iPhone Privacy",
      "Better with Mac",
      "iCloud+",
      "Wallet, Pay",
      "Apple at Work",
    ]);
  });

  it("carries the captured Watch sections (Straps, Why Apple Watch, watchOS 27)", () => {
    const [explore, shop, more] = flyoutSections(nav("watch"));
    expect(explore.links.map((l) => l.label)).toContain("Why Apple\u00A0Watch");
    expect(explore.links.map((l) => l.label)).toContain("Compare Watch");
    // F-17a: the Shop section's template rows — "Shop Apple Watch" gains
    // the reference's NBSP (STORE_CATEGORY_LABELS.watch feeds the template);
    // "Apple Watch Straps"/"Apple Watch Accessories"/"Apple Watch For Your
    // Kids" stay REGULAR (measured) — the watch shop branch ships the
    // accessories row as an explicit literal for exactly that reason.
    expect(shop.links.map((l) => l.label)).toEqual([
      "Shop Apple\u00A0Watch",
      "Apple Watch Straps",
      "Apple Watch Accessories",
      "Apple Trade In",
      "Financing",
      "Personal Setup",
    ]);
    expect(more.links.map((l) => l.label)).toEqual([
      "Apple\u00A0Watch Support",
      "AppleCare",
      "watchOS 27",
      "Apple Watch For Your Kids",
      "Apps by Apple",
      "Apple Fitness+",
      "Education",
    ]);
  });

  it("carries the captured Vision sections (Tech Specs, Book a Demo, visionOS 27)", () => {
    const [explore, shop, more] = flyoutSections(nav("vision"));
    expect(explore.links.map((l) => l.label)).toEqual(["Explore Apple\u00A0Vision\u00A0Pro", "Tech Specs"]);
    expect(shop.links.map((l) => l.label)).toEqual([
      "Shop Apple Vision Pro",
      "Apple Vision Pro Accessories",
      "Book a Demo",
      "Financing",
      "Personal Setup",
    ]);
    expect(more.links.map((l) => l.label)).toEqual([
      "Apple Vision Pro Support",
      "AppleCare",
      "visionOS 27",
      "Apple Vision Pro for Enterprise",
    ]);
  });

  it("carries the captured AirPods sections (model shops, Hearing Health)", () => {
    const [explore, shop, more] = flyoutSections(nav("airpods"));
    expect(shop.links.map((l) => l.label)).toEqual([
      "Shop AirPods 5",
      "Shop AirPods Pro 3",
      "Shop AirPods Max 2",
      "AirPods Accessories",
    ]);
    expect(shop.links[1]).toEqual({ label: "Shop AirPods Pro 3", href: "#/product/airpods-pro-3" });
    // F-11 (session 31): the two remaining airpods models join the catalog —
    // their shop rows re-route from generated info pages to the product pages
    // (the Pro 3 row's own convention)
    expect(shop.links[0]).toEqual({ label: "Shop AirPods 5", href: "#/product/airpods-5" });
    expect(shop.links[2]).toEqual({ label: "Shop AirPods Max 2", href: "#/product/airpods-max-2" });
    expect(more.links.map((l) => l.label)).toEqual(["AirPods Support", "AppleCare", "Hearing Health", "Apple Music", "Apple Fitness+"]);
    expect(explore.links.find((l) => l.label === "Compare AirPods")).toBeTruthy();
  });

  it("emits only routeHref-factory hrefs — never hand-built strings", () => {
    for (const link of NAV_LINKS) {
      for (const section of flyoutSections(link)) {
        for (const item of section.links) {
          expect(item.href, `${link.id} / ${section.heading} / ${item.label}`).toMatch(ROUTE_RE);
        }
      }
    }
  });

  it("resolves every informational link against the INFO_TITLES map (no dead slugs)", () => {
    for (const link of NAV_LINKS) {
      for (const section of flyoutSections(link)) {
        for (const item of section.links) {
          if (item.href.startsWith("#/info/")) {
            const slug = item.href.slice("#/info/".length);
            expect(INFO_TITLES.has(slug), `${item.label} -> ${slug}`).toBe(true);
          }
        }
      }
    }
  });

  it("carries the reference's measured family rows for AirPods", () => {
    const explore = flyoutSections(nav("airpods"))[0].links;
    expect(explore.map((l) => l.label)).toEqual(["Explore All AirPods", "AirPods 5", "AirPods Pro 3", "AirPods Max 2", "Compare AirPods"]);
    expect(explore.find((l) => l.label === "AirPods Pro 3")).toEqual({ label: "AirPods Pro 3", href: "#/product/airpods-pro-3" });
  });

  it("routes the family rows that match catalog products to product pages and the rest to info routes", () => {
    const expectProductRoute = (category: string, label: string, id: string) => {
      const found = flyoutSections(nav(category))[0].links.find((l) => l.label === label);
      expect(found, `${category} / ${label}`).toEqual({ label, href: `#/product/${id}` });
    };
    expectProductRoute("mac", "MacBook\u00A0Pro", "macbook-pro-m6");
    expectProductRoute("ipad", "iPad", "ipad");
    expectProductRoute("iphone", "iPhone Duo", "iphone-duo");
    expectProductRoute("watch", "Apple Watch Series 12", "apple-watch-series-12");
    expectProductRoute("airpods", "AirPods Pro 3", "airpods-pro-3");
    // F-6 (session 26): the five new mac catalog products re-route their
    // flyout family labels from generated info pages to the product routes
    // (the familyLink exact-name rule).
    expectProductRoute("mac", "MacBook Neo", "macbook-neo");
    expectProductRoute("mac", "MacBook\u00A0Air", "macbook-air");
    expectProductRoute("mac", "iMac", "imac");
    expectProductRoute("mac", "Mac\u00A0mini", "mac-mini");
    expectProductRoute("mac", "Mac\u00A0Studio", "mac-studio");
    // family labels without a clone catalog counterpart route to info pages
    expect(flyoutSections(nav("mac"))[0].links.find((l) => l.label === "Displays")?.href).toBe("#/info/displays");
    // F-10 (session 30): HomePod IS a clone catalog product now — its family
    // row re-routes to the product page (the familyLink exact-name rule)
    expect(flyoutSections(nav("home"))[0].links.find((l) => l.label === "HomePod")?.href).toBe("#/product/homepod");
    // F-11 (session 31): the airpods family rows re-route the same way —
    // AirPods 5 + AirPods Max 2 join the catalog; AirPods Pro 3 already did
    expect(flyoutSections(nav("airpods"))[0].links.find((l) => l.label === "AirPods 5")?.href).toBe("#/product/airpods-5");
    expect(flyoutSections(nav("airpods"))[0].links.find((l) => l.label === "AirPods Pro 3")?.href).toBe("#/product/airpods-pro-3");
    expect(flyoutSections(nav("airpods"))[0].links.find((l) => l.label === "AirPods Max 2")?.href).toBe("#/product/airpods-max-2");
  });

  it("routes Shop-section rows through the store (Shop X, X Accessories) and the goto family", () => {
    const shop = flyoutSections(nav("iphone"))[1].links;
    expect(shop).toEqual([
      { label: "Shop iPhone", href: "#/store/iphone" },
      // session-12 D16: X Accessories opens the per-category accessories grid
      { label: "iPhone Accessories", href: "#/store/iphone/accessories" },
      // session-15 D18: the goto marketing pages replace the info placeholders
      { label: "Apple Trade In", href: "#/trade-in" },
      { label: "Financing", href: "#/financing" },
      { label: "Personal Setup", href: "#/personal-setup" },
    ]);
  });
});

describe("INFO_TITLES derivation", () => {
  it("seeds info routes only from links that actually route to #/info/ (no orphans)", () => {
    // The nine store-routed footer labels must not seed orphan /info/* routes.
    // iPhone and Watch are the two deliberate overlaps: the goto seam's
    // measured models carry the reference's own device labels (Shopping Help's
    // "iPhone" help category, Trade In's "Watch" device chip), which route to
    // their own info pages (D11) — a different source than the footer's
    // store-routed labels (session-15 D18).
    for (const label of ["Store", "Mac", "iPad", "Vision", "AirPods", "Home", "Accessories"]) {
      expect(INFO_TITLES.has(label.toLowerCase()), `orphan: /info/${label.toLowerCase()}`).toBe(false);
    }
    expect(INFO_TITLES.get("iphone")).toBe("iPhone");
    expect(INFO_TITLES.get("watch")).toBe("Watch");
    // Real info destinations stay.
    expect(INFO_TITLES.get("find-a-store")).toBe("Find a Store");
    expect(INFO_TITLES.get("shop-gifts")).toBe("Shop Gifts");
    expect(INFO_TITLES.get("wallet-pay")).toBe("Wallet, Pay");
    expect(INFO_TITLES.get("apple-vision-pro-for-enterprise")).toBe("Apple Vision Pro for Enterprise");
    expect(INFO_TITLES.get("singapore")).toBe("Singapore");
  });

  it("keeps every footer/legal info label reachable as a title", () => {
    expect(INFO_TITLES.get("privacy-policy")).toBe("Privacy Policy");
    expect(INFO_TITLES.get("site-map")).toBe("Site Map");
    // F-17a: the support flyout's label carries the reference's NBSP —
    // the slug is NBSP-stable (slugify maps \u00A0 to "-"), the seeded
    // title carries the label's own bytes.
    expect(INFO_TITLES.get("apple-account-and-password")).toBe("Apple\u00A0Account and Password");
  });

  it("seeds the footer's F-17b info titles with the reference's own NBSP bytes", () => {
    // F-17b (s37, live capture 2026-12-01): the reference's footer NBSP-joins
    // the info-routed labels — slug-stable, title byte-measured.
    expect(INFO_TITLES.get("apple-pay")).toBe("Apple\u00A0Pay");
    expect(INFO_TITLES.get("manage-your-apple-account")).toBe("Manage Your Apple\u00A0Account");
    expect(INFO_TITLES.get("app-store")).toBe("App\u00A0Store");
  });

  it("carries the footer's measured NBSP service labels (F-17b, per-surface bytes)", () => {
    // The service-routed Entertainment labels carry explicit hrefs — they
    // never seed INFO_TITLES, so the bytes are pinned here, off the footer
    // model itself. "Apple Podcasts" stays REGULAR (measured — the
    // reference's own per-surface inconsistency, the inverse of the
    // entertainment flyout's).
    const entertainment = FOOTER_GROUPS.flat().find((s) => s.title === "Entertainment");
    expect(entertainment?.links.map((l) => l.label)).toEqual([
      "Apple\u00A0TV",
      "Apple\u00A0Music",
      "Apple\u00A0Arcade",
      "Apple\u00A0Fitness+",
      "Apple Podcasts",
      "Apple\u00A0Books",
      "App\u00A0Store",
    ]);
    const appleStore = FOOTER_GROUPS.flat().find((s) => s.title === "Apple Store");
    expect(appleStore?.links.map((l) => l.label)).toContain("Apple\u00A0Trade\u00A0In");
    // the flyouts' own "Apple Trade In" shop-section labels stay REGULAR
    // (measured) — only the footer's and the search overlay's carry NBSPs.
    expect(flyoutSections(nav("watch"))[1].links.map((l) => l.label)).toContain("Apple Trade In");
  });
});

describe("store chip row (the reference's measured model)", () => {
  it("carries the measured order, full-form labels and the AirTag chip", () => {
    expect(STORE_CHIPS.map((c) => c.label)).toEqual([
      "All", // the clone's superset affordance — the reference row has none
      "Mac",
      "iPhone",
      "iPad",
      "Apple Watch",
      // F-17d: the chip row's own "Apple Vision Pro" carries one NBSP
      // (measured) — a different form than the vision flyout's Explore row
      // (two NBSPs) and the store flyout's category row (regular).
      "Apple Vision\u00A0Pro",
      "Home",
      "AirPods",
      "AirTag",
      "Accessories",
    ]);
    expect(STORE_CHIPS.find((c) => c.label === "AirTag")?.href).toBe("#/info/airtag");
    expect(STORE_CHIPS.find((c) => c.label === "Apple Watch")?.href).toBe("#/store/watch");
  });

  it("routes category chips to their store pages with the filter category attached", () => {
    for (const chip of STORE_CHIPS) {
      if (chip.category) {
        expect(chip.href, chip.label).toBe(`#/store/${chip.category}`);
      }
    }
    expect(STORE_CHIPS.find((c) => c.label === "All")?.href).toBe("#/store");
    expect(STORE_CHIPS.find((c) => c.label === "All")?.category).toBeUndefined();
  });
});

describe("NAV_LINKS (the nav-main destinations, session-13 D17)", () => {
  it("routes the six device categories to their marketing pages and airpods to its marketing family", () => {
    expect(NAV_LINKS.map((l) => l.id)).toEqual([
      "store", "mac", "ipad", "iphone", "watch", "vision", "airpods", "home", "entertainment", "accessories", "support",
    ]);
    expect(nav("mac").href).toBe("#/mac");
    expect(nav("ipad").href).toBe("#/ipad");
    expect(nav("iphone").href).toBe("#/iphone");
    expect(nav("watch").href).toBe("#/watch");
    expect(nav("vision").href).toBe("#/vision");
    expect(nav("home").href).toBe("#/home");
    // airpods keeps its session-11 D14 destination (the marketing family at
    // #/store/airpods) — no separate marketing route exists for it.
    expect(nav("airpods").href).toBe("#/store/airpods");
    // the reference's nav order and short-form labels (the nav bar and the
    // mobile menu both show "Watch"/"Vision", not the full store forms)
    expect(nav("watch").label).toBe("Watch");
    expect(nav("vision").label).toBe("Vision");
  });
});

describe("router round-trip (the S10-1 dead-route guard, seam-wide)", () => {
  // Session-13 S13-2: this seam was the one content surface whose hrefs were
  // checked by SHAPE (ROUTE_RE) + INFO_TITLES membership but never actually
  // round-tripped through parseHash — a future >130-char flyout label would
  // pass both checks, 404 in the router, and still be emitted into the
  // sitemap (the S10-1 bug class). This guard closes that hole for every
  // href this module renders AND every info slug the sitemap enumerates.
  it("every flyout, nav and chip href resolves through parseHash", () => {
    const hrefs: string[] = [];
    for (const link of NAV_LINKS) hrefs.push(link.href);
    for (const chip of STORE_CHIPS) hrefs.push(chip.href);
    for (const id of NAV_LINKS.map((l) => l.id)) {
      for (const section of flyoutSections(nav(id))) {
        for (const link of section.links) hrefs.push(link.href);
      }
    }
    for (const href of new Set(hrefs)) {
      const route = parseHash(href);
      expect(route.name, `dead href: ${href}`).not.toBe("not-found");
    }
  });

  it("every footer group and legal href resolves through parseHash (session-18 I-5)", () => {
    // The I-5 gap: the footer carries the inline service re-routes (the
    // entertainment group's chips route to #/apple-tv etc.) but was never
    // round-tripped — its hrefs had no positive pin anywhere. Same guard
    // shape as the flyout/nav walk above it.
    const hrefs: string[] = [];
    for (const group of FOOTER_GROUPS) {
      for (const section of group) hrefs.push(...section.links.map((l) => l.href));
    }
    for (const link of LEGAL_LINKS) hrefs.push(link.href);
    expect(hrefs.length).toBeGreaterThan(20);
    for (const href of new Set(hrefs)) {
      const route = parseHash(href);
      expect(route.name, `dead footer href: ${href}`).not.toBe("not-found");
    }
  });

  it("every INFO_TITLES slug resolves through parseHash (the sitemap's info routes)", () => {
    expect(INFO_TITLES.size).toBeGreaterThan(500);
    for (const slug of INFO_TITLES.keys()) {
      const route = parseHash(routeHref.info(slug));
      if (route.name !== "info") {
        expect(route.name, `dead info slug: ${slug}`).toBe("info");
        continue;
      }
      expect(route.slug, `slug mangled: ${slug}`).toBe(slug);
    }
  });
});

describe("SEARCH_QUICK_LINKS (the search overlay's measured Quick Links, F-16d)", () => {
  it("carries the reference's five measured labels in the measured order", () => {
    // F-16d (s36, live capture 2026-12-01): the reference's search overlay
    // (empty query) carries the measured five-label set — Shop Gifts / Find a
    // Store / AirPods / Apple Intelligence / Apple Trade In. The clone's
    // initial-build set (Shop iPhone / Shop Mac / Shop AirPods /
    // Entertainment / Support) was never measured; this pin replaces it.
    // F-17c (s37): the "Apple Trade In" label carries the reference's ONE
    // NBSP (between Trade/In — a different form than the footer's two).
    expect(SEARCH_QUICK_LINKS.map((l) => l.label)).toEqual([
      "Shop Gifts",
      "Find a Store",
      "AirPods",
      "Apple Intelligence",
      "Apple Trade\u00A0In",
    ]);
  });

  it("routes the labels per the standing D-rules", () => {
    // Shop Gifts -> the store index (the reference's /sg/shop/goto/store);
    // Find a Store -> a generated info page (no clone equivalent — the F-14
    // STORE_TOP_BAND precedent); AirPods -> the airpods marketing family
    // (session-11 D14: the reference's /sg/airpods/); Apple Intelligence ->
    // a generated info page (no clone equivalent); Apple Trade In -> the
    // working goto page (the reference's /sg/shop/goto/trade_in).
    expect(SEARCH_QUICK_LINKS.map((l) => l.href)).toEqual([
      "#/store",
      "#/info/find-a-store",
      "#/store/airpods",
      "#/info/apple-intelligence",
      "#/trade-in",
    ]);
    for (const link of SEARCH_QUICK_LINKS) {
      expect(parseHash(link.href).name, `dead search quick link: ${link.href}`).not.toBe("not-found");
    }
  });
});
