import { getProduct } from "./catalog";
import { routeHref, type GotoPageId } from "./router";
import { slugify } from "./slug";

/**
 * The goto marketing family (session-15 D18) — the reference's /sg/shop/{...}
 * destinations the footer and the flyouts link to: Apple Trade In
 * (/sg/shop/trade-in), Financing (/sg/shop/browse/financing), Personal Setup
 * (/sg/shop/personal-setup), Shopping Help (/sg/shop/help) and Certified
 * Refurbished (/sg/shop/refurbished).
 *
 * Measured content model, hand-maintained (the session-14 provenance rule):
 * every string below was re-read from the live reference DOM at capture time
 * (captures under .scratch/s15/, agent-browser structured probes — the
 * FAQ answers were captured by clicking every accordion row open; the lazy
 * "Quick answers" gallery only renders after scroll, so its text was
 * captured post-scroll). Running text is normalized at capture time: the
 * reference's own <br>-split words carry their real spaces (the S14-3
 * lesson) and no string is capped mid-word (the S14-5 lesson).
 *
 * Routing rules (the established families):
 * - a label naming a working clone surface routes there (store categories,
 *   products, the support page's order lookup, the trade-in cross-sell);
 * - the refurbished featured grid derives from THIS clone's catalog
 *   (D10/D12: 15% savings derived from the catalog price, "Learn more"
 *   deep-links the product page);
 * - every other standalone CTA routes to an info page keyed by its label
 *   (D11) — generic one-word CTAs ("Learn more") take the enclosing card's
 *   headline as their context label (the session-14 context-label model);
 * - inline links inside paragraphs (chat now, contact us, the FAQ answers'
 *   how-to links) are carried as running text — the clone has no support
 *   article family, so the link targets are out of scope (D19).
 */

const info = (label: string): { label: string; href: string } => ({
  label,
  href: routeHref.info(slugify(label)),
});

/* ---------------------------------- Trade In --------------------------------- */

export interface GotoStep {
  eyebrow: string;
  title: string;
  copy: string;
}

export interface GotoQuickAnswer {
  question: string;
  answer: string;
}

export interface GotoValueCard {
  title: string | null;
  copy: string;
  cta: { label: string; href: string } | null;
}

export interface GotoFaqItem {
  question: string;
  answer: string;
}

export interface GotoFaqGroup {
  category: string;
  items: readonly GotoFaqItem[];
}

/**
 * F-20b (s40, live census 2026-12-01): the trade-in hero's INLINE Footnote
 * \u25CA sup anatomy — the reference ships ONE second paragraph ("lead" + a
 * real <sup> carrying the visually-hidden "label" (the reference's own
 * NBSP bytes "\u00A0Footnote\u00A0") + the visible "marker" \u25CA + the
 * "continuation"), rendered by GotoHero as a single <p> with the inline sup
 * (the F-18h RailCardFootnote pattern), not a separate footnote paragraph.
 */
export interface GotoHeroFootnote {
  lead: string;
  label: string;
  marker: string;
  continuation: string;
}

export interface TradeInPage {
  id: "trade-in";
  headline: string;
  intro: string;
  footnote: GotoHeroFootnote;
  deviceChipsHeading: string;
  deviceChips: readonly { label: string; href: string }[];
  stepsHeading: string;
  stepsIntro: string;
  steps: readonly GotoStep[];
  quickAnswersHeading: string;
  quickAnswers: readonly GotoQuickAnswer[];
  valuesHeading: string;
  values: readonly GotoValueCard[];
  faqHeading: string;
  faqChips: readonly string[];
  faqGroups: readonly GotoFaqGroup[];
}

/* --------------------------------- Financing --------------------------------- */

export interface FinancingBank {
  name: string;
  offer: string;
  minSpend: string;
}

export interface FinancingFootnote {
  marker: string;
  title: string;
  body: string;
}

export interface FinancingPage {
  id: "financing";
  headline: string;
  intro: string;
  banksHeading: string;
  banksIntro: string;
  banks: readonly FinancingBank[];
  infoHeading: string;
  infoBullets: readonly string[];
  readyHeading: string;
  readyCopy: string;
  readyCtas: readonly { label: string; href: string }[];
  helpHeading: string;
  helpCopy: string;
  helpCta: { label: string; href: string };
  footnotes: readonly FinancingFootnote[];
}

/* ------------------------------- Personal Setup ------------------------------- */

export interface SetupTopic {
  title: string;
  copy: string;
  footnote: string | null;
}

export interface SetupTopicTab {
  chip: string;
  heading: string;
  intro: string;
  topics: readonly SetupTopic[];
  closing: string | null;
}

export interface PersonalSetupPage {
  id: "personal-setup";
  headline: string;
  intro: string;
  exploreLabel: string;
  tabs: readonly SetupTopicTab[];
  alreadyHeading: string;
  alreadyCopy: string;
  alreadyCtas: readonly { label: string; href: string }[];
  perksHeading: string;
  perksCopy: string;
  perkShopLinks: readonly { label: string; href: string }[];
  supportHeading: string;
  supportSubhead: string;
  supportCopy: string;
  supportCta: { label: string; href: string };
}

/* ------------------------------- Shopping Help -------------------------------- */

export interface ShoppingHelpPage {
  id: "shopping-help";
  headline: string;
  intro: string;
  helpHeading: string;
  helpCopy: string;
  helpCta: { label: string; href: string };
  categories: readonly { label: string; href: string }[];
}

/* ------------------------------- Refurbished ---------------------------------- */

export interface RefurbishedCard {
  name: string;
  tagline: string;
  price: string;
  learnHref: string;
}

export interface RefurbishedPage {
  id: "refurbished";
  headline: string;
  intro: string;
  shopHeading: string;
  shopChips: readonly { label: string; href: string }[];
  featuredHeading: string;
  featured: readonly RefurbishedCard[];
  whyHeading: string;
  whyHeadline: string;
  whyCards: readonly GotoValueCard[];
  holidayHeading: string;
  holidayCopy: string;
  tradeInHeading: string;
  tradeInCopy: string;
  tradeInCta: { label: string; href: string };
}

/* ---------------------------------- the pages --------------------------------- */

export type GotoPageData = TradeInPage | FinancingPage | PersonalSetupPage | ShoppingHelpPage | RefurbishedPage;

const formatRefurbishedPrice = (basePrice: number): string => `S$${(Math.round(basePrice * 85) / 100).toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const refurbish = (id: string): RefurbishedCard => {
  const product = getProduct(id);
  if (!product) throw new Error(`refurbished card derives from catalog product ${id} — not found`);
  return {
    name: `Refurbished ${product.name}`,
    tagline: product.tagline,
    price: formatRefurbishedPrice(product.basePrice),
    learnHref: routeHref.product(id),
  };
};

const TRADE_IN: TradeInPage = {
  id: "trade-in",
  headline: "Trade in. Upgrade. Save. Or recycle it for free.",
  intro:
    "With Apple Trade In, you can get a great value for your current device and apply it toward a new one, online. If your device isn’t eligible for credit, we’ll recycle it — and other devices and accessories you no longer use — securely and for free. Either way, it’s a great deal for you and a great way to protect the earth’s precious resources.",
  footnote: {
    lead: "Simply start with a visit to our partner website for a trade-in estimate.",
    label: " Footnote ",
    marker: "◊",
    continuation: " If your device isn’t eligible for credit, we’ll recycle it for free. It’s a win-win for you and the planet.",
  },
  deviceChipsHeading: "Select your device:",
  deviceChips: ["Smartphone", "Tablet", "Computer", "Watch", "Recycling"].map(info),
  stepsHeading: "Get credit via bank transfer.",
  stepsIntro: "From getting an estimate to returning your device, we’ll help every step of the way.",
  steps: [
    {
      eyebrow: "STEP 1",
      title: "See how much your trade-in is worth.",
      copy: "First, get your trade-in estimate from our partner’s website. Then, follow the prompts if you want to complete the trade-in with them.",
    },
    {
      eyebrow: "STEP 2",
      title: "Get your device ready to trade in.",
      copy: "Our trade-in partner will send a confirmation email with instructions on how to back up your personal data and prepare your device before the courier arrives to pick it up.",
    },
    {
      eyebrow: "STEP 3",
      title: "Send it in.",
      copy: "Your trade-in confirmation email will also show you in detail how to return your device, whether by courier or dropping off at an eligible location.",
    },
  ],
  quickAnswersHeading: "Quick answers about trading in online.",
  quickAnswers: [
    {
      question: "How quickly should I return my trade‑in device?",
      answer: "Your trade-in device needs to be returned within 14 days of trade-in order submission.",
    },
    {
      question: "How do I prepare my device before I trade it in?",
      answer:
        "Have your trade-in device ready to give to the courier when they arrive to collect it. Here’s how to prep your: iPhone or iPad, Apple Watch and Mac.",
    },
    {
      question: "How do I send back my device?",
      answer:
        "Your trade-in confirmation email will show you in detail how to return your device, whether by scheduling a courier pickup or dropping off at an eligible location.",
    },
    {
      question: "How much will I get for my device?",
      answer:
        "It depends on the device, model, manufacturer, and condition. Answer a few questions about your device and we’ll give you an estimate.",
    },
    {
      question: "Do I need to return accessories to get the full trade-in value?",
      answer:
        "You don’t have to, but you can always return your packaging boxes, chargers, cables, cases and watch straps, and we will recycle them responsibly. However, if you cancel your trade-in we’ll be unable to return the boxes and accessories to you.",
    },
    {
      question: "Does Apple offer recycling?",
      answer:
        "Yes. Apple Trade In lets you recycle any Apple device for free at an Apple Store location or on apple.com. Additional items accepted for recycling include batteries, cables, cases, monitors, packaging and more.",
    },
  ],
  valuesHeading: "All the reasons to trade in with Apple. Including one very big 🌍ne.",
  values: [
    {
      title: "Easy in every way.",
      copy: "Trade in online. Get credit via bank transfer.",
      cta: null,
    },
    {
      title: "Your privacy, protected.",
      copy:
        "Whether you’re backing up, transferring or just erasing your personal data, we can show you how to handle it safely and securely.",
      cta: null,
    },
    {
      title: "More ways to recycle.",
      copy: "If your device isn’t eligible for trade-in value, we’ll recycle it for free — whatever the model or condition.",
      cta: { label: "Recycle your device", href: routeHref.info(slugify("Recycle your device")) },
    },
    {
      title: null,
      copy: "Let’s do more with less. More than ever, we’re using recycled content in our products. And we’re also recovering essential materials from end-of-life devices for reuse in new ones.",
      cta: { label: "Learn more", href: routeHref.info(slugify("Let’s do more with less.")) },
    },
    {
      title: null,
      copy: "For a better future. By 2030, we aim to reduce our carbon footprint by using more recycled and renewable materials, clean energy and low-carbon modes of transport.",
      cta: { label: "Learn more about Apple’s plan for 2030", href: routeHref.info(slugify("Learn more about Apple’s plan for 2030")) },
    },
  ],
  faqHeading: "More questions? More answers.",
  faqChips: ["All", "Device Eligibility", "Device Value and Credit", "Timing and Process", "Device Prep and Data Transfer", "Tracking and Changes", "Recycling"],
  faqGroups: [
    {
      category: "Device Eligibility",
      items: [
        {
          question: "Which devices are eligible for trade-in?",
          answer:
            "You can trade in many different Apple devices for a credit by bank transfer. If your device isn’t eligible for any trade-in value, you can still recycle it with Apple for free.",
        },
        {
          question: "Can I trade in an engraved device?",
          answer:
            "Yes, engraved Apple products are eligible for trade-in. If the device was engraved by Apple, its trade-in value won’t be impacted. However, third-party engraving may affect your device’s value.",
        },
      ],
    },
    {
      category: "Device Value and Credit",
      items: [
        {
          question: "How much will I get for my device?",
          answer:
            "It depends on the device, model, manufacturer and condition. Answer a few questions accurately, and once we’ve received the device within the specified time frame and verified its condition, you’ll most likely receive the full amount of the estimated refund. Keep in mind that the final trade-in value may vary based on the condition of your device, and you will receive a notification with the details of the revised trade-in value.",
        },
        {
          question: "How do I find the serial number on my Apple device?",
          answer:
            "You can find the serial number of your device in Settings or by looking on the device itself, or you can contact us for help. Here’s where to find your serial number on your iPhone, iPad, iPod touch, Apple Watch, Mac, AirPods or Apple Vision Pro.",
        },
      ],
    },
    {
      category: "Timing and Process",
      items: [
        {
          question: "How long does the online trade-in process take?",
          answer:
            "The sooner the trade-in partner receive your trade-in device, the sooner they can verify its condition and process your credit. For iPhone, iPad, Watch, the courier will inspect the device and confirm your trade-in value at the doorstep. All Mac trade-ins are completed by the trade-in partner’s device experts off-site.",
        },
        {
          question: "Do I need to return accessories to get the full trade-in value?",
          answer:
            "In most cases, accessories are not required to receive the full trade-in value for your device. You can send your charging cable, power adapter and other accessories to be recycled for free. Just remember to keep your SIM tray open if you have one.",
        },
        {
          question: "How do I send back my device?",
          answer:
            "Our trade-in partner will send you an email with instructions for returning your device. Be sure to prepare your device before you send it in. Here’s how to prepare and package your Apple Watch, iPhone or Android device, your iPad, your Mac laptop, your iMac, your Mac Pro and your Mac mini.",
        },
      ],
    },
    {
      category: "Device Prep and Data Transfer",
      items: [
        {
          question: "How do I prepare my device before I trade it in?",
          answer:
            "Follow the instructions in the confirmation email you receive from our trade-in partner. Be sure to prepare your device for the courier before they arrive.",
        },
        {
          question: "How do I turn off Find My?",
          answer:
            "Find My must be turned off before you trade in your device. Here’s how to turn off Find My on your iPhone, iPad, Apple Watch, Mac or Apple Vision Pro.",
        },
        {
          question: "How do I transfer my data to my new device?",
          answer:
            "Back up and transfer the data on your current device before you trade it in. Here’s how to transfer your data to your new device.",
        },
      ],
    },
    {
      category: "Tracking and Changes",
      items: [
        {
          question: "Can I cancel a trade-in?",
          answer:
            "If you haven’t dropped off or shipped your device yet, you can cancel your trade-in by simply keeping your device. If you’ve already sent us your device, the trade-in can’t be cancelled. However, if you receive a lower revised trade-in value after we inspect your device, you will receive a notification with details of the revised trade-in value.",
        },
      ],
    },
    {
      category: "Recycling",
      items: [
        {
          question: "Does Apple offer recycling?",
          answer:
            "Yes. Apple Trade In lets you recycle any Apple device (including devices from Apple-owned brands) at an Apple Store location and on apple.com for free. That includes your batteries and electronic products as well as packaging recycling for our commercial and education customers.",
        },
        {
          question: "How do I prepare my device for recycling?",
          answer:
            "Before you send us your device by post or drop it off at an Apple Store, make sure you have backed up your data. After saving your data, remove any personal data from the device you wish to recycle. You will no longer have access to the device after recycling it with Apple. If you are sending your old device by post, please note: devices that contain batteries should be packed in compliance with all applicable laws, regulations and industry best practices, which typically include the guidelines below: do not send loose batteries; discharge the unit to less than 30%; do not send electronics that are disassembled into parts; do not send electronics with swollen, damaged or defective batteries; for whole units, surround the product with at least 6 centimetres of suitable filler material, such as recycled or reused packaging, before placing it inside a corrugated box; send only one device per box.",
        },
      ],
    },
  ],
};

const FINANCING: FinancingPage = {
  id: "financing",
  headline: "Get 0% instalments for up to 24 months.",
  intro: "To place an order call 1800-692-7753, chat now or visit an Apple Store.",
  banksHeading: "Partner Banks",
  banksIntro: "The instalment options we offer are listed below.*",
  banks: [
    { name: "DBS/POSB", offer: "0% interest for 12 or 24 months.", minSpend: "Minimum spend: $500" },
    { name: "UOB", offer: "0% interest for 12 or 24 months.", minSpend: "Minimum spend: $500" },
    { name: "OCBC", offer: "0% interest for 12 or 24 months.", minSpend: "Minimum spend: $500" },
    { name: "HSBC", offer: "0% interest for 12 or 24 months.", minSpend: "Minimum spend: $500" },
    { name: "Standard Chartered", offer: "0% interest for 12 or 24 months.", minSpend: "Minimum spend: $500" },
    { name: "Trust Bank", offer: "0% interest for 6, 9 or 12 months.^", minSpend: "Minimum spend: $500" },
  ],
  infoHeading: "Important Information",
  infoBullets: [
    "These instalment offers are not available for orders placed in the Apple Online Store checkout.",
    "Online instalment orders must be placed via Telesales (1800-692-7753) or Chat.",
    "These 0% instalment offers are also available at Apple Retail Stores in Singapore.",
    "Order must be placed using an eligible credit card from DBS, UOB, OCBC, HSBC, SCB or Trust Bank.",
  ],
  readyHeading: "Ready. Set. Shop",
  readyCopy: "Shop and place your order with Telesales, by chat or by visiting an Apple Store.",
  readyCtas: [
    { label: "Call 1800-692-7753", href: "tel:18006927753" },
    { label: "Chat", href: routeHref.info(slugify("Chat")) },
    { label: "Find a Store", href: routeHref.info(slugify("Find a Store")) },
  ],
  helpHeading: "Get help buying",
  helpCopy: "Have a question? Call a Specialist or chat online.",
  helpCta: info("Contact us"),
  footnotes: [
    {
      marker: "*",
      title: "Terms and Conditions — 0% Interest 12- & 24-Month Instalment Payment Plans",
      body: "These 12- and 24-month Instalment Payment Plans are available for purchases over $500 SGD for a limited time only. Orders must be placed in an Apple Retail Store, via Telesales (1800-692-7753) or Chat. Purchases must be made using an eligible DBS/POSB, UOB, OCBC, HSBC or Standard Chartered credit card. 0% instalments are not eligible for Apple Store Pick-up. Corporate Employee Purchase Programme (EPP) and Refurbished Product purchases are eligible for these 12- and 24-month Instalment Payment Plans. Apple Employee EPP orders are not eligible for these 12- and 24-month Instalment Payment Plans. Apple staff are eligible for these 12- and 24-month Instalment Payment Plans for purchases made in store, however EPP pricing does not apply.",
    },
    {
      marker: "^",
      title: "Terms and Conditions — 0% Interest 6-, 9- & 12-Month Instalment Payment Plans with Trust Bank",
      body: "These 6-, 9- and 12-month Instalment Payment Plans are available for purchases over $500 SGD for a limited time only. Orders must be placed in an Apple Retail Store, via Telesales (1800-692-7753) or Chat. Purchases must be made using an eligible Trust Bank credit card. 0% instalments are not eligible for Apple Store Pickup. Corporate Employee Purchase Programme (EPP) and Refurbished Product purchases are eligible for these 6-, 9- and 12-month Instalment Payment Plans. Apple Employee EPP orders are not eligible for these 6-, 9- and 12-month Instalment Payment Plans.",
    },
  ],
};

const PERSONAL_SETUP: PersonalSetupPage = {
  id: "personal-setup",
  headline: "Join a Personal Setup session to get your new device ready.",
  intro:
    "When you buy directly from Apple, you’ll get access to online, one-to-one sessions with a Specialist who will help you set up and make the most of your new device. Best of all, you can join whenever works for you, from wherever you are.",
  exploreLabel: "Explore session topics:",
  tabs: [
    {
      chip: "Setup Focus",
      heading: "Setup Focus. Get your new Apple device ready to use.",
      intro: "From setup to starting your data transfer, a Specialist can walk you through every step.",
      topics: [
        { title: "Specialists", copy: "Meet an expert. Online and one-to-one.", footnote: null },
        { title: "Data Transfer", copy: "We’ll help you make the move with all your photos, messages and files.", footnote: null },
        { title: "Switching", copy: "Moving from Android or PC? No sweat.", footnote: null },
        { title: "Unboxing", copy: "See what you’re getting. And learn how it all works together.", footnote: null },
        { title: "Pairing", copy: "We’ll show you the easiest way to connect your devices.", footnote: null },
        {
          title: "Apple HomeView",
          copy: "Learn how to connect your Apple HomeView to your home network, HomeKit, iPhone and more in a free online session.",
          footnote: "1, 2",
        },
        { title: "Connected Home", copy: "Feel confident connecting all your smart home devices.", footnote: null },
      ],
      closing: null,
    },
    {
      chip: "Feature Focus",
      heading: "Feature Focus. See what your device can do.",
      intro: "Customise your settings, discover navigation tips and dive deeper into Apple apps and tools with an expert.",
      topics: [
        { title: "Specialists", copy: "Meet an expert. Online and one-to-one.", footnote: null },
        { title: "Hardware", copy: "We’ll show you how to use all the buttons, dials and ports.", footnote: null },
        { title: "Customisations", copy: "Add wallpapers, widgets and more to make it feel like yours.", footnote: null },
        { title: "Gestures", copy: "Get in touch with how to move around. Tap, swipe, scroll and zoom.", footnote: null },
        { title: "Photography", copy: "Zoom in on how to shoot your best shot.", footnote: null },
        { title: "Productivity", copy: "Discover tips for connecting, creating and getting things done.", footnote: null },
        {
          title: "Workshops",
          copy: "There’s always more to explore. Ask your Specialist about the latest Feature Focus sessions to learn, create and do more than you thought possible with the products you love most.",
          footnote: null,
        },
      ],
      closing: null,
    },
  ],
  alreadyHeading: "Already purchased?",
  alreadyCopy:
    "Start a session from your Orders page. If you purchased in store, contact us to receive an email invitation.",
  alreadyCtas: [
    { label: "Sign in", href: routeHref.info(slugify("Sign in")) },
    { label: "Schedule a session", href: routeHref.info(slugify("Schedule a session")) },
  ],
  perksHeading: "The perks of buying from Apple.",
  perksCopy:
    "Personal Setup is available only when you buy your new device directly from Apple. You’ll receive an email invitation created just for you as soon as your order is delivered.",
  perkShopLinks: [
    { label: "Shop iPhone", href: routeHref.store("iphone") },
    { label: "Shop Mac", href: routeHref.store("mac") },
    { label: "Shop iPad", href: routeHref.store("ipad") },
    { label: "Shop Apple Watch", href: routeHref.store("watch") },
    { label: "Shop Apple Vision Pro", href: routeHref.store("vision") },
    { label: "Shop Home", href: routeHref.store("home") },
  ],
  supportHeading: "Need technical support?",
  supportSubhead: "There’s a link for that, too.",
  supportCopy: "Find the right solution for your hardware, software and account issues.",
  supportCta: { label: "Visit Apple Support", href: routeHref.support },
};

const SHOPPING_HELP: ShoppingHelpPage = {
  id: "shopping-help",
  headline: "How can we help?",
  intro:
    "We want you to have the simplest, easiest buying experience possible. But we know you might have a few questions. Read on for details about purchasing, shipping, checking order status, returns, and more.",
  helpHeading: "Help yourself.",
  helpCopy: "Check order status, track or change your order, return items and more.",
  // The clone's superset affordance: the reference's order-list link lands on
  // the clone's working order-status lookup (the support page's form).
  helpCta: { label: "Go to your order", href: routeHref.support },
  categories: [
    "Shipping & Pickup",
    "Your Account",
    "Payment & Security",
    "Returns & Refunds",
    "Viewing & Changing Orders",
    "iPhone",
    "Online Store Exclusives",
    "Shopping Experience",
    "Gifting",
    "Questions & Answers",
    "Policies",
  ].map(info),
};

const REFURBISHED: RefurbishedPage = {
  id: "refurbished",
  headline: "Designed for an encore.",
  intro:
    "Apple Certified Refurbished products include a one‑year warranty, full functional testing and savings up to 15%. Give an Apple device new life.",
  shopHeading: "Shop Refurbished",
  // The reference's chip family routes to per-category refurbished grids the
  // clone does not have; the three clone categories route to their working
  // store pages (the D16 device-chip pattern), the rest to info pages (D11).
  shopChips: [
    { label: "Mac", href: routeHref.store("mac") },
    { label: "iPad", href: routeHref.store("ipad") },
    { label: "Watch", href: routeHref.store("watch") },
    { label: "HomePod", href: routeHref.info(slugify("HomePod")) },
    { label: "Apple TV", href: routeHref.service("apple-tv") },
    { label: "Accessories", href: routeHref.store("accessories") },
  ],
  featuredHeading: "Featured Products",
  // The superset grid: derived from THIS clone's catalog (the two MacBooks +
  // iPad — D10/D12), 15% savings derived from the catalog price.
  featured: ["macbook-pro-m6", "macbook-pro-proled", "ipad"].map(refurbish),
  whyHeading: "Why Refurbished",
  whyHeadline: "Tested, certified, guaranteed. Tick, tick and tick.",
  whyCards: [
    {
      title: "AppleCare+",
      copy: "Keep your device covered with accidental damage protection.",
      cta: null,
    },
    {
      title: "Savings that help reduce emissions",
      copy: "Refurbished products help lower overall environmental impact.",
      cta: null,
    },
  ],
  holidayHeading: "Holiday returns",
  holidayCopy:
    "For eligible products received between 6 November 2026 and 25 December 2026, you have until 8 January 2027 to initiate a return.",
  tradeInHeading: "Apple Trade In",
  tradeInCopy: "Trade in your eligible device for credit toward your next purchase.",
  tradeInCta: { label: "Learn more", href: routeHref.goto("trade-in") },
};

export const GOTO_PAGES: Readonly<Record<GotoPageId, GotoPageData>> = {
  "trade-in": TRADE_IN,
  financing: FINANCING,
  "personal-setup": PERSONAL_SETUP,
  "shopping-help": SHOPPING_HELP,
  refurbished: REFURBISHED,
};

/** Every info-routed label in the goto seam's models — the INFO_TITLES
 * derivation input, so the sitemap's info set and the pages' links cannot
 * drift apart (the standing seam rule). */
export const GOTO_INFO_LABELS: readonly string[] = [
  ...TRADE_IN.deviceChips.map((c) => c.label),
  "Recycle your device",
  "Let’s do more with less.",
  "Learn more about Apple’s plan for 2030",
  "Chat",
  "Find a Store",
  "Contact us",
  "Sign in",
  "Schedule a session",
  ...SHOPPING_HELP.categories.map((c) => c.label),
  "HomePod",
];
