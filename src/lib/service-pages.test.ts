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
  it("models the page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books", "apple-arcade", "apple-podcasts"]);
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
      href: "#/info/icloud",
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
      href: "#/info/icloud",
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
    for (const page of Object.values(SERVICE_PAGES)) {
      for (const href of collectText(page).filter((t) => t.startsWith("https://"))) {
        expect(href, `${page.id}: ${href}`).not.toMatch(/[?&](itscg|itsct|cmp|emc|cid)=/);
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
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books", "apple-arcade", "apple-podcasts"]);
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
    const offenders = texts
      .filter((t) => !t.startsWith("http"))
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
            if (/(Explicit|New Release|New Episode)$/.test(card.title)) offenders.push(card.title);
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
  it("models the four page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books", "apple-arcade", "apple-podcasts"]);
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
      { label: "Get started", href: "#/info/icloud" },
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
        expect(c.badge, c.title).toBeTruthy();
        expect(c.cta).toBe("Get started");
        expect(c.href).toMatch(/^https:\/\/apps\.apple\.com\/sg\/app\/[a-z0-9-]+\/id\d+$/);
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
      href: "#/info/icloud",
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
        expect(c.badge === null || c.badge === "Explicit", c.title).toBe(true);
        expect(c.subtitle, c.title).toBeTruthy();
        expect(c.cta).toBe("Listen now");
        // the measured catalogue includes URL-encoded Chinese slugs (SG-local shows)
        expect(c.href).toMatch(/^https:\/\/podcasts\.apple\.com\/sg\/podcast\/[a-zA-Z0-9%-]+\/id\d+$/);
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
    const rog = cards.find((c) => c.title.includes("Rogan") || c.subtitle === "Joe Rogan");
    if (!rog) throw new Error("missing card");
    expect(rog).toMatchObject({ title: "The Joe Rogan Experience", badge: "Explicit", subtitle: "Joe Rogan" });
    const tu = cards.find((c) => c.title.includes("\u51F9\u51F8") || c.subtitle === "\u51F9\u51F8\u7535\u6CE2");
    if (!tu) throw new Error("missing card");
    expect(tu).toMatchObject({ title: "\u51F9\u51F8\u7535\u6CE2", badge: "Explicit", subtitle: "\u51F9\u51F8\u7535\u6CE2" });
    // the M-2 class itself: no title ends with a badge join
    for (const c of cards) expect(c.title.endsWith("Explicit"), c.title).toBe(false);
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
