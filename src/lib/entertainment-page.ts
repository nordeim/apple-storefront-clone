import { routeHref, type ServicePageId } from "./router";
import { slugify } from "./slug";

/**
 * The /sg/services/ Entertainment family (session-16 D20) — the reference's
 * per-service page the global nav's Entertainment link lands on
 * (/sg/entertainment/ redirects there). The clone's `#/entertainment` route
 * renders this model.
 *
 * Measured content model, hand-maintained (the session-14 provenance rule):
 * every string below was re-read from the live reference DOM at capture time
 * (captures under .scratch/s16/, agent-browser structured probes). Running
 * text is normalized at capture time: the reference's own <br>-split words
 * carry their real spaces (the S14-3 lesson); the Apple One h2's live DOM
 * joins "and  Apple" across a <br>, normalized here to the single real space.
 * The reference's own superscript footnote markers (the music h3's "1", the
 * "Try it free2/3" CTAs, the banner's and Apple One's "*") are modeled as
 * footnote fields so the renderer emits real <sup> markers — never inline
 * digits.
 *
 * Card art (D1 — Apple's artwork is not copied): each card carries the
 * reference's OWN measured inline base colour for its artwork (the live
 * DOM ships an artwork-derived palette hint per card) plus the card's title
 * typography. Card links carry the reference's measured destination URLs
 * with its campaign-tracking query strings stripped.
 *
 * Routing rules (the established families): the seven chapternav chips and
 * every "Learn more" CTA route to info pages keyed by their labels (D11)
 * — except Apple TV and Apple Books, which are per-service pages since
 * session-17 D21 (`routeHref.service`); the five other services stay on
 * their info pages as documented next-cycle candidates. The primary CTAs
 * and every card link to the reference's own external service destinations
 * (the home TV gallery's established external-link pattern).
 */

const info = (label: string): { label: string; href: string } => ({
  label,
  href: routeHref.info(slugify(label)),
});

/** The chapternav chip router (session-17 D21 through session-20 D24): the
 * six measured per-service pages route to their service routes; iCloud+
 * stays on its info page as the documented D25 candidate — the last chip.
 * Keyed on the router's own ServicePageId — the single source (the
 * session-18 I-3 fix: this was the third hand-kept copy of the id set). */
const SERVICE_CHIPS: Readonly<Record<string, ServicePageId>> = {
  "Apple TV": "apple-tv",
  "Apple Music": "apple-music",
  "Apple Books": "apple-books",
  "Apple Arcade": "apple-arcade",
  "Apple Podcasts": "apple-podcasts",
  "Apple Fitness+": "apple-fitness",
  // session-21 D25: iCloud+ is the seventh and final per-service page
  "iCloud+": "icloud",
};
const chip = (label: string): { label: string; href: string } =>
  label in SERVICE_CHIPS
    ? { label, href: routeHref.service(SERVICE_CHIPS[label]) }
    : info(label);

/** The hero: the reference's 96px statement h1 + intro paragraph. */
export interface EntertainmentHero {
  h1: string;
  intro: string;
}

/** The dark Apple One banner strip under the hero. */
export interface EntertainmentBanner {
  copy: string;
  footnote: string;
  cta: { label: string; href: string };
}

/** One marquee card: title + subtitle + the measured artwork base colour. */
export interface EntertainmentServiceCard {
  title: string;
  subtitle: string;
  art: string;
  href: string;
}

export interface EntertainmentCta {
  label: string;
  footnote?: string;
  href: string;
}

/** One service section: brand mark name, h3 statement, CTAs, the rail. */
export interface EntertainmentService {
  id: "apple-tv" | "apple-music" | "apple-arcade" | "apple-fitness" | "apple-podcasts";
  name: string;
  subhead: string;
  subheadFootnote?: string;
  subheadAfter?: string;
  primaryCta: EntertainmentCta;
  learnCta: { label: string; href: string };
  cardCta: string;
  cards: readonly EntertainmentServiceCard[];
}

export interface EntertainmentFootnote {
  marker: string;
  text: string;
}

export interface EntertainmentPageData {
  h1: string;
  intro: string;
  chapternav: readonly { label: string; href: string }[];
  banner: EntertainmentBanner;
  services: readonly EntertainmentService[];
  appleOne: { heading: string; footnote: string; cta: { label: string; href: string } };
  footnotes: readonly EntertainmentFootnote[];
}


export const ENTERTAINMENT_PAGE: EntertainmentPageData = {
  h1: "Meet the A-list of entertainment.",
  intro:
    "Award‑winning movies. Binge‑worthy programmes. Your favourite music mastered in Spatial Audio. And the most epic collection of mobile games. The best entertainment and experiences live here — only on Apple.",
  chapternav: [
    "iCloud+",
    "Apple TV",
    "Apple Music",
    "Apple Arcade",
    "Apple Fitness+",
    "Apple Podcasts",
    "Apple Books",
  ].map(chip),
  banner: {
    copy: "Get Apple TV and Apple Arcade with an iCloud+ subscription.",
    footnote: "*",
    // the context-label model: the rendered label is Learn more, the info
    // destination is keyed by the enclosing banner’s own label
    cta: { label: "Learn more", href: routeHref.service("icloud") },
  },
  services: [
  {
    id: "apple-tv",
    name: "Apple TV",
    subhead: "Stream award-winning Apple Originals on every screen.",
    primaryCta: { label: "Get started", href: "https://tv.apple.com/sg" },
    // session-17 D21: the reference's Apple TV Learn-more destination is the
    // per-service page /sg/apple-tv/ — the clone's service route
    learnCta: { label: "Learn more", href: routeHref.service("apple-tv") },
    cardCta: "Stream now",
    cards: [
      { title: "Where’s Wanda?", subtitle: "Drama", art: "rgb(91,84,68)", href: "https://tv.apple.com/sg/show/wheres-wanda/umc.cmc.k92ure4ft8lmbfhynpk3xpb4" },
      { title: "Way of the Warrior Kid", subtitle: "Drama", art: "rgb(27,21,12)", href: "https://tv.apple.com/sg/movie/way-of-the-warrior-kid/umc.cmc.21vzhs44oeejdkoxenkcdmre0" },
      { title: "12 12 12", subtitle: "Crime", art: "rgb(212,244,248)", href: "https://tv.apple.com/sg/show/12-12-12/umc.cmc.2xeasogpeiwbaegczytrdg1uh" },
      { title: "Stick", subtitle: "Comedy", art: "rgb(192,216,226)", href: "https://tv.apple.com/sg/show/stick/umc.cmc.52w04zy67tiv11p8xvbc57wmc" },
      { title: "Nocturne", subtitle: "Crime", art: "rgb(110,98,79)", href: "https://tv.apple.com/sg/show/nocturne/umc.cmc.4cfsq1juke72zutv5xp0pw3rj" },
      { title: "Brothers", subtitle: "Comedy", art: "rgb(234,244,236)", href: "https://tv.apple.com/sg/show/brothers/umc.cmc.17g1y5mzqp92sc0ge1c0hdorg" },
      { title: "Widow’s Bay", subtitle: "Mystery", art: "rgb(13,13,31)", href: "https://tv.apple.com/sg/show/widows-bay/umc.cmc.1zzly0vah46bnvnwf0qkrjhh2" },
      { title: "Ted Lasso", subtitle: "Comedy", art: "rgb(213,209,208)", href: "https://tv.apple.com/sg/show/ted-lasso/umc.cmc.vtoh0mn0xn7t3c643xqonfzy" },
      { title: "Slow Horses", subtitle: "Thriller", art: "rgb(240,239,217)", href: "https://tv.apple.com/sg/show/slow-horses/umc.cmc.2szz3fdt71tl1ulnbp8utgq5o" },
      { title: "Being Heumann", subtitle: "Drama", art: "rgb(93,87,73)", href: "https://tv.apple.com/sg/movie/being-heumann/umc.cmc.5gf63v7zj97yiozkpj26lpy55" },
      { title: "Tenzing", subtitle: "Drama", art: "rgb(163,188,211)", href: "https://tv.apple.com/sg/movie/tenzing/umc.cmc.6lic0hhuxkrbem0n29vzjopii" },
      { title: "Small Prophets", subtitle: "Comedy", art: "rgb(202,165,109)", href: "https://tv.apple.com/sg/show/small-prophets/umc.cmc.6x0wb0zjilppb9tlwlva08izm" },
      { title: "Awkwafina: The Unlikely Cook", subtitle: "Documentary", art: "rgb(248,192,201)", href: "https://tv.apple.com/sg/show/awkwafina-the-unlikely-cook/umc.cmc.1fhnal2vix2077ouh1hjy2eoc" },
      { title: "Last Seen", subtitle: "Thriller", art: "rgb(191,180,133)", href: "https://tv.apple.com/sg/show/last-seen/umc.cmc.4pbw9c936a4pigdvsg23u2bsa" },
      { title: "Mayday", subtitle: "Action", art: "rgb(56,58,41)", href: "https://tv.apple.com/sg/movie/mayday/umc.cmc.shin43vzfoz3h4ggx41z8rf" },
      { title: "The Last First: Winter K2", subtitle: "Documentary", art: "rgb(192,199,206)", href: "https://tv.apple.com/sg/movie/the-last-first-winter-k2/umc.cmc.3qvemsb6f04actuyzdporeelt" },
      { title: "Matchbox The Movie", subtitle: "Action", art: "rgb(153,190,190)", href: "https://tv.apple.com/sg/movie/matchbox-the-movie/umc.cmc.31qa8j1tn2cnpyk3fx43w928d" },
      { title: "Knife Edge: Chasing Michelin Stars", subtitle: "Documentary", art: "rgb(2,2,2)", href: "https://tv.apple.com/sg/show/knife-edge-chasing-michelin-stars/umc.cmc.2yhce9h11ctctdi23b2" },
      { title: "Dark Matter", subtitle: "Sci-Fi", art: "rgb(0,0,0)", href: "https://tv.apple.com/sg/show/dark-matter/umc.cmc.4luj45vtqpmjsvb6sc2675oeg" },
      { title: "The Dink", subtitle: "Comedy", art: "rgb(183,228,223)", href: "https://tv.apple.com/sg/movie/the-dink/umc.cmc.5tugaz9vt498ajn7q64ypaqxn" },
    ],
  },
  {
    id: "apple-music",
    name: "Apple Music",
    subhead: "All music. Highest audio quality.",
    subheadFootnote: "1",
    subheadAfter: " Zero ads.",
    primaryCta: { label: "Try it free", footnote: "2", href: "https://music.apple.com/sg/" },
    learnCta: { label: "Learn more", href: routeHref.service("apple-music") },
    cardCta: "Listen now",
    cards: [
      { title: "Best Songs of 2026", subtitle: "Apple Music", art: "#a5b8c3", href: "https://music.apple.com/sg/playlist/best-songs-of-2026/pl.d398088b5b114e038297c05d152ba1e4" },
      { title: "New Music Daily", subtitle: "Apple Music", art: "#7424b5", href: "https://music.apple.com/sg/playlist/new-music-daily/pl.2b0e6e332fdf4b7a91164da3162127b5" },
      { title: "A-List Pop", subtitle: "Apple Music Pop", art: "#ea33c0", href: "https://music.apple.com/sg/playlist/a-list-pop/pl.5ee8333dbe944d9f9151e97d92d1ead9" },
      { title: "Today’s Hits: Best of 2026", subtitle: "Apple Music Hits", art: "#cc9b4b", href: "https://music.apple.com/sg/playlist/todays-hits-best-of-2026/pl.27f88e5d6448461cae924a4a8d" },
      { title: "Rap Life", subtitle: "Apple Music Hip-Hop/Rap", art: "#19191a", href: "https://music.apple.com/sg/playlist/rap-life/pl.abe8ba42278f4ef490e3a9fc5ec8e8c5" },
      { title: "Today’s Country", subtitle: "Apple Music Country", art: "#f4f2ee", href: "https://music.apple.com/sg/playlist/todays-country/pl.87bb5b36a9bd49db8c975607452bfa2b" },
      { title: "R&B Now", subtitle: "Apple Music R&B", art: "#070c11", href: "https://music.apple.com/sg/playlist/r-b-now/pl.b7ae3e0a28e84c5c96c4284b6a6c70af" },
    ],
  },
  {
    id: "apple-arcade",
    name: "Apple Arcade",
    subhead: "The best collection of mobile games, now in the Apple Games app.",
    primaryCta: { label: "Get the app", href: "https://apps.apple.com/sg/arcade" },
    learnCta: { label: "Learn more", href: routeHref.service("apple-arcade") },
    cardCta: "Play now",
    cards: [
      { title: "NFL Retro Bowl '27", subtitle: "Sports", art: "#006f36", href: "https://apps.apple.com/sg/app/nfl-retro-bowl-27/id6476767864" },
      { title: "Hello Kitty Island Adventure", subtitle: "Family", art: "#6bbde8", href: "https://apps.apple.com/sg/app/hello-kitty-island-adventure/id1553505132" },
      { title: "PowerWash Simulator", subtitle: "Casual", art: "#5a4d30", href: "https://apps.apple.com/sg/app/powerwash-simulator/id6477445344" },
      { title: "Madden NFL 27 Arcade Edition", subtitle: "Sports", art: "#220f0f", href: "https://apps.apple.com/sg/app/madden-nfl-27-arcade-edition/id6755553408" },
      { title: "Sneaky Sasquatch", subtitle: "Adventure", art: "#2b4e25", href: "https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019" },
      { title: "Subway Surfers+", subtitle: "Action", art: "#cff4fa", href: "https://apps.apple.com/sg/app/subway-surfers/id6744608300" },
      { title: "Solitaire by MobilityWare+", subtitle: "Card", art: "#0c1709", href: "https://apps.apple.com/sg/app/solitaire-by-mobilityware/id1556715867" },
      { title: "Sudoku by MobilityWare+", subtitle: "Puzzle", art: "#61a0da", href: "https://apps.apple.com/sg/app/sudoku-by-mobilityware/id1556715970" },
      { title: "NBA 2K27 Arcade Edition", subtitle: "Sports", art: "#00cffe", href: "https://apps.apple.com/sg/app/nba-2k27-arcade-edition/id6760640090" },
      { title: "Football Manager 27 Touch", subtitle: "Sports", art: "#4a5e3a", href: "https://apps.apple.com/sg/app/football-manager-27-touch/id1626267810" },
      { title: "PGA TOUR Pro Golf", subtitle: "Sports", art: "#1c1a11", href: "https://apps.apple.com/sg/app/pga-tour-pro-golf/id6545262709" },
      { title: "Crossword Jam+", subtitle: "Word", art: "#001618", href: "https://apps.apple.com/sg/app/crossword-jam/id6448909510" },
      { title: "Suika Game+", subtitle: "Casual", art: "#f8d987", href: "https://apps.apple.com/sg/app/suika-game/id6741622025" },
      { title: "Disney Dreamlight Valley", subtitle: "Simulation", art: "#363f9e", href: "https://apps.apple.com/sg/app/disney-dreamlight-valley/id6456945575" },
      { title: "Bloons TD 6+", subtitle: "Strategy", art: "#4c8d22", href: "https://apps.apple.com/sg/app/bloons-td-6/id1584423325" },
      { title: "Crossy Road Castle", subtitle: "Action", art: "#00b1e4", href: "https://apps.apple.com/sg/app/crossy-road-castle/id1478978570" },
      { title: "My Talking Angela 2+", subtitle: "Role-Playing", art: "#edba6b", href: "https://apps.apple.com/sg/app/my-talking-angela-2/id6446493209" },
      { title: "Toca Boca Jr Classics", subtitle: "Family", art: "#78c665", href: "https://apps.apple.com/sg/app/toca-boca-jr-classics/id6741918757" },
      { title: "Angry Birds Reloaded", subtitle: "Action", art: "#192a33", href: "https://apps.apple.com/sg/app/angry-birds-reloaded/id1539172625" },
      { title: "Spider Solitaire: Card Game+", subtitle: "Card", art: "#90714d", href: "https://apps.apple.com/sg/app/spider-solitaire-card-game/id1620202619" },
      { title: "Fruit Ninja Classic+", subtitle: "Casual", art: "#732e16", href: "https://apps.apple.com/sg/app/fruit-ninja-classic/id1552127102" },
      { title: "Sonic Dream Team", subtitle: "Action", art: "#bdcffd", href: "https://apps.apple.com/sg/app/sonic-dream-team/id1609094795" },
      { title: "Crayola Create and Play+", subtitle: "Family", art: "#2f8420", href: "https://apps.apple.com/sg/app/crayola-create-and-play/id1576250960" },
      { title: "Skate City: New York", subtitle: "Action", art: "#08155a", href: "https://apps.apple.com/sg/app/skate-city-new-york/id6448986810" },
      { title: "Goat Simulator+", subtitle: "Simulation", art: "#759bbe", href: "https://apps.apple.com/sg/app/goat-simulator/id1605596993" },
      { title: "Mini Motorways", subtitle: "Strategy", art: "#faf7f2", href: "https://apps.apple.com/sg/app/mini-motorways/id1453901000" },
      { title: "Snake.io+", subtitle: "Action", art: "#88b6c7", href: "https://apps.apple.com/sg/app/snake-io/id6443553808" },
      { title: "Pusheen's Place", subtitle: "Casual", art: "#cfe6ea", href: "https://apps.apple.com/sg/app/pusheens-place/id6502513973" },
      { title: "WHAT THE CLASH?", subtitle: "Action", art: "#56a897", href: "https://apps.apple.com/sg/app/what-the-clash/id1668359542" },
      { title: "Flow Free+", subtitle: "Puzzle", art: "#070a07", href: "https://apps.apple.com/sg/app/flow-free/id6746876060" },
    ],
  },
  {
    id: "apple-fitness",
    name: "Apple Fitness+",
    subhead: "From Strength to Meditation, there’s something for everyone.",
    primaryCta: { label: "Try it free", footnote: "3", href: "https://fitness.apple.com/sg/subscribe" },
    learnCta: { label: "Learn more", href: routeHref.service("apple-fitness") },
    cardCta: "Watch now",
    cards: [
      { title: "Strength with Gregg", subtitle: "Upbeat Anthems | 11 minutes", art: "#0a0303", href: "https://fitness.apple.com/us/workout/strength-with-gregg/1785344154" },
      { title: "Meditation with Jonelle", subtitle: "Chill Vibes | 6 minutes", art: "#0d1401", href: "https://fitness.apple.com/us/workout/meditation-with-jonelle/1781576022" },
      { title: "Core with Jenn", subtitle: "Hip-Hop/R&B | 11 minutes", art: "#190c09", href: "https://fitness.apple.com/us/workout/core-with-jenn/1785987836" },
      { title: "Meditation with Gregg", subtitle: "Chill Vibes | 6 minutes", art: "#2c1e0f", href: "https://fitness.apple.com/us/workout/meditation-with-gregg/1784088753" },
      { title: "HIIT with Brian", subtitle: "Throwback Hits | 21 minutes", art: "#080303", href: "https://fitness.apple.com/us/workout/hiit-with-brian/1785348134" },
      { title: "Meditation with Jessica", subtitle: "Chill Vibes | 5 minutes", art: "#0d0502", href: "https://fitness.apple.com/us/workout/meditation-with-jessica/1785988870" },
      { title: "Yoga with Jonelle", subtitle: "Chill Vibes | 21 minutes", art: "#080502", href: "https://fitness.apple.com/us/workout/yoga-with-jonelle/1785346912" },
      { title: "Meditation with Christian", subtitle: "Chill Vibes | 10 minutes", art: "#1a0b03", href: "https://fitness.apple.com/us/workout/meditation-with-christian/1785344493" },
      { title: "Cycling with Tyrell", subtitle: "Pure Dance | 31 minutes", art: "#030203", href: "https://fitness.apple.com/us/workout/cycling-with-tyrell/1785372604" },
      { title: "Meditation with Christian", subtitle: "Chill Vibes | 10 minutes", art: "#0f0d04", href: "https://fitness.apple.com/us/workout/meditation-with-christian/1780729892" },
      { title: "Kickboxing with Nez", subtitle: "Upbeat Anthems | 30 minutes", art: "#030000", href: "https://fitness.apple.com/us/workout/kickboxing-with-nez/1785010418" },
      { title: "Meditation with JoAnna", subtitle: "Chill Vibes | 21 minutes", art: "#090603", href: "https://fitness.apple.com/us/workout/meditation-with-joanna/1785346556" },
      { title: "Pilates with Darryl", subtitle: "Upbeat Anthems | 20 minutes", art: "#0b0503", href: "https://fitness.apple.com/us/workout/pilates-with-darryl/1763684790" },
      { title: "Meditation with JoAnna", subtitle: "Chill Vibes | 20 minutes", art: "#020202", href: "https://fitness.apple.com/us/workout/meditation-with-joanna/1779379771" },
      { title: "Strength with Sam", subtitle: "Hip-Hop/R&B | 21 minutes", art: "#100705", href: "https://fitness.apple.com/us/workout/strength-with-sam/1785346450" },
      { title: "Core with Kyle", subtitle: "Everything Rock | 6 minutes", art: "#0c0604", href: "https://fitness.apple.com/us/workout/core-with-kyle/1785002752" },
      { title: "Yoga with Jessica", subtitle: "Hip-Hop/R&B | 46 minutes", art: "#1e1607", href: "https://fitness.apple.com/us/workout/yoga-with-jessica/1785377493" },
      { title: "Rowing with Josh", subtitle: "Throwback Hits | 20 minutes", art: "#684e36", href: "https://fitness.apple.com/us/workout/rowing-with-josh/1785372143" },
      { title: "Dance with LaShawn", subtitle: "Throwback Hits | 30 minutes", art: "#2b0812", href: "https://fitness.apple.com/us/workout/dance-with-lashawn/1785983872" },
      { title: "HIIT with Anja", subtitle: "Latest Hits | 11 minutes", art: "#210e02", href: "https://fitness.apple.com/us/workout/hiit-with-anja/1785343781" },
      { title: "Cycling with Emily", subtitle: "Throwback Hits | 11 minutes", art: "#091009", href: "https://fitness.apple.com/us/workout/cycling-with-emily/1785346120" },
      { title: "Kickboxing with Jamie-Ray", subtitle: "Hip-Hop/R&B | 11 minutes", art: "#020202", href: "https://fitness.apple.com/us/workout/kickboxing-with-jamie-ray/1785344140" },
      { title: "Yoga with Molly", subtitle: "Chill Vibes | 31 minutes", art: "#221002", href: "https://fitness.apple.com/us/workout/yoga-with-molly/1779555190" },
      { title: "Treadmill with Scott", subtitle: "Upbeat Anthems | 11 minutes", art: "#0a0403", href: "https://fitness.apple.com/us/workout/treadmill-with-scott/1766609082" },
      { title: "Strength with Kim", subtitle: "Hip-Hop/R&B | 30 minutes", art: "#271508", href: "https://fitness.apple.com/us/workout/strength-with-kim/1785349638" },
      { title: "Pilates with Marimba", subtitle: "Throwback Hits | 11 minutes", art: "#2c1a11", href: "https://fitness.apple.com/us/workout/pilates-with-marimba/1785345080" },
      { title: "Cycling with Kym", subtitle: "Hip-Hop/R&B | 21 minutes", art: "#041628", href: "https://fitness.apple.com/us/workout/cycling-with-kym/1785346320" },
    ],
  },
  {
    id: "apple-podcasts",
    name: "Apple Podcasts",
    subhead: "Millions of programmes, from the biggest names to the best independents.",
    primaryCta: { label: "Open the app", href: "https://podcasts.apple.com/sg/" },
    learnCta: { label: "Learn more", href: routeHref.service("apple-podcasts") },
    cardCta: "Listen now",
    cards: [
      { title: "Global News Podcast", subtitle: "BBC World Service", art: "#b31011", href: "https://podcasts.apple.com/sg/podcast/global-news-podcast/id135067274" },
      { title: "The Diary Of A CEO with Steven Bartlett", subtitle: "DOAC", art: "#000000", href: "https://podcasts.apple.com/sg/podcast/the-diary-of-a-ceo-with-steven-bartlett/id1291423644" },
      { title: "Yah Lah But", subtitle: "Ministry of Funny", art: "#360e16", href: "https://podcasts.apple.com/sg/podcast/yah-lah-but/id1359672301" },
      { title: "The Rest Is History", subtitle: "Goalhanger", art: "#7a1a35", href: "https://podcasts.apple.com/sg/podcast/the-rest-is-history/id1537788786" },
      { title: "Economist Podcasts", subtitle: "The Economist", art: "#f6423b", href: "https://podcasts.apple.com/sg/podcast/economist-podcasts/id151230264" },
      { title: "The Daily", subtitle: "The New York Times", art: "#0a5fbb", href: "https://podcasts.apple.com/sg/podcast/the-daily/id1200361736" },
      { title: "声动早咖啡", subtitle: "声动活泼", art: "#fedb10", href: "https://podcasts.apple.com/sg/podcast/%E5%A3%B0%E5%8A%A8%E6%97%A9%E5%92%96%E5%95%A1/id1573" },
      { title: "Joel Osteen Podcast", subtitle: "iHeartPodcasts", art: "#d8d6d9", href: "https://podcasts.apple.com/sg/podcast/joel-osteen-podcast/id137254859" },
      { title: "Freakonomics Radio", subtitle: "Freakonomics Radio + Stitcher", art: "#ffffff", href: "https://podcasts.apple.com/sg/podcast/freakonomics-radio/id354668519" },
      { title: "Prof G Markets", subtitle: "Vox Media Podcast Network", art: "#000000", href: "https://podcasts.apple.com/sg/podcast/prof-g-markets/id1744631325" },
      { title: "FT News Briefing", subtitle: "Financial Times", art: "#f76a39", href: "https://podcasts.apple.com/sg/podcast/ft-news-briefing/id1438449989" },
      { title: "Rotten Mango", subtitle: "Stephanie Soo", art: "#310a13", href: "https://podcasts.apple.com/sg/podcast/rotten-mango/id1517954480" },
      { title: "The Rest Is Politics", subtitle: "Goalhanger", art: "#231e13", href: "https://podcasts.apple.com/sg/podcast/the-rest-is-politics/id1611374685" },
      { title: "The Mel Robbins Podcast", subtitle: "Mel Robbins", art: "#ffffff", href: "https://podcasts.apple.com/sg/podcast/the-mel-robbins-podcast/id1646101002" },
      { title: "The Joe Rogan Experience", subtitle: "Joe Rogan", art: "#ffffff", href: "https://podcasts.apple.com/sg/podcast/the-joe-rogan-experience/id360084272" },
      { title: "Odd Lots", subtitle: "Bloomberg", art: "#010104", href: "https://podcasts.apple.com/sg/podcast/odd-lots/id1056200096" },
      { title: "Bloomberg Daybreak: Asia Edition", subtitle: "Bloomberg", art: "#81e3cf", href: "https://podcasts.apple.com/sg/podcast/bloomberg-daybreak-asia-edition/id1663863437" },
      { title: "TED Talks Daily", subtitle: "TED", art: "#ffffff", href: "https://podcasts.apple.com/sg/podcast/ted-talks-daily/id160904630" },
      { title: "好味小姐開束縛我還你原形", subtitle: "好味小姐", art: "#b5b5b0", href: "https://podcasts.apple.com/sg/podcast/%E5%A5%BD%E5%91%B3%E5%B0%8F%E5%A7%90%E9%96%8B%E6%9D%" },
      { title: "Empire: World History", subtitle: "Goalhanger", art: "#371600", href: "https://podcasts.apple.com/sg/podcast/empire-world-history/id1639561921" },
      { title: "The Daily Ketchup", subtitle: "The Daily Ketchup", art: "#eeb951", href: "https://podcasts.apple.com/sg/podcast/the-daily-ketchup/id1568791647" },
      { title: "凹凸电波", subtitle: "凹凸电波", art: "#ff0736", href: "https://podcasts.apple.com/sg/podcast/%E5%87%B9%E5%87%B8%E7%94%B5%E6%B3%A2/id1455784513" },
      { title: "知行小酒馆", subtitle: "有知有行", art: "#9e4946", href: "https://podcasts.apple.com/sg/podcast/%E7%9F%A5%E8%A1%8C%E5%B0%8F%E9%85%92%E9%A6%86/id1559" },
      { title: "Timothy Keller Sermons Podcast by Gospel in Life", subtitle: "Tim Keller", art: "#ecf2f6", href: "https://podcasts.apple.com/sg/podcast/timothy-keller-sermons-podcast-by-gospel-in-life/id3" },
      { title: "Motley Fool Hidden Gems Investing", subtitle: "The Motley Fool", art: "#000000", href: "https://podcasts.apple.com/sg/podcast/motley-fool-hidden-gems-investing/id306106212" },
      { title: "The Rest Is Politics: US", subtitle: "Goalhanger", art: "#f4ffff", href: "https://podcasts.apple.com/sg/podcast/the-rest-is-politics-us/id1743030473" },
    ],
  },  ],
  appleOne: {
    heading: "All the storage you need. Now with Apple TV and Apple Arcade included.",
    footnote: "*",
    cta: { label: "Learn more", href: routeHref.service("icloud") },
  },
  footnotes: [
    {
      marker: "*",
      text: "Subscription required. For iCloud feature and system requirements, see support.apple.com/en-sg/118308. Some features require a Wi-Fi connection. Access to some services is limited to 10 devices. Some features are not available in all countries or regions. The Apple TV subscription included with iCloud+ does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app.",
    },
    {
      marker: "1",
      text: "Lossless audio available up to 24-bit/192 kHz. Hi-Res Lossless requires external equipment such as a USB digital to analog converter.",
    },
    {
      marker: "2",
      text: "New subscribers only. S$11.98/month after free trial. Plan is automatically renewed until cancelled. Terms apply.",
    },
    {
      marker: "3",
      text: "Apple Fitness+ requires iPhone 8 or later or Apple Watch Series 3 or later paired with iPhone 6s or later. New subscribers only. S$9.98/month after trial. Plan automatically renews until cancelled. Terms apply.",
    },
  ],
};

/** Every info-routed label this seam renders — feeds the INFO_TITLES
 * derivation so the sitemap’s info routes and this page cannot drift apart.
 * The Apple TV and Apple Books chips left the info family in session-17
 * D21 (per-service pages now), so they are filtered out of this derivation
 * list while keeping their chapternav order in the page model. The
 * services’ Learn-more CTAs, the banner and the Apple One section route to
 * the same five info destinations under the context-label model (their
 * rendered labels are the generic “Learn more”). */
export const ENTERTAINMENT_INFO_LABELS: readonly { label: string; href: string }[] =
  ENTERTAINMENT_PAGE.chapternav
    .filter((c) => c.href.startsWith(routeHref.info("")))
    .map((c) => ({ label: c.label, href: c.href }));
