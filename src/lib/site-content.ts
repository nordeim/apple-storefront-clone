import { CATEGORIES, type CategoryId } from "./catalog";
import { routeHref, MARKETING_ROUTE_CATEGORIES, type MarketingCategoryId } from "./router";
import { ENTERTAINMENT_INFO_LABELS } from "./entertainment-page";
import { SERVICE_INFO_LABELS } from "./service-pages";
import { ACCESSORIES_INFO_LABELS } from "./accessories-page";
import { ACCESSORIES_CATEGORY_INFO_LABELS } from "./accessories-category-pages";
import { AIRPODS_INFO_LABELS } from "./airpods-page";
import { CATEGORY_RAIL_INFO_LABELS } from "./category-rails";
import { GOTO_INFO_LABELS } from "./goto-pages";
import { MARKETING_INFO_LABELS } from "./marketing-pages";
import { RAIL_INFO_LABELS, railCardHref } from "./store-rails";
import { slugify } from "./slug";

export { slugify } from "./slug";

export interface NavLinkSpec {
  id: string;
  label: string;
  href: string;
  /** Present for items that open a flyout on desktop. */
  category?: CategoryId;
}

export interface FlyoutLink {
  label: string;
  href: string;
}

export interface FlyoutSection {
  heading: string;
  links: FlyoutLink[];
}

/**
 * A reference product-family label routes to the clone's catalog product when
 * one carries the exact name; every other family label routes to an
 * informational page (deviation D6, revised session 4: the flyout models the
 * reference's family rows — catalog-only products stay reachable via the store).
 */
const familyLink = (label: string): FlyoutLink => ({ label, href: railCardHref(label) });

/** The reference's measured Explore product-family rows per category
 * (session-4 live capture, docs/REMEDIATION_PLAN.md). F-17a (s37, live
 * capture 2026-12-01): the product-name rows carry the reference's own
 * NBSP no-wrap joins (byte-measured per surface — the iPhone and AirPods
 * family rows measured regular and keep regular spaces). The NBSP forms
 * that name catalog products resolve through PRODUCT_ALIASES via
 * railCardHref (the alias-aware one-routing-rule). */
const EXPLORE_FAMILY: Readonly<Partial<Record<CategoryId, readonly string[]>>> = {
  mac: ["MacBook Neo", "MacBook\u00A0Air", "MacBook\u00A0Pro", "iMac", "Mac\u00A0mini", "Mac\u00A0Studio", "Displays"],
  ipad: ["iPad\u00A0Pro", "iPad\u00A0Air", "iPad", "iPad\u00A0mini", "Apple\u00A0Pencil", "Keyboards"],
  iphone: ["iPhone Duo", "iPhone 18 Pro", "iPhone Air", "iPhone 17", "iPhone 17e", "iPhone 16"],
  watch: ["Apple Watch Series 12", "Apple Watch Ultra 4", "Apple Watch SE 3", "Apple\u00A0Watch\u00A0Nike", "Apple\u00A0Watch\u00A0Hermès"],
  airpods: ["AirPods 5", "AirPods Pro 3", "AirPods Max 2"],
};

export interface StoreChip {
  label: string;
  href: string;
  /** The category page this chip marks active; undefined for the All view. */
  category?: CategoryId;
}

/** The reference's measured store chip row — order and full-form labels
 * (session-4 capture, /sg/store at 1440×900). The leading All chip is the
 * clone's superset affordance (the reference row carries none); the AirTag
 * chip routes to its informational page (the clone's AirTag products live in
 * the accessories store). */
export const STORE_CHIPS: readonly StoreChip[] = [
  { label: "All", href: routeHref.store() },
  { label: "Mac", href: routeHref.store("mac"), category: "mac" },
  { label: "iPhone", href: routeHref.store("iphone"), category: "iphone" },
  { label: "iPad", href: routeHref.store("ipad"), category: "ipad" },
  { label: "Apple Watch", href: routeHref.store("watch"), category: "watch" },
  // F-17d (s37): the vision chip carries the reference's own NBSP join
  // (measured — a different form than the vision flyout's Explore row).
  { label: "Apple Vision\u00A0Pro", href: routeHref.store("vision"), category: "vision" },
  { label: "Home", href: routeHref.store("home"), category: "home" },
  { label: "AirPods", href: routeHref.store("airpods"), category: "airpods" },
  { label: "AirTag", href: routeHref.info("airtag") },
  { label: "Accessories", href: routeHref.store("accessories"), category: "accessories" },
];

/**
 * Informational flyout labels routed to generated info pages — captured from
 * the live reference (2026-11-27 full-sweep, docs/REMEDIATION_PLAN.md session 3).
 * Resolved against the INFO_TITLES derivation, so the sitemap and the flyout
 * content stay derived from one source and can never drift apart.
 */
const infoLink = (label: string): FlyoutLink => ({ label, href: routeHref.info(slugify(label)) });

/** The reference's full-label forms for the store flyout's category rows — and
 * for the store page's category h1 ("Shop Apple Watch", measured live).
 * F-17a (s37): the watch label carries the reference's own NBSP join — it
 * feeds the store flyout's category row, the watch flyout's "Explore All/Shop
 * Apple Watch" template links, the accessories flyout's row, the store page
 * h1 and the marketing watch page's closing superset band ("Shop Apple
 * Watch." — the s38 audit's M1, the fifth consumer, pinned byte-exactly in
 * marketing.spec.ts), all measured NBSP-joined; the chip row is a separate
 * literal (measured regular) and the support flyout uses the short "Watch". */
export const STORE_CATEGORY_LABELS: Readonly<Record<CategoryId, string>> = {
  mac: "Mac",
  ipad: "iPad",
  iphone: "iPhone",
  watch: "Apple\u00A0Watch",
  vision: "Apple Vision Pro",
  airpods: "AirPods",
  home: "Home",
  accessories: "Accessories",
};

export const NAV_LINKS: readonly NavLinkSpec[] = [
  { id: "store", label: "Store", href: routeHref.store() },
  // The six device categories' nav-main destinations are the marketing pages
  // (session-13 D17 — the reference routes Mac/iPad/iPhone/Watch/Vision/Home to
  // /sg/{x}/). AirPods rides in the same nav position but routes to its own
  // marketing family at #/store/airpods (session-11 D14 — the reference's
  // /sg/airpods/); the store pages stay reachable via the flyouts' "Shop X"
  // links, the marketing chapternav chips and the store chip row. Labels stay
  // the CATEGORIES short forms ("Watch", "Vision") — the reference's nav bar
  // and mobile menu both use them.
  ...MARKETING_ROUTE_CATEGORIES.map((id) => ({
    id,
    label: CATEGORIES.find((c) => c.id === id)?.label ?? id,
    href: routeHref.marketing(id),
    category: id as CategoryId,
  })).flatMap((link) =>
    link.id === "vision"
      ? [link, { id: "airpods", label: "AirPods", href: routeHref.store("airpods"), category: "airpods" as const }]
      : [link],
  ),
  { id: "entertainment", label: "Entertainment", href: routeHref.entertainment },
  { id: "accessories", label: "Accessories", href: routeHref.store("accessories"), category: "accessories" as const },
  { id: "support", label: "Support", href: routeHref.support },
];

/** The search overlay's Quick Links, measured live (F-16d, s36 capture
 * 2026-12-01): the empty-query panel carries the reference's five-label set.
 * Routing per the standing D-rules: Shop Gifts -> the store index (the
 * reference's /sg/shop/goto/store); Find a Store -> a generated info page
 * (no clone equivalent — the F-14 STORE_TOP_BAND precedent); AirPods -> the
 * airpods marketing family (session-11 D14: the reference's /sg/airpods/);
 * Apple Intelligence -> a generated info page (no clone equivalent); Apple
 * Trade In -> the working goto page (the reference's /sg/shop/goto/trade_in).
 * The initial build's set (Shop iPhone / Shop Mac / Shop AirPods /
 * Entertainment / Support) was never measured — this seam replaces it. */
export interface SearchQuickLink {
  label: string;
  href: string;
}

export const SEARCH_QUICK_LINKS: readonly SearchQuickLink[] = [
  { label: "Shop Gifts", href: routeHref.store() },
  { label: "Find a Store", href: routeHref.info(slugify("Find a Store")) },
  { label: "AirPods", href: routeHref.store("airpods") },
  { label: "Apple Intelligence", href: routeHref.info(slugify("Apple Intelligence")) },
  // F-17c (s37): the reference's own NBSP — between Trade and In only
  // (the footer's label joins all three words — measured per surface).
  { label: "Apple Trade\u00A0In", href: routeHref.goto("trade-in") },
];


/**
 * The flyout content model, measured off the live reference's eleven flyouts
 * (docs/REMEDIATION_PLAN.md, session-3 full-sweep evidence): device categories
 * carry "Explore X" / "Shop X" / "More from X" with the reference's own label
 * lists; Store carries "Shop" / "Quick Links" / "Shop Special Stores"; Support
 * carries "Explore Support" / "Get Help" / "Helpful Topics"; Home is a single
 * "Quick Links" row; Entertainment is "Explore Entertainment" + "Support";
 * Accessories is "Shop Accessories" + "Explore Accessories". Product rows come
 * from the live catalog (deviation D6); every other row uses the reference's
 * own labels routed to this clone's honest destinations.
 */
export function flyoutSections(link: NavLinkSpec): FlyoutSection[] {
  switch (link.id) {
    case "store":
      return [
        {
          heading: "Shop",
          links: [
            infoLink("Shop Gifts"),
            ...CATEGORIES.map((c) => ({ label: STORE_CATEGORY_LABELS[c.id], href: routeHref.store(c.id) })),
          ],
        },
        {
          heading: "Quick Links",
          links: [
            infoLink("Find a Store"),
            { label: "Order Status", href: routeHref.support },
            // the reference's goto destinations (session-15 D18)
            { label: "Apple Trade In", href: routeHref.goto("trade-in") },
            { label: "Financing", href: routeHref.goto("financing") },
            { label: "Personal Setup", href: routeHref.goto("personal-setup") },
          ],
        },
        {
          heading: "Shop Special Stores",
          links: [
            { label: "Certified Refurbished", href: routeHref.goto("refurbished") },
            infoLink("Education"),
            infoLink("Business"),
          ],
        },
      ];
    case "support":
      return [
        {
          heading: "Explore Support",
          links: [
            { label: "iPhone", href: routeHref.store("iphone") },
            { label: "Mac", href: routeHref.store("mac") },
            { label: "iPad", href: routeHref.store("ipad") },
            { label: "Watch", href: routeHref.store("watch") },
            { label: "Apple Vision Pro", href: routeHref.store("vision") },
            { label: "AirPods", href: routeHref.store("airpods") },
            infoLink("Music"),
            infoLink("TV"),
            infoLink("Explore Support"),
          ],
        },
        {
          heading: "Get Help",
          links: ["Community", "Check Coverage", "Genius Bar", "Repair"].map(infoLink),
        },
        {
          heading: "Helpful Topics",
          // F-17a (s37): the reference's own NBSP join (slug-stable —
          // slugify maps \u00A0 to "-", so the info route keeps its slug)
          links: ["Get AppleCare", "Apple\u00A0Account and Password", "Billing & Subscriptions", "Accessibility"].map(infoLink),
        },
      ];
    case "home":
      // session-4 capture: the reference restructured Home to the full
      // category model (Explore Home / Shop Home / More from Home).
      return [
        {
          heading: "Explore Home",
          links: [
            { label: "Explore Home", href: routeHref.store("home") },
            ...["Apple HomeView", "Apple\u00A0TV\u00A04K", "HomePod", "HomePod mini 2"].map(familyLink),
          ],
        },
        {
          heading: "Shop Home",
          links: [
            { label: "Shop Home", href: routeHref.store("home") },
            // the reference's Shop Home Accessories link opens the Home
            // accessories grid (session-12 D16)
            { label: "Shop Home Accessories", href: routeHref.storeAccessories("home") },
            { label: "Personal Setup", href: routeHref.goto("personal-setup") },
          ],
        },
        {
          heading: "More from Home",
          links: [
            ...["Home Support", "AppleCare for Apple TV", "AppleCare for HomePod", "Apple\u00A0TV app"].map(infoLink),
            // session-17 D21: Apple TV is a per-service page now (the
            // reference's own /sg/apple-tv/ destination)
            { label: "Apple TV", href: routeHref.service("apple-tv") },
            ...["Home app", "Apple Music", "AirPlay"].map((l) => (l === "Apple Music" ? { label: l, href: routeHref.service("apple-music") } : infoLink(l))),
          ],
        },
      ];
    case "entertainment":
      return [
        {
          heading: "Explore Entertainment",
          links: [
            { label: "Explore Entertainment", href: routeHref.entertainment },
            // session-17 D21: Apple TV + Apple Books are per-service pages now;
            // session-18 D22: Apple Arcade + Apple Podcasts join them.
            // F-17a (s37): the reference NBSP-joins five of the seven service
            // labels — "Apple TV" and "Apple Fitness+" measured REGULAR
            // (the reference's own per-surface inconsistency).
            { label: "Apple TV", href: routeHref.service("apple-tv") },
            { label: "Apple\u00A0Music", href: routeHref.service("apple-music") },
            { label: "Apple\u00A0Arcade", href: routeHref.service("apple-arcade") },
            { label: "Apple Fitness+", href: routeHref.service("apple-fitness") },
            { label: "Apple\u00A0Podcasts", href: routeHref.service("apple-podcasts") },
            { label: "Apple\u00A0Books", href: routeHref.service("apple-books") },
            infoLink("App\u00A0Store"),
          ],
        },
        {
          heading: "Support",
          links: ["Apple\u00A0TV Support", "Apple\u00A0Music\u00A0Support"].map(infoLink),
        },
      ];
    case "accessories":
      return [
        {
          heading: "Shop Accessories",
          links: [
            { label: "Shop All Accessories", href: routeHref.store("accessories") },
            // the reference's per-category links open the per-category
            // accessories grids (session-12 D16 — the goto/{x}/accessories
            // destinations, modeled this cycle)
            { label: "Mac", href: routeHref.storeAccessories("mac") },
            { label: "iPad", href: routeHref.storeAccessories("ipad") },
            { label: "iPhone", href: routeHref.storeAccessories("iphone") },
            { label: "Apple\u00A0Watch", href: routeHref.storeAccessories("watch") },
            { label: "Apple Vision Pro", href: routeHref.storeAccessories("vision") },
            { label: "AirPods", href: routeHref.storeAccessories("airpods") },
            { label: "Home", href: routeHref.storeAccessories("home") },
          ],
        },
        {
          heading: "Explore Accessories",
          links: ["Made by Apple", "Beats", "AirTag"].map(infoLink),
        },
      ];
  }
  if (!link.category) return [];
  const c = link.category;
  // Unreachable in practice (the id-switch above already returned the
  // accessories flyout) but it keeps the device-category correlation honest
  // for the type checker — every category below this line is a DeviceCategoryId.
  if (c === "accessories") return [];
  const label = STORE_CATEGORY_LABELS[c];

  const exploreExtras: FlyoutLink[] =
    c === "mac"
      ? [infoLink("Compare Mac"), infoLink("Switch from PC to Mac")]
      : c === "iphone"
        ? [infoLink("Compare iPhone"), infoLink("Switch from Android")]
        : c === "watch"
          ? [infoLink("Compare Watch"), infoLink("Why Apple\u00A0Watch")]
          : c === "airpods"
            ? [infoLink("Compare AirPods")]
            : c === "ipad"
              ? [infoLink("Compare\u00A0iPad")]
              : [infoLink("Tech Specs")]; // vision — the reference's 2-row Explore
  const explore: FlyoutLink[] =
    c === "vision"
      ? [{ label: "Explore Apple\u00A0Vision\u00A0Pro", href: routeHref.store(c) }, ...exploreExtras]
      : [{ label: `Explore All ${label}`, href: routeHref.store(c) }, ...(EXPLORE_FAMILY[c] ?? []).map(familyLink), ...exploreExtras];

  const shop: FlyoutLink[] =
    c === "watch"
      ? [
          { label: `Shop ${label}`, href: routeHref.store(c) },
          infoLink("Apple Watch Straps"),
          // F-17a: the template `${label} Accessories` would render the
          // NBSP-joined "Apple\u00A0Watch Accessories", but the reference
          // ships this row REGULAR (measured) — an explicit literal.
          { label: "Apple Watch Accessories", href: routeHref.storeAccessories(c) },
          { label: "Apple Trade In", href: routeHref.goto("trade-in") },
          { label: "Financing", href: routeHref.goto("financing") },
          { label: "Personal Setup", href: routeHref.goto("personal-setup") },
        ]
      : c === "vision"
        ? [
            { label: `Shop ${label}`, href: routeHref.store(c) },
            { label: `${label} Accessories`, href: routeHref.storeAccessories(c) },
            infoLink("Book a Demo"),
            { label: "Financing", href: routeHref.goto("financing") },
            { label: "Personal Setup", href: routeHref.goto("personal-setup") },
          ]
        : c === "airpods"
          ? [
              // F-11 (session 31): the two remaining airpods models join the
              // catalog — their shop rows re-route to the product pages (the
              // Pro 3 row's own convention)
              { label: "Shop AirPods 5", href: routeHref.product("airpods-5") },
              { label: "Shop AirPods Pro 3", href: routeHref.product("airpods-pro-3") },
              { label: "Shop AirPods Max 2", href: routeHref.product("airpods-max-2") },
              { label: "AirPods Accessories", href: routeHref.storeAccessories("airpods") },
            ]
          : [
              { label: `Shop ${label}`, href: routeHref.store(c) },
              { label: `${label} Accessories`, href: routeHref.storeAccessories(c) },
              { label: "Apple Trade In", href: routeHref.goto("trade-in") },
              { label: "Financing", href: routeHref.goto("financing") },
              { label: "Personal Setup", href: routeHref.goto("personal-setup") },
            ];

  const more: FlyoutLink[] =
    c === "mac"
      ? [
          "Mac Support",
          "AppleCare",
          "macOS 27",
          "Apple Intelligence and Siri",
          "Apps by Apple",
          "Apple Creator Studio",
          "Better with iPhone",
          // session-21 D25: iCloud+ is a per-service page now
          "iCloud+",
          "Mac for Business",
          "Education",
          "Apple at Work",
        ].map((l) => (l === "iCloud+" ? { label: l, href: routeHref.service("icloud") } : infoLink(l)))
      : c === "ipad"
        ? [
            "iPad Support",
            "AppleCare",
            "iPadOS 27",
            "Apple Intelligence and Siri",
            "Apps by Apple",
            "Apple Creator Studio",
            // session-21 D25: iCloud+ is a per-service page now
            "iCloud+",
            "Education",
            "Apple at Work",
          ].map((l) => (l === "iCloud+" ? { label: l, href: routeHref.service("icloud") } : infoLink(l)))
        : c === "iphone"
          ? [
              "iPhone Support",
              "AppleCare",
              "iOS 27",
              "Apple Intelligence and Siri",
              "Apps by Apple",
              "iPhone Privacy",
              "Better with Mac",
              // session-21 D25: iCloud+ is a per-service page now
              "iCloud+",
              "Wallet, Pay",
              "Apple at Work",
            ].map((l) => (l === "iCloud+" ? { label: l, href: routeHref.service("icloud") } : infoLink(l)))
          : c === "watch"
            ? [
                "Apple\u00A0Watch Support",
                "AppleCare",
                "watchOS 27",
                "Apple Watch For Your Kids",
                "Apps by Apple",
                "Apple Fitness+",
                "Education",
              ].map((l) => (l === "Apple Fitness+" ? { label: l, href: routeHref.service("apple-fitness") } : infoLink(l)))
            : c === "vision"
              ? ["Apple Vision Pro Support", "AppleCare", "visionOS 27", "Apple Vision Pro for Enterprise"].map(infoLink)
              : ["AirPods Support", "AppleCare", "Hearing Health", "Apple Music", "Apple Fitness+"].map((l) => (l === "Apple Fitness+" ? { label: l, href: routeHref.service("apple-fitness") } : l === "Apple Music" ? { label: l, href: routeHref.service("apple-music") } : infoLink(l)));
  // F-17a (s37): the reference NBSP-joins the iphone Explore heading (the
  // only variant-byte heading — measured); the other headings stay regular.
  const exploreHeading = link.id === "iphone" ? `Explore\u00A0${link.label}` : `Explore ${link.label}`;
  return [
    { heading: exploreHeading, links: explore },
    { heading: `Shop ${link.label}`, links: shop },
    { heading: `More from ${link.label}`, links: more },
  ];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

const info = (label: string): FooterLink => ({ label, href: routeHref.info(slugify(label)) });
const store = (label: string, category: CategoryId): FooterLink => ({ label, href: routeHref.store(category) });
const marketing = (label: string, category: MarketingCategoryId): FooterLink => ({
  label,
  href: routeHref.marketing(category),
});

export const FOOTER_GROUPS: readonly (readonly FooterSection[])[] = [
  [
    {
      title: "Shop and Learn",
      links: [
        { label: "Store", href: routeHref.store() },
        store("Mac", "mac"),
        store("iPad", "ipad"),
        store("iPhone", "iphone"),
        store("Watch", "watch"),
        store("Vision", "vision"),
        store("AirPods", "airpods"),
        // the reference's footer Home routes to the marketing page (/sg/home/)
        // — swept with the D17 re-route (S14-10)
        marketing("Home", "home"),
        info("AirTag"),
        store("Accessories", "accessories"),
      ],
    },
  ],
  [
    { title: "Apple Wallet", links: [info("Wallet"), info("Apple\u00A0Pay")] },
    // F-17b (s37): the reference's footer NBSP-joins the Account and
    // Entertainment labels (slug-stable — slugify maps \u00A0 to "-");
    // "Apple Podcasts" measured REGULAR (the inverse of the entertainment
    // flyout's own label — the reference's per-surface inconsistency).
    { title: "Account", links: [info("Manage Your Apple\u00A0Account"), info("Apple Store Account"), info("iCloud.com")] },
    {
      title: "Entertainment",
      // session-17 D21: Apple TV + Apple Books are per-service pages now;
      // session-18 D22: Apple Arcade + Apple Podcasts join them
      links: [
        { label: "Apple\u00A0TV", href: routeHref.service("apple-tv") },
        { label: "Apple\u00A0Music", href: routeHref.service("apple-music") },
        { label: "Apple\u00A0Arcade", href: routeHref.service("apple-arcade") },
        { label: "Apple\u00A0Fitness+", href: routeHref.service("apple-fitness") },
        { label: "Apple Podcasts", href: routeHref.service("apple-podcasts") },
        { label: "Apple\u00A0Books", href: routeHref.service("apple-books") },
        info("App\u00A0Store"),
      ],
    },
  ],
  [
    {
      title: "Apple Store",
      links: [
        info("Find a Store"),
        info("Genius Bar"),
        info("Today at Apple"),
        info("Group Reservations"),
        info("Apple Camp"),
        info("Apple Store App"),
        // the reference's goto destinations (session-15 D18). F-17b: the
        // footer's own label joins all three words (both NBSPs — a different
        // form than the flyouts' regular label and the search overlay's one).
        { label: "Certified Refurbished", href: routeHref.goto("refurbished") },
        { label: "Apple\u00A0Trade\u00A0In", href: routeHref.goto("trade-in") },
        { label: "Financing", href: routeHref.goto("financing") },
        { label: "Order Status", href: routeHref.support },
        { label: "Shopping Help", href: routeHref.goto("shopping-help") },
      ],
    },
  ],
  [
    { title: "For Business", links: ["Apple and Business", "Shop for Business"].map(info) },
    { title: "For Education", links: ["Apple and Education", "Shop for College"].map(info) },
    { title: "For Healthcare", links: [info("Apple and Healthcare")] },
    { title: "For Government", links: [info("Apple and Government")] },
  ],
  [
    {
      title: "Apple Values",
      links: ["Accessibility", "Education", "Environment", "Privacy", "Supply Chain Innovation"].map(info),
    },
    {
      title: "About Apple",
      links: ["Newsroom", "Apple Leadership", "Career Opportunities", "Investors", "Ethics and Compliance", "Events", "Contact Apple"].map(info),
    },
  ],
];

export const LEGAL_LINKS: readonly FooterLink[] = ["Privacy Policy", "Terms of Use", "Sales and Refunds", "Legal", "Site Map"].map(info);

/** slug -> display title for every footer/legal/flyout info destination.
 * Derived only from links that actually route to #/info/ — store-routed
 * footer labels never seed orphan routes. */
const isInfoRouted = (l: { href: string }): boolean => l.href.startsWith(routeHref.info(""));

const FLYOUT_MODEL_INFO_LINKS: readonly FlyoutLink[] = NAV_LINKS.flatMap((link) =>
  flyoutSections(link).flatMap((section) => section.links.filter(isInfoRouted)),
);

export const INFO_TITLES: ReadonlyMap<string, string> = new Map([
  ...[
    ...FOOTER_GROUPS.flat().flatMap((s) => s.links),
    ...LEGAL_LINKS,
    ...FLYOUT_MODEL_INFO_LINKS,
    ...RAIL_INFO_LABELS,
    ...CATEGORY_RAIL_INFO_LABELS,
    ...AIRPODS_INFO_LABELS,
    ...ACCESSORIES_INFO_LABELS,
    ...ACCESSORIES_CATEGORY_INFO_LABELS,
    ...MARKETING_INFO_LABELS,
    ...GOTO_INFO_LABELS.map((label) => ({ label, href: routeHref.info(slugify(label)) })),
    ...ENTERTAINMENT_INFO_LABELS,
    ...SERVICE_INFO_LABELS,
    ...SEARCH_QUICK_LINKS,
  ]
    .filter(isInfoRouted)
    .map((l) => [slugify(l.label), l.label] as const),
  ["singapore", "Singapore"] as const,
]);

export const SUPPORT_PHONE_DISPLAY = "1800‐692‐7753";
export const SUPPORT_PHONE_TEL = "tel:18006927753";
