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
