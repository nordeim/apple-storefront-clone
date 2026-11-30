import { describe, expect, it } from "vitest";
import { PRODUCTS } from "./catalog";
import { PRODUCT_ALIASES, findProductId } from "./store-rails";
import { NAV_LINKS, flyoutSections, STORE_CHIPS } from "./site-content";
import { CATEGORY_RAILS, CATEGORY_RAIL_INFO_LABELS } from "./category-rails";
import { ACCESSORIES_CHAPTERNAV, ACCESSORIES_GALLERY, ACCESSORIES_CURATED } from "./accessories-page";
import { ACCESSORIES_CATEGORY_PAGES, ACCESSORIES_CATEGORY_INFO_LABELS } from "./accessories-category-pages";
import { MARKETING_PAGES, MARKETING_INFO_LABELS } from "./marketing-pages";
import { SERVICE_PAGES, SERVICE_INFO_LABELS } from "./service-pages";
import { AIRPODS_CHAPTERNAV, AIRPODS_HEROES, AIRPODS_COMPARE, AIRPODS_MUSIC } from "./airpods-page";
import { HERO_TILES, PROMO_TILES } from "./home-content";

// The s32 audit's I-4 — the cross-seam tripwire for the s31 lesson
// ("reference typography hides in the bytes"): a label that names a
// catalog product modulo whitespace but carries NBSP/U+2060 silently
// info-routes unless the alias map covers the exact byte spelling. The
// store-rails alias map is the only seam that normalizes; every other
// seam compares raw strings. This guard walks EVERY label-bearing seam
// and fails on any un-aliased NBSP/WJ product spelling BEFORE it ships.

const NBSP_OR_WJ = /[\u00A0\u2060]/;
const NORMALIZE = (label: string): string => label.replace(/[\u00A0\u2060]/g, " ");

/** Deep-walks a seam export collecting every `label` field's string value. */
function collectLabels(node: unknown, out: string[], seen = new Set<unknown>()): void {
  if (node === null || typeof node !== "object" || seen.has(node)) return;
  seen.add(node);
  if (Array.isArray(node)) {
    for (const item of node) collectLabels(item, out, seen);
    return;
  }
  const record = node as Record<string, unknown>;
  if (typeof record.label === "string") out.push(record.label);
  for (const key of Object.keys(record)) {
    if (key === "label") continue;
    collectLabels(record[key], out, seen);
  }
}

/** The detector: an NBSP/WJ label is a violation iff the whitespace-normalized
 * spelling routes to a catalog product but the raw byte spelling does not. */
function unAliasedProductSpellings(labels: readonly string[]): string[] {
  const canonicalProductNames = new Set<string>([
    ...PRODUCTS.map((p) => p.name),
    ...Object.keys(PRODUCT_ALIASES),
  ].map(NORMALIZE));
  return labels
    .filter((label) => NBSP_OR_WJ.test(label))
    .filter((label) => canonicalProductNames.has(NORMALIZE(label)))
    .filter((label) => findProductId(label) === undefined);
}

describe("the NBSP/WJ product-spelling tripwire (the s32 audit's I-4)", () => {
  it("detector self-check: a synthetic un-aliased NBSP product spelling fires it", () => {
    // "iPhone\u00A0Duo" names a product modulo whitespace but (deliberately)
    // has no alias covering the raw NBSP spelling.
    const bad = unAliasedProductSpellings(["iPhone\u00A0Duo"]);
    expect(bad).toEqual(["iPhone\u00A0Duo"]);
  });

  it("detector self-check: an ALIASED NBSP spelling does not fire it", () => {
    // "AirPods\u00A05" is covered by the store-rails alias map (the s31 fix).
    const ok = unAliasedProductSpellings(["AirPods\u00A05"]);
    expect(ok).toEqual([]);
  });

  it("every label-bearing seam is free of un-aliased NBSP/WJ product spellings", () => {
    const labels: string[] = [];
    for (const nav of NAV_LINKS) {
      for (const section of flyoutSections(nav)) collectLabels(section, labels);
    }
    collectLabels(STORE_CHIPS, labels);
    collectLabels(CATEGORY_RAILS, labels);
    collectLabels(CATEGORY_RAIL_INFO_LABELS, labels);
    collectLabels(ACCESSORIES_CHAPTERNAV, labels);
    collectLabels(ACCESSORIES_GALLERY, labels);
    collectLabels(ACCESSORIES_CURATED, labels);
    collectLabels(ACCESSORIES_CATEGORY_PAGES, labels);
    collectLabels(ACCESSORIES_CATEGORY_INFO_LABELS, labels);
    collectLabels(MARKETING_PAGES, labels);
    collectLabels(MARKETING_INFO_LABELS, labels);
    collectLabels(SERVICE_PAGES, labels);
    collectLabels(SERVICE_INFO_LABELS, labels);
    collectLabels(AIRPODS_CHAPTERNAV, labels);
    collectLabels(AIRPODS_HEROES, labels);
    collectLabels(AIRPODS_COMPARE, labels);
    collectLabels(AIRPODS_MUSIC, labels);
    collectLabels(HERO_TILES, labels);
    collectLabels(PROMO_TILES, labels);
    expect(labels.length).toBeGreaterThan(500); // the walk actually reached the seams
    const bad = unAliasedProductSpellings(labels);
    expect(bad, `un-aliased NBSP/WJ product spellings: ${bad.join(" | ")}`).toEqual([]);
  });
});
