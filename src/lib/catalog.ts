export type CategoryId = "mac" | "ipad" | "iphone" | "watch" | "vision" | "airpods" | "home" | "accessories";

/** The device categories (every category except accessories itself) — the
 * categories with a per-category accessories grid (session-12 D16), a
 * nav-main marketing page (session-13 D17) and a store shelf family. */
export type DeviceCategoryId = Exclude<CategoryId, "accessories">;
export const DEVICE_CATEGORY_IDS: readonly DeviceCategoryId[] = ["mac", "ipad", "iphone", "watch", "vision", "airpods", "home"];

export type ArtId =
  | "holiday"
  | "iphone-duo"
  | "iphone-18-pro"
  // F-15 (s35): the merged iPhone hero tile's line-up art (the 18 Pro Max
  // beside the Duo) + the (RED) Collection tile's seasonal art.
  | "iphone-lineup"
  | "red-collection"
  | "iphone-air"
  | "iphone-17"
  | "iphone-17e"
  | "iphone-16"
  | "homeview"
  | "ipad"
  | "ipad-pro"
  | "ipad-air"
  | "ipad-mini"
  | "watch"
  | "watch-ultra-4"
  | "watch-se-3"
  | "watch-hermes-series-12"
  | "watch-hermes-ultra-4"
  | "macbook-proled"
  | "macbook-m6"
  | "macbook-neo"
  | "macbook-air"
  | "imac"
  | "mac-mini"
  | "mac-studio"
  | "studio-display"
  | "studio-display-xdr"
  | "airpods"
  | "airpods-5"
  | "airpods-5-case"
  | "airpods-max-2"
  | "vision"
  | "tv"
  | "homepod-mini-2"
  | "homepod"
  | "airtag"
  | "charger";

export interface Category {
  id: CategoryId;
  label: string;
  blurb: string;
}

export interface OptionChoice {
  id: string;
  label: string;
  /** Price difference in SGD relative to the first (default) choice. */
  deltaSgd: number;
  /** Present for colour options so the UI can render a swatch. */
  hex?: string;
}

export interface ProductOption {
  id: string;
  label: string;
  choices: OptionChoice[];
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  tagline: string;
  summary: string;
  art: ArtId;
  /** GST-inclusive starting price in SGD. Illustrative demo data, not Apple's pricing. */
  basePrice: number;
  options: ProductOption[];
  highlights: string[];
}

export const CATEGORIES: readonly Category[] = [
  { id: "mac", label: "Mac", blurb: "Power and portability, redefined." },
  { id: "ipad", label: "iPad", blurb: "Touch, draw and type on one magical device." },
  { id: "iphone", label: "iPhone", blurb: "The most advanced iPhone lineup yet." },
  { id: "watch", label: "Watch", blurb: "Health, fitness and connection on your wrist." },
  { id: "vision", label: "Vision", blurb: "Spatial computing, up close." },
  { id: "airpods", label: "AirPods", blurb: "Wireless audio that disappears into your day." },
  { id: "home", label: "Home", blurb: "Smarter living, beautifully connected." },
  { id: "accessories", label: "Accessories", blurb: "Everything that completes the set." },
];

const storage = (ids: ReadonlyArray<readonly [string, string, number]>): ProductOption => ({
  id: "storage",
  label: "Storage",
  choices: ids.map(([id, label, deltaSgd]) => ({ id, label, deltaSgd })),
});

export const PRODUCTS: readonly Product[] = [
  {
    id: "iphone-duo",
    name: "iPhone Duo",
    category: "iphone",
    tagline: "Hello, hello.",
    summary: "An open, two-panel iPhone that turns photos on one side and apps on the other into a single canvas.",
    art: "iphone-duo",
    basePrice: 2799,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "star-white", label: "Star White", deltaSgd: 0, hex: "#f2f1ee" },
          { id: "midnight", label: "Midnight", deltaSgd: 0, hex: "#2b2d33" },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
        ["1tb", "1TB", 600],
      ]),
    ],
    highlights: ["Open landscape canvas", "Photos left, apps right", "All-day battery"],
  },
  {
    id: "iphone-18-pro",
    name: "iPhone 18 Pro",
    category: "iphone",
    tagline: "Pro further.",
    summary: "Our most capable iPhone, with a Pro camera system and a titanium-class design in three deep finishes.",
    art: "iphone-18-pro",
    basePrice: 1799,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "black", label: "Black", deltaSgd: 0, hex: "#1c1c1e" },
          { id: "glacier", label: "Glacier", deltaSgd: 0, hex: "#b9d3e6" },
          { id: "burgundy", label: "Burgundy", deltaSgd: 0, hex: "#6b2233" },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
        ["1tb", "1TB", 600],
        ["2tb", "2TB", 1200],
      ]),
    ],
    highlights: ["Pro camera system", "Always-On display", "Fast-charging battery"],
  },
  {
    // F-8 (session 28): the reference's full buy-iphone line-up joins the
    // catalog — the four new models in the reference's measured shelf
    // card order (fresh .scratch/s28 capture: Air → 17 → 17e → 16), each
    // with a working configurator in the reference's measured option
    // shapes. Prices are the clone's own illustrative demo data (D6: one
    // step below the reference's measured From prices); taglines are the
    // reference's measured marketing-tile texts.
    id: "iphone-air",
    name: "iPhone Air",
    category: "iphone",
    tagline: "Incredibly light and thin with pro performance.",
    summary: "A beautifully thin, impossibly light iPhone with pro performance in a durable titanium-class frame.",
    art: "iphone-air",
    basePrice: 1649,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "sky-blue", label: "Sky Blue", deltaSgd: 0, hex: "#a7c4dd" },
          { id: "cloud-white", label: "Cloud White", deltaSgd: 0, hex: "#f0eee9" },
          { id: "space-black", label: "Space Black", deltaSgd: 0, hex: "#232529" },
          { id: "light-gold", label: "Light Gold", deltaSgd: 0, hex: "#d9c7a4" },
        ],
      },
      // the 1TB delta (+900) intentionally deviates from the duo/18-pro
      // family ladder (+600): it mirrors the reference's own measured Air
      // deltas (0/+300/+900) — each model keeps its measured ladder
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
        ["1tb", "1TB", 900],
      ]),
    ],
    highlights: ["Feather-light titanium frame", "A19 Pro performance", "All-day battery in a thin design"],
  },
  {
    id: "iphone-17",
    name: "iPhone 17",
    category: "iphone",
    tagline: "Powerful, durable and delightful.",
    summary: "The colourful, durable all-glass iPhone with a dual camera system and all-day battery life.",
    art: "iphone-17",
    basePrice: 1349,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "lavender", label: "Lavender", deltaSgd: 0, hex: "#c8b6df" },
          { id: "mist-blue", label: "Mist Blue", deltaSgd: 0, hex: "#b5ccd8" },
          { id: "white", label: "White", deltaSgd: 0, hex: "#f2f1ee" },
          { id: "sage", label: "Sage", deltaSgd: 0, hex: "#b6c2b1" },
          { id: "black", label: "Black", deltaSgd: 0, hex: "#1c1c1e" },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
      ]),
    ],
    highlights: ["Dual camera system", "Ceramic Shield front and back", "All-day battery life"],
  },
  {
    id: "iphone-17e",
    name: "iPhone 17e",
    category: "iphone",
    tagline: "Feature stacked. Value packed.",
    summary: "The most affordable new iPhone with the essential features people love, in a durable everyday design.",
    art: "iphone-17e",
    basePrice: 999,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "soft-pink", label: "Soft Pink", deltaSgd: 0, hex: "#ecc9d3" },
          { id: "white", label: "White", deltaSgd: 0, hex: "#f2f1ee" },
          { id: "black", label: "Black", deltaSgd: 0, hex: "#1c1c1e" },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
      ]),
    ],
    highlights: ["Essential pro features", "Two-camera system", "Fast, efficient performance"],
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    category: "iphone",
    tagline: "Amazing performance. Durable design.",
    summary: "A beloved earlier iPhone with the A18 chip, Camera Control and five colourful finishes.",
    art: "iphone-16",
    basePrice: 1149,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "ultramarine", label: "Ultramarine", deltaSgd: 0, hex: "#3a4c9c" },
          { id: "teal", label: "Teal", deltaSgd: 0, hex: "#7fa8a0" },
          { id: "white", label: "White", deltaSgd: 0, hex: "#f2f1ee" },
          { id: "pink", label: "Pink", deltaSgd: 0, hex: "#ecc0cd" },
          { id: "black", label: "Black", deltaSgd: 0, hex: "#1c1c1e" },
        ],
      },
      // the reference ships 128GB only on 16 ("Storage comes with 128GB") —
      // the single-choice option keeps the configurator honest to it
      storage([["128", "128GB", 0]]),
    ],
    highlights: ["A18 chip performance", "Camera Control", "Five colourful finishes"],
  },
  {
    // F-6 (session 26): the reference's full buy-mac line-up joins the
    // catalog — the seven new models in the reference's measured shelf
    // card order (fresh .scratch/s26 capture), each with a working
    // configurator. Prices are the clone's own illustrative demo data (D6:
    // one step below the reference's measured From prices, like the two
    // existing Macs); taglines are the reference's measured marketing-tile
    // texts.
    id: "macbook-neo",
    name: "MacBook Neo",
    category: "mac",
    tagline: "The magic of Mac at a surprising price.",
    summary: "The lightest, most affordable MacBook for study and play — the full macOS experience in a colourful everyday design.",
    art: "macbook-neo",
    basePrice: 899,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "blue", label: "Blue", deltaSgd: 0, hex: "#7d8ba6" },
          { id: "mint", label: "Mint", deltaSgd: 0, hex: "#a8c5b6" },
          { id: "blush", label: "Blush", deltaSgd: 0, hex: "#e0b9b0" },
          { id: "silver", label: "Silver", deltaSgd: 0, hex: "#d9d9dc" },
        ],
      },
      storage([
        ["128", "128GB", 0],
        ["256", "256GB", 200],
        ["512", "512GB", 400],
      ]),
    ],
    highlights: ["Light, colourful everyday design", "All-day battery life", "macOS and every Apple app built in"],
  },
  {
    id: "macbook-air",
    name: "MacBook Air",
    category: "mac",
    tagline: "Thin. Fast. Powerful and portable.",
    summary: "The impossibly thin everyday laptop with all-day battery life — big on performance, light in the bag.",
    art: "macbook-air",
    basePrice: 1799,
    options: [
      {
        id: "size",
        label: "Display size",
        choices: [
          { id: "13", label: "13-inch", deltaSgd: 0 },
          { id: "15", label: "15-inch", deltaSgd: 300 },
        ],
      },
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "midnight", label: "Midnight", deltaSgd: 0, hex: "#2b2d33" },
          { id: "starlight", label: "Starlight", deltaSgd: 0, hex: "#f2f1ee" },
          { id: "sky-blue", label: "Sky Blue", deltaSgd: 0, hex: "#a7c1d9" },
          { id: "silver", label: "Silver", deltaSgd: 0, hex: "#d9d9dc" },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
        ["1tb", "1TB", 600],
      ]),
    ],
    highlights: ["Impossibly thin design", "All-day battery life", "Liquid Retina display"],
  },
  {
    id: "macbook-pro-m6",
    name: "MacBook Pro",
    category: "mac",
    tagline: "14-inch model now with M6.",
    summary: "The 14-inch MacBook Pro with the M6 chip and a Liquid Retina XDR display.",
    art: "macbook-m6",
    basePrice: 2299,
    options: [
      {
        id: "memory",
        label: "Memory",
        choices: [
          { id: "16", label: "16GB", deltaSgd: 0 },
          { id: "24", label: "24GB", deltaSgd: 300 },
          { id: "32", label: "32GB", deltaSgd: 600 },
        ],
      },
      storage([
        ["512", "512GB", 0],
        ["1tb", "1TB", 300],
        ["2tb", "2TB", 800],
      ]),
    ],
    highlights: ["M6 chip", "Liquid Retina XDR display", "Three Thunderbolt ports"],
  },
  {
    id: "macbook-pro-proled",
    name: "MacBook Pro with PROLED XDR Display",
    category: "mac",
    tagline: "PROLED XDR Display",
    summary: "The 14- and 16-inch MacBook Pro in space black, with an extreme dynamic range display for pro workflows.",
    art: "macbook-proled",
    basePrice: 3299,
    options: [
      {
        id: "size",
        label: "Display size",
        choices: [
          { id: "14", label: "14-inch", deltaSgd: 0 },
          { id: "16", label: "16-inch", deltaSgd: 500 },
        ],
      },
      storage([
        ["512", "512GB", 0],
        ["1tb", "1TB", 300],
        ["2tb", "2TB", 800],
      ]),
    ],
    highlights: ["PROLED XDR Display", "Space Black finish", "Up to 22 hours battery life"],
  },
  {
    id: "imac",
    name: "iMac",
    category: "mac",
    tagline: "An all-in-one desktop for creativity and productivity.",
    summary: "The all-in-one desktop with a glorious 4.5K display and a colourful anodised design, powered by Apple silicon.",
    art: "imac",
    basePrice: 1999,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "blue", label: "Blue", deltaSgd: 0, hex: "#5b7fbe" },
          { id: "green", label: "Green", deltaSgd: 0, hex: "#8fbc94" },
          { id: "pink", label: "Pink", deltaSgd: 0, hex: "#e8b4bf" },
          { id: "silver", label: "Silver", deltaSgd: 0, hex: "#d9d9dc" },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
        ["1tb", "1TB", 600],
      ]),
    ],
    highlights: ["24-inch 4.5K display", "Colourful anodised finishes", "Apple silicon performance"],
  },
  {
    id: "mac-mini",
    name: "Mac mini",
    category: "mac",
    tagline: "The mini-est, most affordable Mac desktop.",
    summary: "A tiny desktop with outsized performance — the most affordable Mac, in a ten-centimetre square of aluminium.",
    art: "mac-mini",
    basePrice: 1199,
    options: [
      {
        id: "memory",
        label: "Memory",
        choices: [
          { id: "16", label: "16GB", deltaSgd: 0 },
          { id: "24", label: "24GB", deltaSgd: 300 },
          { id: "32", label: "32GB", deltaSgd: 600 },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
        ["1tb", "1TB", 700],
      ]),
    ],
    highlights: ["Ten-centimetre square design", "Front USB-C ports", "The most affordable Mac"],
  },
  {
    id: "mac-studio",
    name: "Mac Studio",
    category: "mac",
    tagline: "Powerful performance and connectivity for pros.",
    summary: "A desktop powerhouse with outrageous performance and extensive connectivity, in a compact seven-inch square.",
    art: "mac-studio",
    basePrice: 3299,
    options: [
      {
        id: "memory",
        label: "Memory",
        choices: [
          { id: "32", label: "32GB", deltaSgd: 0 },
          { id: "64", label: "64GB", deltaSgd: 800 },
          { id: "96", label: "96GB", deltaSgd: 1600 },
        ],
      },
      storage([
        ["512", "512GB", 0],
        ["1tb", "1TB", 400],
        ["2tb", "2TB", 1000],
      ]),
    ],
    highlights: ["Pro-class performance", "Extensive connectivity", "Compact 7.7-inch square"],
  },
  {
    id: "studio-display",
    name: "Studio Display",
    category: "mac",
    tagline: "A 5K Retina display that’s perfect for Mac.",
    summary: "A stunning 5K Retina display with a 12MP Center Stage camera, studio-quality speakers and three USB-C ports.",
    art: "studio-display",
    basePrice: 2099,
    options: [
      {
        id: "stand",
        label: "Stand",
        choices: [
          { id: "tilt", label: "Tilt-adjustable stand", deltaSgd: 0 },
          { id: "height", label: "Tilt- and height-adjustable stand", deltaSgd: 350 },
        ],
      },
      {
        id: "glass",
        label: "Glass",
        choices: [
          { id: "standard", label: "Standard glass", deltaSgd: 0 },
          { id: "nano", label: "Nano-texture glass", deltaSgd: 400 },
        ],
      },
    ],
    highlights: ["5K Retina display", "12MP Center Stage camera", "Studio-quality speakers"],
  },
  {
    id: "studio-display-xdr",
    name: "Studio Display XDR",
    category: "mac",
    tagline: "The ultimate 5K Retina XDR display for creative and pro workflows.",
    summary: "The flagship XDR display with extreme dynamic range and reference-quality colour for colour-critical creative work.",
    art: "studio-display-xdr",
    basePrice: 4299,
    options: [
      {
        id: "stand",
        label: "Stand",
        choices: [
          { id: "standard", label: "Standard stand", deltaSgd: 0 },
          { id: "height", label: "Tilt- and height-adjustable stand", deltaSgd: 400 },
        ],
      },
      {
        id: "glass",
        label: "Glass",
        choices: [
          { id: "standard", label: "Standard glass", deltaSgd: 0 },
          { id: "nano", label: "Nano-texture glass", deltaSgd: 500 },
        ],
      },
    ],
    highlights: ["Extreme dynamic range", "P3 wide colour", "Reference-quality colour accuracy"],
  },
  {
    id: "ipad-pro",
    name: "iPad Pro",
    category: "ipad",
    tagline: "The ultimate iPad experience with the most advanced technology.",
    summary: "The thinnest, most powerful iPad — Ultra Retina XDR performance for creative and pro workflows.",
    art: "ipad-pro",
    basePrice: 1699,
    options: [
      {
        id: "size",
        label: "Display size",
        choices: [
          { id: "11", label: "11-inch", deltaSgd: 0 },
          { id: "13", label: "13-inch", deltaSgd: 600 },
        ],
      },
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "space-black", label: "Space Black", deltaSgd: 0, hex: "#2e2e32" },
          { id: "silver", label: "Silver", deltaSgd: 0, hex: "#d9d9dc" },
        ],
      },
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 300],
        ["1tb", "1TB", 700],
        ["2tb", "2TB", 1200],
      ]),
    ],
    highlights: ["Ultra Retina XDR display", "M5 chip performance", "Apple Pencil Pro support"],
  },
  {
    id: "ipad-air",
    name: "iPad Air",
    category: "ipad",
    tagline: "Serious performance in a thin and light design.",
    summary: "A seriously thin and light iPad with M-series performance for study, play and everything between.",
    art: "ipad-air",
    basePrice: 1049,
    options: [
      {
        id: "size",
        label: "Display size",
        choices: [
          { id: "11", label: "11-inch", deltaSgd: 0 },
          { id: "13", label: "13-inch", deltaSgd: 300 },
        ],
      },
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "purple", label: "Purple", deltaSgd: 0, hex: "#b7a6e3" },
          { id: "blue", label: "Blue", deltaSgd: 0, hex: "#8fb4d9" },
          { id: "starlight", label: "Starlight", deltaSgd: 0, hex: "#f2f1ee" },
          { id: "space-grey", label: "Space Grey", deltaSgd: 0, hex: "#6e6e73" },
        ],
      },
      storage([
        ["128", "128GB", 0],
        ["256", "256GB", 150],
        ["512", "512GB", 450],
        ["1tb", "1TB", 900],
      ]),
    ],
    highlights: ["M-series performance", "Liquid Retina display", "All-day battery life"],
  },
  {
    id: "ipad",
    name: "iPad",
    category: "ipad",
    tagline: "Now with the speed of the A16 chip and double the starting storage.",
    summary: "The iPad for everyday creativity, learning and play, with a bright Liquid Retina display.",
    art: "ipad",
    basePrice: 549,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "blue", label: "Blue", deltaSgd: 0, hex: "#8fb4d9" },
          { id: "pink", label: "Pink", deltaSgd: 0, hex: "#f0b4c4" },
          { id: "silver", label: "Silver", deltaSgd: 0, hex: "#d9d9dc" },
        ],
      },
      storage([
        ["128", "128GB", 0],
        ["256", "256GB", 200],
        ["512", "512GB", 500],
      ]),
    ],
    highlights: ["A16 chip", "11-inch Liquid Retina display", "12MP front Center Stage camera"],
  },
  {
    id: "ipad-mini",
    name: "iPad mini",
    category: "ipad",
    tagline: "The full iPad experience in an ultra\u2011portable design.",
    summary: "The full iPad experience in an 8.3-inch design that goes anywhere — now with the A20 Pro chip.",
    art: "ipad-mini",
    basePrice: 899,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "midnight", label: "Midnight", deltaSgd: 0, hex: "#2b2d33" },
          { id: "starlight", label: "Starlight", deltaSgd: 0, hex: "#f2f1ee" },
        ],
      },
      storage([
        ["128", "128GB", 0],
        ["256", "256GB", 200],
        ["512", "512GB", 400],
      ]),
    ],
    highlights: ["A20 Pro chip", "8.3-inch Liquid Retina display", "Fits in one hand"],
  },
  {
    id: "apple-watch-series-12",
    name: "Apple Watch Series 12",
    category: "watch",
    tagline: "The most accurate heart rate sensing in a wearable.",
    summary: "Advanced health sensing, a bright always-on display and all-day battery life.",
    art: "watch",
    basePrice: 579,
    options: [
      {
        id: "case",
        label: "Case size",
        choices: [
          { id: "42", label: "42mm", deltaSgd: 0 },
          { id: "46", label: "46mm", deltaSgd: 50 },
        ],
      },
      {
        id: "color",
        label: "Case colour",
        choices: [
          { id: "jet-black", label: "Jet Black", deltaSgd: 0, hex: "#1d1d1f" },
          { id: "rose-gold", label: "Rose Gold", deltaSgd: 0, hex: "#e3b8a8" },
          { id: "silver", label: "Silver", deltaSgd: 0, hex: "#d4d4d8" },
        ],
      },
    ],
    highlights: ["Most accurate heart rate sensing*", "Always-On Retina display", "Fast charging"],
  },
  // F-9 (session 29): the watch catalog grows to the reference's full
  // measured buy-watch line-up — four models in the reference's "All
  // models." shelf card order (Ultra 4 → SE 3 → Hermès Series 12 → Hermès
  // Ultra 4), each with the reference's measured configurator option
  // shapes (fresh .scratch/s29 captures) and clone-honest pricing (D6:
  // one step below the reference's measured From prices).
  {
    id: "apple-watch-ultra-4",
    name: "Apple Watch Ultra 4",
    category: "watch",
    tagline: "The ultimate sports and adventure watch.",
    summary: "The rugged 49mm titanium Apple Watch with the longest battery life of any Apple Watch and adventure-ready bands.",
    art: "watch-ultra-4",
    basePrice: 1099,
    options: [
      {
        id: "color",
        label: "Case colour",
        choices: [
          { id: "black-titanium", label: "Black Titanium", deltaSgd: 0, hex: "#2b2b2e" },
          { id: "natural-titanium", label: "Natural Titanium", deltaSgd: 0, hex: "#c9c4bd" },
        ],
      },
      // the reference ships Ultra 4 in 49mm only — the single-choice option
      // keeps the configurator honest to it (the iPhone 16 precedent)
      {
        id: "case",
        label: "Case size",
        choices: [
          { id: "49", label: "49mm", deltaSgd: 0 },
        ],
      },
      {
        id: "band",
        label: "Band style",
        choices: [
          { id: "alpine-loop", label: "Alpine Loop", deltaSgd: 0 },
          { id: "trail-loop", label: "Trail Loop", deltaSgd: 0 },
          { id: "ocean-band", label: "Ocean Band", deltaSgd: 0 },
          { id: "titanium-milanese-loop", label: "Titanium Milanese Loop", deltaSgd: 0 },
        ],
      },
    ],
    highlights: ["49mm aerospace-grade titanium case", "Longest battery life of any Apple Watch", "Precision dual-frequency GPS"],
  },
  {
    id: "apple-watch-se-3",
    name: "Apple Watch SE 3",
    category: "watch",
    tagline: "Essential health features at a great value.",
    summary: "The essential Apple Watch with core fitness and health features, a bright Retina display and all-day battery life.",
    art: "watch-se-3",
    basePrice: 249,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "midnight", label: "Midnight", deltaSgd: 0, hex: "#2b2d33" },
          { id: "starlight", label: "Starlight", deltaSgd: 0, hex: "#f2f1ee" },
        ],
      },
      {
        id: "case",
        label: "Case size",
        choices: [
          { id: "40", label: "40mm", deltaSgd: 0 },
          { id: "44", label: "44mm", deltaSgd: 40 },
        ],
      },
      {
        id: "strap",
        label: "Strap",
        choices: [
          { id: "rubber", label: "Rubber", deltaSgd: 0 },
          { id: "textile", label: "Textile", deltaSgd: 0 },
          { id: "stainless-steel", label: "Stainless Steel", deltaSgd: 0 },
        ],
      },
    ],
    highlights: ["Essential fitness and health features", "Crash and fall detection", "Fast charging"],
  },
  {
    id: "apple-watch-hermes-series-12",
    name: "Apple Watch Hermès Series 12",
    category: "watch",
    tagline: "Forged from a golden era.",
    summary: "The Apple Watch Series 12 in exclusive Hermès finishes, paired with the signature Hermès straps and watch faces.",
    art: "watch-hermes-series-12",
    basePrice: 1899,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "silver", label: "Silver", deltaSgd: 0, hex: "#d4d4d8" },
          { id: "radiant-gold", label: "Radiant Gold", deltaSgd: 0, hex: "#d9c7a4" },
        ],
      },
      {
        id: "case",
        label: "Case size",
        choices: [
          { id: "42", label: "42mm", deltaSgd: 0 },
          { id: "46", label: "46mm", deltaSgd: 80 },
        ],
      },
      {
        id: "band",
        label: "Band style",
        choices: [
          { id: "satin-clou-de-selle", label: "Satin Clou de Selle", deltaSgd: 0 },
          { id: "rocabar-club", label: "Rocabar Club", deltaSgd: 0 },
          { id: "kilim-single-tour", label: "Kilim Single Tour", deltaSgd: 0 },
          { id: "toile-h-single-tour", label: "Toile H Single Tour", deltaSgd: 0 },
          { id: "grand-h", label: "Grand H", deltaSgd: 0 },
          { id: "grand-h-fin", label: "Grand H Fin", deltaSgd: 0 },
        ],
      },
    ],
    highlights: ["Exclusive Hermès finishes", "Signature Hermès straps", "Limited-edition Hermès watch faces"],
  },
  {
    id: "apple-watch-hermes-ultra-4",
    name: "Apple Watch Hermès Ultra 4",
    category: "watch",
    tagline: "Creativity taken to new depths.",
    summary: "The rugged 49mm titanium Apple Watch Ultra with exclusive Hermès straps and diving-inspired watch faces.",
    art: "watch-hermes-ultra-4",
    basePrice: 2049,
    options: [
      // the reference ships the Hermès Ultra in one Gris Titane case — the
      // single-choice option keeps the configurator honest to it
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "gris-titane", label: "Gris Titane", deltaSgd: 0, hex: "#8a8f94" },
        ],
      },
      {
        id: "band",
        label: "Band style",
        choices: [
          { id: "grand-h-titane", label: "Grand H Titane", deltaSgd: 0 },
          { id: "scubh-diving", label: "Scub’H Diving", deltaSgd: 0 },
          { id: "en-mer", label: "En Mer", deltaSgd: 0 },
        ],
      },
    ],
    highlights: ["Titanium case with Hermès straps", "Diving-inspired watch faces", "Longest battery life of any Apple Watch"],
  },
  {
    // F-11 (session 31): the reference's /sg/airpods/ line-up — AirPods 5,
    // the with-Wireless-Charging-Case variant, the existing Pro 3, and Max 2
    // (the measured compare order; .scratch/s31/f-11-measurement.md)
    id: "airpods-5",
    name: "AirPods 5",
    category: "airpods",
    tagline: "Discover the magic of Active Noise Cancellation.",
    summary: "Active Noise Cancellation with Adaptive Audio and a secure, comfortable in-ear fit.",
    art: "airpods-5",
    basePrice: 99,
    options: [],
    highlights: ["Active Noise Cancellation", "Adaptive Audio", "Up to 5 hours listening time"],
  },
  {
    id: "airpods-5-with-wireless-charging-case",
    name: "AirPods 5 with Wireless Charging Case",
    category: "airpods",
    tagline: "Active Noise Cancellation, volume swipe and longer battery life.",
    summary: "The AirPods 5 with a Qi wireless charging case, force sensor volume swipe and longer battery life.",
    art: "airpods-5-case",
    basePrice: 119,
    options: [],
    highlights: ["Wireless charging case", "Force sensor volume swipe", "Longer battery life"],
  },
  {
    id: "airpods-pro-3",
    name: "AirPods Pro 3",
    category: "airpods",
    tagline: "The world’s best in-ear Active Noise Cancellation.",
    summary: "Active Noise Cancellation, Adaptive Audio and a secure fit in a pocketable charging case.",
    art: "airpods",
    basePrice: 349,
    options: [],
    highlights: ["Active Noise Cancellation", "Adaptive Audio", "Up to 6 hours listening time"],
  },
  {
    id: "airpods-max-2",
    name: "AirPods Max 2",
    category: "airpods",
    tagline: "Listening. Remastered.",
    summary: "The ultimate over-ear personal listening experience in five vibrant colours.",
    art: "airpods-max-2",
    basePrice: 649,
    options: [
      {
        id: "color",
        label: "Colour",
        choices: [
          { id: "purple", label: "Purple", deltaSgd: 0, hex: "#b7a5c9" },
          { id: "blue", label: "Blue", deltaSgd: 0, hex: "#a7c4e2" },
          { id: "midnight", label: "Midnight", deltaSgd: 0, hex: "#2c3441" },
          { id: "starlight", label: "Starlight", deltaSgd: 0, hex: "#e8e4dc" },
          { id: "orange", label: "Orange", deltaSgd: 0, hex: "#e8975a" },
        ],
      },
    ],
    highlights: ["Over-ear Active Noise Cancellation", "Customisable fit", "Spatial audio with dynamic head tracking"],
  },
  {
    id: "apple-vision-pro",
    name: "Apple Vision Pro",
    category: "vision",
    tagline: "Welcome to the era of spatial computing.",
    summary: "A wearable spatial computer that blends digital content with the world around you.",
    art: "vision",
    basePrice: 5199,
    options: [
      storage([
        ["256", "256GB", 0],
        ["512", "512GB", 200],
        ["1tb", "1TB", 400],
      ]),
    ],
    highlights: ["Micro-OLED displays", "Eye and hand input", "Spatial photos and video"],
  },
  {
    id: "apple-homeview",
    name: "Apple HomeView",
    category: "home",
    tagline: "Designed for life at home.",
    summary: "A home display that keeps your widgets, controls, calls and family notes within glance.",
    art: "homeview",
    basePrice: 449,
    options: [
      {
        id: "color",
        label: "Finish",
        choices: [
          { id: "white", label: "White", deltaSgd: 0, hex: "#f2f2f4" },
          { id: "graphite", label: "Graphite", deltaSgd: 0, hex: "#3a3a3d" },
        ],
      },
    ],
    highlights: ["Smart home controls", "Video calls", "Widgets at a glance"],
  },
  {
    id: "apple-tv-4k",
    name: "Apple TV 4K",
    category: "home",
    tagline: "The Apple experience. On the big screen.",
    summary: "Cinematic 4K HDR streaming, games and Apple TV+ with Dolby Atmos support.",
    art: "tv",
    basePrice: 229,
    options: [
      storage([
        ["64", "64GB", 0],
        ["128", "128GB", 40],
      ]),
    ],
    highlights: ["4K Dolby Vision", "Dolby Atmos", "Siri Remote"],
  },
  // F-10 (session 30): the home catalog grows to the reference's full
  // measured buy-home line-up — HomePod mini 2 and HomePod join after Apple
  // TV 4K, in the reference's measured "Apple Home." shelf card order (the
  // fresh .scratch/s30 capture). The measured configurator option shapes come
  // from the reference's own buy-homepod pages: mini 2 carries five colour
  // finishes, HomePod two (all delta 0 — the reference prices them flat).
  // Clone-honest pricing per D6 (the F-9 convention: exactly S$100 below the
  // reference's measured From prices — S$199 → 99, S$499 → 399).
  {
    id: "homepod-mini-2",
    name: "HomePod mini 2",
    category: "home",
    tagline: "Room-filling sound in a compact design.",
    summary: "Surprisingly big 360-degree sound in a compact, colour-matched speaker that runs your smart home.",
    art: "homepod-mini-2",
    basePrice: 99,
    options: [
      {
        id: "color",
        label: "Colour",
        choices: [
          { id: "white", label: "White", deltaSgd: 0, hex: "#f2f2f4" },
          { id: "pink", label: "Pink", deltaSgd: 0, hex: "#f6d4dd" },
          { id: "blue", label: "Blue", deltaSgd: 0, hex: "#a7c4e2" },
          { id: "green", label: "Green", deltaSgd: 0, hex: "#cfe3d0" },
          { id: "midnight", label: "Midnight", deltaSgd: 0, hex: "#2c3441" },
        ],
      },
    ],
    highlights: ["360-degree sound", "Smart home hub", "Siri Intelligence"],
  },
  {
    id: "homepod",
    name: "HomePod",
    category: "home",
    tagline: "Immersive, high-fidelity audio. Profound sound.",
    summary: "A high-fidelity speaker with Spatial Audio and room-sensing EQ that doubles as a home hub.",
    art: "homepod",
    basePrice: 399,
    options: [
      {
        id: "color",
        label: "Colour",
        choices: [
          { id: "white", label: "White", deltaSgd: 0, hex: "#f2f2f4" },
          { id: "midnight", label: "Midnight", deltaSgd: 0, hex: "#2c3441" },
        ],
      },
    ],
    highlights: ["High-fidelity audio", "Spatial Audio", "Room-sensing EQ"],
  },
  {
    id: "airtag-4-pack",
    name: "AirTag (4 Pack)",
    category: "accessories",
    tagline: "Lose your knack for losing things.",
    summary: "Keep track of keys, bags and more with Precision Finding in the Find My app.",
    art: "airtag",
    basePrice: 135,
    options: [],
    highlights: ["Precision Finding", "Replaceable battery", "Water resistant"],
  },
  {
    id: "magsafe-charger",
    name: "MagSafe Charger",
    category: "accessories",
    tagline: "Snap on. Charge faster.",
    summary: "A magnetic wireless charger that aligns perfectly with your iPhone every time.",
    art: "charger",
    basePrice: 65.5,
    options: [
      {
        id: "length",
        label: "Cable length",
        choices: [
          { id: "1m", label: "1 m", deltaSgd: 0 },
          { id: "2m", label: "2 m", deltaSgd: 15 },
        ],
      },
    ],
    highlights: ["Magnetic alignment", "Up to 25W charging", "USB-C cable"],
  },
];

const PRODUCT_INDEX: ReadonlyMap<string, Product> = new Map(PRODUCTS.map((p) => [p.id, p]));

export function getProduct(id: string): Product | undefined {
  return PRODUCT_INDEX.get(id);
}

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function isCategoryId(value: string): value is CategoryId {
  return CATEGORIES.some((c) => c.id === value);
}

export function productsByCategory(category: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

/** AND-match of whitespace-separated tokens as plain substrings (never as a regex). */
export function searchCatalog(query: string, limit = 8): Product[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0 || limit <= 0) return [];

  const scored: Array<{ product: Product; rank: number }> = [];
  for (const product of PRODUCTS) {
    const name = product.name.toLowerCase();
    const haystack = `${name} ${product.tagline} ${product.summary} ${product.category}`.toLowerCase();
    if (!tokens.every((t) => haystack.includes(t))) continue;
    scored.push({ product, rank: tokens.every((t) => name.includes(t)) ? 0 : 1 });
  }
  return scored.sort((a, b) => a.rank - b.rank).slice(0, limit).map((s) => s.product);
}
