import { describe, expect, it } from "vitest";
import { getProduct } from "./catalog";
import { parseHash } from "./router";
import { productPriceLabel } from "./store-rails";
import {
  AIRPODS_CHAPTERNAV,
  AIRPODS_COMPARE,
  AIRPODS_CONSIDER,
  AIRPODS_HEROES,
  AIRPODS_INFO_LABELS,
  AIRPODS_MUSIC,
} from "./airpods-page";

/** Every generated href must survive the router — the session-10 drift guard,
 *  applied to this seam from day one (the session-10 H-1 lesson). */
const routeable = (href: string): boolean => parseHash(href).name !== "not-found";

describe("AIRPODS_* (the reference's measured /sg/airpods/ marketing page)", () => {
  it("models the measured chapternav (six links)", () => {
    expect(AIRPODS_CHAPTERNAV.map((l) => l.label)).toEqual([
      "AirPods",
      "AirPods Pro",
      "AirPods Max",
      "Compare",
      "Accessories",
      "Apple Music",
    ]);
    expect(AIRPODS_CHAPTERNAV[0]?.note).toBe("New");
    for (const link of AIRPODS_CHAPTERNAV) {
      expect(routeable(link.href), link.label).toBe(true);
    }
    // the flyout's own routing: the Pro item is the clone's catalog product
    expect(AIRPODS_CHAPTERNAV[1]?.href).toBe("#/product/airpods-pro-3");
    // F-11 (session 31): the AirPods 5 and Max 2 join the catalog — their
    // chapternav chips re-route to the product pages (the Pro chip's own
    // convention; the D12 play)
    expect(AIRPODS_CHAPTERNAV[0]?.href).toBe("#/product/airpods-5");
    expect(AIRPODS_CHAPTERNAV[2]?.href).toBe("#/product/airpods-max-2");
    expect(AIRPODS_CHAPTERNAV[3]?.href).toBe("#/info/compare-airpods");
    expect(AIRPODS_CHAPTERNAV[4]?.href).toBe("#/store/accessories");
    expect(AIRPODS_CHAPTERNAV[5]?.href).toBe("#/apple-music");
  });

  it("models the three measured heroes with the reference's themes and CTAs", () => {
    expect(AIRPODS_HEROES).toHaveLength(3);
    const [five, pro, max] = AIRPODS_HEROES;
    const fiveProduct = getProduct(five.productId ?? "");
    const maxProduct = getProduct(max.productId ?? "");
    expect(five).toMatchObject({
      headline: "AirPods 5",
      headlineSize: "display",
      theme: "dark",
      tagline: "Discover the magic of Active Noise Cancellation.",
      productId: "airpods-5",
    });
    expect(pro).toMatchObject({
      headline: "AirPods Pro 3",
      headlineSize: "display",
      theme: "light",
      tagline: "The world\u2019s best in-ear Active Noise Cancellation.",
      productId: "airpods-pro-3",
    });
    // D10 (session-12 S12-2): a hero that names a catalog product carries NO
    // measured price — the component derives it from the catalog at render
    // (the compare column's rule, applied to the hero; the measured "S$349"
    // string is carried only by info-routed heroes)
    expect(pro.price).toBeUndefined();
    const proProduct = getProduct(pro.productId ?? "");
    expect(proProduct && productPriceLabel(proProduct)).toBe("S$349");
    expect(max).toMatchObject({
      headline: "AirPods Max 2",
      headlineSize: "chapter",
      theme: "light",
      tagline: "Listening. Remastered.",
      productId: "airpods-max-2",
    });
    // F-11 (session 31): every hero names a catalog product now — the two
    // remaining measured price strings drop for the catalog-derived render
    // price (the D10 rule the Pro 3 hero already follows)
    expect(five.price).toBeUndefined();
    expect(max.price).toBeUndefined();
    expect(fiveProduct && productPriceLabel(fiveProduct)).toBe("S$99");
    // the Max 2 carries a colour group — its derived render price is the
    // "From" form (the productPriceLabel convention for optioned products)
    expect(maxProduct && productPriceLabel(maxProduct)).toBe("From S$649");
    // D12: the catalog-matched hero's Buy deep-links the working configurator
    expect(pro.buyHref).toBe("#/product/airpods-pro-3?buy");
    expect(getProduct(pro.productId ?? "")?.name).toBe("AirPods Pro 3");
    // F-11: the AirPods 5 and Max 2 heroes re-route the same way (the D12
    // play; the measured "Starting at S$199"/"S$749" strings are gone)
    expect(five.buyHref).toBe("#/product/airpods-5?buy");
    expect(five.learnHref).toBe("#/product/airpods-5");
    expect(max.buyHref).toBe("#/product/airpods-max-2?buy");
    expect(max.learnHref).toBe("#/product/airpods-max-2");
    for (const hero of AIRPODS_HEROES) {
      expect(routeable(hero.learnHref), hero.headline).toBe(true);
      expect(routeable(hero.buyHref ?? ""), hero.headline).toBe(true);
    }
  });

  it("models the measured compare module (four columns, footnotes trimmed)", () => {
    expect(AIRPODS_COMPARE.headline).toBe("Compare AirPods models");
    expect(AIRPODS_COMPARE.columns).toHaveLength(4);
    const [five, wirelessCase, pro, max] = AIRPODS_COMPARE.columns;
    expect(five).toMatchObject({ eyebrow: "New", name: "AirPods 5", productId: "airpods-5" });
    expect(wirelessCase).toMatchObject({
      eyebrow: "New",
      name: "AirPods 5 Wireless Charging Case",
      productId: "airpods-5-with-wireless-charging-case",
    });
    expect(pro).toMatchObject({ name: "AirPods Pro 3", productId: "airpods-pro-3" });
    expect(max).toMatchObject({ name: "AirPods Max 2", productId: "airpods-max-2" });
    // D10: the catalog-matched column derives its price from the catalog —
    // the measured string is carried only for info-routed columns.
    // F-11 (session 31): every column is catalog-matched now — the three
    // measured price strings (S$199/S$219/S$749) drop for the derived ones
    expect(five.price).toBeUndefined();
    expect(wirelessCase.price).toBeUndefined();
    expect(pro.price).toBeUndefined();
    expect(max.price).toBeUndefined();
    expect(pro.buyHref).toBe("#/product/airpods-pro-3?buy");
    // F-11: the three new columns' Buy deep-links their configurators (the
    // D12 play; the reference's own two AirPods 5 Buy destinations — with
    // and without the wireless charging case — land on the clone's two
    // product configurators)
    expect(five.buyHref).toBe("#/product/airpods-5?buy");
    expect(wirelessCase.buyHref).toBe("#/product/airpods-5-with-wireless-charging-case?buy");
    expect(max.buyHref).toBe("#/product/airpods-max-2?buy");
    expect(five.learnHref).toBe("#/product/airpods-5");
    expect(wirelessCase.learnHref).toBe("#/product/airpods-5-with-wireless-charging-case");
    expect(max.learnHref).toBe("#/product/airpods-max-2");
    // the reference's footnote markers (the compare taglines carry \u25ca) are
    // trimmed per the D11 footnote rule
    for (const column of AIRPODS_COMPARE.columns) {
      expect(column.tagline).not.toMatch(/[\u2020\u2021\u00a7\u00b1\u25ca]/);
      expect(routeable(column.learnHref), column.name).toBe(true);
      if (column.buyHref) expect(routeable(column.buyHref), column.name).toBe(true);
    }
  });

  it("models the measured consider rail (five feature cards, footnote digits trimmed)", () => {
    expect(AIRPODS_CONSIDER.headline).toBe("Get to know AirPods.");
    expect(AIRPODS_CONSIDER.features.map((f) => f.headline)).toEqual([
      "Active Noise Cancellation",
      "Live Translation",
      "Heart Rate Sensing",
      "Hearing Health",
      "Personalised Spatial Audio",
    ]);
    expect(AIRPODS_CONSIDER.features[0]?.kicker).toBe("Control what you hear. And what you don\u2019t.");
    expect(AIRPODS_CONSIDER.features[2]?.body).toContain("256 times per second");
    // the reference's footnote digits trail some bodies — trimmed (D11)
    for (const feature of AIRPODS_CONSIDER.features) {
      expect(feature.body).not.toMatch(/\.\d/);
      expect(feature.body.length).toBeGreaterThan(40);
    }
  });

  it("models the measured Apple Music promo", () => {
    expect(AIRPODS_MUSIC.label).toBe("Apple Music");
    expect(AIRPODS_MUSIC.desc).toContain("Get three months of Apple Music free");
    expect(AIRPODS_MUSIC.href).toBe("#/apple-music");
    expect(routeable(AIRPODS_MUSIC.href)).toBe(true);
  });

  it("exposes every info-routed label for the INFO_TITLES derivation (sitemap lockstep)", () => {
    // F-11 (session 31): the airpods family converted — five labels left the
    // derivation for product routes; "Compare AirPods" (the chapternav chip)
    // is the page's one remaining info-routed label
    expect(AIRPODS_INFO_LABELS.map((l) => l.label)).toEqual(["Compare AirPods"]);
    for (const { label, href } of AIRPODS_INFO_LABELS) {
      expect(href.startsWith("#/info/"), label).toBe(true);
      expect(routeable(href), label).toBe(true);
      expect(label.length).toBeGreaterThan(0);
    }
    const hrefs = new Set(AIRPODS_INFO_LABELS.map((l) => l.href));
    expect(hrefs.size).toBe(AIRPODS_INFO_LABELS.length);
    // S12-1 (the session-12 M-1): set-equality with the info hrefs the page
    // actually renders — the export cannot drift from the content models
    // (the accessories seam's guard, applied here; a label used in a href but
    // missing from the export would render a silently-404ing link)
    const pageHrefs = new Set(
      [
        ...AIRPODS_CHAPTERNAV.map((l) => l.href),
        ...AIRPODS_HEROES.flatMap((h) => [h.learnHref, h.buyHref]),
        ...AIRPODS_COMPARE.columns.flatMap((c) => [c.learnHref, c.buyHref]),
        AIRPODS_MUSIC.href,
      ].filter((href): href is string => !!href && href.startsWith("#/info/")),
    );
    expect(new Set(AIRPODS_INFO_LABELS.map((l) => l.href))).toEqual(pageHrefs);
  });
});
