import { routeHref } from "./router";
import { slugify } from "./slug";

/**
 * The per-service marketing pages (session-17 D21) — the reference's
 * /sg/apple-tv/ and /sg/apple-books/ destinations behind the /sg/services/
 * chapternav's chips. The clone's `#/apple-tv` and `#/apple-books` routes
 * render these models. The other five services (iCloud+, Music, Arcade,
 * Fitness+, Podcasts) stay on their info pages as documented next-cycle
 * candidates (the mid-migration state D18 set the precedent for).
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

/** The page-top promo strip (the reference's iCloud+ cross-sell). */
export interface ServicePromoSection {
  kind: "promo";
  copy: string;
  footnote: string;
  cta: ServiceLink;
}

/** The typographic hero: the service mark + its statement + the white pills. */
export interface ServiceHeroSection {
  kind: "hero";
  /** "dark" — the TV family (black, white pills); "light" — the Books
   * family (white, the blue gradient pill). */
  theme: "dark" | "light";
  h1: string;
  statement: string;
  /** Null on TV (its intro is the promo strip above); pre/sup/post on Books. */
  intro: null | { pre: string; footnote: string; post: string };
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
  tagline: string;
  art: string;
  href: string;
}

export interface ServiceFeaturedSection {
  kind: "featured";
  cards: readonly ServiceFeaturedCard[];
}

/** One marquee-rail card (the shared track/pause pattern). */
export interface ServiceRailCard {
  title: string;
  art: string;
  href: string;
}

export interface ServiceRailSection {
  kind: "rail";
  cards: readonly ServiceRailCard[];
  cta: ServiceLink;
}

/** One device-grid cell; note renders under the name, divider above it. */
export interface ServiceDevice {
  name: string;
  note: string | null;
  divider: null | { copy: string; footnote: string };
}

export interface ServiceDevicesSection {
  kind: "devices";
  heading: string;
  intro: string | null;
  devices: readonly ServiceDevice[];
  links: readonly ServiceLink[];
}

/** The Books experience feature pair. */
export interface ServiceFeature {
  h3: string;
  copy: string;
}

export interface ServiceFeaturesSection {
  kind: "features";
  heading: string;
  items: readonly ServiceFeature[];
}

/** One FAQ row: answer + inline answer links + a trailing footnote marker. */
export interface ServiceFaqRow {
  q: string;
  a: string;
  footnote: string | null;
  ctas: readonly ServiceLink[];
}

export interface ServiceFaqSection {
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
  heading: string;
  intro: string;
  partners: readonly ServiceLink[];
}

/** The closing full-bleed band (the reference's iCloud+ strip). */
export interface ServiceClosingSection {
  kind: "closing";
  heading: string;
  footnote: string;
  cta: ServiceLink;
}

export type ServiceSection =
  | ServicePromoSection
  | ServiceHeroSection
  | ServiceStatementsSection
  | ServiceFeaturedSection
  | ServiceRailSection
  | ServiceDevicesSection
  | ServiceFeaturesSection
  | ServiceFaqSection
  | ServiceCrossSellSection
  | ServicePartnersSection
  | ServiceClosingSection;

export interface ServiceFootnote {
  marker: string;
  text: string;
}

export interface ServicePageData {
  id: ServicePageId;
  /** The document-title base ("Apple TV" in "Apple TV - Apple (SG)"). */
  title: string;
  sections: readonly ServiceSection[];
  footnotes: readonly ServiceFootnote[];
}

/** The two per-service pages (the lightest, renderer-richest pair — D21). */
export type ServicePageId = "apple-tv" | "apple-books";

export interface ServicePages {
  "apple-tv": ServicePageData;
  "apple-books": ServicePageData;
}

const APPLE_TV_PAGE: ServicePageData = {
  id: "apple-tv",
  title: "Apple TV",
  sections: [
    {
      kind: "promo",
      copy: "Subscribe to iCloud+ and get Apple TV and Apple Arcade included.",
      footnote: "*",
      cta: { label: "Learn more", href: info("iCloud+").href },
    },
    {
      kind: "hero",
      theme: "dark",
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
      cards: [
        { title: "Way of the Warrior Kid", badge: "New Release", genre: "Drama", tagline: "It takes a hero to train one.", art: "rgb(27,21,12)", href: "https://tv.apple.com/sg/movie/way-of-the-warrior-kid/umc.cmc.21vzhs44oeejdkoxenkcdmre0" },
        { title: "Stick", badge: null, genre: "Comedy", tagline: "Take another swing.", art: "rgb(192,216,226)", href: "https://tv.apple.com/sg/show/stick/umc.cmc.52w04zy67tiv11p8xvbc57wmc" },
        { title: "Nocturne", badge: "New Episode", genre: "Crime", tagline: "The only way to save a villain\u2019s missing victim is to get close enough to risk becoming one.", art: "rgb(110,98,79)", href: "https://tv.apple.com/sg/show/nocturne/umc.cmc.4cfsq1juke72zutv5xp0pw3rj" },
        { title: "12 12 12", badge: "New Episode", genre: "Crime", tagline: "12 months to plan. 12 hours to execute. 12 days to escape.", art: "rgb(212,244,248)", href: "https://tv.apple.com/sg/show/12-12-12/umc.cmc.2xeasogpeiwbaegczytrdg1uh" },
        { title: "Ted Lasso", badge: "4 Emmy\u00ae wins including Outstanding Comedy", genre: "Comedy", tagline: "The hit comedy is back and Tedder than ever.", art: "rgb(58,74,84)", href: "https://tv.apple.com/sg/show/ted-lasso/umc.cmc.vtoh0mn0xn7t3c643xqonfzy" },
        { title: "Slow Horses", badge: null, genre: "Thriller", tagline: "MI5\u2019s most unruly spies are back and under attack.", art: "rgb(44,48,52)", href: "https://tv.apple.com/sg/show/slow-horses/umc.cmc.2szz3fdt71tl1ulnbp8utgq5o" },
        { title: "Silo", badge: null, genre: "Sci-Fi", tagline: "The truth lies in the past.", art: "rgb(93,102,108)", href: "https://tv.apple.com/sg/show/silo/umc.cmc.3yksgc857px0k0rqe5zd4jice" },
      ],
    },
    {
      kind: "rail",
      cards: [
        { title: "Timberlake", art: "rgb(52,44,36)", href: "https://tv.apple.com/sg/show/timberlake/umc.cmc.4v3f5oodan8l5jvjcj6lo8j34" },
        { title: "Bad Monkey", art: "rgb(38,64,46)", href: "https://tv.apple.com/sg/show/bad-monkey/umc.cmc.2qoep59s6qukjonprttysfs8x" },
        { title: "Snoopy Presents: 12 Days of Snoopy", art: "rgb(216,86,72)", href: "https://tv.apple.com/sg/movie/snoopy-presents-12-days-of-snoopy/umc.cmc.7js98w9pfzw394wpm8da3cuzq" },
        { title: "Way of the Warrior Kid", art: "rgb(27,21,12)", href: "https://tv.apple.com/sg/movie/way-of-the-warrior-kid/umc.cmc.21vzhs44oeejdkoxenkcdmre0" },
        { title: "Stick", art: "rgb(192,216,226)", href: "https://tv.apple.com/sg/show/stick/umc.cmc.52w04zy67tiv11p8xvbc57wmc" },
        { title: "Awkwafina: The Unlikely Cook", art: "rgb(116,84,60)", href: "https://tv.apple.com/sg/show/awkwafina-the-unlikely-cook/umc.cmc.1fhnal2vix2077ouh1hjy2eoc" },
        { title: "Small Prophets", art: "rgb(64,88,104)", href: "https://tv.apple.com/sg/show/small-prophets/umc.cmc.6x0wb0zjilppb9tlwlva08izm" },
        { title: "Nocturne", art: "rgb(110,98,79)", href: "https://tv.apple.com/sg/show/nocturne/umc.cmc.4cfsq1juke72zutv5xp0pw3rj" },
        { title: "Tenzing", art: "rgb(146,150,148)", href: "https://tv.apple.com/sg/movie/tenzing/umc.cmc.6lic0hhuxkrbem0n29vzjopii" },
        { title: "Where\u2019s Wanda?", art: "rgb(91,84,68)", href: "https://tv.apple.com/sg/show/wheres-wanda/umc.cmc.k92ure4ft8lmbfhynpk3xpb4" },
      ],
      cta: { label: "See full line-up", href: "https://tv.apple.com/sg/channel/tvs.sbd.4000" },
    },
    {
      kind: "rail",
      cards: [
        { title: "The Sisters Grimm", art: "rgb(96,72,88)", href: "https://tv.apple.com/sg/show/the-sisters-grimm/umc.cmc.2hc9ggvxaqddv779k4zupmrw" },
        { title: "Knife Edge: Chasing Michelin Stars", art: "rgb(70,62,54)", href: "https://tv.apple.com/sg/show/knife-edge-chasing-michelin-stars/umc.cmc.2yhce9h11ctctdi23b29k1ek3" },
        { title: "The Last First: Winter K2", art: "rgb(158,172,186)", href: "https://tv.apple.com/sg/movie/the-last-first-winter-k2/umc.cmc.3qvemsb6f04actuyzdporeelt" },
        { title: "Brothers", art: "rgb(88,60,48)", href: "https://tv.apple.com/sg/show/brothers/umc.cmc.17g1y5mzqp92sc0ge1c0hdorg" },
        { title: "Last Seen", art: "rgb(48,56,64)", href: "https://tv.apple.com/sg/show/last-seen/umc.cmc.4pbw9c936a4pigdvsg23u2bsa" },
        { title: "Neuromancer", art: "rgb(40,84,92)", href: "https://tv.apple.com/sg/show/neuromancer/umc.cmc.ym2z4w07kwsi1wywwxtyckr" },
        { title: "Matchbox The Movie", art: "rgb(84,92,72)", href: "https://tv.apple.com/sg/movie/matchbox-the-movie/umc.cmc.31qa8j1tn2cnpyk3fx43w928d" },
        { title: "Dark Matter", art: "rgb(36,44,66)", href: "https://tv.apple.com/sg/show/dark-matter/umc.cmc.4luj45vtqpmjsvb6sc2675oeg" },
        { title: "Stillwater", art: "rgb(110,124,116)", href: "https://tv.apple.com/sg/show/stillwater/umc.cmc.3czcagetjq31vvbgkkyp1xiao" },
        { title: "Women in Blue", art: "rgb(60,76,104)", href: "https://tv.apple.com/sg/show/women-in-blue/umc.cmc.73wmdmkfpta5ul1vbwckmme39" },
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
      cta: { label: "Learn more", href: info("iCloud+").href },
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
  sections: [
    {
      kind: "hero",
      theme: "light",
      h1: "Apple Books",
      statement: "Read and discover. All in one app.",
      intro: {
        pre: "Apple Books is the single destination for you to find and dive into ebooks you love and will love next. Browse curated collections and get personalised recommendations. Share your books with up to five family members.",
        footnote: "*",
        post: "All with no subscription or monthly commitment.",
      },
      ctas: [{ label: "Open the app", href: routeHref.entertainment }],
    },
    {
      kind: "features",
      heading: "A novel reading experience.",
      items: [
        { h3: "Reach your page-turning potential.", copy: "Track your reading progress and celebrate achievements with Reading Goals \u2014 whether that\u2019s how much you read in a day, a new streak record or how many books you\u2019ve read this year. And get encouragement to reach your daily goals." },
        { h3: "Pick up where you left off.", copy: "iCloud syncs your progress. So even when you switch devices, you\u2019ll pick up where you left off. And download your Apple Books titles to your device for offline reading." },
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

/** Both measured models, keyed on the ids the router factory mints. */
export const SERVICE_PAGES: ServicePages = {
  "apple-tv": APPLE_TV_PAGE,
  "apple-books": APPLE_BOOKS_PAGE,
};

/** Every info-routed label this seam renders — feeds the INFO_TITLES
 * derivation so the sitemap’s info routes and these pages cannot drift
 * apart. Both labels are already seeded by the marketing directory (the
 * no-new-slugs guard in the spec proves it): joining the derivation changes
 * nothing. The two service slugs themselves are NOT seeded here — the
 * routing sweep re-points every apple-tv/apple-books seed at the service
 * routes, so the info pair leaves the derivation. */
export const SERVICE_INFO_LABELS: readonly { label: string; href: string }[] = [
  info("iCloud+"),
  info("AirPlay"),
];
