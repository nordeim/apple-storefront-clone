import { routeHref } from "./router";
import { slugify } from "./slug";

/**
 * The per-service marketing pages (session-17 D21 through session-20 D24) —
 * the reference's /sg/apple-tv/, /sg/apple-books/, /sg/apple-arcade/,
 * /sg/apple-podcasts/, /sg/apple-fitness-plus/ and /sg/apple-music/
 * destinations behind the /sg/services/ chapternav's chips; the clone's
 * `#/apple-tv`-family routes render these models. iCloud+ stays on its info
 * page as the documented next-cycle candidate (D25) — the last chip.
 *
 * Measured content model, hand-maintained (the session-14 provenance rule):
 * every string below was re-read from the live reference DOM at capture time
 * (captures under .scratch/s17/, playwright structured probes — tv.json,
 * tv-faq-full.json, tv-detail.json, books.json, books-detail.json,
 * books-features.json, footnotes.json). Running text is normalized at capture
 * time: the reference's own <br>-split sentences carry their real spaces
 * ("The Apple experience. Cinematic in every sense.", "Download on Google
 * Play") — the S14-3 lesson. The reference's own superscript footnote markers
 * (the "*" / "1" / "2") are modeled as footnote fields so the renderer emits
 * real <sup> markers — never inline digits.
 *
 * Card art (D1 — Apple's artwork is not copied): the reference's rails ship
 * <img> key art, not inline palette hints (unlike the entertainment seam's
 * measured inline colours), so each card carries an ORIGINAL artwork-derived
 * palette from the TV service's measured dark band family; titles that also
 * appear on the entertainment seam reuse its measured art colours.
 *
 * Routing rules (the established families): the internal "Learn more" CTAs
 * route to info pages keyed by labels ALREADY seeded by the marketing
 * directory ("iCloud+", "AirPlay") — this seam adds no new info slugs, and the
 * two service slugs themselves are NOT re-seeded here (the sitemap's info set
 * shrinks by exactly apple-tv/apple-books in the routing sweep). External
 * links carry the reference's measured destinations with its campaign-tracking
 * query strings stripped (tv.apple.com card/channel links, authors.apple.com,
 * the working-with-apple-services page). Two D21 deviations, both documented:
 * the Books hero CTA's reference href is an ibooks:// scheme link (not
 * web-navigable in the SPA) — the pill routes to the services family page;
 * and the FAQ row 5's measured copy ends mid-flow on the reference's own
 * truncated page-DOM capture — re-captured in full from the live page.
 */

const info = (label: string): { label: string; href: string } => ({
  label,
  href: routeHref.info(slugify(label)),
});

/** A generic internal/external link (labels render verbatim). */
export interface ServiceLink {
  label: string;
  href: string;
}

/** A link whose anchor carries an inline footnote marker (the measured pills:
 * "Try it free<sup>2</sup>" — the marker rides inside the anchor; the D24
 * plan-family convention). */
export interface ServiceMarkedLink {
  label: string;
  footnote?: string;
  href: string;
}

/** Running text with inline footnote markers: plain strings render as text,
 * `{ footnote }` objects render as real <sup> markers. The Books hero's
 * mid-paragraph marker and the Podcasts hero's three markers (session-18
 * D22) share the shape — the reference's own inline sup nodes. */
export type ServiceTextPart = string | { footnote: string };

/** The page-top promo strip (the reference's iCloud+ cross-sell; the Fitness+
 * ribbon is plain text — no footnote, no cta, its own measured strip colour).
 * The D25 "New" panel variant: the 17px/400 eyebrow + the 19px/600 copy with
 * its bold lead ("Apple TV and Apple Arcade.") on the light panel band. */
export interface ServicePromoSection {
  kind: "promo";
  copy: string;
  eyebrow?: string;
  lead?: string;
  variant?: "panel";
  footnote: string | null;
  cta: ServiceLink | null;
  /** "dark" — the black default; "ink" — Arcade's measured rgb(51,51,54);
   * "light" — the Fitness+ ribbon's measured rgb(245,245,247) strip (S20-1 M-1). */
  theme?: "dark" | "ink" | "light";
  /** "rings" — the Fitness+ ribbon's 34px activity-rings figure (original art,
   * D1) beside the copy. */
  icon?: "rings";
}

/** The typographic hero: the service mark + its statement + the pills. */
export interface ServiceHeroSection {
  kind: "hero";
  /** "dark" — the TV/Arcade family (black); "light" — the Books/Podcasts
   * family (white canvas, the 17px/72px anatomy); "ink" — the Fitness+
   * family (the measured #1d1d1f canvas). */
  theme: "dark" | "light" | "ink";
  /** The pill family (each service's own brand pill): TV white, Books blue
   * gradient, Arcade the Games red, Podcasts white-on-purple-text, Fitness+
   * the brand green on dark ink, Music the near-white light pill on black,
   * iCloud+ the solid #0071e3 blue (the Books pill family, D25). */
  pill: "white" | "blue" | "red" | "purple" | "green" | "light";
  /** "compact" — the iCloud+ measured pill pad (11px 21px, 400 weight; D25)
   * vs the family default (17px 30px, 600). */
  pillSize?: "compact";
  /** "xl" — Music's measured 88px/600 statement (40px/600 at 390); the
   * default family is the 64px/700 TV scale (the D24 page's own anatomy). */
  statementScale?: "xl";
  /** "large" — iCloud+'s measured 28px/600 mark (24px/600 at 390; D25) vs
   * the family's 17px light-family mark / 34px dark-family mark. */
  markScale?: "large";
  h1: string;
  statement: string;
  /** The measured subhead line under the statement (iCloud+'s 28px/600
   * "Subscribers get Apple TV and Apple Arcade included.*" — D25). */
  subhead?: readonly ServiceTextPart[];
  /** Null on TV/Arcade (the promo strip above carries the intro); Books and
   * Podcasts carry the measured intro with its inline footnote markers. */
  intro: null | readonly ServiceTextPart[];
  ctas: readonly ServiceLink[];
}

/** The light statement band under the TV hero. */
export interface ServiceStatement {
  copy: string;
  footnote?: string;
}

export interface ServiceStatementsSection {
  kind: "statements";
  items: readonly ServiceStatement[];
}

/** One featured card: title + the reference's badge + genre · tagline. */
export interface ServiceFeaturedCard {
  title: string;
  badge: string | null;
  genre: string;
  tagline: string | null;
  /** The card CTA's measured label ("Stream now" on TV, "Get started" on
   * Arcade's wide banner). */
  ctaLabel: string;
  art: string;
  href: string;
}

/** The featured-card family — TV's 4-col grid of 16:10 cards, or Arcade's
 * single wide banner (1080×334) under its own section head (the games
 * river's "Action. Adventure. Puzzles." band). */
export interface ServiceFeaturedSection {
  kind: "featured";
  heading: string | null;
  /** The headless band's accessible name (TV's own "Apple Originals" — the
   * S20-1 I-2 fix: the label is model data, not a family-wide fallback). */
  aria?: string;
  intro: readonly ServiceTextPart[] | null;
  /** "dark" — the TV rails section; "light" — Arcade's light river band. */
  theme: "dark" | "light";
  wide: boolean;
  cards: readonly ServiceFeaturedCard[];
}

/** One marquee-rail card (the shared track/pause pattern). Arcade's cards
 * carry the category badge ("Sports"/"Family"/…) + the "Get started" CTA
 * label; Podcasts' the artist subtitle + "Listen now". The Fitness+
 * anatomy adds two card classes: the activity tiles are NOT links
 * (`href: null` renders a plain tile), and the Instagram tiles are
 * art-only (`title: null` + `aria` — the link needs an accessible name
 * when no visible text rides the card). */
export interface ServiceRailCard {
  title: string | null;
  subtitle: string | null;
  badge: string | null;
  cta: string | null;
  art: string;
  href: string | null;
  aria?: string;
}

/** A marquee rail — standalone (Podcasts' "Hand-picked." band renders its own
 * heading + intro) or grouped after a featured section (TV, Arcade). The
 * art tiles are landscape 378×212 by default; Podcasts' portrait cards
 * (195×244) carry `artSize: "portrait"`. */
export interface ServiceRailSection {
  kind: "rail";
  heading: string | null;
  intro: readonly ServiceTextPart[] | null;
  theme: "dark" | "light";
  artSize?: "landscape" | "portrait";
  cards: readonly ServiceRailCard[];
  cta: ServiceLink | null;
}

/** The stacked value-props band (Arcade s1): full-width statements with the
 * 51px red head line and the 51px dark continuation line, per the measured
 * `<strong>`+`<br>` anatomy. */
export interface ServiceValueProp {
  head: string | null;
  copy: string;
  footnote: string | null;
}

export interface ServiceValuePropsSection {
  kind: "valueprops";
  items: readonly ServiceValueProp[];
}

/** The dark feature band (Podcasts s2): repeated 51px h2 blocks with 21px
 * running copy and inline footnote markers. The reference's device mocks are
 * images (D1: text-only blocks, the Books experience precedent). */
export interface ServiceBandItem {
  h2: string;
  parts: readonly ServiceTextPart[];
}

export interface ServiceBandSection {
  kind: "band";
  items: readonly ServiceBandItem[];
}

/** One device-grid cell; note renders under the name, divider above it. The
 * store links under CarPlay/Android/PC on Music ride as `link` sub-links
 * (the S21-1 M-4 anatomy: 17px blue links under the 24px/600 names). */
export interface ServiceDevice {
  name: string;
  note: string | null;
  divider: null | { copy: string; footnote: string };
  link?: ServiceLink | null;
}

export interface ServiceDevicesSection {
  kind: "devices";
  /** "dark" — Music's device grid on the rgb(17,17,17) canvas. */
  theme?: "dark";
  heading: string;
  intro: string | null;
  devices: readonly ServiceDevice[];
  links: readonly ServiceLink[];
  /** The sub-head above the platform links (Podcasts' "More places to
   * listen."; null where the links render bare). */
  linksHead: string | null;
}

/** The feature-pair family: Books' light experience pair, or Arcade's dark
 * Games-app band (the 90px head + 24px intro + the 3-column inline-strong
 * bullets + the external Learn-more pill). The item copy is a parts array —
 * the reference's trailing footnote markers render as real <sup> markers
 * (session-19 S19-1 L-1: the "Fruit Ninja.1" inline-digit class). */
export interface ServiceFeature {
  h3: string;
  parts: readonly ServiceTextPart[];
}

export interface ServiceFeaturesSection {
  kind: "features";
  theme: "light" | "dark";
  heading: string;
  intro: readonly ServiceTextPart[] | null;
  cta: ServiceLink | null;
  items: readonly ServiceFeature[];
}

/** One FAQ row: answer + inline answer links + a trailing footnote marker. */
export interface ServiceFaqRow {
  q: string;
  a: string;
  footnote: string | null;
  ctas: readonly ServiceLink[];
  /** The measured step list under the answer (iCloud+'s Arcade row renders
   * a three-step "On your iPhone or iPad / On your Mac / On your Apple TV 4K"
   * list — the s22 M-5 restoration). */
  steps?: readonly string[];
}

export interface ServiceFaqSection {
  /** "dark" — Music's FAQ on the rgb(17,17,17) canvas. */
  theme?: "dark";
  kind: "faq";
  heading: string;
  rows: readonly ServiceFaqRow[];
}

/** The TV cross-sell pair (Apple TV 4K / AirPlay). */
export interface ServiceCrossSellCard {
  h3: string;
  copy: string;
  buy: ServiceLink | null;
  learn: ServiceLink;
}

export interface ServiceCrossSellSection {
  kind: "crosssell";
  cards: readonly ServiceCrossSellCard[];
}

/** The Books authors/partners closing band. */
export interface ServicePartnersSection {
  kind: "partners";
  /** "dark" — Music's working-with band on the black body. */
  theme?: "dark";
  heading: string;
  intro: string;
  partners: readonly ServiceLink[];
}

/** One storage-plan chip (iCloud+'s "Find your fit." band, D25): the 28px/600
 * name + the 28px/600 price + the 17px/400 copy + the blue Get-started pill. */
export interface ServicePlanChip {
  name: string;
  price: string;
  copy: string;
  cta: ServiceLink;
}

/** The plan-chips band (iCloud+ s1, D25): the 56px/700 head + the 24px/600
 * intro with its inline markers + the five measured chips. */
export interface ServicePlansSection {
  kind: "plans";
  heading: string;
  intro: readonly ServiceTextPart[];
  chips: readonly ServicePlanChip[];
}

/** One mosaic tile (iCloud+'s four feature bands + the closing pair, D25): the
 * bold lead rendered attached to the 19px/600 copy, the optional 17px/400
 * links under it, and the decorative text art (the generated-email lines, the
 * Messages chat bubbles — the reference's photo/video tiles are D1 imagery,
 * the text carries the tile). */
export interface ServiceMosaicTile {
  lead: string;
  /** The footnote marker riding INSIDE the strong lead (Apple Invites'
   * measured "<strong>Apple\u00a0Invites.<sup>6</sup></strong> Create…"
   * anatomy — the s22 M-3 restoration). */
  leadFootnote?: string;
  copy: readonly ServiceTextPart[];
  /** Additional bold-lead blocks in the same tile (the Shared Albums tile
   * carries the Shared Photo Library block). */
  extra?: readonly { lead: string; copy: readonly ServiceTextPart[] }[];
  links?: readonly ServiceLink[];
  /** Full-width tile (the reference's 1120px cells) vs the half-width default. */
  wide?: boolean;
  art?:
    | { kind: "emails"; lines: readonly string[] }
    | { kind: "chat"; bubbles: readonly { text: string; dark: boolean }[] };
  /** The closing band's tiles: the 40px/700 head + the 19px/600 link on the
   * original-art gradient tile. */
  head?: string;
  link?: ServiceLink;
  /** The closing band's original-art gradient tiles (D1: the reference ships
   * colour photography — the clone renders its own gradients). */
  artTile?: "blue" | "teal";
}

/** The mosaic band (iCloud+'s feature bands, D25): the 80px/700 head + the
 * bold-lead tiles; "light" renders the #f5f5f7 band, the default transparent
 * (the page's white canvas). */
export interface ServiceMosaicSection {
  kind: "mosaic";
  heading: string | null;
  theme?: "light";
  /** The band's measured section intro (b2's "iCloud.com." intro-copy
   * paragraph + its Visit link above the tiles — the s22 M-4 restoration). */
  intro?: { lead: string; copy: readonly ServiceTextPart[]; link?: ServiceLink };
  tiles: readonly ServiceMosaicTile[];
}
/** One trial-offer tile (Fitness+ s0/s5): the 21px/600 dark head, the
 * 17px grey copy, and the small green mini-pill (14px, 8px 16px, radius 28).
 * Music's dark tiles add the bright 28px/600 `lead` line above the copy
 * (the S21-1 M-7 anatomy: "One month free" + the grey copy line). */
export interface ServicePricingTile {
  head: string;
  lead?: string | null;
  copyParts: readonly ServiceTextPart[];
  cta: ServiceMarkedLink;
}

/** The Fitness+ hero-pricing band: the optional 28px/600 grey statements
 * (strong heads + tails) above the two-column trial tiles. Music's trial-offer
 * band reuses the tile family under its own 48px/600 head (no statements). */
export interface ServicePricingSection {
  kind: "pricing";
  /** "dark" — Music's trial-offer band on the rgb(17,17,17) canvas (the
   * default family is Fitness+'s white band). */
  theme?: "dark";
  heading?: string;
  /** The 21px/600 link beside the band head (Music's measured "Compare
   * plans" — the S21-1 M-7 anatomy; scrolls to the plan table on the page). */
  compare?: ServiceLink | null;
  statements: readonly (readonly ServiceTextPart[])[] | null;
  tiles: readonly ServicePricingTile[];
}

/** One six-block feature item (Music's cards family, D24): the 32px/600
 * eyebrow + the 70px/600 statement + the 21px copy with its inline footnote
 * markers + the measured inline links. The reference's video panels and the
 * 59-tile album parallax are D1 imagery — the text blocks carry the band. */
export interface ServiceBlockItem {
  eyebrow: string;
  statement: string;
  copy: readonly ServiceTextPart[];
  links: readonly ServiceMarkedLink[];
  /** "light" — the measured alternating panels (Music Discovery, Apple Music
   * Sing, Shared Listening carry dark text on light panels; S21-1 M-6). */
  theme?: "light";
}

export interface ServiceBlocksSection {
  kind: "blocks";
  theme: "dark" | "light";
  items: readonly ServiceBlockItem[];
}

/** One plan-table column (Music's "Choose the plan" family, D24): the
 * 28px/600 name + the 28px price + the measured feature bullets + the
 * footnote-marked trial pill. iCloud+'s D25 table: six columns in the
 * horizontal scroll row (the reference's own scroll gallery), the free
 * column carries no pill (the cta is optional) and the bullets carry their
 * inline footnote markers as parts. */
export interface ServicePlanColumn {
  name: string;
  price: string;
  bullets: readonly (readonly ServiceTextPart[])[];
  cta?: ServiceMarkedLink;
}

export interface ServicePlanTableSection {
  kind: "plantable";
  /** "scroll" — iCloud+'s six-column horizontal scroll row (D25) vs the
   * default three-column grid (Music). */
  layout?: "scroll";
  /** 700 — iCloud+'s measured 56px/700 head (28px/700 at 390) where Music's
   * own head measures 56px/600 (the s22 M-2 per-page weight knob). */
  headWeight?: 700;
  heading: string;
  lead: string;
  columns: readonly ServicePlanColumn[];
}

/** The closing full-bleed band (the reference's cross-sell strip). The
 * Fitness+ closing carries the Apple Music wordmark line above its heading
 * (`mark`, D1: the reference's mark is a logo image) and a secondary text
 * link beside the pill (`link`). */
export interface ServiceClosingSection {
  kind: "closing";
  mark?: string;
  heading: string;
  footnote: string;
  /** Where the footnote marker renders: "heading" (the TV/Arcade measured
   * position) or "cta" — inside the pill (the Fitness+ measured position;
   * S20-1 M-3). Default "heading". */
  footnoteOn?: "heading" | "cta";
  /** "compact" — the Fitness+ measured scale (32px/600 head, 400-weight pill)
   * vs the family default (the 40px/700 TV/Arcade scale; S20-1 M-4/F-1). */
  scale?: "compact";
  /** "small" — TV's measured 8px 16px pill; the default is the measured
   * 11px 21px (Arcade/Fitness+; S20-1 F-1). */
  pillSize?: "small";
  cta: ServiceLink;
  link?: ServiceLink | null;
}

export type ServiceSection =
  | ServicePromoSection
  | ServiceHeroSection
  | ServiceStatementsSection
  | ServiceValuePropsSection
  | ServiceFeaturedSection
  | ServiceRailSection
  | ServicePricingSection
  | ServiceBlocksSection
  | ServicePlanTableSection
  | ServicePlansSection
  | ServiceMosaicSection
  | ServiceDevicesSection
  | ServiceFeaturesSection
  | ServiceBandSection
  | ServiceFaqSection
  | ServiceCrossSellSection
  | ServicePartnersSection
  | ServiceClosingSection;

export interface ServiceFootnote {
  marker: string;
  text: string;
}

/** The page-local nav below the globalnav (the reference's ac-localnav —
 * the Fitness+ band: the small wordmark left + the 12px brand pill right,
 * sticky with the near-white scrim; S20-1 M-2). */
export interface ServiceLocalNav {
  wordmark: string;
  cta: ServiceLink;
  /** The pill family: "green" — the Fitness+ brand green rgb(170,255,0);
   * "neutral" — Music's measured near-white pill rgb(245,245,247);
   * "blue" — iCloud+'s measured #0071e3 pill (D25); "white" — TV's measured
   * white-gradient capsule with the 1px border (F-3); "orange" — Books'
   * measured rgb(245,99,0) pill (F-3); "red" — Arcade's measured
   * rgb(255,77,69) pill (F-3); "purple" — Podcasts' measured near-white pill
   * with the rgb(169,69,227) text (F-3). */
  pill?: "green" | "neutral" | "blue" | "white" | "orange" | "red" | "purple";
  /** The measured in-page anchor adapted clone-idiomatically (Arcade's
   * "#section-tryitfree" → the compare-link pattern: a valid route href +
   * an intercepted scroll to this element id — the hero band, F-3). */
  scrollTarget?: string;
  /** "dark" — Music's measured ac-localnav-dark band (the transparent band
   * over the black canvas + the white wordmark; S21-1 M-8). The default is
   * the light band (Fitness+'s near-white scrim + dark wordmark). */
  theme?: "dark";
}

export interface ServicePageData {
  id: ServicePageId;
  /** The document-title base ("Apple TV" in "Apple TV - Apple (SG)"). */
  title: string;
  /** "dark" — the reference's theme-dark body (Music, D24: the measured
   * rgb(0,0,0) page canvas under its transparent sections). */
  canvas?: "dark";
  localnav?: ServiceLocalNav;
  sections: readonly ServiceSection[];
  footnotes: readonly ServiceFootnote[];
  /** The unmarked small-print credits under the footnotes (Music's two
   * measured song-credit lines; S21-1 M-2). */
  credits?: readonly string[];
}

/**
 * The per-service page ids, keyed on the router's own ServicePageId — the
 * single source (the session-18 I-3 fix: the seam previously re-declared
 * the union, and entertainment-page.ts kept a third copy of the set; the
 * compile step now forces every consumer to stay in sync).
 */
import type { ServicePageId } from "./router";

export type { ServicePageId };

/** The six measured pages (the family D21–D24 has built so far), keyed on
 * the ids the router factory mints. */
export type ServicePages = Record<ServicePageId, ServicePageData>;

const APPLE_TV_PAGE: ServicePageData = {
  id: "apple-tv",
  title: "Apple TV",
  localnav: {
    wordmark: "Apple TV",
    cta: { label: "Stream now", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
    pill: "white",
    theme: "dark",
  },
  sections: [
    {
      kind: "promo",
      copy: "Subscribe to iCloud+ and get Apple TV and Apple Arcade included.",
      footnote: "*",
      cta: { label: "Learn more", href: routeHref.service("icloud") },
    },
    {
      kind: "hero",
      theme: "dark",
      pill: "white",
      h1: "Apple TV",
      statement: "All Apple Originals. Streaming only on Apple TV.",
      intro: null,
      ctas: [
        { label: "Stream now", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
        { label: "Try it free", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
      ],
    },
    {
      kind: "statements",
      items: [
        { copy: "Hundreds of exclusive shows and movies, with new releases weekly." },
        { copy: "Thrilling dramas, epic sci\u2011fi and feel\u2011good comedies \u2014 no ads." },
        { copy: "Stream on the Apple TV app on Apple and Android devices, smart TVs and sticks." },
        { copy: "With Family Sharing, one subscription works for up to six people.", footnote: "1" },
        { copy: "Apple TV is included with an iCloud+ subscription.", footnote: "*" },
      ],
    },
    {
      kind: "featured",
      heading: null,
      aria: "Apple Originals",
      intro: null,
      theme: "dark",
      wide: false,
      cards: [
        { title: "Way of the Warrior Kid", badge: "New Release", genre: "Drama", tagline: "It takes a hero to train one.", ctaLabel: "Stream now",  art: "rgb(27,21,12)", href: "https://tv.apple.com/sg/movie/way-of-the-warrior-kid/umc.cmc.21vzhs44oeejdkoxenkcdmre0" },
        { title: "Stick", badge: null, genre: "Comedy", tagline: "Take another swing.", ctaLabel: "Stream now",  art: "rgb(192,216,226)", href: "https://tv.apple.com/sg/show/stick/umc.cmc.52w04zy67tiv11p8xvbc57wmc" },
        { title: "Nocturne", badge: "New Episode", genre: "Crime", tagline: "The only way to save a villain\u2019s missing victim is to get close enough to risk becoming one.", ctaLabel: "Stream now",  art: "rgb(110,98,79)", href: "https://tv.apple.com/sg/show/nocturne/umc.cmc.4cfsq1juke72zutv5xp0pw3rj" },
        { title: "12 12 12", badge: "New Episode", genre: "Crime", tagline: "12 months to plan. 12 hours to execute. 12 days to escape.", ctaLabel: "Stream now",  art: "rgb(212,244,248)", href: "https://tv.apple.com/sg/show/12-12-12/umc.cmc.2xeasogpeiwbaegczytrdg1uh" },
        { title: "Ted Lasso", badge: "4 Emmy\u00ae wins including Outstanding Comedy", genre: "Comedy", tagline: "The hit comedy is back and Tedder than ever.", ctaLabel: "Stream now",  art: "rgb(58,74,84)", href: "https://tv.apple.com/sg/show/ted-lasso/umc.cmc.vtoh0mn0xn7t3c643xqonfzy" },
        { title: "Slow Horses", badge: null, genre: "Thriller", tagline: "MI5\u2019s most unruly spies are back and under attack.", ctaLabel: "Stream now",  art: "rgb(44,48,52)", href: "https://tv.apple.com/sg/show/slow-horses/umc.cmc.2szz3fdt71tl1ulnbp8utgq5o" },
        { title: "Silo", badge: null, genre: "Sci-Fi", tagline: "The truth lies in the past.", ctaLabel: "Stream now",  art: "rgb(93,102,108)", href: "https://tv.apple.com/sg/show/silo/umc.cmc.3yksgc857px0k0rqe5zd4jice" },
      ],
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "dark",
      cards: [
        { title: "Timberlake", subtitle: null, badge: null, cta: null, art: "rgb(52,44,36)", href: "https://tv.apple.com/sg/show/timberlake/umc.cmc.4v3f5oodan8l5jvjcj6lo8j34" },
        { title: "Bad Monkey", subtitle: null, badge: null, cta: null, art: "rgb(38,64,46)", href: "https://tv.apple.com/sg/show/bad-monkey/umc.cmc.2qoep59s6qukjonprttysfs8x" },
        { title: "Snoopy Presents: 12 Days of Snoopy", subtitle: null, badge: null, cta: null, art: "rgb(216,86,72)", href: "https://tv.apple.com/sg/movie/snoopy-presents-12-days-of-snoopy/umc.cmc.7js98w9pfzw394wpm8da3cuzq" },
        { title: "Way of the Warrior Kid", subtitle: null, badge: null, cta: null, art: "rgb(27,21,12)", href: "https://tv.apple.com/sg/movie/way-of-the-warrior-kid/umc.cmc.21vzhs44oeejdkoxenkcdmre0" },
        { title: "Stick", subtitle: null, badge: null, cta: null, art: "rgb(192,216,226)", href: "https://tv.apple.com/sg/show/stick/umc.cmc.52w04zy67tiv11p8xvbc57wmc" },
        { title: "Awkwafina: The Unlikely Cook", subtitle: null, badge: null, cta: null, art: "rgb(116,84,60)", href: "https://tv.apple.com/sg/show/awkwafina-the-unlikely-cook/umc.cmc.1fhnal2vix2077ouh1hjy2eoc" },
        { title: "Small Prophets", subtitle: null, badge: null, cta: null, art: "rgb(64,88,104)", href: "https://tv.apple.com/sg/show/small-prophets/umc.cmc.6x0wb0zjilppb9tlwlva08izm" },
        { title: "Nocturne", subtitle: null, badge: null, cta: null, art: "rgb(110,98,79)", href: "https://tv.apple.com/sg/show/nocturne/umc.cmc.4cfsq1juke72zutv5xp0pw3rj" },
        { title: "Tenzing", subtitle: null, badge: null, cta: null, art: "rgb(146,150,148)", href: "https://tv.apple.com/sg/movie/tenzing/umc.cmc.6lic0hhuxkrbem0n29vzjopii" },
        { title: "Where\u2019s Wanda?", subtitle: null, badge: null, cta: null, art: "rgb(91,84,68)", href: "https://tv.apple.com/sg/show/wheres-wanda/umc.cmc.k92ure4ft8lmbfhynpk3xpb4" },
      ],
      cta: { label: "See full line-up", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "dark",
      cards: [
        { title: "The Sisters Grimm", subtitle: null, badge: null, cta: null, art: "rgb(96,72,88)", href: "https://tv.apple.com/sg/show/the-sisters-grimm/umc.cmc.2hc9ggvxaqddv779k4zupmrw" },
        { title: "Knife Edge: Chasing Michelin Stars", subtitle: null, badge: null, cta: null, art: "rgb(70,62,54)", href: "https://tv.apple.com/sg/show/knife-edge-chasing-michelin-stars/umc.cmc.2yhce9h11ctctdi23b29k1ek3" },
        { title: "The Last First: Winter K2", subtitle: null, badge: null, cta: null, art: "rgb(158,172,186)", href: "https://tv.apple.com/sg/movie/the-last-first-winter-k2/umc.cmc.3qvemsb6f04actuyzdporeelt" },
        { title: "Brothers", subtitle: null, badge: null, cta: null, art: "rgb(88,60,48)", href: "https://tv.apple.com/sg/show/brothers/umc.cmc.17g1y5mzqp92sc0ge1c0hdorg" },
        { title: "Last Seen", subtitle: null, badge: null, cta: null, art: "rgb(48,56,64)", href: "https://tv.apple.com/sg/show/last-seen/umc.cmc.4pbw9c936a4pigdvsg23u2bsa" },
        { title: "Neuromancer", subtitle: null, badge: null, cta: null, art: "rgb(40,84,92)", href: "https://tv.apple.com/sg/show/neuromancer/umc.cmc.ym2z4w07kwsi1wywwxtyckr" },
        { title: "Matchbox The Movie", subtitle: null, badge: null, cta: null, art: "rgb(84,92,72)", href: "https://tv.apple.com/sg/movie/matchbox-the-movie/umc.cmc.31qa8j1tn2cnpyk3fx43w928d" },
        { title: "Dark Matter", subtitle: null, badge: null, cta: null, art: "rgb(36,44,66)", href: "https://tv.apple.com/sg/show/dark-matter/umc.cmc.4luj45vtqpmjsvb6sc2675oeg" },
        { title: "Stillwater", subtitle: null, badge: null, cta: null, art: "rgb(110,124,116)", href: "https://tv.apple.com/sg/show/stillwater/umc.cmc.3czcagetjq31vvbgkkyp1xiao" },
        { title: "Women in Blue", subtitle: null, badge: null, cta: null, art: "rgb(60,76,104)", href: "https://tv.apple.com/sg/show/women-in-blue/umc.cmc.73wmdmkfpta5ul1vbwckmme39" },
      ],
      cta: { label: "See full line-up", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
    },
    {
      kind: "devices",
      heading: "Watch Apple TV anywhere on the Apple TV app.",
      intro: "Find the Apple TV app on your favourite devices. Or watch Apple TV online at tv.apple.com/sg.",
      devices: [
        { name: "Apple TV 4K", note: null, divider: null },
        { name: "iPhone", note: null, divider: null },
        { name: "iPad", note: null, divider: null },
        { name: "Mac", note: null, divider: null },
        { name: "Apple Vision Pro", note: null, divider: null },
        { name: "AirPlay", note: null, divider: null },
        { name: "Android", note: "Download on Google Play", divider: null },
        { name: "PC", note: "Download on Microsoft Store", divider: null },
        { name: "Samsung Smart TV", note: null, divider: { copy: "See it on your smart TV or streaming device.", footnote: "2" } },
        { name: "LG Smart TV", note: null, divider: null },
        { name: "Sony", note: null, divider: null },
        { name: "Roku", note: null, divider: null },
        { name: "Google TV", note: null, divider: null },
        { name: "PlayStation", note: null, divider: null },
        { name: "Hisense", note: null, divider: null },
        { name: "TCL", note: null, divider: null },
      ],
      linksHead: null,
      links: [
        { label: "tv.apple.com/sg", href: "https://tv.apple.com/sg/" },
        { label: "Download on Google Play", href: "https://play.google.com/store/apps/details?id=com.apple.atve.androidtv.appletv" },
        { label: "Download on Microsoft Store", href: "https://apps.microsoft.com/detail/9nm4t8b9jqz1" },
        { label: "Set up your device", href: "https://support.apple.com/en-sg/guide/tvplus/welcome/web" },
      ],
    },
    {
      kind: "faq",
      heading: "Questions? Answers.",
      rows: [
        { q: "What is Apple TV?", a: "Apple TV is an all-original streaming service featuring hundreds of exclusive shows and movies \u2014 thrilling dramas, epic sci\u2011fi, feel\u2011good comedies and more \u2014 with new releases every week.", footnote: null, ctas: [] },
        { q: "How can I watch it?", a: "Watch Apple TV on the Apple TV app, which is already on your favourite devices. Just open the app, click or tap Apple TV and enjoy the shows and movies. You can also watch Apple TV on streaming platforms, popular smart TVs and AirPlay-enabled TVs with the Apple TV app \u2014 or watch online at tv.apple.com/sg.", footnote: null, ctas: [{ label: "tv.apple.com/sg", href: "https://tv.apple.com/sg/" }, { label: "Learn more", href: "https://support.apple.com/en-sg/guide/tvplus/welcome/web" }] },
        { q: "What does it cost?", a: "Apple TV is included with an iCloud+ subscription.", footnote: "*", ctas: [] },
        { q: "How do I subscribe to Apple TV?", a: "You can now access Apple TV with an iCloud+ subscription. Go to iCloud Settings on your iPhone, iPad or Mac to upgrade to iCloud+.", footnote: "*", ctas: [] },
        { q: "What if I\u2019m already subscribed to Apple TV, iCloud+ or Apple One?", a: "If you currently subscribe to Apple TV individually but not iCloud+, you\u2019ll be notified via push notification and email that you\u2019re now subscribed to iCloud+, and you\u2019ll continue to have uninterrupted access to Apple TV through your new iCloud+ subscription. Your existing individual Apple TV subscription will be cancelled as it\u2019s no longer needed. If you already subscribe to iCloud+, you\u2019ll automatically gain access to Apple TV and Apple Arcade at no additional cost. If you subscribe to Apple One, your subscription continues unchanged and includes access to all services in your plan. If you\u2019d like to switch to an iCloud+ subscription instead, go to Settings > Account > Manage Subscriptions.", footnote: "*", ctas: [] },
        { q: "I don\u2019t have an Apple device. Can I still subscribe?", a: "Yes. You don\u2019t need an Apple device to create an Apple Account or to subscribe to iCloud+. Sign up on tv.apple.com/sg in any web browser \u2014 on a phone, tablet or computer \u2014 and your subscription works anywhere you sign in with that Apple Account. Learn how to watch Apple TV in a web browser.", footnote: null, ctas: [{ label: "tv.apple.com/sg", href: "https://tv.apple.com/sg/" }] },
        { q: "Where can I watch Apple TV after I subscribe?", a: "You can watch on tv.apple.com/sg in any web browser, in the Apple TV app on Apple and Android devices, and supported smart TV devices.", footnote: null, ctas: [{ label: "tv.apple.com/sg", href: "https://tv.apple.com/sg/" }] },
        { q: "Can I share with my family?", a: "Of course. With Apple TV, up to six people can share one subscription \u2014 you included.", footnote: null, ctas: [] },
        { q: "Are there advertisements? And can I watch on demand?", a: "Apple Originals are always ad-free. New movies and series are added every Wednesday and Friday, though some shows release all episodes at once. You can watch them on demand anytime, anywhere.", footnote: null, ctas: [] },
        { q: "Do I need an Apple TV 4K?", a: "No, you don\u2019t. While Apple TV 4K \u2014 with 4K HDR and Dolby Atmos sound \u2014 is the ultimate way to experience Apple TV, the original shows and movies on Apple TV are always available on the Apple TV app on your favourite devices.", footnote: null, ctas: [{ label: "See all supported devices", href: "https://support.apple.com/en-sg/guide/tvplus/welcome/web" }] },
        { q: "Can I download to watch offline?", a: "Absolutely. Download your favourite Apple Originals to your Apple device and watch them anywhere, anytime without a Wi\u2011Fi connection.", footnote: null, ctas: [] },
      ],
    },
    {
      kind: "crosssell",
      cards: [
        { h3: "Apple TV 4K", copy: "The Apple experience. Cinematic in every sense.", buy: { label: "Buy", href: routeHref.productBuy("apple-tv-4k") }, learn: { label: "Learn more", href: routeHref.product("apple-tv-4k") } },
        { h3: "AirPlay", copy: "Bring Apple TV to a screen near you.", buy: null, learn: { label: "Learn more", href: info("AirPlay").href } },
      ],
    },
    {
      kind: "closing",
      heading: "All the storage you need. Now with Apple TV and Apple Arcade included.",
      footnote: "*",
      pillSize: "small",
      cta: { label: "Learn more", href: routeHref.service("icloud") },
    },
  ],
  footnotes: [
    { marker: "*", text: "Subscription required. For iCloud feature and system requirements, see support.apple.com/en\u2011sg/118308. Some features require a Wi\u2011Fi connection. Access to some services is limited to 10 devices. Some features are not available in all countries or regions. The Apple TV subscription included with iCloud+ does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app." },
    { marker: "1", text: "Requires Family Sharing. See apple.com/sg/family\u2011sharing for more information." },
    { marker: "2", text: "Apple TV subscription not available on all third party platforms." },
  ],
};

const APPLE_BOOKS_PAGE: ServicePageData = {
  id: "apple-books",
  title: "Apple Books",
  localnav: {
    wordmark: "Apple Books",
    cta: { label: "Open the app", href: "ibooks://" },
    pill: "orange",
  },
  sections: [
    {
      kind: "hero",
      theme: "light",
      pill: "blue",
      h1: "Apple Books",
      statement: "Read and discover. All in one app.",
      intro: [
        "Apple Books is the single destination for you to find and dive into ebooks you love and will love next. Browse curated collections and get personalised recommendations. Share your books with up to five family members.",
        { footnote: "*" },
        "All with no subscription or monthly commitment.",
      ],
      ctas: [{ label: "Open the app", href: routeHref.entertainment }],
    },
    {
      kind: "features",
      theme: "light",
      heading: "A novel reading experience.",
      intro: null,
      cta: null,
      items: [
        { h3: "Reach your page-turning potential.", parts: ["Track your reading progress and celebrate achievements with Reading Goals \u2014 whether that\u2019s how much you read in a day, a new streak record or how many books you\u2019ve read this year. And get encouragement to reach your daily goals."] },
        { h3: "Pick up where you left off.", parts: ["iCloud syncs your progress. So even when you switch devices, you\u2019ll pick up where you left off. And download your Apple Books titles to your device for offline reading."] },
      ],
    },
    {
      kind: "devices",
      heading: "Read on your favourite devices.",
      intro: null,
      devices: [
        { name: "iPhone", note: null, divider: null },
        { name: "iPad", note: null, divider: null },
        { name: "Mac", note: null, divider: null },
        { name: "Apple Watch", note: null, divider: null },
        { name: "CarPlay", note: null, divider: null },
        { name: "Apple Vision Pro", note: null, divider: null },
      ],
      linksHead: null,
      links: [],
    },
    {
      kind: "faq",
      heading: "Questions? Answers.",
      rows: [
        { q: "What is Apple Books?", a: "Apple Books is a built-in Apple app that lets you find and read ebooks all in one place. You can browse curated collections and top ebooks and even get personalised recommendations. If you can\u2019t find the app on your device, use the search function or look for Apple Books in the App Store.", footnote: null, ctas: [] },
        { q: "How much does Apple Books cost?", a: "The Apple Books app is free and there is no subscription. There are thousands of free ebooks available. You can also sample ebooks for free while you browse.", footnote: null, ctas: [] },
        { q: "What happened to iBooks?", a: "iBooks is now Apple Books. But don\u2019t worry \u2014 any books you have saved on iBooks are in your Apple Books library tab.", footnote: null, ctas: [] },
      ],
    },
    {
      kind: "partners",
      heading: "Working with Apple Books.",
      intro: "Apple Books for Authors guides you through every step of your journey as an author, from structuring your story to packaging your digital book and selling it on our store. Even established authors will find valuable resources on how to grow sales and track performance.",
      partners: [
        { label: "Apple Books for Authors", href: "https://authors.apple.com/" },
        { label: "Apple Performance Partners Programme", href: "https://www.apple.com/sg/working-with-apple-services/" },
      ],
    },
  ],
  footnotes: [
    { marker: "*", text: "Family Sharing requires a personal Apple ID signed in to iCloud. Music, movies, TV shows and books can be downloaded on up to 10 devices per account, five of which can be computers. iOS 8 or later and OS X Yosemite or later are required to set up or join a Family Sharing group and are recommended for full functionality. Not all content is eligible for Family Sharing." },
  ],
};

/**
 * The Apple Arcade page (session-18 D22) — the measured /sg/apple-arcade/ model.
 * Provenance: .scratch/s18/ captures (arcade.json, arcade-detail.json, arcade-model.json,
 * arts.json — the picture-element background colours are the reference's own measured
 * inline palette hints, the same class the entertainment seam models). D1: the wordmark, the
 * game key art and the Games-app icon are images on the reference — the hero renders the
 * typographic mark + the full accessible h1 statement; the rail cards render the measured
 * palette tiles. D22 routing deviations (both documented in the plan): the hero's
 * "Get started" reference href is the in-page #section-tryitfree modal target — it routes to
 * the iCloud+ info page, the page's own subscription model; the FAQ's "the Arcade tab"
 * in-page anchor routes to the services hub where the Arcade section lives.
 */
const APPLE_ARCADE_PAGE: ServicePageData = {
  id: "apple-arcade",
  title: "Apple Arcade",
  localnav: {
    wordmark: "Apple Arcade",
    cta: { label: "Get started", href: "#/apple-arcade" },
    pill: "red",
    theme: "dark",
    scrollTarget: "service-hero",
  },
  sections: [
    {
      kind: "promo",
      copy: "Subscribe to iCloud+ and get Apple Arcade and Apple TV included.",
      footnote: "*",
      cta: { label: "Learn more", href: routeHref.service("icloud") },
      // the measured strip colour (rgb(51,51,54) — not the TV ribbon's black)
      theme: "ink",
    },
    {
      kind: "hero",
      theme: "dark",
      pill: "red",
      h1: "Apple Arcade",
      statement: "Apple Arcade is open",
      intro: null,
      ctas: [{ label: "Get started", href: routeHref.service("icloud") }],
    },
    {
      kind: "valueprops",
      items: [
        { head: "Fun for all. All on iPhone.", copy: "Enjoy hundreds of games.", footnote: null },
        { head: "Play online or offline", copy: "across your Apple devices.", footnote: null },
        { head: "No ads.", copy: "No in-app purchases. No interruptions.", footnote: null },
        { head: "Share your membership", copy: "with up to five people.", footnote: null },
        { head: "Apple Arcade is only available", copy: "with an iCloud+ subscription.", footnote: "*" },
        { head: null, copy: "Look for the Apple Arcade icon in the App Store and the Apple Games app.", footnote: null },
      ],
    },
    {
      kind: "featured",
      heading: "Action. Adventure. Puzzles. Let the gaming begin.",
      intro: ["Apple Arcade gives you unlimited, uninterrupted access to the games you love. Brain teasers, magical quests, endless runners, action-packed sports, beloved classics and more — with amazing new releases and updates added all the time. It’s the most fun place on your phone, ready to enjoy whenever and wherever."],
      theme: "light",
      wide: true,
      cards: [
        { title: "Sneaky Sasquatch", badge: null, genre: "Adventure", tagline: null, ctaLabel: "Get started", art: "rgb(14, 15, 38)", href: "https://apps.apple.com/sg/app/sneaky-sasquatch/id1465346522" },
      ],
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "light",
      cards: [
          { title: "NFL Retro Bowl '27", subtitle: null, badge: "Sports", cta: "Get started", art: "rgb(0, 110, 53)", href: "https://apps.apple.com/sg/app/nfl-retro-bowl-27/id6476767864" },
          { title: "Hello Kitty Island Adventure", subtitle: null, badge: "Family", cta: "Get started", art: "rgb(244, 248, 251)", href: "https://apps.apple.com/sg/app/hello-kitty-island-adventure/id1553505132" },
          { title: "PowerWash Simulator", subtitle: null, badge: "Casual", cta: "Get started", art: "rgb(159, 198, 244)", href: "https://apps.apple.com/sg/app/powerwash-simulator/id6477445344" },
          { title: "Madden NFL 27 Arcade Edition", subtitle: null, badge: "Sports", cta: "Get started", art: "rgb(31, 15, 15)", href: "https://apps.apple.com/sg/app/madden-nfl-27-arcade-edition/id6755553408" },
          { title: "Sneaky Sasquatch", subtitle: null, badge: "Adventure", cta: "Get started", art: "rgb(14, 15, 38)", href: "https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019" },
          { title: "Subway Surfers+", subtitle: null, badge: "Action", cta: "Get started", art: "rgb(219, 251, 249)", href: "https://apps.apple.com/sg/app/subway-surfers/id6744608300" },
          { title: "Solitaire by MobilityWare+", subtitle: null, badge: "Card", cta: "Get started", art: "rgb(12, 25, 10)", href: "https://apps.apple.com/sg/app/solitaire-by-mobilityware/id1556715867" },
          { title: "Sudoku by MobilityWare+", subtitle: null, badge: "Puzzle", cta: "Get started", art: "rgb(40, 167, 157)", href: "https://apps.apple.com/sg/app/sudoku-by-mobilityware/id1556715970" },
          { title: "NBA 2K27 Arcade Edition", subtitle: null, badge: "Sports", cta: "Get started", art: "rgb(5, 16, 28)", href: "https://apps.apple.com/sg/app/nba-2k27-arcade-edition/id6760640090" },
          { title: "Football Manager 27 Touch", subtitle: null, badge: "Sports", cta: "Get started", art: "rgb(55, 58, 63)", href: "https://apps.apple.com/sg/app/football-manager-27-touch/id1626267810" },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "light",
      cards: [
          { title: "PGA TOUR Pro Golf", subtitle: null, badge: "Sports", cta: "Get started", art: "rgb(20, 20, 20)", href: "https://apps.apple.com/sg/app/pga-tour-pro-golf/id6545262709" },
          { title: "Crossword Jam+", subtitle: null, badge: "Word", cta: "Get started", art: "rgb(0, 22, 24)", href: "https://apps.apple.com/sg/app/crossword-jam/id6448909510" },
          { title: "Suika Game+", subtitle: null, badge: "Casual", cta: "Get started", art: "rgb(249, 214, 139)", href: "https://apps.apple.com/sg/app/suika-game/id6741622025" },
          { title: "Disney Dreamlight Valley", subtitle: null, badge: "Simulation", cta: "Get started", art: "rgb(48, 55, 150)", href: "https://apps.apple.com/sg/app/disney-dreamlight-valley/id6456945575" },
          { title: "Bloons TD 6+", subtitle: null, badge: "Strategy", cta: "Get started", art: "rgb(65, 129, 35)", href: "https://apps.apple.com/sg/app/bloons-td-6/id1584423325" },
          { title: "Crossy Road Castle", subtitle: null, badge: "Action", cta: "Get started", art: "rgb(92, 215, 242)", href: "https://apps.apple.com/sg/app/crossy-road-castle/id1478978570" },
          { title: "My Talking Angela 2+", subtitle: null, badge: "Role-Playing", cta: "Get started", art: "rgb(237, 214, 237)", href: "https://apps.apple.com/sg/app/my-talking-angela-2/id6446493209" },
          { title: "Toca Boca Jr Classics", subtitle: null, badge: "Family", cta: "Get started", art: "rgb(125, 208, 111)", href: "https://apps.apple.com/sg/app/toca-boca-jr-classics/id6741918757" },
          { title: "Angry Birds Reloaded", subtitle: null, badge: "Action", cta: "Get started", art: "rgb(230, 160, 104)", href: "https://apps.apple.com/sg/app/angry-birds-reloaded/id1539172625" },
          { title: "Spider Solitaire: Card Game+", subtitle: null, badge: "Card", cta: "Get started", art: "rgb(14, 14, 13)", href: "https://apps.apple.com/sg/app/spider-solitaire-card-game/id1620202619" },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "light",
      cards: [
          { title: "Fruit Ninja Classic+", subtitle: null, badge: "Casual", cta: "Get started", art: "rgb(168, 214, 109)", href: "https://apps.apple.com/sg/app/fruit-ninja-classic/id1552127102" },
          { title: "Sonic Dream Team", subtitle: null, badge: "Action", cta: "Get started", art: "rgb(149, 186, 230)", href: "https://apps.apple.com/sg/app/sonic-dream-team/id1609094795" },
          { title: "Crayola Create and Play+", subtitle: null, badge: "Family", cta: "Get started", art: "rgb(53, 157, 30)", href: "https://apps.apple.com/sg/app/crayola-create-and-play/id1576250960" },
          { title: "Skate City: New York", subtitle: null, badge: "Action", cta: "Get started", art: "rgb(2, 18, 92)", href: "https://apps.apple.com/sg/app/skate-city-new-york/id6448986810" },
          { title: "Goat Simulator+", subtitle: null, badge: "Simulation", cta: "Get started", art: "rgb(103, 140, 180)", href: "https://apps.apple.com/sg/app/goat-simulator/id1605596993" },
          { title: "Mini Motorways", subtitle: null, badge: "Strategy", cta: "Get started", art: "rgb(226, 64, 76)", href: "https://apps.apple.com/sg/app/mini-motorways/id1453901000" },
          { title: "Snake.io+", subtitle: null, badge: "Action", cta: "Get started", art: "rgb(127, 183, 198)", href: "https://apps.apple.com/sg/app/snake-io/id6443553808" },
          { title: "Pusheen's Place", subtitle: null, badge: "Casual", cta: "Get started", art: "rgb(221, 241, 242)", href: "https://apps.apple.com/sg/app/pusheens-place/id6502513973" },
          { title: "WHAT THE CLASH?", subtitle: null, badge: "Action", cta: "Get started", art: "rgb(229, 152, 79)", href: "https://apps.apple.com/sg/app/what-the-clash/id1668359542" },
          { title: "Flow Free+", subtitle: null, badge: "Puzzle", cta: "Get started", art: "rgb(0, 0, 0)", href: "https://apps.apple.com/sg/app/flow-free/id6746876060" },
      ],
      cta: null,
    },
    {
      kind: "features",
      theme: "dark",
      heading: "Your new destination for Apple Arcade.",
      intro: ["The Apple Games app puts all your games from the App Store and Apple Arcade in one place. Get personalised recommendations based on what you and your friends are playing. Play head-to-head or compete in solo challenges. Catch in-game events and see your friends’ latest achievements. And you can even connect a controller to get the most out of each game.", { footnote: "1" }],
      cta: { label: "Learn more", href: "https://games.apple.com/sg/home" },
      items: [
        { h3: "Game your way.", parts: ["Explore titles curated just for you. Find every game you’ve downloaded from the App Store in the library. And check out challenges, leaderboards, in-game events and new game recommendations based on what you and your friends already play."] },
        { h3: "Play with friends.", parts: ["Experience social features that make gaming more fun. Find out what your friends and family are playing and join them in favourite games like What the Car? or Jetpack Joyride 2. Invite your friends to a challenge. And show off your achievements on leaderboards."] },
        { h3: "Explore endless titles.", parts: ["Discover new games in your personalised feed. Search for games and add them to your library in just a few taps. And browse all the games you’ve ever downloaded to jump into your favourites — or rediscover older titles, like Fruit Ninja.", { footnote: "1" }] },
      ],
    },
    {
      kind: "devices",
      heading: "Play across your devices.",
      intro: null,
      devices: [
        { name: "iPhone", note: null, divider: null },
        { name: "iPad", note: null, divider: null },
        { name: "Mac", note: null, divider: null },
        { name: "Apple TV 4K", note: null, divider: null },
        { name: "Apple Vision Pro", note: null, divider: null },
      ],
      links: [],
      linksHead: null,
    },
    {
      kind: "faq",
      heading: "Questions? Answers.",
      rows: [
        { q: "What is Apple Arcade?", a: "Apple Arcade is a game subscription service that offers unlimited access to hundreds of premium games — featuring new releases, award winners and beloved favourites from the App Store, all without ads or in-app purchases. You can play Apple Arcade games on iPhone, iPad, Mac, Apple TV 4K and Apple Vision Pro.", footnote: null, ctas: [] },
        { q: "What games are included?", a: "Every Apple Arcade game is hand-picked to bring together an incredible variety of games for all play styles and generations. Types of games include action, puzzle, strategy, adventure, simulation, board, card, sport and more. Play Arcade Originals like Sneaky Sasquatch, Sonic Dream Team and Hello Kitty Island Adventure, along with App Store Greats like Stardew Valley+, Solitaire by MobilityWare+ and Fruit Ninja Classic+. Arcade Originals are playable across iPhone, iPad, Mac, Apple TV 4K and Apple Vision Pro. App Store Greats are available on iPhone, iPad and Apple Vision Pro. To see the hundreds of games on Apple Arcade, browse the Arcade tab on the App Store and Games app.", footnote: "2", ctas: [{ label: "the Arcade tab", href: routeHref.entertainment }, { label: "App Store", href: "https://apps.apple.com/sg/arcade" }, { label: "Games app", href: "https://games.apple.com/sg/arcade" }] },
        { q: "How often are new games added?", a: "New games and content updates are added to Apple Arcade all the time. To preview upcoming releases, look for the Coming Soon section in the Arcade tab on the App Store and Games app.", footnote: null, ctas: [{ label: "the Arcade tab", href: routeHref.entertainment }, { label: "App Store", href: "https://apps.apple.com/sg/arcade" }, { label: "Games app", href: "https://games.apple.com/sg/arcade" }] },
        { q: "Where do I find Apple Arcade?", a: "You can find Apple Arcade on the Arcade tab of the App Store and Games app. You can also search the App Store and Games app for a specific Apple Arcade game.", footnote: null, ctas: [{ label: "the Arcade tab", href: routeHref.entertainment }, { label: "App Store", href: "https://apps.apple.com/sg/arcade" }, { label: "Games app", href: "https://games.apple.com/sg/arcade" }] },
        { q: "What does it cost?", a: "Apple Arcade is included with an iCloud+ subscription.", footnote: null, ctas: [] },
        { q: "How do I subscribe to Apple Arcade?", a: "You can now access Apple Arcade with an iCloud+ subscription. Go to iCloud Settings on your iPhone, iPad, Mac or Apple TV 4K to upgrade to iCloud+.", footnote: null, ctas: [] },
        { q: "What if I’m already subscribed to Apple Arcade, iCloud+ or Apple One?", a: "If you currently subscribe to Apple Arcade individually but not iCloud+, you’ll be notified via push notification and email that you’re now subscribed to iCloud+, and you’ll continue to have uninterrupted access to Apple Arcade through your new iCloud+ subscription. Your existing individual Apple Arcade subscription will be cancelled as it’s no longer needed. Your game progress and saves are preserved, and there’s no interruption to your access. If you already subscribe to iCloud+, you’ll automatically gain access to Apple TV and Apple Arcade at no additional cost. If you subscribe to Apple One, your subscription continues unchanged and includes access to all services in your plan. If you’d like to switch to an iCloud+ subscription instead, go to Settings > Account > Manage Subscriptions.", footnote: "*", ctas: [] },
        { q: "Can I play with a controller?", a: "You sure can. If you see a controller icon on a game’s App Store product page, the game has controller support. You can use a game controller to play many games in Apple Arcade. And some games on Apple TV 4K require one.", footnote: "3", ctas: [{ label: "Learn how to connect a wireless controller", href: "https://support.apple.com/en-sg/HT210414" }] },
        { q: "Do I lose my games if I cancel my subscription to iCloud+?", a: "Yes, you will lose access to Apple Arcade games with a cancelled subscription. However, if you have iCloud enabled, your game progress will be available if you resubscribe.", footnote: null, ctas: [] },
      ],
    },
    {
      kind: "closing",
      heading: "All the storage you need. Now with Apple TV and Apple Arcade included.",
      footnote: "*",
      cta: { label: "Learn more", href: routeHref.service("icloud") },
    },
  ],
  footnotes: [
    { marker: "*", text: "Subscription required. For iCloud feature and system requirements, see support.apple.com/en-sg/118308. Some features require a Wi-Fi connection. Access to some services is limited to 10 devices. Some features are not available in all countries or regions. The Apple TV subscription included with iCloud+ does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app." },
    { marker: "1", text: "Challenges in Game Center require all players to be using iPhone with iOS 26, iPad with iPadOS 26 or Mac with macOS Tahoe. Some Games app features require you and your friends to have Game Center accounts, privacy settings set to allow activity sharing and games that support Game Center. The Games app only includes those games downloaded from the App Store or Apple Arcade. Game controllers work with selected games and are sold separately. Availability may vary by country or region." },
    { marker: "2", text: "Some content may not be available in all areas or on all devices." },
    { marker: "3", text: "Game controllers work with selected games and are sold separately. Availability may vary by country or region." },
  ],
};

/**
 * The Apple Podcasts page (session-18 D22) — the measured /sg/apple-podcasts/ model.
 * Provenance: .scratch/s18/ (podcasts.json, podcasts-model.json, arts.json). D1: the show
 * key art and the device mocks are images on the reference — the cards render the measured
 * palette tiles, the feature band renders text-only blocks (the Books experience precedent).
 * The reference's "Personaliseddiscovery." h2 joins through an inline icon (no space) —
 * normalized to "Personalised discovery." per the S14-3 lesson, documented in the spec.
 */
const APPLE_PODCASTS_PAGE: ServicePageData = {
  id: "apple-podcasts",
  title: "Apple Podcasts",
  localnav: {
    wordmark: "Apple Podcasts",
    cta: { label: "Open the app", href: "podcasts://" },
    pill: "purple",
    theme: "dark",
  },
  sections: [
    {
      kind: "hero",
      // both s18 probes measure h1 17px/600 + h2 72px/600 — the Books light
      // family anatomy (dark ink on the light canvas), not the TV dark scale
      theme: "light",
      pill: "purple",
      h1: "Apple Podcasts",
      statement: "Listen, watch or read. Now we’re talking.",
      intro: ["Enjoy the shows you like, the way you like, with the app built just for podcasts. Discover immersive stories with video,", { footnote: "1" }, " unlock premium content and customise your experience with new playback controls and Enhance Dialogue.", { footnote: "2" }, " Everything syncs across your Apple devices so you never miss a moment, at home or on the go.", { footnote: "3" }],
      ctas: [{ label: "Open the app", href: routeHref.entertainment }],
    },
    {
      kind: "rail",
      heading: "Hand-picked. For every passion.",
      intro: ["Immerse yourself in stories that will challenge your mind and capture your heart. Explore new interests and stay on top of what’s trending. Our global catalogue features leading voices on the topics you care about — from the biggest names to independent creators."],
      theme: "dark",
      // the measured portrait cards (195×244 — not the TV family's landscape)
      artSize: "portrait",
      cards: [
          { title: "Global News Podcast", subtitle: "BBC World Service", badge: null, cta: "Listen now", art: "rgb(179, 16, 17)", href: "https://podcasts.apple.com/sg/podcast/global-news-podcast/id135067274" },
          { title: "The Diary Of A CEO with Steven Bartlett", subtitle: "DOAC", badge: null, cta: "Listen now", art: "rgb(0, 0, 0)", href: "https://podcasts.apple.com/sg/podcast/the-diary-of-a-ceo-with-steven-bartlett/id1291423644" },
          { title: "Yah Lah But", subtitle: "Ministry of Funny", badge: null, cta: "Listen now", art: "rgb(54, 14, 22)", href: "https://podcasts.apple.com/sg/podcast/yah-lah-but/id1359672301" },
          { title: "The Rest Is History", subtitle: "Goalhanger", badge: null, cta: "Listen now", art: "rgb(122, 26, 53)", href: "https://podcasts.apple.com/sg/podcast/the-rest-is-history/id1537788786" },
          { title: "The Daily", subtitle: "The New York Times", badge: null, cta: "Listen now", art: "rgb(10, 95, 187)", href: "https://podcasts.apple.com/sg/podcast/the-daily/id1200361736" },
          { title: "Economist Podcasts", subtitle: "The Economist", badge: null, cta: "Listen now", art: "rgb(246, 66, 59)", href: "https://podcasts.apple.com/sg/podcast/economist-podcasts/id151230264" },
          { title: "Joel Osteen Podcast", subtitle: "iHeartPodcasts", badge: null, cta: "Listen now", art: "rgb(216, 214, 217)", href: "https://podcasts.apple.com/sg/podcast/joel-osteen-podcast/id137254859" },
          { title: "声动早咖啡", subtitle: "声动活泼", badge: null, cta: "Listen now", art: "rgb(254, 219, 16)", href: "https://podcasts.apple.com/sg/podcast/%E5%A3%B0%E5%8A%A8%E6%97%A9%E5%92%96%E5%95%A1/id1573189055" },
          { title: "Rotten Mango", subtitle: "Stephanie Soo", badge: null, cta: "Listen now", art: "rgb(49, 10, 19)", href: "https://podcasts.apple.com/sg/podcast/rotten-mango/id1517954480" },
          { title: "Freakonomics Radio", subtitle: "Freakonomics Radio + Stitcher", badge: null, cta: "Listen now", art: "rgb(255, 255, 255)", href: "https://podcasts.apple.com/sg/podcast/freakonomics-radio/id354668519" },
          { title: "FT News Briefing", subtitle: "Financial Times", badge: null, cta: "Listen now", art: "rgb(247, 106, 57)", href: "https://podcasts.apple.com/sg/podcast/ft-news-briefing/id1438449989" },
          { title: "The Rest Is Politics", subtitle: "Goalhanger", badge: null, cta: "Listen now", art: "rgb(35, 30, 19)", href: "https://podcasts.apple.com/sg/podcast/the-rest-is-politics/id1611374685" },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "dark",
      cards: [
          { title: "The Mel Robbins Podcast", subtitle: "Mel Robbins", badge: null, cta: "Listen now", art: "rgb(255, 255, 255)", href: "https://podcasts.apple.com/sg/podcast/the-mel-robbins-podcast/id1646101002" },
          { title: "The Joe Rogan Experience", subtitle: "Joe Rogan", badge: "Explicit", cta: "Listen now", art: "rgb(255, 255, 255)", href: "https://podcasts.apple.com/sg/podcast/the-joe-rogan-experience/id360084272" },
          { title: "TED Talks Daily", subtitle: "TED", badge: null, cta: "Listen now", art: "rgb(255, 255, 255)", href: "https://podcasts.apple.com/sg/podcast/ted-talks-daily/id160904630" },
          { title: "好味小姐開束縛我還你原形", subtitle: "好味小姐", badge: null, cta: "Listen now", art: "rgb(181, 181, 176)", href: "https://podcasts.apple.com/sg/podcast/%E5%A5%BD%E5%91%B3%E5%B0%8F%E5%A7%90%E9%96%8B%E6%9D%9F%E7%B8%9B%E6%88%91%E9%82%84%E4%BD%A0%E5%8E%9F%E5%BD%A2/id1522773953" },
          { title: "Odd Lots", subtitle: "Bloomberg", badge: null, cta: "Listen now", art: "rgb(1, 1, 4)", href: "https://podcasts.apple.com/sg/podcast/odd-lots/id1056200096" },
          { title: "Bloomberg Daybreak: Asia Edition", subtitle: "Bloomberg", badge: null, cta: "Listen now", art: "rgb(129, 227, 207)", href: "https://podcasts.apple.com/sg/podcast/bloomberg-daybreak-asia-edition/id1663863437" },
          { title: "Timothy Keller Sermons Podcast by Gospel in Life", subtitle: "Tim Keller", badge: null, cta: "Listen now", art: "rgb(236, 242, 246)", href: "https://podcasts.apple.com/sg/podcast/timothy-keller-sermons-podcast-by-gospel-in-life/id352660924" },
          { title: "The Daily Ketchup", subtitle: "The Daily Ketchup", badge: null, cta: "Listen now", art: "rgb(238, 185, 81)", href: "https://podcasts.apple.com/sg/podcast/the-daily-ketchup/id1568791647" },
          { title: "凹凸电波", subtitle: "凹凸电波", badge: "Explicit", cta: "Listen now", art: "rgb(255, 7, 54)", href: "https://podcasts.apple.com/sg/podcast/%E5%87%B9%E5%87%B8%E7%94%B5%E6%B3%A2/id1455784513" },
          { title: "知行小酒馆", subtitle: "有知有行", badge: null, cta: "Listen now", art: "rgb(158, 73, 70)", href: "https://podcasts.apple.com/sg/podcast/%E7%9F%A5%E8%A1%8C%E5%B0%8F%E9%85%92%E9%A6%86/id1559695855" },
          { title: "Motley Fool Hidden Gems Investing", subtitle: "The Motley Fool", badge: null, cta: "Listen now", art: "rgb(0, 0, 0)", href: "https://podcasts.apple.com/sg/podcast/motley-fool-hidden-gems-investing/id306106212" },
          { title: "All-In with Chamath, Jason, Sacks & Friedberg", subtitle: "All-In Podcast, LLC", badge: null, cta: "Listen now", art: "rgb(3, 3, 3)", href: "https://podcasts.apple.com/sg/podcast/all-in-with-chamath-jason-sacks-friedberg/id1502871393" },
      ],
      cta: null,
    },
    {
      kind: "band",
      items: [
        { h2: "Hello, video.", parts: ["Watch podcasts in full screen, go Picture in Picture while multitasking and seamlessly switch to audio whenever you want. Video quality adapts to your connection when you’re on the move — so you enjoy smooth playback wherever you go.", { footnote: "1" }] },
        { h2: "Transcripts put it all in writing.", parts: ["Read along as you listen to podcasts, or view the full text on its own. Search to find your favourite moments, explore by chapter or tap a paragraph to jump to that point in an episode.", { footnote: "4" }, " And dive deeper into the conversation with timely, related content that appears right in the transcript."] },
        { h2: "Precise audio control. You heard that right.", parts: ["Use Enhance Dialogue to hear the voices in your shows more clearly.", { footnote: "2" }, " Adjust the playback speed to listen at your own pace. Slow it down to focus or speed it up to save time. And you can customise and save your preferred settings for different podcasts."] },
        { h2: "Catch up on your commute.", parts: ["CarPlay lets you listen seamlessly from your iPhone in your car, bringing the same in‑depth experience to your vehicle’s built‑in controls.", { footnote: "5" }, " You can even ask Siri to play the latest episode or control playback. And Apple Podcasts comes pre-installed in selected car models."] },
        { h2: "Subscribe for even more of what you love.", parts: ["Unlock ad-free listening, bonus content, unreleased episodes and more subscriber‑only benefits from your favourite shows and creators.", { footnote: "6" }, " You can also connect your subscriptions from Apple Music and top apps on the App Store to access all your premium audio content in one place."] },
        { h2: "Personalised discovery.", parts: ["Customised recommendations make it easy to find new shows based on what you already love."] },
        { h2: "Share your voice. Find your audience.", parts: ["Apple Podcasts gives creators powerful tools to enhance production, track analytics and connect with audiences through paid subscriptions. With resources for publishing and discovery, creators have everything they need to launch and grow their shows."] },
      ],
    },
    {
      kind: "devices",
      heading: "Stories that go everywhere.",
      intro: "Find the Apple Podcasts app on all your favourite Apple devices or listen on the web at podcasts.apple.com. You can even download shows to your Apple Podcasts library and listen offline.",
      devices: [
        { name: "iPhone", note: null, divider: null },
        { name: "CarPlay", note: null, divider: null },
        { name: "HomePod", note: null, divider: null },
        { name: "Mac", note: null, divider: null },
        { name: "iPad", note: null, divider: null },
        { name: "Apple Watch", note: null, divider: null },
        { name: "Apple TV 4K", note: null, divider: null },
        { name: "Apple Vision Pro", note: null, divider: null },
      ],
      links: [{ label: "podcasts.apple.com", href: "https://podcasts.apple.com" }],
      linksHead: "More places to listen.",
    },
    {
      kind: "faq",
      heading: "Questions? Answers.",
      rows: [
        { q: "What is Apple Podcasts?", a: "Apple Podcasts is the best app for finding, following, and listening to millions of the world’s most popular podcasts. And you can also easily discover new shows through expert curation.", footnote: null, ctas: [] },
        { q: "Where can I listen?", a: "Apple Podcasts is already installed on all your favourite Apple devices, including iPhone, Mac, iPad, Apple Watch, Apple TV 4K and Apple Vision Pro. You can also listen with CarPlay, HomePod, a variety of smart speakers and selected car systems.", footnote: null, ctas: [] },
        { q: "How do I listen in my car?", a: "CarPlay lets you connect your iPhone to your car’s built-in display and is available in over 800 different models. CarPlay makes it easy to access Apple Podcasts on your vehicle’s touchscreen or with Siri. Apple Podcasts also comes pre-installed in selected cars.", footnote: null, ctas: [] },
        { q: "What does it cost?", a: "Apple Podcasts offers millions of programmes completely free. And some publishers offer premium programmes, episodes and channels that can be purchased through a monthly or annual subscription.", footnote: null, ctas: [] },
        { q: "What is Apple Podcasts Subscriptions?", a: "Apple Podcasts Subscriptions is a global marketplace for you to discover premium subscriptions offered by your favourite creators. As part of your premium subscription, you get access to a variety of benefits curated by creators, such as access to additional content, ad-free listening and early or exclusive access to new series.", footnote: null, ctas: [] },
        { q: "How do I connect my App Store subscriptions to Apple Podcasts?", a: "Apple Podcasts automatically recognises eligible subscriptions from the App Store and adds the corresponding episodes to your Apple Podcasts library. You can also connect your subscriptions manually by signing in to your account from an app’s channel page in Apple Podcasts.", footnote: null, ctas: [] },
        { q: "How do I manage my podcast subscriptions?", a: "All your subscriptions are managed in your account settings. In Apple Podcasts on iPhone and iPad, tap your profile and select Subscriptions. In System Settings on Mac, click Apple Account, then click Media & Purchases and select Subscriptions > Manage. For each subscription, you can switch from monthly to annual if it is offered. If you do not want to renew your subscription, you must cancel it at least a day before the renewal date. If you cancel, you can still access your subscription until the date displayed on the screen.", footnote: null, ctas: [] },
        { q: "How does my podcast subscription support creators?", a: "When you subscribe to a podcast, 70 per cent of your subscription fee (minus applicable taxes) goes directly to the creator. Creators’ net revenue increases to 85 per cent (minus applicable taxes) after a subscriber accumulates one year of paid service. Creators set the price for monthly or annual subscriptions, which include ad-free listening, early access, additional episodes and more. 100 per cent of other podcast revenue — including any ad revenue — goes to the creator.", footnote: null, ctas: [] },
        { q: "Can I share my subscriptions with my family?", a: "Of course. You can share your Apple Podcasts Subscriptions with up to five people through Family Sharing.", footnote: "7", ctas: [] },
        { q: "Can I download and listen offline?", a: "Yes. You can download any podcast episode and listen to it offline. New episodes from programmes you follow will be automatically downloaded. And you can find all your downloaded episodes in your library in the Downloaded section.", footnote: null, ctas: [] },
        { q: "Can I start a podcast?", a: "For sure. If you want to create your own programme and publish it on Apple Podcasts, check out the resources available at podcasters.apple.com.", footnote: null, ctas: [{ label: "podcasters.apple.com", href: "https://podcasters.apple.com" }] },
      ],
    },
  ],
  footnotes: [
    { marker: "1", text: "Support for video podcasts varies by title. Availability may vary by country or region and device. Requires a compatible Apple device running iOS 26.4, iPadOS 26.4 or visionOS 26.4 or later, or the latest version of Apple Podcasts for the web." },
    { marker: "2", text: "Enhance Dialogue requires a compatible Apple device with iOS 26 or iPadOS 26 or later." },
    { marker: "3", text: "Apple Account and Internet access required; data fees may apply." },
    { marker: "4", text: "Transcripts are only supported in selected languages. For more information, see podcasters.apple.com/support/5316-transcripts-on-apple-podcasts." },
    { marker: "5", text: "CarPlay support is either standard or available as an option on many new 2016 cars and later, with some manufacturers offering software updates for earlier models. Some models may support CarPlay only in certain configurations, and not all models are available in all areas. CarPlay support is subject to change. See your dealer for details." },
    { marker: "6", text: "Subscriptions are in-app purchases. Prices may vary and are set by podcast creators." },
    { marker: "7", text: "Requires Family Sharing. See apple.com/sg/family-sharing for more information." },
  ],
};

/**
 * The Apple Fitness+ page (session-19 D23) — the measured /sg/apple-fitness-plus/ model.
 * Provenance: .scratch/s19/ captures (fitness-model.json, fitness-rails.json,
 * fitness-rails2.json, fitness-gap2.json, fitness-detail.json — playwright structured
 * probes, computed styles + the parts extractor that keeps footnote markers as separate
 * {footnote} nodes). D1: the hero's Fitness-rings wordmark, the trainer photos, the activity
 * icons, the Instagram tiles and the phone/progress mockups are images on the reference —
 * the hero renders the typographic mark + statement (the Arcade precedent); the rail cards
 * render an ORIGINAL curated Fitness-family palette (the reference ships photo key art over
 * a uniform rgb(221,221,221) placeholder — no per-card inline hints exist on this page, unlike
 * TV/Arcade/Podcasts); the mockup bands render text-only (the Books experience precedent).
 * D23 routing decisions (documented): the hero + pricing pills keep the measured
 * fitness.apple.com/sg/subscribe destinations with campaign strings stripped; the pricing
 * tiles' "Shop now" routes to the clone's store route (the /sg/shop/goto/store destination);
 * the Instagram follow cta + tiles keep the measured instagram.com destination with the igsh
 * tracking string stripped; the FAQ's apple.com/sg/family-sharing link routes to the info
 * page (not a clone route — the Arcade iCloud+ closing precedent); the closing band's
 * "Learn more" routes to the Apple Music info page (the same class — it flips to the
 * service route when the Music page lands).
 */
const APPLE_FITNESS_PAGE: ServicePageData = {
  id: "apple-fitness",
  title: "Apple Fitness+",
  localnav: {
    wordmark: "Apple Fitness+",
    cta: { label: "Try it free*", href: "https://fitness.apple.com/sg/subscribe" },
    pill: "green",
  },
  sections: [
    {
      kind: "promo",
      copy: "Find it in the Fitness app.",
      footnote: null,
      cta: null,
      theme: "light",
      icon: "rings",
    },
    {
      kind: "hero",
      theme: "ink",
      pill: "green",
      h1: "Apple Fitness+",
      statement: "Gets you moving. Keeps you going.",
      intro: null,
      ctas: [{ label: "Try it free*", href: "https://fitness.apple.com/sg/subscribe" }],
    },
    {
      kind: "pricing",
      statements: [
        ["12 workout types, from Strength to HIIT to Yoga. And Meditation too. New sessions added every week, from 5 to 45 minutes."],
        ["Personalised recommendations and ready‑made Custom Plans based on your favourite activities."],
        ["Real-time metrics from Apple Watch, AirPods Pro 3 or any Bluetooth heart rate monitor.", { footnote: "1" }],
      ],
      tiles: [
        {
          head: "Three months free",
          copyParts: ["New subscribers get three months of Apple Fitness+ free with the purchase of an eligible device.", { footnote: "2" }],
          cta: { label: "Shop now", href: routeHref.store() },
        },
        {
          head: "One month free",
          copyParts: ["New subscribers get one month of Apple Fitness+ free, then pay S$9.98 per month or S$79 annually.", "*"],
          cta: { label: "Try it free", href: "https://fitness.apple.com/sg/subscribe" },
        },
      ],
    },
    {
      kind: "features",
      theme: "light",
      heading: "Find a routine that works for you. And with you.",
      intro: null,
      cta: null,
      items: [
        {
          h3: "Custom Plans that just get you.",
          parts: ["Jump straight in with a workout and meditation schedule designed around you. Fitness+ automatically creates pre-built Custom Plans based on your favourite activities. Use Get Started to help you build a routine, then keep it up with the Stay Consistent or Push Further plan — or build your own. Find it all in the Plans page.", { footnote: "3" }],
        },
        {
          h3: "Get personalised recommendations in For You.",
          parts: ["From day one, Fitness+ gets to know you and what you like to do. And as you continue using it, you’ll see personalised recommendations based on your favourite activities, trainers, durations and music."],
        },
      ],
    },
    {
      kind: "rail",
      heading: "Metrics that keep you on track.",
      intro: ["Supercharge your experience with Apple Watch. Get real‑time metrics and live progress on your Activity rings to stay motivated while you work out.", " ", "Real-time metrics from your AirPods Pro 3. Connect AirPods Pro 3, Powerbeats Pro 2 or any Bluetooth heart rate monitor to see personal stats, like calories burned, while you’re working out. Heart rate tracking on these devices also enables the Burn Bar, which compares your effort to others who have done the same workout.", { footnote: "1" }, " ", "Track your fitness journey, learn tips from trainers and get personalised recommendations based on your activity — all in the Summary tab on iPhone."],
      theme: "light",
      cards: [
        { title: "LaShawn Jones", subtitle: null, badge: null, cta: null, art: "rgb(28, 38, 44)", href: "https://fitness.apple.com/sg/trainer/lashawn-jones/1521916046" },
        { title: "Nez Dally", subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: "https://fitness.apple.com/sg/trainer/Nez-Dally/1645591328" },
        { title: "Jamie-Ray Hartshorne", subtitle: null, badge: null, cta: null, art: "rgb(134, 134, 139)", href: "https://fitness.apple.com/sg/trainer/jamie-ray-hartshorne/1521916916" },
        { title: "Kyle Ardill", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/kyle-ardill/1521916218" },
        { title: "Jonelle Lewis", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/jonelle-lewis/1521916981" },
        { title: "Darryl Whiting", subtitle: null, badge: null, cta: null, art: "rgb(51, 51, 54)", href: "https://fitness.apple.com/sg/trainer/darryl-whiting/1573996108" },
        { title: "Brian Cochrane", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/Brian-Cochrane/1645591574" },
        { title: "Jessica Skye", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/jessica-skye/1521917666" },
        { title: "Sam Sanchez", subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: "https://fitness.apple.com/sg/trainer/sam-sanchez/1521917648" },
        { title: "Molly Fox", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: "https://fitness.apple.com/sg/trainer/molly-fox/1526201371" },
        { title: "Tyrell Désean", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/tyrell-d%C3%A9sean/1521917375" },
        { title: "Christian Howard", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/christian-howard/1570309463" },
        { title: "Anja Garcia", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/anja-garcia/1521917349" },
        { title: "Ben Allen", subtitle: null, badge: null, cta: null, art: "rgb(51, 51, 54)", href: "https://fitness.apple.com/sg/trainer/ben-allen/1521915828" },
        { title: "Gregg Cook", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/gregg-cook/1521915512" },
        { title: "Scott Carvin", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/scott-carvin/1521916224" },
        { title: "Jhon Gonzalez", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: "https://fitness.apple.com/sg/trainer/jhon-gonzalez/1526201165" },
        { title: "Dice Iida-Klein", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/Dice-Iida-Klein/1629745042" },
        { title: "Emily Fayette", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/emily-fayette/1521916228" },
        { title: "Marimba Gold-Watts", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/marimba-gold-watts/1573996495" },
        { title: "Sherica Holmon", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/sherica-holmon/1521916964" },
        { title: "JoAnna Hardy", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/joanna-hardy/1570309453" },
        { title: "Jenn Lau", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/Jenn-Lau/1645591306" },
        { title: "Josh Crosby", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/josh-crosby/1521915835" },
        { title: "Kim Ngo", subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: "https://fitness.apple.com/sg/trainer/kim-ngo/1521917365" },
        { title: "Bakari Williams", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/bakari-williams/1521917669" },
        { title: "Kym Perfetto", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/kym-perfetto/1521917371" },
        { title: "Cory Wharton-Malcolm", subtitle: null, badge: null, cta: null, art: "rgb(221, 221, 226)", href: "https://fitness.apple.com/sg/trainer/cory-wharton-malcolm/1571234503" },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "light",
      cards: [
        { title: "Sam Sanchez", subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: "https://fitness.apple.com/sg/trainer/sam-sanchez/1521917648" },
        { title: "Jenn Lau", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/Jenn-Lau/1645591306" },
        { title: "Molly Fox", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: "https://fitness.apple.com/sg/trainer/molly-fox/1526201371" },
        { title: "Dice Iida-Klein", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/Dice-Iida-Klein/1629745042" },
        { title: "Brian Cochrane", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/Brian-Cochrane/1645591574" },
        { title: "Christian Howard", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/christian-howard/1570309463" },
        { title: "Ben Allen", subtitle: null, badge: null, cta: null, art: "rgb(51, 51, 54)", href: "https://fitness.apple.com/sg/trainer/ben-allen/1521915828" },
        { title: "Jonelle Lewis", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/jonelle-lewis/1521916981" },
        { title: "Bakari Williams", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/bakari-williams/1521917669" },
        { title: "Sherica Holmon", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/sherica-holmon/1521916964" },
        { title: "Jessica Skye", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/jessica-skye/1521917666" },
        { title: "Jamie-Ray Hartshorne", subtitle: null, badge: null, cta: null, art: "rgb(134, 134, 139)", href: "https://fitness.apple.com/sg/trainer/jamie-ray-hartshorne/1521916916" },
        { title: "Nez Dally", subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: "https://fitness.apple.com/sg/trainer/Nez-Dally/1645591328" },
        { title: "Kyle Ardill", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/kyle-ardill/1521916218" },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "light",
      cards: [
        { title: "Gregg Cook", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/gregg-cook/1521915512" },
        { title: "Emily Fayette", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/emily-fayette/1521916228" },
        { title: "Anja Garcia", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/anja-garcia/1521917349" },
        { title: "Darryl Whiting", subtitle: null, badge: null, cta: null, art: "rgb(51, 51, 54)", href: "https://fitness.apple.com/sg/trainer/darryl-whiting/1573996108" },
        { title: "Jhon Gonzalez", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: "https://fitness.apple.com/sg/trainer/jhon-gonzalez/1526201165" },
        { title: "Kim Ngo", subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: "https://fitness.apple.com/sg/trainer/kim-ngo/1521917365" },
        { title: "JoAnna Hardy", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://fitness.apple.com/sg/trainer/joanna-hardy/1570309453" },
        { title: "Cory Wharton-Malcolm", subtitle: null, badge: null, cta: null, art: "rgb(221, 221, 226)", href: "https://fitness.apple.com/sg/trainer/cory-wharton-malcolm/1571234503" },
        { title: "Marimba Gold-Watts", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/marimba-gold-watts/1573996495" },
        { title: "Josh Crosby", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/josh-crosby/1521915835" },
        { title: "Scott Carvin", subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://fitness.apple.com/sg/trainer/scott-carvin/1521916224" },
        { title: "Kym Perfetto", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://fitness.apple.com/sg/trainer/kym-perfetto/1521917371" },
        { title: "Tyrell Désean", subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://fitness.apple.com/sg/trainer/tyrell-d%C3%A9sean/1521917375" },
        { title: "LaShawn Jones", subtitle: null, badge: null, cta: null, art: "rgb(28, 38, 44)", href: "https://fitness.apple.com/sg/trainer/lashawn-jones/1521916046" },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: "More ways to make your move.",
      intro: ["Choose your activity. 12 different workout types, and Meditation too. With new sessions added every week. Explore the world’s largest library of 4K Ultra HD fitness and wellness content.", " ", "Pick your preferences. 5 to 45 minutes, with or without equipment. And you can even filter by trainer, music or meditation theme."],
      theme: "light",
      cards: [
        { title: "Cycling", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: null },
        { title: "HIIT", subtitle: null, badge: null, cta: null, art: "rgb(134, 134, 139)", href: null },
        { title: "Kickboxing", subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: null },
        { title: "Yoga", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: null },
        { title: "Rowing", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: null },
        { title: "Pilates", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: null },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: null,
      intro: null,
      theme: "light",
      cards: [
        { title: "Meditation", subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: null },
        { title: "Strength", subtitle: null, badge: null, cta: null, art: "rgb(51, 51, 54)", href: null },
        { title: "Treadmill Run", subtitle: null, badge: null, cta: null, art: "rgb(51, 51, 54)", href: null },
        { title: "Dance", subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: null },
        { title: "Core", subtitle: null, badge: null, cta: null, art: "rgb(221, 221, 226)", href: null },
        { title: "Mindful Cooldown", subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: null },
      ],
      cta: null,
    },
    {
      kind: "rail",
      heading: "Join Fitness+ on Instagram for even more inspiration.",
      intro: ["Stay up to date with the latest workouts, meditations, celebrations and news from the Fitness+ studio."],
      theme: "light",
      cards: [
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(134, 134, 139)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(221, 221, 226)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(76, 82, 70)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(110, 110, 115)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(158, 166, 152)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(28, 38, 44)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(90, 96, 100)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(26, 60, 37)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(51, 51, 54)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(134, 134, 139)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(221, 221, 226)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
        { title: null, subtitle: null, badge: null, cta: null, art: "rgb(42, 46, 52)", href: "https://www.instagram.com/applefitnessplus/", aria: "Apple Fitness+ on Instagram" },
      ],
      cta: { label: "Follow @applefitnessplus", href: "https://www.instagram.com/applefitnessplus/" },
    },
    {
      kind: "pricing",
      statements: null,
      tiles: [
        {
          head: "Three months free",
          copyParts: ["New subscribers get three months of Apple Fitness+ free with the purchase of an eligible device.", { footnote: "2" }],
          cta: { label: "Shop now", href: routeHref.store() },
        },
        {
          head: "One month free",
          copyParts: ["New subscribers get one month of Apple Fitness+ free, then pay S$9.98 per month or S$79 annually.", "*"],
          cta: { label: "Try it free", href: "https://fitness.apple.com/sg/subscribe" },
        },
      ],
    },
    {
      kind: "devices",
      heading: "Find Apple Fitness+ on your favourite devices.",
      intro: null,
      devices: [
        { name: "iPhone", note: null, divider: null },
        { name: "iPad", note: null, divider: null },
        { name: "Apple TV 4K", note: null, divider: null },
        { name: "Apple Watch", note: null, divider: null },
      ],
      links: [],
      linksHead: null,
    },
    {
      kind: "faq",
      heading: "Questions? Answers.",
      rows: [
        { q: "Where can I find Apple Fitness+?", a: "You can find it in the Fitness app on iPhone in the second tab. On iPad, the Fitness app is available for users to download from the App Store. The Fitness app is also available on Apple TV. On Apple Watch, Fitness+ subscribers can find Fitness+ Audio Workouts in the Workout app and Fitness+ Audio Meditations in the Mindfulness app.", footnote: null, ctas: [] },
        { q: "Do I need an Apple Watch to use Fitness+?", a: "No. All you need is an iPhone to use Fitness+. When you use Fitness+ with Apple Watch, you’ll get real‑time personal metrics on screen, like your heart rate, the calories you burn and the progress of all three Activity rings, during every workout.", footnote: null, ctas: [] },
        { q: "How do AirPods Pro 3 work with Fitness+?", a: "When you use AirPods Pro 3 or Powerbeats Pro 2 with Fitness+, you’ll see your real-time personal metrics on screen, including your heart rate and calories burned during the workout. You can also see these metrics when you wear a third-party heart rate monitor connected to your device.", footnote: "1", ctas: [] },
        { q: "Do I need any equipment for Apple Fitness+ workouts?", a: "It depends on the workout you choose. While most don’t require any equipment, for some you may need things like dumbbells, a resistance band, an indoor cycling bike, a treadmill or a rowing machine. Other helpful equipment might include iPhone stands, a yoga mat, yoga blocks or a meditation cushion. You can use any brand of equipment at home or in the gym.", footnote: null, ctas: [] },
        { q: "Can I use Fitness+ on my TV?", a: "Yes, you can use Fitness+ on Apple TV. Just connect your iPhone or Apple Watch to your Apple TV in the Fitness app. You can also stream Fitness+ workouts and meditations to AirPlay‑enabled TVs and devices. See here for compatibility details.", footnote: null, ctas: [{ label: "here", href: "https://support.apple.com/en-sg/ht211924" }] },
        { q: "Can I share with my family?", a: "Yes. You can share Apple Fitness+ with up to five family members. To get started, just set up Family Sharing on your iPhone or iPad and invite family members to join. Each family member gets their own personalised Fitness+ experience. See apple.com/sg/family-sharing for more information.", footnote: null, ctas: [{ label: "apple.com/sg/family-sharing", href: info("Family Sharing").href }] },
        { q: "How do I get a personalised Fitness+ experience?", a: "When you first subscribe to Fitness+, simply tap the activities you like to do. For You shows recommendations based on your selections. As you use Fitness+, For You updates based on your activities, and it even reflects your favourite trainers, durations, music and equipment preferences.", footnote: null, ctas: [] },
        { q: "Can Fitness+ give me a schedule?", a: "Yes. Fitness+ gives you pre-made Custom Plans based on the activities, durations and trainers you already enjoy in Fitness+. In the Plans page, you’ll see options for Stay Consistent, a schedule of workouts or meditations that matches your current routine, and Push Further, a plan that adds a longer workout or an extra workout to every week. If you’re new to Fitness+, your Get Started plan provides a starting point based on your selected interests or popular activities. You can also build your own Custom Plan by selecting days, activities, durations and trainers — even your favourite music.", footnote: null, ctas: [] },
        { q: "How do I find a workout or meditation?", a: "For You offers recommendations based on what you like to do in Fitness+. You can also choose an activity type and filter by trainer, duration, music, meditation theme and more. When you know exactly what you want, go to Search and enter it to get matching results.", footnote: null, ctas: [] },
        { q: "Can I adjust the volume of the trainer’s voice or the music in my workouts?", a: "Yes. With Audio Focus, you can prioritise the volume of the trainer or the music so you can hear more of whatever is most important to you. Within a session, tap 􀍡 the more button and then Audio Focus to prioritise the trainer or the music.", footnote: null, ctas: [] },
        { q: "Can I do multiple workouts and meditations in a row?", a: "Yes. Stacks allow you to select multiple workouts and meditations to do back to back, so you can move seamlessly from one activity to the next. When you complete an activity, you’ll see your next workout or meditation in the Summary tab, so it’s easy to keep the momentum going. To add a workout or meditation to a Stack, tap 􀍡 the more button on the episode detail page and choose Add to Stack.", footnote: null, ctas: [] },
        { q: "Where is Apple Fitness+ available?", a: "Apple Fitness+ is currently available in Argentina, Australia, Austria, Belgium, Bolivia, Brazil, Canada, Chile, Colombia, Costa Rica, Dominican Republic, Ecuador, El Salvador, Finland, France, Germany, Guatemala, Honduras, Hong Kong, Iceland, India, Indonesia, Ireland, Italy, Malaysia, Mexico, Netherlands, New Zealand, Nicaragua, Norway, Panama, Paraguay, Peru, Philippines, Poland, Portugal, Russia, Saudi Arabia, Singapore, Spain, Sweden, Switzerland, Taiwan, the United Arab Emirates, the United Kingdom, the United States, Venezuela and Vietnam.", footnote: null, ctas: [] },
        { q: "I bought a new iPhone, Apple Watch, iPad, Apple TV 4K, AirPods Pro 3 or Powerbeats Pro 2. How do I redeem the offer of three months free?", a: "If you purchased a new iPhone 8 or later, Apple Watch Series 3 or later, iPad, Apple TV 4K, AirPods Pro 3 or Powerbeats Pro 2, you can try Apple Fitness+ free for three months. The offer can be redeemed on your iPhone or iPad. You’ll need to update your iPhone and Apple Watch to the latest OS, and you’ll have three months to redeem the offer after the first activation of the eligible device.", footnote: "2", ctas: [] },
      ],
    },
    {
      kind: "closing",
      mark: "Apple Music",
      heading: "Access over 100 million songs. Save and download Fitness+ playlists.",
      footnote: "4",
      footnoteOn: "cta",
      scale: "compact",
      cta: { label: "Try Apple Music free", href: "https://music.apple.com/sg/subscribe" },
      link: { label: "Learn more", href: routeHref.service("apple-music") },
    },
  ],
  footnotes: [
    { marker: "*", text: "* Apple Fitness+ requires iPhone 8 or later with iOS 16.1 or later, or Apple Watch Series 3 or later with watchOS 7.2 or later paired with iPhone 6s or later with iOS 14.3 or later. To use AirPods Pro for Fitness+ metrics, you need AirPods Pro 3 and iPhone with iOS 26. To use Powerbeats Pro for Fitness+ metrics, you need Powerbeats Pro 2 and iPhone with iOS 26." },
    { marker: "1", text: "Heart rate sensing with AirPods Pro 3 and Powerbeats Pro 2 during workouts is available in the Fitness app on iPhone with iOS 26, iPad with iPadOS 26 and Apple TV with tvOS 26 when also paired with iPhone or Apple Watch. Heart rate sensing is also available for those using Bluetooth-enabled third-party heart rate monitors connected to their iPhone or iPad." },
    { marker: "2", text: "Offer available to new subscribers who purchase an eligible device. S$9.98/month after trial. Only one offer per Apple Account and only one offer per family if you’re part of a Family Sharing group, regardless of the number of devices you or your family purchase. This offer is not available if you or your family have previously subscribed to Apple Fitness+. Offer valid for three months after eligible device activation. Plan automatically renews until cancelled. Restrictions and other terms apply." },
    { marker: "3", text: "The pre-built Custom Plans feature works with iPhone, iPad or Apple TV with iOS 26, iPadOS 26 or tvOS 26. To pair Apple Watch to an Apple TV and see your Custom Plans there, watchOS 26 or later is required." },
    { marker: "4", text: "New subscribers only. Plan renews at your region’s price per month after trial until cancelled. Terms apply." },
  ],
};

/**
 * Apple Music (session-20 D24) — the reference's measured /sg/apple-music/
 * destination: the DARK page (the rgb(0,0,0) body) with the near-white brand
 * pills. Measured live (the as_loc=SG captures under .scratch/s20/ + the
 * session-21 S21-1 re-verification captures under .scratch/s21/): the dark
 * ac-localnav + the dark ribbon with its Learn-more cta, the 88px/600
 * statement hero (the xl scale) with the light pill, the four trial-offer
 * tiles (the 17px/600 heads + the 28px/600 lead/copy ladder + the
 * near-white capsule pills + the Compare-plans link), the six alternating
 * text blocks (the reference's video panels + the 59-tile album parallax
 * are D1 imagery — the text blocks carry the band), the 10-name devices
 * band with its store links, the plan-table family (the lead + the three
 * measured columns), the 10-row FAQ with its answer links and the
 * working-with partners band. The plan/tile pills carry their footnote
 * markers INSIDE the anchors (the measured "Try it free<sup>2</sup>" anatomy).
 */
const APPLE_MUSIC_PAGE: ServicePageData = {
  id: "apple-music",
  title: "Apple Music",
  canvas: "dark",
  localnav: {
    wordmark: "Apple Music",
    cta: { label: "Try it free*", href: "https://music.apple.com/sg/home" },
    pill: "neutral",
    theme: "dark",
  },
  sections: [
    {
      kind: "promo",
      copy: "Find live shows in your area with Concerts Near You.",
      footnote: null,
      cta: { label: "Learn more", href: "https://music.apple.com/sg/home" },
    },
    {
      kind: "hero",
      theme: "dark",
      pill: "light",
      statementScale: "xl",
      h1: "Apple Music",
      statement: "All access. No ads. Sounds incredible.",
      intro: [
        "Immerse yourself in Spatial Audio with Dolby Atmos.",
        { footnote: "1" },
        " Get closer to the artists you love with exclusive interviews, live performances and tour updates near you. Enjoy it all with no distractions like podcasts and audiobooks. And of course, no ads. It\u2019s all about the music.",
      ],
      ctas: [{ label: "Try it free*", href: "https://music.apple.com/sg/home" }],
    },
    {
      kind: "pricing",
      theme: "dark",
      heading: "Start listening for free.",
      compare: { label: "Compare plans", href: "#/apple-music" },
      statements: null,
      tiles: [
        { head: "New Subscriber", lead: "One month free", copyParts: ["Sign up today and start listening for free."], cta: { label: "Try it free*", href: "https://music.apple.com/sg/home" } },
        { head: "Family Plan", lead: "One month free", copyParts: ["Share Apple Music with up to five people with a Family Plan."], cta: { label: "Try it free", footnote: "2", href: "https://music.apple.com/sg/subscribe" } },
        { head: "New Devices", lead: "Three months free", copyParts: ["Get started if you\u2019ve purchased an eligible device."], cta: { label: "Try it free", footnote: "3", href: "https://offers.applemusic.apple/en-sg/new-device-offer" } },
        { head: "Student Plan", lead: "Apple Music and Apple TV", copyParts: ["Students get one month of Apple Music free, plus access to Apple TV."], cta: { label: "Try it free", footnote: "4", href: "https://music.apple.com/sg/student" } },
      ],
    },
    {
      kind: "blocks",
      theme: "dark",
      items: [
        {
          eyebrow: "Listening Experience",
          statement: "Music at its most immersive.",
          copy: [
            "Enjoy the best possible listening experience with features that make the most of your favourite music. Spatial Audio with Dolby Atmos",
            { footnote: "1" },
            " meets AutoMix",
            { footnote: "5" },
            " to envelop you in multidimensional sound while crafting unique transitions with beat matching and time stretching. Lossless audio preserves every detail of the original recordings, just as the artist intended.",
            { footnote: "6" },
            " And now Music Haptics reaches even more senses with taps, textures and vibrations when you listen on iPhone.",
            { footnote: "7" },
          ],
          links: [],
        },
        {
          eyebrow: "Music Discovery",
          statement: "Where your new favourites find you.",
          copy: ["Explore a world of genres and get personalised artist and album suggestions based on your listening history. And you\u2019ll never miss a beat with automatic notifications about your favourite artists."],
          links: [],
          theme: "light",
        },
        {
          eyebrow: "Exclusive Content",
          statement: "Get closer to your favourite artists.",
          copy: ["Find upcoming tour dates in your area with Concerts Near You. Catch exclusive interviews and intimate performances on Apple Music Live, or keep a pulse on music scenes around the world with live local, global and artist\u2011led radio shows and stations."],
          links: [{ label: "Listen to Apple Music Radio for free", footnote: "8", href: "https://music.apple.com/sg/radio" }],
        },
        {
          eyebrow: "Apple Music Sing",
          statement: "It\u2019s not karaoke. It\u2019s way better.",
          copy: [
            "With Apple Music Sing, you and your friends can sing along to millions of songs.",
            { footnote: "9" },
            " Real-time lyrics animate to the rhythm of the music \u2014 and translations with pronunciations let you belt out songs in their original language.",
            { footnote: "10" },
            " Adjustable vocals let you take the lead or sing backup. Duet view shows the vocalists\u2019 verses on opposite sides of the screen, so it\u2019s easy to stay in sync. And now your iPhone doubles as a microphone",
            { footnote: "11" },
            " \u2014 pair it with Apple TV 4K to bring the party to the big screen.",
          ],
          links: [],
          theme: "light",
        },
        {
          eyebrow: "Shared Listening",
          statement: "Get your friends in the mix.",
          copy: [
            "Enjoy listening to music with friends no matter where you are. Collaborative playlists let you invite them to add, remove, reorder and react to songs \u2014 so you can stay connected, even miles apart.",
            { footnote: "12" },
            " And CarPlay with SharePlay makes sharing DJ duties on the road easier than ever.",
          ],
          links: [],
          theme: "light",
        },
        {
          eyebrow: "Shazam Music Discovery",
          statement: "Never miss a beat.",
          copy: ["The Shazam app works seamlessly with Apple Music, making it easy to identify and add songs in seconds. Use the app to identify music playing around you or on your favourite apps and websites. You can even use Shazam to search for artists and find out who\u2019s on tour."],
          links: [{ label: "Get the app", href: "https://apps.apple.com/sg/app/shazam-find-music-concerts/id284993459" }],
        },
      ],
    },
    {
      kind: "devices",
      theme: "dark",
      heading: "Listen to Apple Music on all your devices.",
      intro: null,
      devices: [
        { name: "iPhone", note: null, divider: null },
        { name: "iPad", note: null, divider: null },
        { name: "Apple Watch", note: null, divider: null },
        { name: "Mac", note: null, divider: null },
        { name: "Apple Vision Pro", note: null, divider: null },
        { name: "HomePod", note: null, divider: null },
        { name: "Apple TV 4K", note: null, divider: null },
        { name: "CarPlay", note: null, divider: null, link: { label: "Find compatible vehicles", href: "https://www.apple.com/sg/ios/carplay/available-models/" } },
        { name: "Android", note: null, divider: null, link: { label: "Download on Google Play", href: "https://play.google.com/store/apps/details?id=com.apple.android.music" } },
        { name: "PC", note: null, divider: null, link: { label: "Download on Microsoft Store", href: "https://apps.microsoft.com/detail/9pfhdd62mxs1" } },
      ],
      links: [
        { label: "Set up your device", href: "https://support.apple.com/en-sg/HT211087" },
      ],
      linksHead: "Even more places to get Apple Music.",
    },
    {
      kind: "plantable",
      heading: "Choose the plan that\u2019s right for you.",
      lead: "No commitment. Cancel at any time.",
      columns: [
        {
          name: "Individual",
          price: "S$11.98/month, first month free for new subscribers.",
          bullets: [
            ["Over 100 million songs, ad\u2011free and available to download for offline listening"],
            ["Spatial Audio and lossless audio quality"],
            ["Exclusive artist access and curated playlists"],
            ["Works on iOS, Android, Windows, Sonos, smart TVs and more"],
          ],
          cta: { label: "Try it free*", href: "https://music.apple.com/sg/subscribe" },
        },
        {
          name: "Family",
          price: "S$20.98/month, one month free for new subscribers.",
          bullets: [
            ["Access to everything in the Individual Plan"],
            ["Share with up to five people via Family Sharing"],
            ["Each person gets their own library, recommendations and playlists"],
          ],
          cta: { label: "Try it free", footnote: "2", href: "https://music.apple.com/sg/subscribe" },
        },
        {
          name: "Student",
          price: "Extra savings at just S$6.48/month, first month free for new subscribers.",
          bullets: [
            ["Special pricing for verified students"],
            ["Access to everything in the Individual Plan"],
            ["Comes with Apple TV at no extra cost"],
          ],
          cta: { label: "Try it free", footnote: "4", href: "https://music.apple.com/sg/student" },
        },
      ],
    },
    {
      kind: "faq",
      theme: "dark",
      heading: "Questions? Answers.",
      rows: [
        { q: "What is Apple Music? Is it the same as iTunes?", a: "Apple Music is a streaming service that allows you to listen to over 100 million songs. Its features include the ability to download your favourite tracks and play them offline, lyrics in real time, listening across all your favourite devices, new music personalised just for you, curated playlists from our editors and much more. All this in addition to exclusive and original content. Your iTunes library is still yours. You can access your entire collection from Apple Music or from iTunes for macOS or Windows.", footnote: null, ctas: [] },
        { q: "How can I listen to Apple Music?", a: "Apple Music is already on your iPhone, iPad, Apple Watch, Apple TV 4K, Mac and HomePod speakers \u2014 and you can listen with CarPlay or online at music.apple.com/sg. Apple Music is also available on Windows and Android devices, Sonos speakers, Google Nest, smart TVs and more.", footnote: null, ctas: [{ label: "music.apple.com/sg", href: "https://music.apple.com/sg/" }] },
        { q: "What does Apple Music cost?", a: "That all depends on which offer you choose. (1) Students can choose the Apple Music Student Plan at S$6.48 per month. (2) An individual monthly subscription is just S$11.98 per month after your free trial. (3) The Apple Music Family Plan, which allows you to share your account with up to five people and gives each member a personal account, is just S$20.98 per month.", footnote: null, ctas: [] },
        { q: "Is there an Apple Music student subscription?", a: "Students get the same Apple Music features and benefits as individual members. Once your student status with your university is verified, you get student membership pricing for up to four years, as long as you remain a student. After four years, your membership will continue at the individual member price.", footnote: null, ctas: [] },
        { q: "Does Siri work with all plans?", a: "Yes. With a Siri-enabled device and any Apple Music plan, you can enjoy all the features of Apple Music and Siri. All plans also support Type to Siri.", footnote: null, ctas: [{ label: "Type to Siri", href: "https://www.apple.com/sg/accessibility/hearing/" }] },
        { q: "What is Dolby Atmos music and how can I listen to it?", a: "Dolby Atmos is an audio technology that creates an immersive listening experience in which sound comes from all around you. Apple Music subscribers using the latest version of Apple Music on iPhone, iPad, Mac or Apple TV 4K can listen to thousands of Dolby Atmos music tracks using any headphones. When you listen with compatible Apple or Beats headphones or most Bluetooth headphones, Dolby Atmos music plays back automatically when available for a song. For other headphones, go to Settings > Music > Audio and set Dolby Atmos to Always On. You can also hear Dolby Atmos music using the built\u2011in speakers on a compatible iPhone, iPad, MacBook Pro, MacBook Air or iMac, or by connecting your Apple TV 4K to one of the following: HomePod speakers set up as the default speakers, a Dolby Atmos\u2013compatible sound bar, a Dolby Atmos\u2011enabled AV receiver or a television that supports Dolby Atmos audio. For the full list of compatible devices, please see support.apple.com/en-sg/HT212182.", footnote: null, ctas: [{ label: "support.apple.com/en-sg/HT212182", href: "https://support.apple.com/en-sg/HT212182" }] },
        { q: "What is lossless audio and how can I listen to it?", a: "Lossless audio compression reduces the original file size of a song while preserving all of the data perfectly. Apple Music is making its entire catalogue of more than 100 million songs available in lossless audio at different resolutions. In Apple Music, \u201cLossless\u201d refers to lossless audio up to 48kHz, and \u201cHi-Res Lossless\u201d refers to lossless audio from 48kHz to 192kHz. Lossless and Hi-Res Lossless files are very large and use much more bandwidth and storage space than standard AAC files. You can listen to lossless audio using the latest Apple Music app on an iPhone, iPad, Mac or Apple TV 4K. Turn on lossless audio in Settings > Music > Audio Quality. You can choose between Lossless and Hi-Res Lossless for mobile data or Wi\u2011Fi connections. Note that Hi-Res Lossless requires external equipment such as a USB digital to analogue converter. For the full list of compatible devices, please see support.apple.com/en-sg/HT212183.", footnote: null, ctas: [{ label: "support.apple.com/en-sg/HT212183", href: "https://support.apple.com/en-sg/HT212183" }] },
        { q: "Can I share with my family?", a: "Yes. With an Apple Music Family Plan, up to six people in the family can enjoy all the features and the full catalogue of Apple Music. To get started, just set up Family Sharing on your iOS or iPadOS device, Android phone or Mac and invite family members to join.", footnote: null, ctas: [] },
        { q: "Are there advertisements?", a: "Apple Music has zero ads.", footnote: null, ctas: [] },
        { q: "Am I eligible for a three-month free Apple Music offer? How do I redeem it?", a: "New subscribers can get three months of Apple Music free with an eligible device. To redeem the offer for iPhone, iPad, Mac or Apple TV, set up your new device. To redeem the offer for AirPods, HomePod, or Beats headphones or speakers, connect or pair your eligible device to an iPhone or iPad running the latest version of iOS or iPadOS. To redeem the offer for Apple Watch, connect or pair your eligible device to an iPhone running the latest version of iOS. You\u2019ll have three months to redeem the offer after the first activation of the eligible device.", footnote: "3", ctas: [] },
      ],
    },
    {
      kind: "partners",
      theme: "dark",
      heading: "Working with Apple Music.",
      intro: "Apple Music supports artists with tools to create, release, promote and measure music across a global stage. Celebrate big moments with your fans with unique Shareable Milestones for plays, Shazam count and playlist adds. Discover all the ways to showcase content on Apple Music \u2014 including MusicKit, RSS feeds, widgets, brand guidelines, badge art and more.",
      partners: [
        { label: "Apple Music for Artists", href: "https://artists.apple.com/" },
        { label: "Apple Performance Partners Programme", href: "https://www.apple.com/sg/music/workingwithus/" },
      ],
    },
  ],
  footnotes: [
    { marker: "*", text: "New subscribers only. S$11.98/month per month after free trial. Plan automatically renews until cancelled. Terms apply." },
    { marker: "1", text: "Compatible hardware and software required. Not all content available in Spatial Audio with Dolby Atmos." },
    { marker: "2", text: "New subscribers only. S$20.98/month after free trial. Plan automatically renews until cancelled. Terms apply. Requires Family Sharing. See apple.com/sg/family-sharing for more information." },
    { marker: "3", text: "New subscribers only. S$11.98/month per month after trial. Offer is available for new Apple Music subscribers with a new eligible device for a limited time only. Offer redemption for eligible audio devices requires connecting or pairing to an Apple device running the latest iOS or iPadOS. Offer redemption for Apple Watch requires connecting or pairing to an iPhone running the latest iOS. Offer valid for three months after eligible device activation. Only one offer per Apple Account, regardless of the number of eligible devices you purchase. Plan automatically renews until cancelled. Restrictions and other terms apply." },
    { marker: "4", text: "New subscribers only. Plan automatically renews at S$6.48/month per month until cancelled. College students only. Verification required. Terms apply. Limited-time offer; offer may end at any time. Free Apple TV access for students ends when you no longer qualify or do not renew your Apple Music Student subscription. Offer valid for verified college students only and does not extend to a Family Sharing group." },
    { marker: "5", text: "AutoMix requires a compatible Apple device running iOS 26, iPadOS 26, visionOS 26 or macOS 26 or later, or CarPlay running the latest software." },
    { marker: "6", text: "Lossless audio available up to 24-bit/192kHz. Hi-Res Lossless requires external equipment such as a USB digital to analog converter." },
    { marker: "7", text: "Music Haptics is supported on iPhone 12 and later, excluding iPhone SE (3rd generation), using iOS 18 or later." },
    { marker: "8", text: "Apple Music 1, Apple Music Hits, Apple Music Country, Apple M\u00fasica Uno, Apple Music Club and Apple Music Chill are available without an Apple Music subscription." },
    { marker: "9", text: "Apple Music Sing is supported on iPhone 11 and later and iPhone SE (2nd generation and later) using iOS 16.2 or later; iPad models using iPadOS 16.2 or later; and Apple TV 4K (3rd generation)." },
    { marker: "10", text: "Lyrics Translation is available for selected songs in the following languages: English to Chinese (Simplified), English to Japanese, Korean to Chinese (Simplified), Korean to English, Korean to Japanese and Spanish to English. Lyrics Pronunciation is available for selected songs in the following scripts: Cantonese to Jyutping, Chinese (Simplified) to Pinyin, Chinese (Traditional) to Pinyin, Hindi to Romanised Hindi, Japanese to Romanised Japanese, Korean to Katakana, Korean to Romanised Korean and Punjabi to Romanised Punjabi. Requires a compatible Apple device running iOS 26, iPadOS 26, tvOS 26 or visionOS 26 or later, or the latest version of Apple Music for Android or the web." },
    { marker: "11", text: "Microphone, reactions and visual effects features are supported on iPhone SE (2nd generation and later) and iPhone 11 and later when using Apple Music Sing on Apple TV 4K (3rd generation), running the latest operating system software. Additional participants can join without a subscription." },
    { marker: "12", text: "Users under the age of 13 cannot collaborate on playlists because they are not allowed to have identities within Music. Users in Cameroon, China mainland, Malawi, Mali, Russia, T\u00fcrkiye, United Arab Emirates and Uruguay cannot collaborate." },
  ],
  credits: [
    "\u201cAll Of Me\u201d written by Abby Keen, Dyo, Neo Jessica Joshua, PRGRSHN.",
    "\u201cILY\u201d written by Daniel Rondon, Davide Grigolo, Juan David Loaiza \u201cKapo\u201d, Juan Diego Medina V\u00e9lez, Julian Turizo, Julio \u201cBati\u201d Emmanuel Batista Ramos, Juli\u00e1n Turizo Zapata, Michele Zocca, Miguel Angel Diaz \u201cMiguelangel\u201d, Miguel Angel Diaz Velez, Myke Towers, Orlando J. Cepeda Matos, TORRES MICHAEL.",
  ],
};

/**
 * iCloud+ (session-21 D25) - the reference's measured /sg/icloud/ destination:
 * the seventh and final services chapternav chip. The all-light family: the
 * light localnav (no ribbon), the light hero with the 28px/600 mark + the
 * 72px/700 statement + the 28px/600 subhead + the compact blue pill, the
 * "Find your fit." plan-chips band (the NEW plans kind), the "New" promo
 * panel, four mosaic bands (the NEW mosaic kind - the reference's photo/video
 * tiles are D1 imagery, the bold-lead text carries them; the generated-email
 * and Messages-chat decorations are the measured text art), the six-column
 * plan table in the horizontal scroll row, the 6-row FAQ and the two-tile
 * closing band on original-art gradients. Measured live (the as_loc=SG
 * captures under .scratch/s21/); the icq.icloud.com Get-started hrefs carry
 * the reference's own routing context parameter (functional, not tracking -
 * kept verbatim).
 */
const APPLE_ICLOUD_PAGE: ServicePageData = {
  id: "icloud",
  title: "iCloud+",
  localnav: {
    wordmark: "iCloud+",
    cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
    pill: "blue",
  },
  sections: [
    {
      kind: "hero",
      theme: "light",
      pill: "blue",
      pillSize: "compact",
      markScale: "large",
      h1: "iCloud+",
      statement: "All the storage you need. And then fun.",
      subhead: ["Subscribers get Apple TV and Apple Arcade included.", { footnote: "*" }],
      intro: null,
      ctas: [{ label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" }],
    },
    {
      kind: "plans",
      heading: "Find your fit.",
      intro: [
        "iCloud automatically keeps all your photos, files and more backed up and available anywhere you go.",
        { footnote: "1" },
        " And with iCloud+, you’ll get additional storage and enhanced privacy features, and Apple TV and Apple Arcade included. You can even share your plan with up to five other family members at no extra cost.",
        { footnote: "2" },
      ],
      chips: [
        { name: "50GB", price: "S$1.48/month per month", copy: "Storage for thousands of photos, videos and files.", cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" } },
        { name: "200GB", price: "S$3.98/month per month", copy: "Great for even more photos and videos.", cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" } },
        { name: "2TB", price: "S$13.98/month per month", copy: "Plenty of space for all the family’s photos, videos and files.", cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" } },
        { name: "6TB", price: "S$42.98/month per month", copy: "Ideal for creators, photographers and large families with years of data to store.", cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" } },
        { name: "12TB", price: "S$84.98/month per month", copy: "Perfect for users managing media archives, projects and multiple devices.", cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" } },
      ],
    },
    {
      kind: "promo",
      variant: "panel",
      theme: "light",
      eyebrow: "New",
      lead: "Apple TV and Apple Arcade.",
      copy: "iCloud+ subscribers now get full access to all the exclusive shows and movies on Apple TV and hundreds of fun games on Apple Arcade — all without ads.",
      footnote: "*",
      cta: null,
    },
    {
      kind: "mosaic",
      theme: "light",
      heading: "Everything that matters. Saved and sound.",
      tiles: [
        {
          lead: "iCloud Photos.",
          copy: ["Keep a lifetime of high-res photos and videos securely stored in iCloud — with space-saving versions on all your devices. So whether it’s a video of your daughter’s first steps or a portrait from her college graduation, every memory is accessible and shareable no matter where you are.", { footnote: "3" }],
        },
        {
          lead: "Shared Albums.",
          copy: ["Easily combine your and your friends’ road trip photos, or keep your family updated on the kids’ latest adventures. Everyone can add their own photos, videos and comments over time, anytime — including people on Android or Windows devices.", { footnote: "3" }],
          extra: [
            { lead: "Shared Photo Library.", copy: ["Share the photos and videos you want with up to five other people. Shared library content appears in Featured Photos and Memories so you can relive your adventures using photos everyone took."] },
          ],
        },
        {
          lead: "iCloud Drive.",
          copy: ["The files and folders you save are easy to get to and share, no matter which device you’re using. Access them all from the Files app on iOS and iPadOS, the Finder on your Mac, File Explorer for Windows PCs or iCloud.com."],
        },
        {
          lead: "iCloud Backup.",
          copy: ["The important data on your iPhone and iPad, including all your favourite apps, is automatically backed up whenever your device is connected to power and Wi-Fi — so your backup is always up to date.", { footnote: "1" }],
        },
        {
          lead: "Restore.",
          copy: ["Seamlessly bring all your photos, files, contacts, apps, settings and more with you, so when you’re setting up a new device, it will feel as familiar as your old one."],
        },
      ],
    },
    {
      kind: "mosaic",
      heading: "Your everyday essentials, available everywhere.",
      intro: {
        lead: "iCloud.com.",
        copy: ["Easily view, manage, edit and share what you have stored in iCloud from any browser, on any device. And with the iCloud for Windows app, you can access photos and files you’ve saved to iCloud directly from your PC."],
        link: { label: "Visit iCloud.com", href: "https://www.icloud.com" },
      },
      tiles: [
        {
          lead: "Notes.",
          copy: ["Jot down a quick to-do list on your Mac and open it on your iPhone while you’re out and about."],
        },
        {
          lead: "Calendar.",
          copy: ["Keep track of your schedule on the go and share events like book club meet-ups and holiday plans with friends and family."],
        },
        {
          wide: true,
          lead: "Safari.",
          copy: ["Your tabs and bookmarks stay up to date automatically, so you can switch devices and pick up your online shopping or school research project right where you left off."],
        },
        {
          lead: "Passwords and Keychain.",
          copy: ["Securely store your passwords and use AutoFill to make signing in to your favourite apps and websites simple."],
        },
        {
          lead: "Contacts.",
          copy: ["Phone numbers and email addresses of your friends and family are kept in sync, so it’s easy to reach out to anyone from any device."],
        },
        {
          wide: true,
          lead: "Collaboration.",
          copy: ["Share files, folders, documents and more by sending a link. Control who can view, edit or share the work. And with live updates, you’ll see edits as they’re being made."],
        },
      ],
    },
    {
      kind: "mosaic",
      theme: "light",
      heading: "More privacy.More protection.More peace of mind.",
      tiles: [
        {
          lead: "iCloud Private Relay.",
          copy: ["Take your privacy to the next level when browsing with Safari. Prevent websites and network providers from building a profile about you based on your IP address, location and browsing history. Just turn it on and you’re instantly protected.", { footnote: "4" }],
          links: [
            { label: "Learn how Private Relay protects your privacy online (PDF)", href: "https://www.apple.com/sg/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf" },
          ],
        },
        {
          lead: "Hide My Email.",
          copy: ["Generate unique, random email addresses that automatically forward to your personal inbox, so you don’t have to share your real email address when filling out a form on the web or signing up for a newsletter. You can even reply without sharing anything you don’t want to."],
          art: { kind: "emails", lines: ["stapled.11.rueful@icloud.com", "11lattes_besties@icloud.com", "golfer_11orbital@icloud.com"] },
        },
        {
          wide: true,
          lead: "HomeKit Secure Video.",
          copy: [
            "Any activity detected by your security cameras will be recorded, analysed on your home hub device and uploaded to iCloud so you can view it in the Home app from anywhere.",
            { footnote: "5" },
            " Footage is end-to-end encrypted, so you can trust that only the people you choose can access it.",
          ],
          links: [
            { label: "See compatible security cameras", href: "https://www.apple.com/sg/shop/goto/accessories/homekit?page=1&f=securitycam&fh=482b%2B463d" },
          ],
        },
      ],
    },
    {
      kind: "mosaic",
      theme: "light",
      heading: "Stay connected. From small stuff to big events.",
      tiles: [
        {
          wide: true,
          lead: "Apple Invites.",
          leadFootnote: "6",
          copy: ["Create unique invitations for your biggest moments. Pick a background or use Apple Intelligence to generate an image and design your invitation. Use Apple Music, Photos, Maps and more to bring your event to life. Then send it to all your guests and track their RSVPs. It’s everything you need to get the party started, and it’s included in your iCloud+ subscription."],
          links: [{ label: "Learn more", href: "https://learn.icloud.apple/invites" }],
        },
        {
          wide: true,
          lead: "iCloud Mail.",
          copy: ["Seamless integration with the Mail app makes it easy to send and receive email from anywhere. Security features like spam protection and anti-phishing are built in to detect and block junk mail before it reaches your inbox. It’s simple to set up your own @icloud.com email address, and when you subscribe to iCloud+, you’ll be able to personalise your email with a custom domain."],
        },
        {
          wide: true,
          lead: "Messages.",
          copy: ["When you sync Messages in iCloud, your conversations always go smoothly since every message is backed up, end‑to‑end encrypted and kept in sync across all your devices."],
          art: { kind: "chat", bubbles: [{ text: "Hey, you still there?", dark: true }, { text: "One sec. Moving to my iPhone.", dark: false }] },
        },
      ],
    },
    {
      kind: "plantable",
      layout: "scroll",
      headWeight: 700,
      heading: "Choose the plan that’s right for you.",
      lead: "All iCloud+ plans can be shared with up to five other family members at no extra cost.",
      columns: [
        {
          name: "iCloud 5GB",
          price: "Free",
          bullets: [
            ["Back up and sync your data across your devices", { footnote: "1" }],
          ],
        },
        {
          name: "iCloud+ 50GB",
          price: "S$1.48/month per month",
          bullets: [
            ["More storage for keeping your data backed up and synced"],
            ["Apple TV and Apple Arcade included", { footnote: "*" }],
            ["iCloud Private Relay,", { footnote: "4" }, " Hide My Email and Custom Email Domain"],
            ["HomeKit Secure Video recordings for one camera", { footnote: "5" }],
            ["Full access to Apple Invites to create unique invitations and manage events", { footnote: "6" }],
            ["Share your iCloud+ plan with up to five other family members", { footnote: "2" }],
          ],
          cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
        },
        {
          name: "iCloud+ 200GB",
          price: "S$3.98/month per month",
          bullets: [
            ["Access to everything in the 50GB plan"],
            ["HomeKit Secure Video recordings for five cameras", { footnote: "5" }],
          ],
          cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
        },
        {
          name: "iCloud+ 2TB",
          price: "S$13.98/month per month",
          bullets: [
            ["Access to everything in the 200GB plan"],
            ["HomeKit Secure Video recordings for unlimited cameras", { footnote: "5" }],
          ],
          cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
        },
        {
          name: "iCloud+ 6TB",
          price: "S$42.98/month per month",
          bullets: [
            ["Access to everything in the 2TB plan"],
          ],
          cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
        },
        {
          name: "iCloud+ 12TB",
          price: "S$84.98/month per month",
          bullets: [
            ["Access to everything in the 6TB plan"],
          ],
          cta: { label: "Get started", href: "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=" },
        },
      ],
    },
    {
      kind: "faq",
      heading: "Questions? Answers.",
      rows: [
        { q: "What is iCloud+?", a: "iCloud+ is a premium subscription that includes Apple TV, Apple Arcade and additional storage to keep your photos, videos, files and more backed up and automatically available across your devices. It also includes access to event creation in Apple Invites, iCloud Private Relay, Hide My Email, Custom Email Domain and HomeKit Secure Video.", footnote: null, ctas: [] },
        { q: "How do I upgrade to iCloud+?", a: "It’s easy. Just click one of the “Get started” links on this page, or go to iCloud Settings on your iPhone, iPad or Mac to upgrade to iCloud+.", footnote: null, ctas: [] },
        { q: "Can my family share an iCloud+ plan?", a: "Yes. You can share any iCloud+ plan with up to five other people in your Family Sharing group at no additional cost. Apple TV and Apple Arcade are shared automatically. Sharing iCloud storage with your family requires quick additional setup — and each person’s files, documents and other personal information remain private and separate.", footnote: null, ctas: [{ label: "Learn how to share iCloud storage with your family", href: "https://support.apple.com/en-sg/108783" }] },
        { q: "Is there a free version of iCloud?", a: "Yes. The first time you sign in to an iPhone, iPad or Mac with your Apple Account, you’ll get 5GB of free iCloud storage. This allows you to back up your data and keep your personal information in sync across your devices and at iCloud.com. To get additional storage for your data, as well as access to Apple TV, Apple Arcade and other premium features, simply upgrade to iCloud+.", footnote: null, ctas: [] },
        { q: "What is Apple TV and how can I watch it?", a: "Apple TV is included at no extra cost with your iCloud+ subscription. It’s an all-original streaming service featuring hundreds of exclusive shows and movies — thrilling dramas, epic sci‑fi, feel-good comedies and more — with new releases every week. Watch Apple TV on the Apple TV app, which is already on your favourite devices. Just open the app, click or tap Apple TV and enjoy the shows and movies. You can also watch Apple TV on streaming platforms, popular smart TVs and AirPlay-enabled TVs with the Apple TV app — or watch online at tv.apple.com.", footnote: null, ctas: [{ label: "Learn more", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" }, { label: "Learn more", href: "https://support.apple.com/en-sg/guide/tvplus/welcome/web" }] },
        { q: "What is Apple Arcade and how do I access it?", a: "Apple Arcade is included at no extra cost with your iCloud+ subscription. It’s a game subscription service that offers unlimited access to 200+ incredibly fun games — featuring new releases, award winners and beloved favourites from the App Store, all without ads or in-app purchases. You can play Apple Arcade games on iPhone, iPad, Mac and Apple TV 4K. You can find Apple Arcade on the Arcade tab of the App Store and Games app. You can also search the App Store and Games app for a specific Apple Arcade game.", footnote: null, ctas: [], steps: [
          "On your iPhone or iPad: Open the App Store or Apple Games app and go to the Arcade tab at the bottom of the screen.",
          "On your Mac: Open the App Store or Games app and go to the Arcade tab.",
          "On your Apple TV 4K: Open the Arcade app, or open the App Store and go to the Arcade tab at the top of the screen.",
        ] },
      ],
    },
    {
      kind: "mosaic",
      heading: null,
      tiles: [
        {
          head: "Family Sharing",
          artTile: "blue",
          lead: "",
          copy: ["Share iCloud+ with up to five family members — with everyone’s personal photos and files kept separate."],
          link: { label: "Learn more about Family Sharing", href: "https://www.apple.com/sg/family-sharing/" },
        },
        {
          head: "Privacy",
          artTile: "teal",
          lead: "",
          copy: ["Innovative features like two-factor authentication and Advanced Data Protection provide the highest level of cloud data security."],
          link: { label: "Learn more about Privacy", href: "https://www.apple.com/sg/privacy/" },
        },
      ],
    },
  ],
  footnotes: [
    { marker: "*", text: "Subscription required. The Apple TV subscription included with iCloud+ does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app. The Apple TV subscription is not available on all third party platforms in some regions. Live sports and related coverage contains ads. Game availability for the hundreds of titles across devices varies based on hardware and software compatibility. Some content may not be available in all areas." },
    { marker: "1", text: "iCloud automatic backup and device restoration requires Wi-Fi and power connection. Compatible devices and sufficient iCloud storage required. Backup of purchased music is not available in all countries or regions. Previous purchases may not be restored if they are no longer on the iTunes Store, App Store or Apple Books." },
    { marker: "2", text: "Requires Family Sharing. See apple.com/sg/family-sharing for more information." },
    { marker: "3", text: "Access to the latest Shared Albums features requires iOS 27 or later or macOS 27 or later. To contribute to a shared album, a verified email address is required. Child accounts must have an adult member of their Family Sharing group included in the album." },
    { marker: "4", text: "iCloud Private Relay is not available in all countries or regions. Without access to your IP address, some websites may require extra steps to sign in or access content." },
    { marker: "5", text: "HomeKit Secure Video recordings require a supported iCloud+ plan, compatible HomeKit‑enabled security camera, and HomePod, HomePod mini or Apple TV running as a home hub." },
    { marker: "6", text: "Apple Invites requires compatible hardware and the latest software. For feature and system requirements, see support.apple.com/en-sg/118308. Certain Apple Intelligence features that rely on server-side models are subject to daily usage limits, including but not limited to Siri AI, Intelligent Photo Editing Tools, Image Playground and AFM 3 Cloud models in Shortcuts. Daily limits may vary by feature, request complexity, system demand, system policies and other factors. Expanded access to such features will be available for a fee in the future. Some Apple Intelligence features in the Home app, such as video summaries, are available for a limited number of cameras depending on your iCloud+ plan. Supported camera counts and other iCloud+ plan features may change over time. Learn more at apple.com/sg/apple-intelligence." },
  ],
};

/** The measured pages, keyed on the ids the router factory mints. */
export const SERVICE_PAGES: ServicePages = {
  "apple-tv": APPLE_TV_PAGE,
  "apple-books": APPLE_BOOKS_PAGE,
  "apple-arcade": APPLE_ARCADE_PAGE,
  "apple-podcasts": APPLE_PODCASTS_PAGE,
  "apple-fitness": APPLE_FITNESS_PAGE,
  "apple-music": APPLE_MUSIC_PAGE,
  icloud: APPLE_ICLOUD_PAGE,
};

/** Every info-routed label this seam renders — feeds the INFO_TITLES
 * derivation so the sitemap’s info routes and these pages cannot drift
 * apart. Every label is already seeded by the marketing/accessories
 * directories (the no-new-slugs guard in the spec proves it): joining the
 * derivation changes nothing. The service slugs themselves are NOT seeded
 * here — the routing sweep re-points every per-service seed at the service
 * routes, so those info slugs leave the derivation. */
export const SERVICE_INFO_LABELS: readonly { label: string; href: string }[] = [
  info("AirPlay"),
];
