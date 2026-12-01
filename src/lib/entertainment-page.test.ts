import { describe, expect, it } from "vitest";
import { parseHash } from "./router";
import {
  ENTERTAINMENT_INFO_LABELS,
  ENTERTAINMENT_PAGE,
  type EntertainmentServiceCard,
} from "./entertainment-page";

const routeable = (href: string): boolean => {
  const route = parseHash(href);
  return route.name !== "not-found";
};

/** Collects every string in the model tree (the shared fidelity-collector). */
const collectText = (value: unknown, out: string[] = []): string[] => {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) collectText(v, out);
  else if (value && typeof value === "object") for (const v of Object.values(value)) collectText(v, out);
  return out;
};

describe("ENTERTAINMENT_PAGE (the reference's measured /sg/services/ family)", () => {
  it("models the hero and the document title family (session-16 D20)", () => {
    expect(ENTERTAINMENT_PAGE.h1).toBe("Meet the A-list of entertainment.");
    expect(ENTERTAINMENT_PAGE.intro).toContain("Award‑winning movies. Binge‑worthy programmes.");
    // F-20b (s40, live census 2026-12-01): the hero's three measured NBSP
    // joins — "Spatial Audio", "here —", "on Apple" ("on Apple" landed
    // with D20; the s40 census re-measured all three) — pinned whole
    expect(ENTERTAINMENT_PAGE.intro).toBe(
      "Award‑winning movies. Binge‑worthy programmes. Your favourite music mastered in Spatial Audio. And the most epic collection of mobile games. The best entertainment and experiences live here — only on Apple.",
    );
  });

  it("models the Apple One banner with its footnote marker", () => {
    expect(ENTERTAINMENT_PAGE.banner.copy).toBe("Get Apple TV and Apple Arcade with an iCloud+ subscription.");
    expect(ENTERTAINMENT_PAGE.banner.footnote).toBe("*");
    expect(ENTERTAINMENT_PAGE.banner.cta.label).toBe("Learn more");
    expect(ENTERTAINMENT_PAGE.banner.cta.href).toBe("#/icloud");
  });

  it("models the seven-chip chapternav in the measured order", () => {
    expect(ENTERTAINMENT_PAGE.chapternav.map((c) => c.label)).toEqual([
      "iCloud+",
      "Apple TV",
      "Apple Music",
      "Apple Arcade",
      "Apple Fitness+",
      "Apple Podcasts",
      "Apple Books",
    ]);
  });

  it("models the five service sections with measured h2/h3 and CTAs", () => {
    const services = ENTERTAINMENT_PAGE.services;
    // F-20b (s40): "Apple TV" (measured since D21) + "Apple Fitness+"
    // (the s40 re-byte); Music/Arcade/Podcasts stay regular (measured)
    expect(services.map((s) => s.name)).toEqual([
      "Apple TV",
      "Apple Music",
      "Apple Arcade",
      "Apple Fitness+",
      "Apple Podcasts",
    ]);
    const tv = services[0];
    if (tv?.id !== "apple-tv") throw new Error("unreachable");
    expect(tv.subhead).toBe("Stream award-winning Apple Originals on every screen.");
    expect(tv.primaryCta.label).toBe("Get started");
    expect(tv.primaryCta.href).toBe("https://tv.apple.com/sg");
    // session-17 D21: the reference's Apple TV Learn-more destination is the
    // per-service page — re-routed off the (now de-listed) info slug
    expect(tv.learnCta.href).toBe("#/apple-tv");
    expect(tv.cardCta).toBe("Stream now");
    const music = services[1];
    if (music?.id !== "apple-music") throw new Error("unreachable");
    // the reference's own superscript markers are modeled as footnote fields
    expect(music.subhead).toBe("All music. Highest audio quality.");
    expect(music.subheadFootnote).toBe("1");
    expect(music.subheadAfter).toBe(" Zero ads.");
    expect(music.primaryCta.label).toBe("Try it free");
    expect(music.primaryCta.footnote).toBe("2");
    const arcade = services[2];
    if (arcade?.id !== "apple-arcade") throw new Error("unreachable");
    expect(arcade.subhead).toBe("The best collection of mobile games, now in the Apple Games app.");
    const fitness = services[3];
    if (fitness?.id !== "apple-fitness") throw new Error("unreachable");
    expect(fitness.primaryCta.footnote).toBe("3");
    expect(fitness.subhead).toBe("From Strength to Meditation, there’s something for everyone.");
    const podcasts = services[4];
    if (podcasts?.id !== "apple-podcasts") throw new Error("unreachable");
    expect(podcasts.primaryCta.label).toBe("Open the app");
  });

  it("carries the five measured rail card sets (20/7/30/27/26)", () => {
    const counts = ENTERTAINMENT_PAGE.services.map((s) => s.cards.length);
    expect(counts).toEqual([20, 7, 30, 27, 26]);
    const first = ENTERTAINMENT_PAGE.services[0]?.cards[0] as EntertainmentServiceCard;
    expect(first.title).toBe("Where’s Wanda?");
    expect(first.subtitle).toBe("Drama");
    expect(first.art).toBe("rgb(91,84,68)");
    expect(first.href.startsWith("https://tv.apple.com/sg/")).toBe(true);
    // the fitness rail's same-named pair: two distinct workouts, distinct hrefs
    const fitness = ENTERTAINMENT_PAGE.services[3]?.cards ?? [];
    const christian = fitness.filter((c) => c.title === "Meditation with Christian");
    expect(christian).toHaveLength(2);
    expect(new Set(christian.map((c) => c.href)).size).toBe(2);
    // every card carries an art colour and an external href
    for (const service of ENTERTAINMENT_PAGE.services) {
      for (const card of service.cards) {
        expect(card.art, `${service.name} / ${card.title}`).toMatch(/^(rgb\(|#)/);
        expect(card.href, `${service.name} / ${card.title}`).toMatch(/^https:\/\//);
        expect(card.subtitle.length, `${service.name} / ${card.title}`).toBeGreaterThan(0);
      }
    }
  });

  it("models the Apple One section and the four measured footnotes", () => {
    expect(ENTERTAINMENT_PAGE.appleOne.heading).toBe("All the storage you need. Now with Apple TV and Apple Arcade included.");
    expect(ENTERTAINMENT_PAGE.appleOne.footnote).toBe("*");
    expect(ENTERTAINMENT_PAGE.appleOne.cta.href).toBe("#/icloud");
    expect(ENTERTAINMENT_PAGE.footnotes.map((f) => f.marker)).toEqual(["*", "1", "2", "3"]);
    for (const f of ENTERTAINMENT_PAGE.footnotes) {
      expect(f.text.length, f.marker).toBeGreaterThan(30);
    }
    expect(ENTERTAINMENT_PAGE.footnotes[0]?.text).toContain("Subscription required.");
    expect(ENTERTAINMENT_PAGE.footnotes[2]?.text).toContain("S$11.98/month after free trial");
    expect(ENTERTAINMENT_PAGE.footnotes[3]?.text).toContain("S$9.98/month after trial");
  });

  it("round-trips every internal href through parseHash (the T8 guard)", () => {
    for (const chip of ENTERTAINMENT_PAGE.chapternav) {
      expect(routeable(chip.href), chip.label).toBe(true);
    }
    for (const service of ENTERTAINMENT_PAGE.services) {
      expect(routeable(service.learnCta.href), service.name).toBe(true);
    }
    expect(routeable(ENTERTAINMENT_PAGE.banner.cta.href)).toBe(true);
    expect(routeable(ENTERTAINMENT_PAGE.appleOne.cta.href)).toBe(true);
  });

  it("exposes exactly every info-routed label for the INFO_TITLES derivation (the S12-1 guard, slug space)", () => {
    const infoHrefs = new Set(
      [
        ...ENTERTAINMENT_PAGE.chapternav.map((c) => c.href),
        ...ENTERTAINMENT_PAGE.services.map((s) => s.learnCta.href),
        ENTERTAINMENT_PAGE.banner.cta.href,
        ENTERTAINMENT_PAGE.appleOne.cta.href,
      ].filter((href) => href.startsWith("#/info/")),
    );
    expect(new Set(ENTERTAINMENT_INFO_LABELS.map((l) => l.href))).toEqual(infoHrefs);
    for (const { label } of ENTERTAINMENT_INFO_LABELS) {
      expect(label.length).toBeGreaterThan(0);
    }
  });

  it("keeps the longest label well under the router's 130-char slug cap", () => {
    let longest = 0;
    for (const { label } of ENTERTAINMENT_INFO_LABELS) {
      longest = Math.max(
        longest,
        label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").length,
      );
    }
    expect(longest).toBeLessThanOrEqual(130);
  });
});

describe("ENTERTAINMENT_PAGE text fidelity (the S16 guard tier)", () => {
  const texts = collectText(ENTERTAINMENT_PAGE);

  it("no string joins words or sentences without a space (the br-join class, both directions)", () => {
    // “R&B” is the reference’s own genre contraction (measured twice on the
    // music rail) — neutralize the known contraction before testing, so the
    // guard stays strict for every other pattern; URLs are not running prose
    const offenders = texts
      .filter((t) => !t.startsWith("http"))
      .map((t) => t.replace(/R&B/g, "RB"))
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
