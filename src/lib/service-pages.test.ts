import { describe, expect, it } from "vitest";
import { parseHash, routeHref } from "./router";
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
  it("models the two page ids the services chapternav routes to", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books"]);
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
    expect(hero.intro).toMatchObject({
      pre:
        "Apple Books is the single destination for you to find and dive into ebooks you love and will love next. Browse curated collections and get personalised recommendations. Share your books with up to five family members.",
      footnote: "*",
      post: "All with no subscription or monthly commitment.",
    });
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
    expect(features.items[1]?.copy).toContain("iCloud syncs your progress.");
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
        expect(href, `${page.id}: ${href}`).not.toMatch(/[?&](itscg|itsct|cmp|emc)=/);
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

  it("keys the two pages on the ids the router factory mints", () => {
    expect(Object.keys(SERVICE_PAGES)).toEqual(["apple-tv", "apple-books"]);
    expect(parseHash(routeHref.service("apple-tv")).name).toBe("service");
    expect(parseHash(routeHref.service("apple-books")).name).toBe("service");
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
});
