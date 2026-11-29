import { describe, expect, it } from "vitest";
import { parseHash, routeHref, SERVICE_PAGE_IDS } from "./router";
import { MARKETING_INFO_LABELS } from "./marketing-pages";
import {
  SERVICE_INFO_LABELS,
  SERVICE_PAGES,
  type ServicePageData,
  type ServiceSection,
} from "./service-pages";

const routeable = (href: string): boolean => parseHash(href).name !== "not-found";

/** Collects every string in the model tree (the shared fidelity-collector). */
const collectText = (value: unknown, out: string[] = []): string[] => {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) collectText(v, out);
  else if (value && typeof value === "object") for (const v of Object.values(value)) collectText(v, out);
  return out;
};

const sections = (page: ServicePageData, kind: ServiceSection["kind"]) =>
  page.sections.filter((s) => s.kind === kind);

describe("SERVICE_PAGES (the reference's measured per-service pages, session-17 D21)", () => {
  it("models the seven page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books", "apple-arcade", "apple-podcasts", "apple-fitness", "apple-music", "icloud"]);
    expect(SERVICE_PAGES["apple-tv"]?.title).toBe("Apple TV");
    expect(SERVICE_PAGES["apple-books"]?.title).toBe("Apple Books");
  });

  it("models the Apple TV hero: the promo strip + the 34px mark + white pills", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const promo = sections(tv, "promo")[0];
    expect(promo && promo.kind === "promo" ? promo.copy : "").toBe(
      "Subscribe to iCloud+ and get Apple TV and Apple Arcade included.",
    );
    expect(promo?.kind === "promo" ? promo.footnote : null).toBe("*");
    expect(promo?.kind === "promo" ? promo.cta : null).toEqual({
      label: "Learn more",
      href: "#/icloud",
    });
    const hero = sections(tv, "hero")[0];
    expect(hero?.kind === "hero" ? hero.theme : "").toBe("dark");
    expect(hero?.kind === "hero" ? hero.h1 : "").toBe("Apple TV");
    expect(hero?.kind === "hero" ? hero.statement : "").toBe(
      "All Apple Originals. Streaming only on Apple TV.",
    );
    expect(hero?.kind === "hero" ? hero.ctas : []).toEqual([
      { label: "Stream now", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
      { label: "Try it free", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
    ]);
  });

  it("models the TV five-statement band with its measured footnotes", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const band = sections(tv, "statements")[0];
    if (band?.kind !== "statements") throw new Error("missing statements band");
    expect(band.items.map((i) => i.copy)).toEqual([
      "Hundreds of exclusive shows and movies, with new releases weekly.",
      "Thrilling dramas, epic sci\u2011fi and feel\u2011good comedies \u2014 no ads.",
      "Stream on the Apple TV app on Apple and Android devices, smart TVs and sticks.",
      "With Family Sharing, one subscription works for up to six people.",
      "Apple TV is included with an iCloud+ subscription.",
    ]);
    expect(band.items.map((i) => i.footnote ?? null)).toEqual([null, null, null, "1", "*"]);
  });

  it("carries the seven measured featured cards with badges and genre lines", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const featured = sections(tv, "featured")[0];
    if (featured?.kind !== "featured") throw new Error("missing featured section");
    expect(featured.cards).toHaveLength(7);
    expect(featured.cards.map((c) => c.title)).toEqual([
      "Way of the Warrior Kid",
      "Stick",
      "Nocturne",
      "12 12 12",
      "Ted Lasso",
      "Slow Horses",
      "Silo",
    ]);
    const first = featured.cards[0];
    expect(first).toMatchObject({
      badge: "New Release",
      genre: "Drama",
      tagline: "It takes a hero to train one.",
      href: "https://tv.apple.com/sg/movie/way-of-the-warrior-kid/umc.cmc.21vzhs44oeejdkoxenkcdmre0",
    });
    expect(featured.cards[4]).toMatchObject({
      badge: "4 Emmy\u00ae wins including Outstanding Comedy",
      genre: "Comedy",
      tagline: "The hit comedy is back and Tedder than ever.",
    });
  });

  it("carries the two measured marquee rails (10 unique cards each, disjoint)", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const rails = sections(tv, "rail");
    expect(rails).toHaveLength(2);
    const titles = rails.map((r) => (r.kind === "rail" ? r.cards.map((c) => c.title) : []));
    for (const list of titles) {
      expect(list).toHaveLength(10);
      expect(new Set(list).size, "no duplicated track inside a rail").toBe(10);
    }
    expect(titles[0]?.[0]).toBe("Timberlake");
    expect(titles[1]?.[0]).toBe("The Sisters Grimm");
    // the two rails are disjoint (the reference's own two distinct track sets)
    expect(titles[0]?.filter((t) => titles[1]?.includes(t))).toEqual([]);
    const cta = rails[0]?.kind === "rail" ? rails[0].cta : null;
    expect(cta).toEqual({ label: "See full line-up", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" });
  });

  it("models the TV 16-device grid with its divider and the platform links", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const grid = sections(tv, "devices")[0];
    if (grid?.kind !== "devices") throw new Error("missing devices grid");
    expect(grid.heading).toBe("Watch Apple TV anywhere on the Apple TV app.");
    expect(grid.devices.map((d) => d.name)).toEqual([
      "Apple TV 4K",
      "iPhone",
      "iPad",
      "Mac",
      "Apple Vision Pro",
      "AirPlay",
      "Android",
      "PC",
      "Samsung Smart TV",
      "LG Smart TV",
      "Sony",
      "Roku",
      "Google TV",
      "PlayStation",
      "Hisense",
      "TCL",
    ]);
    expect(grid.devices[6]).toMatchObject({ name: "Android", note: "Download on Google Play" });
    expect(grid.devices[7]).toMatchObject({ name: "PC", note: "Download on Microsoft Store" });
    expect(grid.devices[8]).toMatchObject({
      name: "Samsung Smart TV",
      divider: { copy: "See it on your smart TV or streaming device.", footnote: "2" },
    });
    expect(grid.links).toEqual([
      { label: "tv.apple.com/sg", href: "https://tv.apple.com/sg/" },
      {
        label: "Download on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.apple.atve.androidtv.appletv",
      },
      { label: "Download on Microsoft Store", href: "https://apps.microsoft.com/detail/9nm4t8b9jqz1" },
      { label: "Set up your device", href: "https://support.apple.com/en-sg/guide/tvplus/welcome/web" },
    ]);
  });

  it("models the TV 11-row FAQ with its answer links and footnote markers", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const faq = sections(tv, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing FAQ");
    expect(faq.heading).toBe("Questions? Answers.");
    expect(faq.rows).toHaveLength(11);
    expect(faq.rows[0]?.q).toBe("What is Apple TV?");
    expect(faq.rows[0]?.a).toContain("with new releases every week.");
    expect(faq.rows[2]).toMatchObject({
      q: "What does it cost?",
      a: "Apple TV is included with an iCloud+ subscription.",
      footnote: "*",
    });
    expect(faq.rows[1]?.ctas).toEqual([
      { label: "tv.apple.com/sg", href: "https://tv.apple.com/sg/" },
      { label: "Learn more", href: "https://support.apple.com/en-sg/guide/tvplus/welcome/web" },
    ]);
    expect(faq.rows[4]?.a).toContain("go to Settings > Account > Manage Subscriptions.");
    expect(faq.rows[10]?.q).toBe("Can I download to watch offline?");
  });

  it("models the TV cross-sell pair and the closing iCloud+ band", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const cross = sections(tv, "crosssell")[0];
    if (cross?.kind !== "crosssell") throw new Error("missing cross-sell");
    expect(cross.cards).toHaveLength(2);
    expect(cross.cards[0]).toMatchObject({
      h3: "Apple TV 4K",
      copy: "The Apple experience. Cinematic in every sense.",
      buy: { label: "Buy", href: "#/product/apple-tv-4k?buy" },
      learn: { label: "Learn more", href: "#/product/apple-tv-4k" },
    });
    expect(cross.cards[1]).toMatchObject({
      h3: "AirPlay",
      copy: "Bring Apple TV to a screen near you.",
      learn: { label: "Learn more", href: "#/info/airplay" },
    });
    const closing = sections(tv, "closing")[0];
    expect(closing?.kind === "closing" ? closing.heading : "").toBe(
      "All the storage you need. Now with Apple TV and Apple Arcade included.",
    );
    expect(closing?.kind === "closing" ? closing.cta : null).toEqual({
      label: "Learn more",
      href: "#/icloud",
    });
  });

  it("models the Books hero, its footnote mid-paragraph and the CTA deviation", () => {
    const books = SERVICE_PAGES["apple-books"];
    if (!books) throw new Error("unreachable");
    const hero = sections(books, "hero")[0];
    if (hero?.kind !== "hero") throw new Error("missing hero");
    expect(hero.theme).toBe("light");
    expect(hero.h1).toBe("Apple Books");
    expect(hero.statement).toBe("Read and discover. All in one app.");
    expect(hero.intro).toEqual([
      "Apple Books is the single destination for you to find and dive into ebooks you love and will love next. Browse curated collections and get personalised recommendations. Share your books with up to five family members.",
      { footnote: "*" },
      "All with no subscription or monthly commitment.",
    ]);
    // D21 deviation: the reference's CTA is an ibooks:// scheme link (not
    // web-navigable in the SPA); the pill routes to the services family page.
    expect(hero.ctas).toEqual([{ label: "Open the app", href: "#/entertainment" }]);
  });

  it("models the Books feature pair, the six-device grid and the three-row FAQ", () => {
    const books = SERVICE_PAGES["apple-books"];
    if (!books) throw new Error("unreachable");
    const features = sections(books, "features")[0];
    if (features?.kind !== "features") throw new Error("missing features");
    expect(features.heading).toBe("A novel reading experience.");
    expect(features.items.map((i) => i.h3)).toEqual([
      "Reach your page-turning potential.",
      "Pick up where you left off.",
    ]);
    // the parts array holds the whole copy as one part (the Books pair has no markers)
    expect((features.items[1]?.parts ?? []).join("")).toContain("iCloud syncs your progress.");
    const grid = sections(books, "devices")[0];
    if (grid?.kind !== "devices") throw new Error("missing devices");
    expect(grid.heading).toBe("Read on your favourite devices.");
    expect(grid.devices.map((d) => d.name)).toEqual([
      "iPhone",
      "iPad",
      "Mac",
      "Apple Watch",
      "CarPlay",
      "Apple Vision Pro",
    ]);
    const faq = sections(books, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing FAQ");
    expect(faq.rows).toHaveLength(3);
    expect(faq.rows.map((r) => r.q)).toEqual([
      "What is Apple Books?",
      "How much does Apple Books cost?",
      "What happened to iBooks?",
    ]);
  });

  it("models the Books partners band (the measured external destinations)", () => {
    const books = SERVICE_PAGES["apple-books"];
    if (!books) throw new Error("unreachable");
    const partners = sections(books, "partners")[0];
    if (partners?.kind !== "partners") throw new Error("missing partners");
    expect(partners.heading).toBe("Working with Apple Books.");
    expect(partners.intro).toContain("guides you through every step of your journey as an author");
    expect(partners.partners).toEqual([
      { label: "Apple Books for Authors", href: "https://authors.apple.com/" },
      {
        label: "Apple Performance Partners Programme",
        href: "https://www.apple.com/sg/working-with-apple-services/",
      },
    ]);
  });

  it("carries the measured footnote texts (TV 3, Books 1)", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    expect(tv.footnotes.map((f) => f.marker)).toEqual(["*", "1", "2"]);
    expect(tv.footnotes[0]?.text).toContain("Subscription required.");
    expect(tv.footnotes[1]?.text).toContain("Requires Family Sharing.");
    expect(tv.footnotes[2]?.text).toBe("Apple TV subscription not available on all third party platforms.");
    const books = SERVICE_PAGES["apple-books"];
    if (!books) throw new Error("unreachable");
    expect(books.footnotes).toHaveLength(1);
    expect(books.footnotes[0]).toMatchObject({
      marker: "*",
      text: expect.stringContaining("Family Sharing requires a personal Apple ID"),
    });
  });

  it("round-trips every internal href through parseHash (the T8 guard)", () => {
    for (const page of Object.values(SERVICE_PAGES)) {
      for (const href of collectText(page).filter((t) => t.startsWith("#/"))) {
        expect(routeable(href), `${page.id}: ${href}`).toBe(true);
      }
    }
  });

  it("strips every campaign-tracking query from the measured external links", () => {
    // L-4 (s23): the walk covers every URL-shaped string — https AND the
    // scheme hrefs (ibooks://, podcasts://), which the startsWith("https://")
    // filter let escape the tier.
    const isUrlShaped = (t: string): boolean => /^[a-z][a-z0-9+.-]*:\/\//i.test(t);
    for (const page of Object.values(SERVICE_PAGES)) {
      for (const href of collectText(page).filter((t) => isUrlShaped(t))) {
        expect(href, `${page.id}: ${href}`).not.toMatch(/[?&](itscg|itsct|cmp|emc|cid|ct|pt|srid|campaign_id)=/);
      }
    }
  });

  it("pairs every localnav scrollTarget with the page's hero section (the L-3 guard, s23)", () => {
    // The renderer intercepts the scrollTarget click and scrolls the hero the
    // page renders (id="service-hero" on every kind: "hero" section). A model
    // whose scrollTarget has no hero to scroll to degrades to a silent dead
    // link — this pin walks the pairing contract so a future data edit cannot
    // break it silently.
    for (const page of Object.values(SERVICE_PAGES)) {
      if (page.localnav?.scrollTarget) {
        // L-1 (s24): pin the id VALUE, not just the hero-kind presence — the
        // renderer mounts a hard-coded id="service-hero", so a scrollTarget
        // naming any other anchor would pass the kind check while the click
        // silently no-ops (getElementById → null).
        expect(
          page.localnav.scrollTarget,
          `${page.id}: the renderer mounts id="service-hero", not ${page.localnav.scrollTarget}`,
        ).toBe("service-hero");
        expect(
          page.sections.some((s) => s.kind === "hero"),
          `${page.id}: scrollTarget ${page.localnav.scrollTarget} needs a hero section`,
        ).toBe(true);
      }
    }
  });

  it("exposes only already-seeded info labels (the no-new-slugs guard, S17-8)", () => {
    // The service seam routes its internal CTAs at slugs seeded by other
    // seams (iCloud+ and AirPlay by the marketing directory) — adding
    // SERVICE_INFO_LABELS to the INFO_TITLES derivation must not grow the
    // info slug set, and apple-tv/apple-books must NOT be re-seeded here.
    const marketing = new Set(MARKETING_INFO_LABELS.map((l) => l.href));
    expect(SERVICE_INFO_LABELS.length).toBeGreaterThan(0);
    for (const l of SERVICE_INFO_LABELS) {
      expect(marketing.has(l.href), `not pre-seeded: ${l.href}`).toBe(true);
    }
    expect(SERVICE_INFO_LABELS.map((l) => l.href)).not.toContain("#/info/apple-tv");
    expect(SERVICE_INFO_LABELS.map((l) => l.href)).not.toContain("#/info/apple-books");
  });

  it("keys the pages on the ids the router factory mints (looped)", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books", "apple-arcade", "apple-podcasts", "apple-fitness", "apple-music", "icloud"]);
    // looped from the router's own set — the I-3/I-6 class of guard: a new
    // id without both the model and the router wiring fails here
    for (const id of SERVICE_PAGE_IDS) {
      expect(parseHash(routeHref.service(id)).name).toBe("service");
    }
  });
});

describe("SERVICE_PAGES text fidelity (the S16 guard tier)", () => {
  const texts = Object.values(SERVICE_PAGES).flatMap((p) => collectText(p));

  it("no string joins words or sentences without a space (the br-join class, both directions)", () => {
    // the measured exception: the iCloud+ mosaic heading — the reference's own
    // <br>-split three-line h2 renders with no inter-line spaces (D25)
    // the NBSP form of the br heading must NOT ship: the reference breaks its
    // lines with explicit <br> elements; the clone's single-string heading needs
    // the regular spaces to wrap at 390 (the s22 live verification caught the
    // 578px unbreakable run the NBSPs created)
    const MEASURED_BR_HEADINGS = new Set(["More privacy.More protection.More peace of mind."]);
    const offenders = texts
      .filter((t) => !t.startsWith("http"))
      .filter((t) => !MEASURED_BR_HEADINGS.has(t))
      .filter(
        (t) => /[A-Za-z]& /.test(t) || /[A-Za-z]&[A-Z]/.test(t) || /&[A-Z]/.test(t) || /,[A-Z]/.test(t) || /[a-z]\.[A-Z]/.test(t),
      );
    expect(offenders).toEqual([]);
  });

  it("no string ends mid-word (the cap-length class)", () => {
    const offenders = texts
      .filter((t) => !t.startsWith("http"))
      .filter((t) => /[a-z]$/i.test(t) && t.length >= 30 && /\S{28,}$/.test(t) && !/[.!?…:;”)]$/.test(t) && t.split(" ").length === 1);
    expect(offenders).toEqual([]);
  });

  it("no title ends with a flattened badge join (the Explicit class, M-2)", () => {
    // the D22 generator flattened the card's "Explicit" badge into its title
    // ("The Joe Rogan ExperienceExplicit") — badge-like suffixes on titles
    // are always a card-anatomy bug, never a measured string.
    const offenders: string[] = [];
    for (const page of Object.values(SERVICE_PAGES)) {
      for (const section of page.sections) {
        if (section.kind === "rail" || section.kind === "featured") {
          for (const card of section.cards) {
            if (card.title && /(Explicit|New Release|New Episode)$/.test(card.title)) offenders.push(card.title);
          }
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it("no string ends with an inline footnote digit (the Fruit-Ninja class, L-1)", () => {
    // the reference's superscript markers must land as {footnote} parts —
    // a lowercase-letter + period + digit tail means a marker was flattened
    // into running copy ("…like Fruit Ninja.1").
    const offenders = texts
      .filter((t) => !t.startsWith("http"))
      .filter((t) => /[a-z]\.[0-9]+$/.test(t));
    expect(offenders).toEqual([]);
  });
});

describe("SERVICE_PAGES (the session-18 D22 pair — Apple Arcade + Apple Podcasts)", () => {
  it("models the seven page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books", "apple-arcade", "apple-podcasts", "apple-fitness", "apple-music", "icloud"]);
    expect(SERVICE_PAGES["apple-arcade"]?.title).toBe("Apple Arcade");
    expect(SERVICE_PAGES["apple-podcasts"]?.title).toBe("Apple Podcasts");
  });

  it("models the Arcade promo (its own word order) and the red-pill hero", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const promo = sections(arc, "promo")[0];
    // the reference's own word order differs from TV's strip (Arcade first)
    expect(promo && promo.kind === "promo" ? promo.copy : "").toBe(
      "Subscribe to iCloud+ and get Apple Arcade and Apple TV included.",
    );
    const hero = sections(arc, "hero")[0];
    expect(hero?.kind === "hero" ? hero.theme : "").toBe("dark");
    expect(hero?.kind === "hero" ? hero.pill : "").toBe("red");
    expect(hero?.kind === "hero" ? hero.h1 : "").toBe("Apple Arcade");
    expect(hero?.kind === "hero" ? hero.statement : "").toBe("Apple Arcade is open");
    // the reference's href is the in-page #section-tryitfree anchor (a modal
    // target, not web-navigable in the hash router) — the D22 deviation:
    // routes to the iCloud+ info page, the page's own subscription model
    expect(hero?.kind === "hero" ? hero.ctas : []).toEqual([
      { label: "Get started", href: "#/icloud" },
    ]);
  });

  it("models the six stacked value-props (the red 51px heads + dark tails)", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const vp = sections(arc, "valueprops")[0];
    if (vp?.kind !== "valueprops") throw new Error("missing valueprops");
    expect(vp.items).toHaveLength(6);
    expect(vp.items[0]).toEqual({ head: "Fun for all. All on iPhone.", copy: "Enjoy hundreds of games.", footnote: null });
    expect(vp.items[2]).toEqual({ head: "No ads.", copy: "No in-app purchases. No interruptions.", footnote: null });
    expect(vp.items[4]).toEqual({
      head: "Apple Arcade is only available",
      copy: "with an iCloud+ subscription.",
      footnote: "*",
    });
    expect(vp.items[5]).toEqual({
      head: null,
      copy: "Look for the Apple Arcade icon in the App Store and the Apple Games app.",
      footnote: null,
    });
  });

  it("models the Arcade games river: the light wide featured band + 3 marquee rails of 10", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const featured = sections(arc, "featured")[0];
    if (featured?.kind !== "featured") throw new Error("missing featured");
    expect(featured.heading).toBe("Action. Adventure. Puzzles. Let the gaming begin.");
    expect(featured.theme).toBe("light");
    expect(featured.wide).toBe(true);
    expect(featured.cards).toHaveLength(1);
    expect(featured.cards[0]).toMatchObject({
      title: "Sneaky Sasquatch",
      genre: "Adventure",
      ctaLabel: "Get started",
      href: "https://apps.apple.com/sg/app/sneaky-sasquatch/id1465346522",
    });
    const rails = sections(arc, "rail");
    expect(rails).toHaveLength(3);
    for (const rail of rails) {
      if (rail.kind !== "rail") throw new Error("unreachable");
      expect(rail.cards).toHaveLength(10);
      expect(rail.heading).toBeNull();
      expect(rail.theme).toBe("light");
      expect(rail.cta).toBeNull();
    }
    const first = rails[0];
    if (first?.kind !== "rail") throw new Error("unreachable");
    expect(first.cards[0]).toMatchObject({
      badge: "Sports",
      title: "NFL Retro Bowl '27",
      cta: "Get started",
      href: "https://apps.apple.com/sg/app/nfl-retro-bowl-27/id6476767864",
    });
    // the badge taxonomy is the reference's own (11 measured categories)
    expect(new Set(rails.flatMap((r) => (r.kind === "rail" ? r.cards.map((c) => c.badge) : []))).size).toBe(11);
    // every card carries a badge + cta + an external apps.apple.com href
    for (const r of rails) {
      if (r.kind !== "rail") continue;
      for (const c of r.cards) {
        expect(c.badge, c.title ?? "").toBeTruthy();
        expect(c.cta).toBe("Get started");
        expect(c.href ?? "").toMatch(/^https:\/\/apps\.apple\.com\/sg\/app\/[a-z0-9-]+\/id\d+$/);
      }
    }
  });

  it("models the Arcade Games-app band (dark features), the 5-device grid and the 9-row FAQ", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const feat = sections(arc, "features")[0];
    if (feat?.kind !== "features") throw new Error("missing features");
    expect(feat.theme).toBe("dark");
    expect(feat.heading).toBe("Your new destination for Apple Arcade.");
    expect(feat.intro).toEqual([
      "The Apple Games app puts all your games from the App Store and Apple Arcade in one place. Get personalised recommendations based on what you and your friends are playing. Play head-to-head or compete in solo challenges. Catch in-game events and see your friends\u2019 latest achievements. And you can even connect a controller to get the most out of each game.",
      { footnote: "1" },
    ]);
    expect(feat.cta).toEqual({ label: "Learn more", href: "https://games.apple.com/sg/home" });
    expect(feat.items.map((i) => i.h3)).toEqual(["Game your way.", "Play with friends.", "Explore endless titles."]);
    const devices = sections(arc, "devices")[0];
    if (devices?.kind !== "devices") throw new Error("missing devices");
    expect(devices.devices.map((d) => d.name)).toEqual(["iPhone", "iPad", "Mac", "Apple TV 4K", "Apple Vision Pro"]);
    expect(devices.links).toEqual([]);
    const faq = sections(arc, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    expect(faq.rows).toHaveLength(9);
    expect(faq.rows[3]?.q).toBe("Where do I find Apple Arcade?");
    expect(faq.rows[3]?.ctas).toEqual([
      { label: "the Arcade tab", href: "#/entertainment" },
      { label: "App Store", href: "https://apps.apple.com/sg/arcade" },
      { label: "Games app", href: "https://games.apple.com/sg/arcade" },
    ]);
  });

  it("models the Arcade closing band and its four footnotes", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const closing = sections(arc, "closing")[0];
    expect(closing?.kind === "closing" ? closing.heading : "").toBe(
      "All the storage you need. Now with Apple TV and Apple Arcade included.",
    );
    expect(closing?.kind === "closing" ? closing.cta : null).toEqual({
      label: "Learn more",
      href: "#/icloud",
    });
    expect(arc.footnotes.map((f) => f.marker)).toEqual(["*", "1", "2", "3"]);
    expect(arc.footnotes[1]?.text).toContain("Challenges in Game Center require all players to be using iPhone with iOS 26");
  });

  it("models the Podcasts hero: the purple pill + the three-marker intro", () => {
    const pod = SERVICE_PAGES["apple-podcasts"];
    if (!pod) throw new Error("unreachable");
    const hero = sections(pod, "hero")[0];
    if (hero?.kind !== "hero") throw new Error("missing hero");
    // the measured light anatomy (session-19 S19-1 M-3: h1 17px + h2 72px,
    // dark ink on the light canvas — the Books family shape)
    expect(hero.theme).toBe("light");
    expect(hero.pill).toBe("purple");
    expect(hero.h1).toBe("Apple Podcasts");
    expect(hero.statement).toBe("Listen, watch or read. Now we\u2019re talking.");
    expect(hero.intro).toEqual([
      "Enjoy the shows you like, the way you like, with the app built just for podcasts. Discover immersive stories with video,",
      { footnote: "1" },
      " unlock premium content and customise your experience with new playback controls and Enhance Dialogue.",
      { footnote: "2" },
      " Everything syncs across your Apple devices so you never miss a moment, at home or on the go.",
      { footnote: "3" },
    ]);
    // the reference href is a podcasts:// scheme link (the Books ibooks://
    // D21 precedent — not web-navigable in the SPA; the services hub instead)
    expect(hero.ctas).toEqual([{ label: "Open the app", href: "#/entertainment" }]);
  });

  it("models the Podcasts standalone rails: one heading, two marquee rails of 12", () => {
    const pod = SERVICE_PAGES["apple-podcasts"];
    if (!pod) throw new Error("unreachable");
    const rails = sections(pod, "rail");
    expect(rails).toHaveLength(2);
    const first = rails[0];
    if (first?.kind !== "rail") throw new Error("unreachable");
    expect(first.heading).toBe("Hand-picked. For every passion.");
    expect(first.intro).toEqual([
      "Immerse yourself in stories that will challenge your mind and capture your heart. Explore new interests and stay on top of what\u2019s trending. Our global catalogue features leading voices on the topics you care about \u2014 from the biggest names to independent creators.",
    ]);
    expect(first.theme).toBe("dark");
    const second = rails[1];
    if (second?.kind !== "rail") throw new Error("unreachable");
    expect(second.heading).toBeNull();
    for (const rail of rails) {
      if (rail.kind !== "rail") throw new Error("unreachable");
      expect(rail.cards).toHaveLength(12);
      expect(rail.cta).toBeNull();
      for (const c of rail.cards) {
        // two measured cards carry the Explicit badge (the M-2 restoration)
        expect(c.badge === null || c.badge === "Explicit", c.title ?? "").toBe(true);
        expect(c.subtitle, c.title ?? "").toBeTruthy();
        expect(c.cta).toBe("Listen now");
        // the measured catalogue includes URL-encoded Chinese slugs (SG-local shows)
        expect(c.href ?? "").toMatch(/^https:\/\/podcasts\.apple\.com\/sg\/podcast\/[a-zA-Z0-9%-]+\/id\d+$/);
      }
    }
    expect(first.cards[0]).toMatchObject({
      title: "Global News Podcast",
      subtitle: "BBC World Service",
      art: "rgb(179, 16, 17)",
    });
  });

  it("models the Podcasts feature band (7 blocks, the icon-join normalized)", () => {
    const pod = SERVICE_PAGES["apple-podcasts"];
    if (!pod) throw new Error("unreachable");
    const band = sections(pod, "band")[0];
    if (band?.kind !== "band") throw new Error("missing band");
    expect(band.items).toHaveLength(7);
    expect(band.items.map((i) => i.h2)).toEqual([
      "Hello, video.",
      "Transcripts put it all in writing.",
      "Precise audio control. You heard that right.",
      "Catch up on your commute.",
      "Subscribe for even more of what you love.",
      // the reference's own DOM joins this without the space (an inline icon
      // artifact — the S14-3 normalization lesson, documented in the model)
      "Personalised discovery.",
      "Share your voice. Find your audience.",
    ]);
    expect(band.items[2]?.parts).toEqual([
      "Use Enhance Dialogue to hear the voices in your shows more clearly.",
      { footnote: "2" },
      " Adjust the playback speed to listen at your own pace. Slow it down to focus or speed it up to save time. And you can customise and save your preferred settings for different podcasts.",
    ]);
  });

  it("models the Podcasts devices band (8 devices + the links head) and the 11-row FAQ", () => {
    const pod = SERVICE_PAGES["apple-podcasts"];
    if (!pod) throw new Error("unreachable");
    const devices = sections(pod, "devices")[0];
    if (devices?.kind !== "devices") throw new Error("missing devices");
    expect(devices.heading).toBe("Stories that go everywhere.");
    expect(devices.devices.map((d) => d.name)).toEqual([
      "iPhone", "CarPlay", "HomePod", "Mac", "iPad", "Apple Watch", "Apple TV 4K", "Apple Vision Pro",
    ]);
    expect(devices.linksHead).toBe("More places to listen.");
    expect(devices.links).toEqual([{ label: "podcasts.apple.com", href: "https://podcasts.apple.com" }]);
    const faq = sections(pod, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    expect(faq.rows).toHaveLength(11);
    expect(faq.rows[0]?.q).toBe("What is Apple Podcasts?");
    expect(faq.rows[10]?.q).toBe("Can I start a podcast?");
  });

  it("models the Podcasts seven footnotes (the 1\u20137 marker order)", () => {
    const pod = SERVICE_PAGES["apple-podcasts"];
    if (!pod) throw new Error("unreachable");
    expect(pod.footnotes.map((f) => f.marker)).toEqual(["1", "2", "3", "4", "5", "6", "7"]);
    expect(pod.footnotes[4]?.text).toContain("CarPlay support is either standard or available as an option on many new 2016 cars");
  });
});

describe("SERVICE_PAGES D22 fidelity restoration (session-19 S19-1 — the audit Mediums)", () => {
  it("restores the Arcade FAQ row 2's three measured paragraphs (M-1)", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const faq = sections(arc, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    const row = faq.rows.find((r) => r.q === "What games are included?");
    if (!row) throw new Error("missing row");
    expect(row.a).toContain("Types of games include action, puzzle, strategy, adventure, simulation, board, card, sport and more.");
    expect(row.a).toContain(
      "Play Arcade Originals like Sneaky Sasquatch, Sonic Dream Team and Hello Kitty Island Adventure, along with App Store Greats like Stardew Valley+, Solitaire by MobilityWare+ and Fruit Ninja Classic+. Arcade Originals are playable across iPhone, iPad, Mac, Apple TV 4K and Apple Vision Pro. App Store Greats are available on iPhone, iPad and Apple Vision Pro.",
    );
    expect(row.a).toContain("To see the hundreds of games on Apple Arcade, browse the Arcade tab on the App Store and Games app.");
    // the measured marker that ends the second paragraph (dangling in the shipped model)
    expect(row.footnote).toBe("2");
  });

  it("restores the Arcade FAQ row 7's three measured paragraphs (M-1)", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const faq = sections(arc, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    const row = faq.rows.find((r) => r.q.startsWith("What if I\u2019m already subscribed"));
    if (!row) throw new Error("missing row");
    expect(row.a).toContain("Your existing individual Apple Arcade subscription will be cancelled as it\u2019s no longer needed.");
    expect(row.a).toContain(
      "If you already subscribe to iCloud+, you\u2019ll automatically gain access to Apple TV and Apple Arcade at no additional cost.",
    );
    expect(row.a).toContain(
      "If you subscribe to Apple One, your subscription continues unchanged and includes access to all services in your plan. If you\u2019d like to switch to an iCloud+ subscription instead, go to Settings > Account > Manage Subscriptions.",
    );
    expect(row.footnote).toBe("*");
  });

  it("keeps the controller row's cta label out of its answer and pins the marker (M-1)", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const faq = sections(arc, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    const row = faq.rows.find((r) => r.q === "Can I play with a controller?");
    if (!row) throw new Error("missing row");
    expect(row.a.endsWith("require one.")).toBe(true);
    expect(row.a).not.toContain("Learn how to connect");
    expect(row.footnote).toBe("3");
    expect(row.ctas).toEqual([
      { label: "Learn how to connect a wireless controller", href: "https://support.apple.com/en-sg/HT210414" },
    ]);
  });

  it("splits the two badge-carrying Podcasts cards back into title/badge/subtitle (M-2)", () => {
    const pod = SERVICE_PAGES["apple-podcasts"];
    if (!pod) throw new Error("unreachable");
    const cards = sections(pod, "rail").flatMap((r) => (r.kind === "rail" ? r.cards : []));
    const rog = cards.find((c) => c.title?.includes("Rogan") || c.subtitle === "Joe Rogan");
    if (!rog) throw new Error("missing card");
    expect(rog).toMatchObject({ title: "The Joe Rogan Experience", badge: "Explicit", subtitle: "Joe Rogan" });
    const tu = cards.find((c) => c.title?.includes("\u51F9\u51F8") || c.subtitle === "\u51F9\u51F8\u7535\u6CE2");
    if (!tu) throw new Error("missing card");
    expect(tu).toMatchObject({ title: "\u51F9\u51F8\u7535\u6CE2", badge: "Explicit", subtitle: "\u51F9\u51F8\u7535\u6CE2" });
    // the M-2 class itself: no title ends with a badge join
    for (const c of cards) expect(c.title?.endsWith("Explicit") ?? false, c.title ?? "").toBe(false);
  });

  it("ships the Podcasts hero on the measured light anatomy (M-3)", () => {
    const pod = SERVICE_PAGES["apple-podcasts"];
    if (!pod) throw new Error("unreachable");
    const hero = sections(pod, "hero")[0];
    if (hero?.kind !== "hero") throw new Error("missing hero");
    // both s18 probes measure h1 17px/600 + h2 72px/600 — the Books light family
    // shape (dark ink on the light canvas), not the TV dark 34px/64px scale
    expect(hero.theme).toBe("light");
    expect(hero.pill).toBe("purple");
  });

  it("models the Arcade Games-band bullet copy as parts with its trailing marker (L-1)", () => {
    const arc = SERVICE_PAGES["apple-arcade"];
    if (!arc) throw new Error("unreachable");
    const feat = sections(arc, "features")[0];
    if (feat?.kind !== "features") throw new Error("missing features");
    const third = feat.items[2];
    if (!third) throw new Error("missing item");
    expect(third.parts).toEqual([
      "Discover new games in your personalised feed. Search for games and add them to your library in just a few taps. And browse all the games you\u2019ve ever downloaded to jump into your favourites \u2014 or rediscover older titles, like Fruit Ninja.",
      { footnote: "1" },
    ]);
  });
});

describe("SERVICE_PAGES (the session-19 D23 page — Apple Fitness+)", () => {
  it("models the seven page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual([
      "apple-tv", "apple-books", "apple-arcade", "apple-podcasts", "apple-fitness", "apple-music", "icloud",
    ]);
    expect(SERVICE_PAGES["apple-fitness"]?.title).toBe("Apple Fitness+");
  });

  it("models the Fitness ribbon: plain text, no cta, no footnote", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const promo = sections(fit, "promo")[0];
    if (promo?.kind !== "promo") throw new Error("missing promo");
    expect(promo.copy).toBe("Find it in the Fitness app.");
    expect(promo.footnote).toBeNull();
    expect(promo.cta).toBeNull();
  });

  it("models the Fitness hero: the ink canvas + the green pill + the trial CTA", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const hero = sections(fit, "hero")[0];
    if (hero?.kind !== "hero") throw new Error("missing hero");
    expect(hero.theme).toBe("ink");
    expect(hero.pill).toBe("green");
    expect(hero.h1).toBe("Apple Fitness+");
    expect(hero.statement).toBe("Gets you moving. Keeps you going.");
    expect(hero.intro).toBeNull();
    expect(hero.ctas).toEqual([
      { label: "Try it free*", href: "https://fitness.apple.com/sg/subscribe" },
    ]);
  });

  it("models the hero-pricing band: three statements + the two trial tiles", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const pricings = sections(fit, "pricing");
    expect(pricings).toHaveLength(2);
    const first = pricings[0];
    if (first?.kind !== "pricing") throw new Error("unreachable");
    expect(first.statements).toEqual([
      ["12 workout types, from Strength to HIIT to Yoga. And Meditation too. New sessions added every week, from 5 to 45 minutes."],
      ["Personalised recommendations and ready\u2011made Custom Plans based on your favourite activities."],
      ["Real-time metrics from Apple Watch, AirPods Pro 3 or any Bluetooth heart rate monitor.", { footnote: "1" }],
    ]);
    expect(first.tiles).toHaveLength(2);
    expect(first.tiles[0]).toMatchObject({ head: "Three months free" });
    expect(first.tiles[0]?.cta).toEqual({ label: "Shop now", href: "#/store" });
    expect(first.tiles[1]?.head).toBe("One month free");
    expect(first.tiles[1]?.cta).toEqual({ label: "Try it free", href: "https://fitness.apple.com/sg/subscribe" });
    // the s5 pair repeats the tiles without the statements
    const second = pricings[1];
    if (second?.kind !== "pricing") throw new Error("unreachable");
    expect(second.statements).toBeNull();
    expect(second.tiles.map((t) => t.head)).toEqual(["Three months free", "One month free"]);
  });

  it("models the routine band: the two Get-Started feature tiles", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const feat = sections(fit, "features")[0];
    if (feat?.kind !== "features") throw new Error("missing features");
    expect(feat.theme).toBe("light");
    expect(feat.heading).toBe("Find a routine that works for you. And with you.");
    expect(feat.cta).toBeNull();
    expect(feat.items.map((i) => i.h3)).toEqual(["Custom Plans that just get you.", "Get personalised recommendations in For You."]);
    expect(feat.items[0]?.parts).toContain(
      "Jump straight in with a workout and meditation schedule designed around you. Fitness+ automatically creates pre-built Custom Plans based on your favourite activities. Use Get Started to help you build a routine, then keep it up with the Stay Consistent or Push Further plan \u2014 or build your own. Find it all in the Plans page.",
    );
    // toContain is reference-equal for objects — the deep-equal variant
    expect(feat.items[0]?.parts).toContainEqual({ footnote: "3" });
  });

  it("models the metrics band: three rails (28 + 14 + 14) of named trainers", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const rails = sections(fit, "rail");
    // trainer rails (3) + activity rails (2) + instagram rail (1)
    const first = rails[0];
    if (first?.kind !== "rail") throw new Error("unreachable");
    expect(first.heading).toBe("Metrics that keep you on track.");
    expect((first.intro ?? []).join("")).toContain("Supercharge your experience with Apple Watch.");
    expect((first.intro ?? []).join("")).toContain("Real-time metrics from your AirPods Pro 3.");
    const trainerRails = rails.slice(0, 3);
    expect(trainerRails.map((r) => (r.kind === "rail" ? r.cards.length : 0))).toEqual([28, 14, 14]);
    const names = trainerRails.flatMap((r) => (r.kind === "rail" ? r.cards.map((c) => c.title) : []));
    expect(names).toContain("LaShawn Jones");
    expect(names).toContain("Cory Wharton-Malcolm");
    // the track-duplication invariant: no trainer href repeats within a rail
    for (const rail of trainerRails) {
      if (rail.kind !== "rail") throw new Error("unreachable");
      const hrefs = rail.cards.map((c) => c.href);
      expect(new Set(hrefs).size).toBe(hrefs.length);
    }
  });

  it("models the activities band: two rails of six non-linked tiles (12 types)", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const rails = sections(fit, "rail");
    const activities = rails[3];
    const activities2 = rails[4];
    if (activities?.kind !== "rail" || activities2?.kind !== "rail") throw new Error("missing activity rails");
    expect(activities.heading).toBe("More ways to make your move.");
    expect((activities.intro ?? []).join("")).toContain("12 different workout types, and Meditation too.");
    expect(activities.cards.map((c) => c.title)).toEqual(["Cycling", "HIIT", "Kickboxing", "Yoga", "Rowing", "Pilates"]);
    expect(activities2.cards.map((c) => c.title)).toEqual(["Meditation", "Strength", "Treadmill Run", "Dance", "Core", "Mindful Cooldown"]);
    for (const card of [...activities.cards, ...activities2.cards]) {
      expect(card.href, card.title ?? "").toBeNull();
      expect(card.title).toBeTruthy();
    }
  });

  it("models the Instagram band: the follow cta + one art-only rail of 14", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const rails = sections(fit, "rail");
    const ig = rails[5];
    if (ig?.kind !== "rail") throw new Error("missing ig rail");
    expect(ig.heading).toBe("Join Fitness+ on Instagram for even more inspiration.");
    expect((ig.intro ?? []).join("")).toContain("Stay up to date with the latest workouts, meditations, celebrations and news from the Fitness+ studio.");
    expect(ig.cta).toEqual({ label: "Follow @applefitnessplus", href: "https://www.instagram.com/applefitnessplus/" });
    expect(ig.cards).toHaveLength(14);
    for (const card of ig.cards) {
      expect(card.title).toBeNull();
      expect(card.aria).toBeTruthy();
      expect(card.href).toBe("https://www.instagram.com/applefitnessplus/");
    }
  });

  it("models the devices band (4 devices), the 13-row FAQ and the closing cross-sell", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const devices = sections(fit, "devices")[0];
    if (devices?.kind !== "devices") throw new Error("missing devices");
    expect(devices.heading).toBe("Find Apple Fitness+ on your favourite devices.");
    expect(devices.devices.map((d) => d.name)).toEqual(["iPhone", "iPad", "Apple TV 4K", "Apple Watch"]);
    expect(devices.links).toEqual([]);
    const faq = sections(fit, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    expect(faq.rows).toHaveLength(13);
    expect(faq.rows[0]?.q).toBe("Where can I find Apple Fitness+?");
    const family = faq.rows.find((r) => r.q === "Can I share with my family?");
    expect(family?.ctas).toEqual([{ label: "apple.com/sg/family-sharing", href: "#/info/family-sharing" }]);
    const closing = sections(fit, "closing")[0];
    if (closing?.kind !== "closing") throw new Error("missing closing");
    expect(closing.mark).toBe("Apple Music");
    expect(closing.heading).toBe("Access over 100 million songs. Save and download Fitness+ playlists.");
    expect(closing.footnote).toBe("4");
    expect(closing.cta).toEqual({ label: "Try Apple Music free", href: "https://music.apple.com/sg/subscribe" });
    expect(closing.link).toEqual({ label: "Learn more", href: "#/apple-music" });
  });

  it("models the five Fitness footnotes (the *, 1-4 marker set)", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    expect(fit.footnotes.map((f) => f.marker)).toEqual(["*", "1", "2", "3", "4"]);
    expect(fit.footnotes[0]?.text).toContain("Apple Fitness+ requires iPhone 8 or later");
    expect(fit.footnotes[2]?.text).toContain("S$9.98/month after trial");
  });

  it("exposes only already-seeded info labels + the art-only aria guard (the D23 additions)", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    for (const section of fit.sections) {
      if (section.kind === "rail") {
        for (const card of section.cards) {
          if (card.href !== null && card.title === null && card.aria === undefined) {
            throw new Error(`art-only card without an accessible name: ${card.art}`);
          }
        }
      }
    }
  });
});

describe("SERVICE_PAGES (the session-20 S20-1 fixes — the D23 fidelity debt)", () => {
  it("models the Fitness localnav: the wordmark + the green nav pill (M-2)", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    expect(fit.localnav).toEqual({
      wordmark: "Apple Fitness+",
      cta: { label: "Try it free*", href: "https://fitness.apple.com/sg/subscribe" },
      pill: "green",
    });
  });

  it("models the Fitness ribbon on the light strip with the rings icon (M-1)", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const promo = sections(fit, "promo")[0];
    if (promo?.kind !== "promo") throw new Error("missing promo");
    expect(promo.theme).toBe("light");
    expect(promo.icon).toBe("rings");
    expect(promo.copy).toBe("Find it in the Fitness app.");
  });

  it("models the Fitness closing marker inside the pill + the compact scale (M-3/M-4)", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const closing = sections(fit, "closing")[0];
    if (closing?.kind !== "closing") throw new Error("missing closing");
    expect(closing.footnoteOn).toBe("cta");
    expect(closing.scale).toBe("compact");
    expect(closing.footnote).toBe("4");
  });

  it("keeps the TV/Arcade closing markers on the heading; TV carries the small pill (F-1)", () => {
    for (const id of ["apple-tv", "apple-arcade"] as const) {
      const page = SERVICE_PAGES[id];
      if (!page) throw new Error("unreachable");
      const closing = sections(page, "closing")[0];
      if (closing?.kind !== "closing") throw new Error("missing closing");
      expect(closing.footnoteOn).toBeUndefined();
      expect(closing.scale).toBeUndefined();
    }
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const tvClosing = sections(tv, "closing")[0];
    if (tvClosing?.kind !== "closing") throw new Error("unreachable");
    expect(tvClosing.pillSize).toBe("small");
    const arcade = SERVICE_PAGES["apple-arcade"];
    if (!arcade) throw new Error("unreachable");
    const arcadeClosing = sections(arcade, "closing")[0];
    if (arcadeClosing?.kind !== "closing") throw new Error("unreachable");
    expect(arcadeClosing.pillSize).toBeUndefined();
  });

  it("pins the TV featured band's accessible name explicitly (I-2)", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    const headless = sections(tv, "featured").filter((s) => s.kind === "featured" && s.heading === null);
    expect(headless.length).toBeGreaterThan(0);
    for (const section of headless) {
      if (section.kind !== "featured") throw new Error("unreachable");
      expect(section.aria).toBe("Apple Originals");
    }
  });

  it("joins the Fitness FAQ row 7 with single spaces, not the extractor's triples (I-4)", () => {
    const fit = SERVICE_PAGES["apple-fitness"];
    if (!fit) throw new Error("unreachable");
    const faq = sections(fit, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    const row = faq.rows[7];
    if (!row) throw new Error("missing the schedule row");
    expect(row.a).not.toMatch(/ {2,}/);
    expect(row.a).toContain("popular activities. You can");
  });
});

describe("SERVICE_PAGES (the session-20 D24 page — Apple Music)", () => {
  it("models the seven page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual([
      "apple-tv", "apple-books", "apple-arcade", "apple-podcasts", "apple-fitness", "apple-music", "icloud",
    ]);
    expect(SERVICE_PAGES["apple-music"]?.title).toBe("Apple Music");
  });

  it("models the Music localnav: the wordmark + the neutral nav pill on the dark band (D24 + S21-1 M-8)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    expect(mus.localnav).toEqual({
      wordmark: "Apple Music",
      cta: { label: "Try it free*", href: "https://music.apple.com/sg/home" },
      pill: "neutral",
      theme: "dark",
    });
  });

  it("models the Music ribbon + the 88px dark hero with its intro parts (D24)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const promo = sections(mus, "promo")[0];
    if (promo?.kind !== "promo") throw new Error("missing promo");
    expect(promo.copy).toBe("Find live shows in your area with Concerts Near You.");
    expect(promo.theme).toBeUndefined();
    expect(promo.cta).toEqual({ label: "Learn more", href: "https://music.apple.com/sg/home" });
    const hero = sections(mus, "hero")[0];
    if (hero?.kind !== "hero") throw new Error("missing hero");
    expect(hero.theme).toBe("dark");
    expect(hero.statementScale).toBe("xl");
    expect(hero.pill).toBe("light");
    expect(hero.h1).toBe("Apple Music");
    expect(hero.statement).toBe("All access. No ads. Sounds incredible.");
    expect(hero.intro).toEqual([
      "Immerse yourself in Spatial Audio with Dolby Atmos.",
      { footnote: "1" },
      " Get closer to the artists you love with exclusive interviews, live performances and tour updates near you. Enjoy it all with no distractions like podcasts and audiobooks. And of course, no ads. It\u2019s all about the music.",
    ]);
    expect(hero.ctas).toEqual([{ label: "Try it free*", href: "https://music.apple.com/sg/home" }]);
  });

  it("models the trial-offer tiles: four plans with their footnote-marked pills (D24)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const pricing = sections(mus, "pricing")[0];
    if (pricing?.kind !== "pricing") throw new Error("missing pricing");
    expect(pricing.heading).toBe("Start listening for free.");
    expect(pricing.tiles).toHaveLength(4);
    expect(pricing.tiles.map((t) => t.head)).toEqual(["New Subscriber", "Family Plan", "New Devices", "Student Plan"]);
    expect(pricing.tiles[0]?.cta).toEqual({ label: "Try it free*", href: "https://music.apple.com/sg/home" });
    expect(pricing.tiles[1]?.cta).toEqual({ label: "Try it free", footnote: "2", href: "https://music.apple.com/sg/subscribe" });
    expect(pricing.tiles[2]?.cta).toEqual({ label: "Try it free", footnote: "3", href: "https://offers.applemusic.apple/en-sg/new-device-offer" });
    expect(pricing.tiles[3]?.cta).toEqual({ label: "Try it free", footnote: "4", href: "https://music.apple.com/sg/student" });
  });

  it("models the six feature blocks with their statements + footnote-marked copy (D24)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const blocks = sections(mus, "blocks")[0];
    if (blocks?.kind !== "blocks") throw new Error("missing blocks");
    expect(blocks.items.map((i) => i.eyebrow)).toEqual([
      "Listening Experience", "Music Discovery", "Exclusive Content",
      "Apple Music Sing", "Shared Listening", "Shazam Music Discovery",
    ]);
    expect(blocks.items[0]?.statement).toBe("Music at its most immersive.");
    expect(blocks.items[3]?.statement).toBe("It\u2019s not karaoke. It\u2019s way better.");
    expect((blocks.items[0]?.copy ?? []).join("")).toContain("Spatial Audio with Dolby Atmos");
    expect(blocks.items[0]?.copy).toContainEqual({ footnote: "5" });
    expect(blocks.items[2]?.links).toEqual([
      { label: "Listen to Apple Music Radio for free", footnote: "8", href: "https://music.apple.com/sg/radio" },
    ]);
    expect(blocks.items[5]?.links).toEqual([
      { label: "Get the app", href: "https://apps.apple.com/sg/app/shazam-find-music-concerts/id284993459" },
    ]);
  });

  it("models the devices band: the 10 measured names with the store links under them (D24 + S21-1 M-4)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const devices = sections(mus, "devices")[0];
    if (devices?.kind !== "devices") throw new Error("missing devices");
    expect(devices.heading).toBe("Listen to Apple Music on all your devices.");
    expect(devices.devices.map((d) => d.name)).toEqual([
      "iPhone", "iPad", "Apple Watch", "Mac", "Apple Vision Pro", "HomePod",
      "Apple TV 4K", "CarPlay", "Android", "PC",
    ]);
    expect(devices.linksHead).toBe("Even more places to get Apple Music.");
    expect(devices.links).toEqual([
      { label: "Set up your device", href: "https://support.apple.com/en-sg/HT211087" },
    ]);
  });

  it("models the plan table: the lead + the three measured columns (D24)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const table = sections(mus, "plantable")[0];
    if (table?.kind !== "plantable") throw new Error("missing plantable");
    expect(table.heading).toBe("Choose the plan that\u2019s right for you.");
    expect(table.lead).toBe("No commitment. Cancel at any time.");
    expect(table.columns.map((c) => c.name)).toEqual(["Individual", "Family", "Student"]);
    expect(table.columns[0]?.price).toBe("S$11.98/month, first month free for new subscribers.");
    expect(table.columns[1]?.price).toBe("S$20.98/month, one month free for new subscribers.");
    expect(table.columns[2]?.price).toBe("Extra savings at just S$6.48/month, first month free for new subscribers.");
    expect(table.columns[0]?.bullets.slice(0, 2)).toEqual([
      ["Over 100 million songs, ad\u2011free and available to download for offline listening"],
      ["Spatial Audio and lossless audio quality"],
    ]);
    expect(table.columns[0]?.cta).toEqual({ label: "Try it free*", href: "https://music.apple.com/sg/subscribe" });
    expect(table.columns[1]?.cta).toEqual({ label: "Try it free", footnote: "2", href: "https://music.apple.com/sg/subscribe" });
    expect(table.columns[2]?.cta).toEqual({ label: "Try it free", footnote: "4", href: "https://music.apple.com/sg/student" });
  });

  it("models the 10-row FAQ with its answer links (D24 + S21-1 M-5)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const faq = sections(mus, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    expect(faq.rows).toHaveLength(10);
    expect(faq.rows[0]?.q).toBe("What is Apple Music? Is it the same as iTunes?");
    expect(faq.rows[8]?.q).toBe("Are there advertisements?");
    expect(faq.rows[8]?.a).toBe("Apple Music has zero ads.");
    expect(faq.rows[1]?.ctas).toEqual([{ label: "music.apple.com/sg", href: "https://music.apple.com/sg/" }]);
    expect(faq.rows[6]?.ctas).toEqual([{ label: "support.apple.com/en-sg/HT212183", href: "https://support.apple.com/en-sg/HT212183" }]);
  });

  it("models the working-with closing + the 13 footnotes (D24)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const working = sections(mus, "partners")[0];
    if (working?.kind !== "partners") throw new Error("missing partners");
    expect(working.heading).toBe("Working with Apple Music.");
    expect(working.intro).toContain("Apple Music supports artists with tools to create");
    expect(working.partners.map((l) => l.label)).toEqual([
      "Apple Music for Artists",
      "Apple Performance Partners Programme",
    ]);
    expect(mus.footnotes).toHaveLength(13);
    expect(mus.footnotes.map((f) => f.marker)).toEqual(["*", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]);
    expect(mus.footnotes.find((f) => f.marker === "5")?.text).toContain("AutoMix requires a compatible Apple device");
  });
});

describe("SERVICE_PAGES (the session-21 S21-1 fixes — the D24 fidelity debt)", () => {
  it("restores the measured Shazam App Store id (M-1)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const blocks = sections(mus, "blocks")[0];
    if (blocks?.kind !== "blocks") throw new Error("missing blocks");
    expect(blocks.items[5]?.links).toEqual([
      { label: "Get the app", href: "https://apps.apple.com/sg/app/shazam-find-music-concerts/id284993459" },
    ]);
  });

  it("restores the eight measured Music footnotes + the two song credits (M-2)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const byMarker = new Map(mus.footnotes.map((f) => [f.marker, f.text]));
    expect(byMarker.get("2")).toBe("New subscribers only. S$20.98/month after free trial. Plan automatically renews until cancelled. Terms apply. Requires Family Sharing. See apple.com/sg/family-sharing for more information.");
    expect(byMarker.get("3")).toContain("Offer is available for new Apple Music subscribers with a new eligible device for a limited time only.");
    expect(byMarker.get("4")).toContain("Free Apple TV access for students ends when you no longer qualify or do not renew your Apple Music Student subscription.");
    expect(byMarker.get("5")).toBe("AutoMix requires a compatible Apple device running iOS 26, iPadOS 26, visionOS 26 or macOS 26 or later, or CarPlay running the latest software.");
    expect(byMarker.get("9")).toBe("Apple Music Sing is supported on iPhone 11 and later and iPhone SE (2nd generation and later) using iOS 16.2 or later; iPad models using iPadOS 16.2 or later; and Apple TV 4K (3rd generation).");
    expect(byMarker.get("10")).toContain("Lyrics Pronunciation is available for selected songs in the following scripts: Cantonese to Jyutping");
    expect(byMarker.get("11")).toBe("Microphone, reactions and visual effects features are supported on iPhone SE (2nd generation and later) and iPhone 11 and later when using Apple Music Sing on Apple TV 4K (3rd generation), running the latest operating system software. Additional participants can join without a subscription.");
    expect(byMarker.get("12")).toContain("Users in Cameroon, China mainland, Malawi, Mali, Russia, Türkiye, United Arab Emirates and Uruguay cannot collaborate.");
    expect(mus.credits).toEqual([
      "\u201cAll Of Me\u201d written by Abby Keen, Dyo, Neo Jessica Joshua, PRGRSHN.",
      "\u201cILY\u201d written by Daniel Rondon, Davide Grigolo, Juan David Loaiza \u201cKapo\u201d, Juan Diego Medina V\u00e9lez, Julian Turizo, Julio \u201cBati\u201d Emmanuel Batista Ramos, Juli\u00e1n Turizo Zapata, Michele Zocca, Miguel Angel Diaz \u201cMiguelangel\u201d, Miguel Angel Diaz Velez, Myke Towers, Orlando J. Cepeda Matos, TORRES MICHAEL.",
    ]);
  });

  it("restores the measured working-with intro (M-3)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const working = sections(mus, "partners")[0];
    if (working?.kind !== "partners") throw new Error("missing partners");
    expect(working.intro).toBe("Apple Music supports artists with tools to create, release, promote and measure music across a global stage. Celebrate big moments with your fans with unique Shareable Milestones for plays, Shazam count and playlist adds. Discover all the ways to showcase content on Apple Music \u2014 including MusicKit, RSS feeds, widgets, brand guidelines, badge art and more.");
  });

  it("models the 10-name devices band with its per-tile store links (M-4)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const devices = sections(mus, "devices")[0];
    if (devices?.kind !== "devices") throw new Error("missing devices");
    expect(devices.devices.map((d) => d.name)).toEqual([
      "iPhone", "iPad", "Apple Watch", "Mac", "Apple Vision Pro", "HomePod",
      "Apple TV 4K", "CarPlay", "Android", "PC",
    ]);
    expect(devices.devices[7]?.link).toEqual({ label: "Find compatible vehicles", href: "https://www.apple.com/sg/ios/carplay/available-models/" });
    expect(devices.devices[8]?.link).toEqual({ label: "Download on Google Play", href: "https://play.google.com/store/apps/details?id=com.apple.android.music" });
    expect(devices.devices[9]?.link).toEqual({ label: "Download on Microsoft Store", href: "https://apps.microsoft.com/detail/9pfhdd62mxs1" });
    expect(devices.links).toEqual([{ label: "Set up your device", href: "https://support.apple.com/en-sg/HT211087" }]);
  });

  it("restores the FAQ second paragraphs + the four answer links (M-5)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const faq = sections(mus, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    expect(faq.rows[0]?.a).toContain("Your iTunes library is still yours. You can access your entire collection from Apple Music or from iTunes for macOS or Windows.");
    expect(faq.rows[1]?.ctas).toEqual([{ label: "music.apple.com/sg", href: "https://music.apple.com/sg/" }]);
    expect(faq.rows[4]?.ctas).toEqual([{ label: "Type to Siri", href: "https://www.apple.com/sg/accessibility/hearing/" }]);
    expect(faq.rows[5]?.a).toContain("Apple Music subscribers using the latest version of Apple Music on iPhone, iPad, Mac or Apple TV 4K can listen to thousands of Dolby Atmos music tracks");
    expect(faq.rows[5]?.ctas).toEqual([{ label: "support.apple.com/en-sg/HT212182", href: "https://support.apple.com/en-sg/HT212182" }]);
    expect(faq.rows[6]?.a).toContain("Turn on lossless audio in Settings > Music > Audio Quality.");
    expect(faq.rows[6]?.ctas).toEqual([{ label: "support.apple.com/en-sg/HT212183", href: "https://support.apple.com/en-sg/HT212183" }]);
  });

  it("models the per-block light/dark alternation (M-6)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const blocks = sections(mus, "blocks")[0];
    if (blocks?.kind !== "blocks") throw new Error("missing blocks");
    expect(blocks.items.map((i) => i.theme ?? "dark")).toEqual([
      "dark", "light", "dark", "light", "light", "dark",
    ]);
  });

  it("models the trial tiles' lead lines + the Compare-plans link (M-7)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    const pricing = sections(mus, "pricing")[0];
    if (pricing?.kind !== "pricing") throw new Error("missing pricing");
    expect(pricing.compare).toEqual({ label: "Compare plans", href: "#/apple-music" });
    expect(pricing.tiles.map((t) => t.lead)).toEqual([
      "One month free", "One month free", "Three months free", "Apple Music and Apple TV",
    ]);
    expect(pricing.tiles[0]?.copyParts).toEqual(["Sign up today and start listening for free."]);
    expect(pricing.tiles[3]?.copyParts).toEqual(["Students get one month of Apple Music free, plus access to Apple TV."]);
  });

  it("models the dark localnav theme (M-8)", () => {
    const mus = SERVICE_PAGES["apple-music"];
    if (!mus) throw new Error("unreachable");
    expect(mus.localnav).toEqual({
      wordmark: "Apple Music",
      cta: { label: "Try it free*", href: "https://music.apple.com/sg/home" },
      pill: "neutral",
      theme: "dark",
    });
  });
});

describe("SERVICE_PAGES (the session-21 D25 page — iCloud+)", () => {
  it("models the seven page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual([
      "apple-tv", "apple-books", "apple-arcade", "apple-podcasts", "apple-fitness", "apple-music", "icloud",
    ]);
    expect(SERVICE_PAGES["icloud"]?.title).toBe("iCloud+");
  });

  it("models the iCloud localnav: the wordmark + the blue nav pill, no ribbon (D25)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    expect(ic.localnav).toEqual({
      wordmark: "iCloud+",
      cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
      pill: "blue",
    });
    expect(sections(ic, "promo").filter((s) => s.kind === "promo" && s.theme === undefined)).toHaveLength(0);
  });

  it("models the light hero: the large mark + subhead + the compact blue pill (D25)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const hero = sections(ic, "hero")[0];
    if (hero?.kind !== "hero") throw new Error("missing hero");
    expect(hero.theme).toBe("light");
    expect(hero.pill).toBe("blue");
    expect(hero.pillSize).toBe("compact");
    expect(hero.markScale).toBe("large");
    expect(hero.h1).toBe("iCloud+");
    expect(hero.statement).toBe("All the storage you need. And then fun.");
    expect(hero.subhead).toEqual([
      "Subscribers get Apple TV and Apple Arcade included.",
      { footnote: "*" },
    ]);
    expect(hero.intro).toBeNull();
    expect(hero.ctas).toEqual([
      { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
    ]);
  });

  it("models the plans band: the head + the marked intro + the five chips (D25)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const plans = sections(ic, "plans")[0];
    if (plans?.kind !== "plans") throw new Error("missing plans");
    expect(plans.heading).toBe("Find your fit.");
    expect(plans.intro).toEqual([
      "iCloud automatically keeps all your photos, files and more backed up and available anywhere you go.",
      { footnote: "1" },
      " And with iCloud+, you\u2019ll get additional storage and enhanced privacy features, and Apple TV and Apple Arcade included. You can even share your plan with up to five other family members at no extra cost.",
      { footnote: "2" },
    ]);
    expect(plans.chips.map((c) => c.name)).toEqual(["50GB", "200GB", "2TB", "6TB", "12TB"]);
    expect(plans.chips[0]?.price).toBe("S$1.48/month per month");
    expect(plans.chips[0]?.copy).toBe("Storage for thousands of photos, videos and files.");
    expect(plans.chips[2]?.price).toBe("S$13.98/month per month");
    expect(plans.chips[4]?.copy).toBe("Perfect for users managing media archives, projects and multiple devices.");
    expect(plans.chips[3]?.cta.label).toBe("Get started");
  });

  it("models the New promo panel with its bold lead (D25)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const promo = sections(ic, "promo")[0];
    if (promo?.kind !== "promo") throw new Error("missing promo");
    expect(promo.eyebrow).toBe("New");
    expect(promo.lead).toBe("Apple TV and Apple Arcade.");
    expect(promo.copy).toContain("iCloud+ subscribers now get full access to all the exclusive shows and movies on Apple TV and hundreds of fun games on Apple Arcade \u2014 all without ads.");
    expect(promo.footnote).toBe("*");
    expect(promo.cta).toBeNull();
    expect(promo.theme).toBe("light");
    expect(promo.variant).toBe("panel");
  });

  it("models the four mosaic bands + the closing tiles (D25)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const mosaics = sections(ic, "mosaic");
    expect(mosaics).toHaveLength(5);
    const b1 = mosaics[0];
    if (b1?.kind !== "mosaic") throw new Error("missing mosaic");
    expect(b1.heading).toBe("Everything that matters. Saved and sound.");
    expect(b1.tiles.map((t) => t.lead)).toEqual([
      "iCloud\u00a0Photos.", "Shared Albums.", "iCloud\u00a0Drive.", "iCloud Backup.", "Restore.",
    ]);
    expect(b1.tiles[1]?.lead).toBe("Shared Albums.");
    expect(b1.tiles[1]?.extra?.[0]?.lead).toBe("Shared Photo Library.");
    expect(b1.tiles[0]?.copy[0]).toContain("Keep a lifetime of high-res photos and videos securely stored in iCloud");
    expect(b1.tiles[0]?.copy).toContainEqual({ footnote: "3" });
    expect(b1.tiles[3]?.copy).toContainEqual({ footnote: "1" });
    const b3 = mosaics[2];
    if (b3?.kind !== "mosaic") throw new Error("missing b3");
    expect(b3.heading).toBe("More privacy.More protection.More peace of mind.");
    expect(b3.tiles[1]?.art?.kind).toBe("emails");
    expect(b3.tiles[0]?.links).toEqual([
      { label: "Learn how Private Relay protects your privacy online (PDF)", href: "https://www.apple.com/sg/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf" },
    ]);
    const b4 = mosaics[3];
    if (b4?.kind !== "mosaic") throw new Error("missing b4");
    expect(b4.heading).toBe("Stay connected. From small stuff to big events.");
    expect(b4.tiles[2]?.art?.kind).toBe("chat");
    expect(b4.tiles[0]?.links).toEqual([
      { label: "Learn more", href: "https://learn.icloud.apple/invites" },
    ]);
    const closing = mosaics[4];
    if (closing?.kind !== "mosaic") throw new Error("missing closing");
    expect(closing.heading).toBeNull();
    expect(closing.tiles.map((t) => t.head)).toEqual(["Family Sharing", "Privacy"]);
    expect(closing.tiles[0]?.link).toEqual({ label: "Learn more about Family Sharing", href: "https://www.apple.com/sg/family-sharing/" });
    expect(closing.tiles[1]?.link).toEqual({ label: "Learn more about Privacy", href: "https://www.apple.com/sg/privacy/" });
  });

  it("models the six-column plan table in the scroll row (D25)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const table = sections(ic, "plantable")[0];
    if (table?.kind !== "plantable") throw new Error("missing plantable");
    expect(table.heading).toBe("Choose the plan that\u2019s right for you.");
    expect(table.lead).toBe("All iCloud+ plans can be shared with up to five other family members at no extra cost.");
    expect(table.layout).toBe("scroll");
    expect(table.columns.map((c) => c.name)).toEqual([
      "iCloud 5GB", "iCloud+ 50GB", "iCloud+ 200GB", "iCloud+ 2TB", "iCloud+ 6TB", "iCloud+ 12TB",
    ]);
    expect(table.columns[0]?.price).toBe("Free");
    expect(table.columns[0]?.cta).toBeUndefined();
    expect(table.columns[0]?.bullets).toEqual([["Back up and sync your data across your devices", { footnote: "1" }]]);
    expect(table.columns[1]?.bullets[1]).toEqual(["Apple TV and Apple Arcade included", { footnote: "*" }]);
    expect(table.columns[1]?.bullets[2]).toEqual(["iCloud Private Relay,", { footnote: "4" }, " Hide My Email and Custom Email Domain"]);
    expect(table.columns[3]?.price).toBe("S$13.98/month per month");
    expect(table.columns[5]?.cta?.label).toBe("Get started");
  });

  it("models the 6-row FAQ with its answer links + the seven footnotes (D25)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const faq = sections(ic, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    expect(faq.rows).toHaveLength(6);
    expect(faq.rows[0]?.q).toBe("What is iCloud+?");
    expect(faq.rows[2]?.ctas).toEqual([
      { label: "Learn how to share iCloud storage with your family", href: "https://support.apple.com/en-sg/108783" },
    ]);
    expect(faq.rows[3]?.q).toBe("Is there a free version of iCloud?");
    expect(faq.rows[4]?.a).toContain("Apple TV is included at no extra cost with your iCloud+ subscription.");
    expect(faq.rows[4]?.a).toContain("Watch Apple TV on the Apple TV app, which is already on your favourite devices.");
    expect(faq.rows[4]?.ctas).toEqual([
      { label: "Learn more", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
      { label: "Learn more", href: "https://support.apple.com/en-sg/guide/tvplus/welcome/web" },
    ]);
    expect(faq.rows[5]?.q).toBe("What is Apple Arcade and how do I access it?");
    expect(ic.footnotes).toHaveLength(7);
    expect(ic.footnotes.map((f) => f.marker)).toEqual(["*", "1", "2", "3", "4", "5", "6"]);
    expect(ic.footnotes[0]?.text).toContain("Subscription required. The Apple TV subscription included with iCloud+");
  });

  it("round-trips every internal href through the router (D25, the T8 guard)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    for (const href of collectText(ic).filter((t) => t.startsWith("#/"))) {
      expect(routeable(href), href).toBe(true);
    }
  });
});

describe("SERVICE_PAGES (the session-22 fidelity fixes — the s22 audit M-1/M-2/M-3 + the NBSP census)", () => {
  it("splits the HomeKit tile's copy at the measured mid-text footnote 5 (M-1)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const b3 = sections(ic, "mosaic")[2];
    if (b3?.kind !== "mosaic") throw new Error("missing b3");
    const homekit = b3.tiles[2];
    if (!homekit) throw new Error("missing homekit tile");
    // the reference measures ONE marker, a sup directly after "from anywhere."
    // (.scratch/s22/final-probe.json homekitFull + the innerHTML capture) —
    // the shipped model baked the "5" into the copy string AND appended a
    // trailing footnote part (a duplicated marker)
    expect(homekit.copy).toEqual([
      "Any activity detected by your security cameras will be recorded, analysed on your home hub device and uploaded to iCloud so you can view it in the Home app from anywhere.",
      { footnote: "5" },
      " Footage is end-to-end encrypted, so you can trust that only the people you choose can access it.",
    ]);
    expect(homekit.copy[0]).not.toContain("anywhere.5");
  });

  it("carries the measured 700-weight plan-table head on iCloud+ only (M-2)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const table = sections(ic, "plantable")[0];
    if (table?.kind !== "plantable") throw new Error("missing plantable");
    expect(table.headWeight).toBe(700);
    // Music's own head measures 56px/600 (music-reverify3) — the default
    // stays 600 so the Music page is byte-stable
    const music = SERVICE_PAGES["apple-music"];
    if (!music) throw new Error("unreachable");
    const musicTable = sections(music, "plantable")[0];
    if (musicTable?.kind !== "plantable") throw new Error("missing music plantable");
    expect(musicTable.headWeight).toBeUndefined();
  });

  it("carries the Apple Invites lead marker + the full measured copy (M-3)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const b4 = sections(ic, "mosaic")[3];
    if (b4?.kind !== "mosaic") throw new Error("missing b4");
    const invites = b4.tiles[0];
    if (!invites) throw new Error("missing invites tile");
    // the reference renders the marker INSIDE the strong lead:
    // <strong>Apple&nbsp;Invites.<sup>6</sup></strong> Create unique…
    expect(invites.lead).toBe("Apple\u00a0Invites.");
    expect(invites.leadFootnote).toBe("6");
    // the shipped copy truncated at "…bring your event to life." — the
    // measured copy continues through the iCloud+ subscription sentence
    const joined = invites.copy.map((p) => (typeof p === "string" ? p : `{${p.footnote}}`)).join("");
    expect(joined).toContain("Then send it to all your guests and track their RSVPs.");
    expect(joined).toContain("It’s everything you need to get the party started, and it’s included in your iCloud+ subscription.");
    expect(joined).toContain("Pick a background or use Apple\u00a0Intelligence to generate an image");
    expect(joined).toContain("Use Apple\u00a0Music, Photos, Maps and more to bring your event to life.");
  });

  it("carries the b2 band's measured section intro with the Visit link (M-4)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const b2 = sections(ic, "mosaic")[1];
    if (b2?.kind !== "mosaic") throw new Error("missing b2");
    expect(b2.heading).toBe("Your everyday essentials, available everywhere.");
    expect(b2.intro?.lead).toBe("iCloud.com.");
    expect(b2.intro?.copy).toEqual([
      "Easily view, manage, edit and share what you have stored in iCloud from any browser, on any device. And with the iCloud for Windows app, you can access photos and files you’ve saved to iCloud directly from your\u00a0PC.",
    ]);
    expect(b2.intro?.link).toEqual({ label: "Visit iCloud.com", href: "https://www.icloud.com" });
    // the six tiles stay as shipped
    expect(b2.tiles).toHaveLength(6);
  });

  it("carries the Arcade FAQ answer's measured three-step list (M-5)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const faq = sections(ic, "faq")[0];
    if (faq?.kind !== "faq") throw new Error("missing faq");
    const arcadeRow = faq.rows[5];
    if (!arcadeRow) throw new Error("missing arcade row");
    expect(arcadeRow.steps).toEqual([
      "On your iPhone or iPad: Open the App\u00a0Store or Apple\u00a0Games app and go to the Arcade tab at the bottom of the\u00a0screen.",
      "On your Mac: Open the App Store or Games app and go to the Arcade\u00a0tab.",
      "On your Apple\u00a0TV\u00a04K: Open the Arcade app, or open the App\u00a0Store and go to the Arcade tab at the top of the\u00a0screen.",
    ]);
  });

  it("preserves the measured NBSPs on the ladder heads (the s22 census, L-1)", () => {
    const ic = SERVICE_PAGES["icloud"];
    if (!ic) throw new Error("unreachable");
    const hero = sections(ic, "hero")[0];
    if (hero?.kind !== "hero") throw new Error("missing hero");
    expect(hero.statement).toBe("All the storage you\u00a0need. And then fun.");
    expect(hero.subhead).toContain("Subscribers get Apple TV and Apple Arcade included.");
    const table = sections(ic, "plantable")[0];
    if (table?.kind !== "plantable") throw new Error("missing plantable");
    expect(table.heading).toBe("Choose the plan that\u2019s right for\u00a0you.");
    expect(table.lead).toBe("All iCloud+ plans can be shared with up to five other family members at no extra\u00a0cost.");
    const closing = sections(ic, "mosaic")[4];
    if (closing?.kind !== "mosaic") throw new Error("missing closing");
    expect(closing.tiles[0]?.head).toBe("Family\u00a0Sharing");
    expect(closing.tiles[0]?.link?.label).toBe("Learn more about Family\u00a0Sharing");
  });
});

describe("SERVICE_PAGES (the session-22 F-3 localnav sweep — TV/Books/Arcade/Podcasts)", () => {
  it("carries the Apple TV dark localnav with the white-gradient Stream-now pill", () => {
    const tv = SERVICE_PAGES["apple-tv"];
    if (!tv) throw new Error("unreachable");
    expect(tv.localnav).toEqual({
      wordmark: "Apple TV",
      cta: { label: "Stream now", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
      pill: "white",
      theme: "dark",
    });
  });

  it("carries the Apple Books light localnav with the orange Open-the-app pill", () => {
    const books = SERVICE_PAGES["apple-books"];
    if (!books) throw new Error("unreachable");
    expect(books.localnav).toEqual({
      wordmark: "Apple Books",
      cta: { label: "Open the app", href: "ibooks://" },
      pill: "orange",
    });
  });

  it("carries the Apple Arcade dark localnav with the red Get-started pill + the hero scroll", () => {
    const arcade = SERVICE_PAGES["apple-arcade"];
    if (!arcade) throw new Error("unreachable");
    expect(arcade.localnav).toEqual({
      wordmark: "Apple Arcade",
      cta: { label: "Get started", href: "#/apple-arcade" },
      pill: "red",
      theme: "dark",
      scrollTarget: "service-hero",
    });
  });

  it("carries the Apple Podcasts dark localnav with the purple-on-white Open-the-app pill", () => {
    const podcasts = SERVICE_PAGES["apple-podcasts"];
    if (!podcasts) throw new Error("unreachable");
    expect(podcasts.localnav).toEqual({
      wordmark: "Apple Podcasts",
      cta: { label: "Open the app", href: "podcasts://" },
      pill: "purple",
      theme: "dark",
    });
  });

  it("keeps the three shipped localnavs byte-stable (Fitness/Music/iCloud)", () => {
    const fitness = SERVICE_PAGES["apple-fitness"];
    const music = SERVICE_PAGES["apple-music"];
    const icloud = SERVICE_PAGES["icloud"];
    if (!fitness || !music || !icloud) throw new Error("unreachable");
    expect(fitness.localnav?.pill).toBe("green");
    expect(fitness.localnav?.theme).toBeUndefined();
    expect(music.localnav?.pill).toBe("neutral");
    expect(music.localnav?.theme).toBe("dark");
    expect(icloud.localnav?.pill).toBe("blue");
    expect(icloud.localnav?.scrollTarget).toBeUndefined();
  });
});
