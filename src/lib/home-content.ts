import type { ArtId } from "./catalog";
import { routeHref } from "./router";
import { slugify } from "./slug";

export type TileTheme = "light" | "dark";

export interface TileCta {
  label: string;
  href: string;
  ariaLabel: string;
  variant: "primary" | "secondary";
}

export interface TileSpec {
  id: string;
  theme: TileTheme;
  headline: string;
  subhead: string;
  art: ArtId;
  artLabel: string;
  /** CSS background for the tile. */
  background: string;
  ctas: TileCta[];
}

const learnBuy = (name: string, productId: string): TileCta[] => [
  { label: "Learn more", href: routeHref.product(productId), ariaLabel: `Learn more, ${name}`, variant: "primary" },
  { label: "Buy", href: routeHref.productBuy(productId), ariaLabel: `Buy, ${name}`, variant: "secondary" },
];

export const HERO_TILES: readonly TileSpec[] = [
  {
    id: "holiday-2026",
    theme: "dark",
    headline: "Gifts they’ll love.",
    // F-16a (s36, live capture 2026-12-01): the reference's own NBSP —
    // "holiday\u00A0season" (the clone had shipped a regular space).
    subhead: "Find their perfect match this holiday\u00A0season.",
    art: "holiday",
    artLabel: "Montage of Apple products, centred Apple logo gift wrapped in a white bow",
    background: "#3b0a1c",
    ctas: [{ label: "Shop gifts", href: routeHref.store(), ariaLabel: "Shop gifts, Holiday 2026", variant: "primary" }],
  },
  {
    // F-15 (s35, live capture 2026-11-30): the (RED) Collection hero tile —
    // the reference's World AIDS Day seasonal tile (the iPhone Duo and
    // iPhone 18 Pro tiles it displaced merged into the "iphone" tile
    // below). Light theme (measured rgb(245,245,247)); the subhead carries
    // the reference's own NBSP typography ("end\u00A0AIDS.") plus the
    // literal footnote marker "1" (HOME_FOOTNOTES[1]). Learn more routes
    // to the one (RED) info page (the reference's /sg/red/ has no clone
    // equivalent — the placeholder convention; the SAME route as the
    // (RED). rail's editorial promo, mirroring the reference's single
    // destination); Shop routes to the store index (the reference's
    // /sg/shop/goto/store).
    id: "red-collection",
    theme: "light",
    headline: "(RED) Collection",
    subhead: "Join us in the fight to end\u00A0AIDS.1",
    art: "red-collection",
    artLabel: "Apple products in (RED) finishes: an over-ear headphone, a watch, a small speaker, earbuds on a strap and a key ring, all in red.",
    background: "#f5f5f7",
    ctas: [
      {
        label: "Learn more",
        href: routeHref.info(slugify("Join us in the fight to end AIDS.")),
        ariaLabel: "Learn more, (RED) Collection",
        variant: "primary",
      },
      { label: "Shop", href: routeHref.store(), ariaLabel: "Shop, (RED) Collection", variant: "secondary" },
    ],
  },
  {
    // F-15 (s35): the MERGED iPhone tile — the reference replaced the iPhone
    // Duo ("Hello, hello.") and iPhone 18 Pro ("Pro further.") tiles with
    // ONE line-up tile. Light theme (measured rgb(245,245,247)); the
    // subhead carries the reference's own 2x U+2060 word joiners around
    // the hyphen ("line\u2060-\u2060up"). Learn more routes to the clone's
    // iPhone marketing page (the reference's /sg/iphone/); Shop iPhone to
    // the working store category (the reference's /sg/shop/goto/buy_iphone).
    id: "iphone",
    theme: "light",
    headline: "iPhone",
    // F-16b (s36, live capture 2026-12-01): the reference also joins "up" to
    // "ever" with an NBSP — "up\u00A0ever" (the clone had shipped a regular
    // space there; the 2x U+2060 word joiners around the hyphen stay).
    subhead: "Meet the most powerful iPhone line\u2060-\u2060up\u00A0ever.",
    art: "iphone-lineup",
    artLabel: "iPhone 18 Pro Max in burgundy beside iPhone Duo in star white, open to the Home Screen.",
    background: "#f5f5f7",
    ctas: [
      {
        label: "Learn more",
        href: routeHref.marketing("iphone"),
        ariaLabel: "Learn more, iPhone",
        variant: "primary",
      },
      {
        label: "Shop iPhone",
        href: routeHref.store("iphone"),
        ariaLabel: "Shop iPhone",
        variant: "secondary",
      },
    ],
  },
];

export const PROMO_TILES: readonly TileSpec[] = [
  {
    id: "apple-homeview",
    theme: "light",
    headline: "Apple HomeView",
    subhead: "Designed for life at home.",
    art: "homeview",
    artLabel: "Apple HomeView display showing a clock, controls and widgets.",
    background: "linear-gradient(180deg, #f5f5f7 0%, #e8e8ed 100%)",
    ctas: learnBuy("Apple HomeView", "apple-homeview"),
  },
  {
    id: "ipad",
    theme: "light",
    headline: "iPad",
    subhead: "Now with the speed of the A16 chip and double the starting storage.",
    art: "ipad",
    artLabel: "iPad in blue with a colourful wallpaper and a row of app icons.",
    background: "linear-gradient(180deg, #f5f5f7 0%, #e6edf7 100%)",
    ctas: learnBuy("iPad", "ipad"),
  },
  {
    id: "apple-watch-series-12",
    theme: "dark",
    headline: "Apple Watch Series 12",
    subhead: "The most accurate heart rate sensing in a wearable.2",
    art: "watch",
    artLabel: "Apple Watch Series 12 showing a heart rate waveform.",
    background: "radial-gradient(ellipse at 50% 90%, #4a1218 0%, #120608 62%, #000 100%)",
    ctas: learnBuy("Apple Watch Series 12", "apple-watch-series-12"),
  },
  {
    id: "macbook-pro-proled-xdr",
    theme: "dark",
    headline: "MacBook Pro",
    subhead: "PROLED XDR Display",
    art: "macbook-proled",
    artLabel: "MacBook Pro with PROLED XDR Display, space black, screen showing glowing striped letters spelling Pro.",
    background: "radial-gradient(ellipse at 50% 70%, #241a45 0%, #0a0a12 65%, #000 100%)",
    ctas: learnBuy("MacBook Pro with PROLED 14 and 16 inch", "macbook-pro-proled"),
  },
  {
    id: "macbook-pro-m6",
    theme: "dark",
    headline: "MacBook Pro",
    subhead: "14-inch model now with M6.",
    art: "macbook-m6",
    artLabel: "MacBook Pro 14-inch in silver with a colourful wallpaper.",
    background: "radial-gradient(ellipse at 50% 70%, #1c2442 0%, #090b14 65%, #000 100%)",
    ctas: learnBuy("MacBook Pro 14 inch", "macbook-pro-m6"),
  },
  {
    id: "airpods-pro-3",
    theme: "light",
    headline: "AirPods Pro 3",
    subhead: "The world’s best in-ear Active Noise Cancellation.",
    art: "airpods",
    artLabel: "AirPods Pro 3 earbuds and charging case.",
    background: "linear-gradient(180deg, #f5f5f7 0%, #ececf0 100%)",
    ctas: learnBuy("AirPods Pro 3", "airpods-pro-3"),
  },
];

/** F-16c (s36, live capture 2026-12-01): the home ribbon is the (RED) Apple
 * Pay donation ribbon — the reference's own NBSP typography
 * ("Apple\u00A0Pay at\u00A0Apple", "end\u00A0AIDS.", "Until\u00A04\u00A0December.")
 * and U+2019s, closed by the "*" footnote marker (HOME_FOOTNOTES[0] — the
 * marker's anchor lives on the ribbon; the s35 audit's L-2 paid) and the
 * "Shop" CTA. The dark-canvas styling stays the clone's existing ribbon CSS
 * (the settled reference measures rgb(29,29,31) canvas, #f5f5f7 text,
 * 14px/20px — byte-equal to the clone's). */
export interface RibbonSpec {
  sentence: string;
  footnoteMarker: string;
  shopLabel: string;
  shopHref: string;
}

export const RIBBON: RibbonSpec = {
  sentence:
    "For every purchase made with Apple\u00A0Pay at\u00A0Apple, we\u2019re making a donation to the Global Fund\u2019s fight to end\u00A0AIDS. Until\u00A04\u00A0December.",
  footnoteMarker: "*",
  shopLabel: "Shop",
  shopHref: routeHref.store(),
};

export interface GalleryItem {
  id: string;
  title: string;
  genre: string;
  tagline: string;
  href: string;
  /** Two CSS colours for the generated backdrop. */
  colors: [string, string];
}

const TV_BASE = "https://tv.apple.com/sg";

export const TV_GALLERY: readonly GalleryItem[] = [
  { id: "the-family-plan-2", title: "The Family Plan 2", genre: "Comedy", tagline: "Same family. New plan.", href: TV_BASE, colors: ["#ff7a59", "#7b2cbf"] },
  { id: "pluribus", title: "Pluribus", genre: "Drama", tagline: "Happiness is a state of mind.", href: TV_BASE, colors: ["#f9d423", "#ff4e50"] },
  { id: "down-cemetery-road", title: "Down Cemetery Road", genre: "Thriller", tagline: "Curiosity kills.", href: TV_BASE, colors: ["#134e5e", "#71b280"] },
  { id: "slow-horses", title: "Slow Horses", genre: "Thriller", tagline: "MI5’s most unruly spies are back and under attack.", href: TV_BASE, colors: ["#232526", "#7f8c8d"] },
  { id: "knife-edge", title: "Knife Edge: Chasing Michelin Stars", genre: "Documentary", tagline: "Obsession is the main ingredient.", href: TV_BASE, colors: ["#7f1d1d", "#f59e0b"] },
  { id: "the-last-frontier", title: "The Last Frontier", genre: "Action", tagline: "600,000 square miles. Nowhere to hide.", href: TV_BASE, colors: ["#0f2027", "#2c5364"] },
  { id: "the-morning-show", title: "The Morning Show", genre: "Drama", tagline: "The truth is the top story.", href: TV_BASE, colors: ["#1e3c72", "#e96443"] },
  { id: "the-lost-bus", title: "The Lost Bus", genre: "Thriller", tagline: "Inspired by a true story of survival.", href: TV_BASE, colors: ["#b24a00", "#2b1055"] },
  { id: "chief-of-war", title: "Chief of War", genre: "Drama", tagline: "An epic adventure about the origin of Hawai‘i, its people, and a dangerous fight for power.", href: TV_BASE, colors: ["#0b6e4f", "#1d2671"] },
];

export const HOME_FOOTNOTES: readonly string[] = [
  // F-15 (s35, live capture 2026-11-30): the (RED) seasonal footnote set —
  // the Apple Pay donation footnote (*) joins, the (RED) proceeds footnote
  // takes marker 1 (the (RED) tile's subhead), the heart-rate study footnote
  // moves to marker 2 (the Watch tile's subhead) and gains the
  // apple.com/HRAccuracy tail.
  // F-17e (s37, live capture 2026-12-01): the sentences carry the
  // reference's own NBSP joins (byte-measured: fn0 "4\u00A0December\u00A02026"
  // + "Apple\u00A0Pay" + "Apple\u00A0Store" x2 + "health\u00A0programmes",
  // fn2 "August\u00A02026" + "June\u00A02026" + "visit\u00A0apple.com/HRAccuracy",
  // fn3 "Apple\u00A0TV", fn4 "all\u00A0languages"; fn1 measured NBSP-free).
  "* Until 4\u00A0December\u00A02026, Apple will donate US$5 for every purchase made with Apple\u00A0Pay at an Apple\u00A0Store, in the Apple\u00A0Store app or on apple.com. Donations are limited to a maximum of three million US dollars (US$3,000,000). The donation goes to the Fund for the Global Fund, a US charity, to fight AIDS and help fund critical health\u00A0programmes.",
  "1 A portion of the proceeds from every (RED) purchase goes to the Fund for the Global Fund, a US charity, to fight AIDS and help fund critical health programmes.",
  "2 Based on data from an Apple-conducted study of heart rate accuracy, during July and August\u00A02026, utilising commercially available best-selling wearables available as of June\u00A02026. For more information, visit\u00A0apple.com/HRAccuracy.",
  "A subscription is required for Apple\u00A0TV.",
  "Features are subject to change. Some features, applications and services may not be available in all regions or all\u00A0languages.",
];
