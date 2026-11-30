import { describe, expect, it } from "vitest";
import { CATEGORIES, PRODUCTS, getProduct, productsByCategory, searchCatalog } from "./catalog";

describe("catalog integrity", () => {
  it("has unique product ids", () => {
    const ids = PRODUCTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("assigns every product to a known category", () => {
    const known = new Set(CATEGORIES.map((c) => c.id));
    for (const p of PRODUCTS) expect(known.has(p.category)).toBe(true);
  });

  it("gives every option at least one choice with a unique id and a zero-delta default", () => {
    for (const p of PRODUCTS) {
      for (const opt of p.options) {
        expect(opt.choices.length).toBeGreaterThan(0);
        expect(new Set(opt.choices.map((c) => c.id)).size).toBe(opt.choices.length);
        expect(opt.choices[0]?.deltaSgd).toBe(0);
      }
    }
  });
});

describe("lookups", () => {
  it("finds a product by id and returns undefined otherwise", () => {
    expect(getProduct("airpods-pro-3")?.name).toBe("AirPods Pro 3");
    expect(getProduct("nope")).toBeUndefined();
  });

  it("filters by category", () => {
    const macs = productsByCategory("mac");
    expect(macs.length).toBeGreaterThan(0);
    expect(macs.every((p) => p.category === "mac")).toBe(true);
  });

  // F-6 (session 26): the mac catalog carries the reference's full measured
  // buy-mac line-up — 9 models, in the reference's shelf card order (fresh
  // .scratch/s26 capture; the two MacBook Pro entries were in swapped
  // catalog order before this landed).
  it("carries the reference's full nine-model mac line-up in its measured card order (F-6)", () => {
    expect(productsByCategory("mac").map((p) => p.id)).toEqual([
      "macbook-neo",
      "macbook-air",
      "macbook-pro-m6",
      "macbook-pro-proled",
      "imac",
      "mac-mini",
      "mac-studio",
      "studio-display",
      "studio-display-xdr",
    ]);
  });

  // The measured marketing-tile taglines carry onto the catalog entries
  // (the D6 catalog-text convention the existing Macs follow).
  it("carries the reference's measured marketing-tile taglines on the new macs (F-6)", () => {
    const taglines = new Map(productsByCategory("mac").map((p) => [p.id, p.tagline]));
    expect(taglines.get("macbook-neo")).toBe("The magic of Mac at a surprising price.");
    expect(taglines.get("macbook-air")).toBe("Thin. Fast. Powerful and portable.");
    expect(taglines.get("imac")).toBe("An all-in-one desktop for creativity and productivity.");
    expect(taglines.get("mac-mini")).toBe("The mini-est, most affordable Mac desktop.");
    expect(taglines.get("mac-studio")).toBe("Powerful performance and connectivity for pros.");
    expect(taglines.get("studio-display")).toBe("A 5K Retina display that’s perfect for Mac.");
    expect(taglines.get("studio-display-xdr")).toBe("The ultimate 5K Retina XDR display for creative and pro workflows.");
  });

  // F-7 (session 27): the ipad catalog carries the reference's full measured
  // buy-ipad line-up — 4 models, in the reference's "All models." shelf card
  // order (fresh .scratch/s27 capture: iPad Pro → iPad Air → iPad → iPad mini;
  // the existing iPad entry moves to third position to match).
  it("carries the reference's full four-model ipad line-up in its measured card order (F-7)", () => {
    expect(productsByCategory("ipad").map((p) => p.id)).toEqual([
      "ipad-pro",
      "ipad-air",
      "ipad",
      "ipad-mini",
    ]);
  });

  // The measured marketing-tile taglines carry onto the new ipad entries
  // (the D6 catalog-text convention; the tiles' measured text).
  it("carries the reference's measured marketing-tile taglines on the new ipads (F-7)", () => {
    const taglines = new Map(productsByCategory("ipad").map((p) => [p.id, p.tagline]));
    expect(taglines.get("ipad-pro")).toBe("The ultimate iPad experience with the most advanced technology.");
    expect(taglines.get("ipad-air")).toBe("Serious performance in a thin and light design.");
    expect(taglines.get("ipad-mini")).toBe("The full iPad experience in an ultra\u2011portable design.");
  });

  // F-8 (session 28): the iphone catalog carries the reference's full measured
  // buy-iphone line-up — 6 models, in the reference's "All models." shelf card
  // order (fresh .scratch/s28 capture: iPhone Duo → iPhone 18 Pro → iPhone
  // Air → iPhone 17 → iPhone 17e → iPhone 16; the existing Duo/18 Pro keep
  // their first two positions).
  it("carries the reference's full six-model iphone line-up in its measured card order (F-8)", () => {
    expect(productsByCategory("iphone").map((p) => p.id)).toEqual([
      "iphone-duo",
      "iphone-18-pro",
      "iphone-air",
      "iphone-17",
      "iphone-17e",
      "iphone-16",
    ]);
  });

  // The measured marketing-tile taglines carry onto the new iphone entries
  // (the D6 catalog-text convention; the tiles' measured text).
  it("carries the reference's measured marketing-tile taglines on the new iphones (F-8)", () => {
    const taglines = new Map(productsByCategory("iphone").map((p) => [p.id, p.tagline]));
    expect(taglines.get("iphone-air")).toBe("Incredibly light and thin with pro performance.");
    expect(taglines.get("iphone-17")).toBe("Powerful, durable and delightful.");
    expect(taglines.get("iphone-17e")).toBe("Feature stacked. Value packed.");
    expect(taglines.get("iphone-16")).toBe("Amazing performance. Durable design.");
  });

  // F-9 (session 29): the watch catalog carries the reference's full measured
  // buy-watch line-up — 5 models, in the reference's "All models." shelf card
  // order (fresh .scratch/s29 capture: Apple Watch Series 12 → Apple Watch
  // Ultra 4 → Apple Watch SE 3 → Apple Watch Hermès Series 12 → Apple Watch
  // Hermès Ultra 4; the existing Series 12 keeps its first position).
  it("carries the reference's full five-model watch line-up in its measured card order (F-9)", () => {
    expect(productsByCategory("watch").map((p) => p.id)).toEqual([
      "apple-watch-series-12",
      "apple-watch-ultra-4",
      "apple-watch-se-3",
      "apple-watch-hermes-series-12",
      "apple-watch-hermes-ultra-4",
    ]);
  });

  // The measured taglines carry onto the new watch entries: Ultra 4 / SE 3 from
  // the reference's watch-page line-up tiles, the two Hermès models from the
  // reference's Hermès collection page hero sections (the D6 convention).
  it("carries the reference's measured taglines on the new watches (F-9)", () => {
    const taglines = new Map(productsByCategory("watch").map((p) => [p.id, p.tagline]));
    expect(taglines.get("apple-watch-ultra-4")).toBe("The ultimate sports and adventure watch.");
    expect(taglines.get("apple-watch-se-3")).toBe("Essential health features at a great value.");
    expect(taglines.get("apple-watch-hermes-series-12")).toBe("Forged from a golden era.");
    expect(taglines.get("apple-watch-hermes-ultra-4")).toBe("Creativity taken to new depths.");
  });

  // The measured configurator option shapes (the s29 live captures): Ultra 4
  // carries the two titanium finishes + the 49mm fixed case + the reference's
  // four band styles; SE 3 the two finishes + the 40/44mm sizes + the strap
  // materials; the Hermès models their measured finishes + sizes + bands.
  it("carries the reference's measured option shapes on the new watches (F-9)", () => {
    const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
    const ultra = byId.get("apple-watch-ultra-4");
    const se = byId.get("apple-watch-se-3");
    const hermes = byId.get("apple-watch-hermes-series-12");
    const hermesUltra = byId.get("apple-watch-hermes-ultra-4");
    if (!ultra || !se || !hermes || !hermesUltra) throw new Error("F-9 watch products missing");
    expect(ultra.options.map((o) => o.label)).toEqual(["Case colour", "Case size", "Band style"]);
    expect(ultra.options[0]?.choices.map((c) => c.label)).toEqual(["Black Titanium", "Natural Titanium"]);
    expect(ultra.options[1]?.choices.map((c) => c.label)).toEqual(["49mm"]);
    expect(ultra.options[2]?.choices.map((c) => c.label)).toEqual([
      "Alpine Loop", "Trail Loop", "Ocean Band", "Titanium Milanese Loop",
    ]);
    expect(se.options.map((o) => o.label)).toEqual(["Finish", "Case size", "Strap"]);
    expect(se.options[0]?.choices.map((c) => c.label)).toEqual(["Midnight", "Starlight"]);
    expect(se.options[1]?.choices.map((c) => c.label)).toEqual(["40mm", "44mm"]);
    expect(se.options[1]?.choices[1]?.deltaSgd).toBe(40);
    expect(hermes.options[0]?.choices.map((c) => c.label)).toEqual(["Silver", "Radiant Gold"]);
    expect(hermes.options[1]?.choices.map((c) => c.label)).toEqual(["42mm", "46mm"]);
    expect(hermes.options[1]?.choices[1]?.deltaSgd).toBe(80);
    expect(hermes.options[2]?.choices.map((c) => c.label)).toEqual([
      "Satin Clou de Selle", "Rocabar Club", "Kilim Single Tour", "Toile H Single Tour", "Grand H", "Grand H Fin",
    ]);
    expect(hermesUltra.options[0]?.choices.map((c) => c.label)).toEqual(["Gris Titane"]);
    expect(hermesUltra.options[1]?.choices.map((c) => c.label)).toEqual([
      "Grand H Titane", "Scub’H Diving", "En Mer",
    ]);
  });

  // F-10 (session 30): the home catalog carries the reference's full measured
  // buy-home "Apple Home." shelf line-up — 4 models in the measured card order
  // (fresh .scratch/s30 capture: Apple HomeView → Apple TV 4K → HomePod mini 2
  // → HomePod; the existing HomeView/TV 4K keep their first two positions).
  it("carries the reference's full four-model home line-up in its measured card order (F-10)", () => {
    expect(productsByCategory("home").map((p) => p.id)).toEqual([
      "apple-homeview",
      "apple-tv-4k",
      "homepod-mini-2",
      "homepod",
    ]);
  });

  // The measured marketing-tile taglines carry onto the new home entries (the
  // D6 catalog-text convention; the reference's own line-up tile text).
  it("carries the reference's measured marketing-tile taglines on the new home models (F-10)", () => {
    const taglines = new Map(productsByCategory("home").map((p) => [p.id, p.tagline]));
    expect(taglines.get("homepod-mini-2")).toBe("Room-filling sound in a compact design.");
    expect(taglines.get("homepod")).toBe("Immersive, high-fidelity audio. Profound sound.");
  });

  // The measured configurator option shapes (the s30 live captures): mini 2
  // carries the reference's five colour finishes, HomePod the two; no deltas.
  it("carries the reference's measured option shapes on the new home models (F-10)", () => {
    const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
    const mini = byId.get("homepod-mini-2");
    const homepod = byId.get("homepod");
    if (!mini || !homepod) throw new Error("F-10 home products missing");
    expect(mini.options.map((o) => o.label)).toEqual(["Colour"]);
    expect(mini.options[0]?.choices.map((c) => c.label)).toEqual([
      "White", "Pink", "Blue", "Green", "Midnight",
    ]);
    expect(mini.options[0]?.choices.every((c) => c.deltaSgd === 0)).toBe(true);
    expect(homepod.options.map((o) => o.label)).toEqual(["Colour"]);
    expect(homepod.options[0]?.choices.map((c) => c.label)).toEqual(["White", "Midnight"]);
    expect(homepod.options[0]?.choices.every((c) => c.deltaSgd === 0)).toBe(true);
  });

  // F-11 (session 31): the airpods catalog carries the reference's full
  // measured /sg/airpods/ line-up — 4 models in the compare module's measured
  // order (fresh .scratch/s31 capture: AirPods 5 → AirPods 5 with Wireless
  // Charging Case → AirPods Pro 3 → AirPods Max 2; the existing Pro 3 keeps
  // its third position).
  it("carries the reference's full four-model airpods line-up in its measured order (F-11)", () => {
    expect(productsByCategory("airpods").map((p) => p.id)).toEqual([
      "airpods-5",
      "airpods-5-with-wireless-charging-case",
      "airpods-pro-3",
      "airpods-max-2",
    ]);
  });

  // The measured hero/tagline text carries onto the new entries (the D6
  // catalog-text convention; the reference's own hero and compare copy).
  it("carries the reference's measured taglines on the new airpods models (F-11)", () => {
    const byId = new Map(productsByCategory("airpods").map((p) => [p.id, p]));
    expect(byId.get("airpods-5")?.tagline).toBe("Discover the magic of Active Noise Cancellation.");
    expect(byId.get("airpods-5-with-wireless-charging-case")?.tagline).toBe(
      "Active Noise Cancellation, volume swipe and longer battery life.",
    );
    expect(byId.get("airpods-max-2")?.tagline).toBe("Listening. Remastered.");
  });

  // The measured configurator option shapes (the s31 live captures): the
  // Max 2 carries the reference's five flat-priced colour finishes; the two
  // AirPods 5 models ship no option group (the reference's buy pages carry
  // no colour choice for them, the Pro 3's own convention).
  it("carries the reference's measured option shapes on the new airpods models (F-11)", () => {
    const byId = new Map(productsByCategory("airpods").map((p) => [p.id, p]));
    const airpods5 = byId.get("airpods-5");
    const wcc = byId.get("airpods-5-with-wireless-charging-case");
    const max2 = byId.get("airpods-max-2");
    if (!airpods5 || !wcc || !max2) throw new Error("F-11 airpods products missing");
    expect(airpods5.options).toEqual([]);
    expect(wcc.options).toEqual([]);
    expect(max2.options.map((o) => o.label)).toEqual(["Colour"]);
    expect(max2.options[0]?.choices.map((c) => c.label)).toEqual([
      "Purple", "Blue", "Midnight", "Starlight", "Orange",
    ]);
    expect(max2.options[0]?.choices.every((c) => c.deltaSgd === 0)).toBe(true);
  });

  // The D6 illustrative pricing: exactly S$100 below the reference's measured
  // From prices (199/219/749 → 99/119/649 — the F-10 convention).
  it("carries the clone's D6 pricing on the new airpods models (F-11)", () => {
    const byId = new Map(productsByCategory("airpods").map((p) => [p.id, p]));
    expect(byId.get("airpods-5")?.basePrice).toBe(99);
    expect(byId.get("airpods-5-with-wireless-charging-case")?.basePrice).toBe(119);
    expect(byId.get("airpods-max-2")?.basePrice).toBe(649);
  });
});

describe("searchCatalog", () => {
  it("matches case-insensitively on name", () => {
    expect(searchCatalog("MACBOOK").some((p) => p.id === "macbook-pro-m6")).toBe(true);
  });

  it("matches on tagline text", () => {
    expect(searchCatalog("noise cancellation").map((p) => p.id)).toContain("airpods-pro-3");
  });

  it("returns nothing for blank or whitespace queries", () => {
    expect(searchCatalog("")).toEqual([]);
    expect(searchCatalog("   ")).toEqual([]);
  });

  it("treats regex metacharacters literally", () => {
    expect(() => searchCatalog("(.*[")).not.toThrow();
    expect(searchCatalog("(.*[")).toEqual([]);
  });

  it("caps the number of results", () => {
    expect(searchCatalog("a", 3).length).toBeLessThanOrEqual(3);
  });
});
