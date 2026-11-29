import { expect, test } from "@playwright/test";

// The per-service pages (session-17 D21 through session-20 D24): the
// reference's /sg/apple-tv/, /sg/apple-books/, /sg/apple-arcade/,
// /sg/apple-podcasts/, /sg/apple-fitness-plus/ and /sg/apple-music/
// destinations behind the services chapternav's chips — the measured model
// pin: the promo strip + typographic hero, the statement band, the featured
// family + both marquee rails (the reference's own duplicated tracks), the
// play/pause state machine, the 16/10-device grids, the 11/13/10-row FAQ
// accordions, the cross-sell pair + closing band and the footnote markers.
// The 390px no-overflow is pinned by the standing loop in
// mobile-navigation.spec.ts; the axe-core scan by a11y.spec.ts.

test.describe("service pages (the per-service family, session-17 D21)", () => {
  test("Apple TV renders the measured promo, hero and statement band", async ({ page }) => {
    await page.goto("/#/apple-tv");
    await expect(page).toHaveTitle("Apple TV - Apple (Singapore)");
    await expect(page.locator(".service-promo")).toContainText(
      "Subscribe to iCloud+ and get Apple TV and Apple Arcade included.",
    );
    await expect(page.locator(".service-promo a", { hasText: "Learn more" })).toHaveAttribute(
      "href",
      "#/icloud",
    );
    await expect(page.getByRole("heading", { level: 1, name: "Apple TV" })).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "All Apple Originals. Streaming only on Apple TV." }),
    ).toBeVisible();
    // the two white pills route to the reference's own channel destination
    const pills = page.locator(".service-hero .service-pill");
    await expect(pills).toHaveCount(2);
    await expect(pills.first()).toHaveAttribute("href", "https://tv.apple.com/sg/channel/tvs.sbd.4000");
    // the five-statement band with its measured footnotes
    const statements = page.locator(".service-statement");
    await expect(statements).toHaveCount(5);
    await expect(statements.first()).toHaveText(
      "Hundreds of exclusive shows and movies, with new releases weekly.",
    );
    await expect(statements.nth(3)).toContainText("up to six people.");
  });

  test("Apple TV carries the seven featured cards and both marquee rails", async ({ page }) => {
    await page.goto("/#/apple-tv");
    const featured = page.locator(".service-featured-card");
    await expect(featured).toHaveCount(7);
    await expect(featured.first().locator("h3, .service-featured-title")).toHaveText("Way of the Warrior Kid");
    const first = featured.first();
    await expect(first.locator(".service-featured-badge")).toHaveText("New Release");
    await expect(first.locator(".service-featured-meta")).toContainText("Drama · It takes a hero to train one.");
    await expect(first.locator("a")).toHaveAttribute(
      "href",
      "https://tv.apple.com/sg/movie/way-of-the-warrior-kid/umc.cmc.21vzhs44oeejdkoxenkcdmre0",
    );
    // both rails: 10 unique cards duplicated into 20 rendered track entries
    const rails = page.locator(".service-rail");
    await expect(rails).toHaveCount(2);
    for (const rail of await rails.all()) {
      await expect(rail.locator(".entertainment-card")).toHaveCount(20);
    }
    // each rail's own measured first card (two distinct track sets)
    await expect(rails.first().locator(".service-rail-title").first()).toHaveText("Timberlake");
    await expect(rails.nth(1).locator(".service-rail-title").first()).toHaveText("The Sisters Grimm");
    await expect(page.locator(".service-rail-cta")).toHaveAttribute(
      "href",
      "https://tv.apple.com/sg/channel/tvs.sbd.4000",
    );
  });

  test("the TV marquee pauses on toggle and resumes (the state machine)", async ({ page }) => {
    await page.goto("/#/apple-tv");
    const rail = page.locator(".service-rail").first();
    await expect(rail).toHaveAttribute("data-paused", "false");
    await rail.locator(".entertainment-marquee-toggle").click();
    await expect(rail).toHaveAttribute("data-paused", "true");
    await rail.locator(".entertainment-marquee-toggle").click();
    await expect(rail).toHaveAttribute("data-paused", "false");
  });

  test("Apple TV models the 16-device grid with its divider and links", async ({ page }) => {
    await page.goto("/#/apple-tv");
    await expect(
      page.getByRole("heading", { level: 2, name: "Watch Apple TV anywhere on the Apple TV app." }),
    ).toBeVisible();
    const devices = page.locator(".service-device");
    await expect(devices).toHaveCount(16);
    await expect(devices.first().locator(".service-device-name")).toHaveText("Apple TV 4K");
    await expect(devices.nth(6)).toContainText("Download on Google Play");
    await expect(devices.nth(8).locator(".service-device-divider")).toContainText(
      "See it on your smart TV or streaming device.",
    );
    await expect(devices.last().locator(".service-device-name")).toHaveText("TCL");
    // the platform links under the grid
    const links = page.locator(".service-device-link");
    await expect(links).toHaveCount(4);
    await expect(links.first().locator("a")).toHaveAttribute("href", "https://tv.apple.com/sg/");
  });

  test("the TV FAQ accordion expands and the cross-sell routes internally", async ({ page }) => {
    await page.goto("/#/apple-tv");
    await expect(page.getByRole("heading", { level: 2, name: "Questions? Answers." })).toBeVisible();
    const rows = page.locator(".service-faq-row");
    await expect(rows).toHaveCount(11);
    const row = page.getByRole("button", { name: "What does it cost?" });
    await expect(row).toHaveAttribute("aria-expanded", "false");
    await row.click();
    await expect(row).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".service-faq-panel").first()).toContainText(
      "Apple TV is included with an iCloud+ subscription.",
    );
    // the cross-sell pair: the internal product route + the AirPlay info route
    const cross = page.locator(".service-crosssell-card");
    await expect(cross).toHaveCount(2);
    await expect(cross.first().locator(".service-buy-pill")).toHaveAttribute("href", "#/product/apple-tv-4k?buy");
    await expect(cross.first().locator(".service-learn-link")).toHaveAttribute("href", "#/product/apple-tv-4k");
    await expect(cross.nth(1).locator(".service-learn-link")).toHaveAttribute("href", "#/info/airplay");
    // the closing iCloud+ band
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "All the storage you need. Now with Apple TV and Apple Arcade included.",
      }),
    ).toBeVisible();
    await expect(page.locator(".service-closing-pill")).toHaveAttribute("href", "#/icloud");
    // the measured closing scale (S20-1 F-1): the 40px head + TV's small pill
    await expect(page.locator(".service-closing-head")).toHaveCSS("font-size", "40px");
    await expect(page.locator(".service-closing-pill")).toHaveCSS("padding", "8px 16px");
    // the three measured footnotes
    await expect(page.locator(".service-footnote")).toHaveCount(3);
  });

  test("Apple Books renders the light hero, features, devices, FAQ and partners", async ({ page }) => {
    await page.goto("/#/apple-books");
    await expect(page).toHaveTitle("Apple Books - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Apple Books" })).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Read and discover. All in one app." }),
    ).toBeVisible();
    await expect(page.locator(".service-hero-intro")).toContainText(
      "Share your books with up to five family members.",
    );
    // D21 deviation: the reference's ibooks:// CTA routes to the services hub
    await expect(page.locator(".service-pill-blue")).toHaveAttribute("href", "#/entertainment");
    await expect(page.locator(".service-feature")).toHaveCount(2);
    await expect(page.locator(".service-feature").nth(1)).toContainText("iCloud syncs your progress.");
    const devices = page.locator(".service-device");
    await expect(devices).toHaveCount(6);
    await expect(devices.last().locator(".service-device-name")).toHaveText("Apple Vision Pro");
    const rows = page.locator(".service-faq-row");
    await expect(rows).toHaveCount(3);
    const row = page.getByRole("button", { name: "What happened to iBooks?" });
    await row.click();
    await expect(page.locator(".service-faq-panel")).toContainText("iBooks is now Apple Books.");
    await expect(page.locator(".service-partner")).toHaveCount(2);
    await expect(page.locator(".service-partner").first().locator("a")).toHaveAttribute(
      "href",
      "https://authors.apple.com/",
    );
    await expect(page.locator(".service-footnote")).toHaveCount(1);
  });
});

test.describe("service pages (the session-18 D22 pair — Apple Arcade + Apple Podcasts)", () => {
  test("Apple Arcade renders the promo, the red-pill hero and the value props", async ({ page }) => {
    await page.goto("/#/apple-arcade");
    await expect(page).toHaveTitle("Apple Arcade - Apple (Singapore)");
    await expect(page.locator(".service-promo")).toContainText(
      "Subscribe to iCloud+ and get Apple Arcade and Apple TV included.",
    );
    await expect(page.getByRole("heading", { level: 1, name: "Apple Arcade" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Apple Arcade is open" })).toBeVisible();
    // the Games-red pill routes to the iCloud+ info page (the D22 deviation —
    // the reference's #section-tryitfree modal anchor is not web-navigable)
    const pill = page.locator(".service-pill-red");
    await expect(pill).toHaveCount(1);
    await expect(pill).toHaveAttribute("href", "#/icloud");
    await expect(pill).toHaveText("Get started");
    // the six stacked value props: the red 51px heads + the dark tails
    const vp = page.locator(".service-valueprop");
    await expect(vp).toHaveCount(6);
    await expect(vp.first()).toContainText("Fun for all. All on iPhone.");
    await expect(vp.first().locator(".service-valueprop-head")).toHaveText("Fun for all. All on iPhone.");
    await expect(vp.nth(4)).toContainText("with an iCloud+ subscription.");
  });

  test("Apple Arcade carries the light games river: the wide banner + 3 marquee rails", async ({ page }) => {
    await page.goto("/#/apple-arcade");
    await expect(
      page.getByRole("heading", { level: 2, name: "Action. Adventure. Puzzles. Let the gaming begin." }),
    ).toBeVisible();
    // the wide featured banner: genre + title + the white Get-started pill
    const wide = page.locator(".service-featured-wide");
    await expect(wide).toHaveCount(1);
    await expect(wide.locator(".service-featured-genre")).toHaveText("Adventure");
    await expect(wide.locator(".service-featured-title")).toHaveText("Sneaky Sasquatch");
    await expect(wide.locator(".service-featured-pill")).toHaveText("Get started");
    await expect(wide.locator("a")).toHaveAttribute(
      "href",
      "https://apps.apple.com/sg/app/sneaky-sasquatch/id1465346522",
    );
    // the section renders on the light band
    await expect(page.locator(".service-rails-light")).toHaveCount(1);
    // three rails, each 10 unique cards duplicated into 20 track entries
    const rails = page.locator(".service-rail");
    await expect(rails).toHaveCount(3);
    for (const rail of await rails.all()) {
      await expect(rail.locator(".entertainment-card")).toHaveCount(20);
    }
    // the first card: the measured category badge + game title + CTA text
    const first = rails.first().locator(".entertainment-card").first();
    await expect(first.locator(".service-rail-badge")).toHaveText("Sports");
    await expect(first.locator(".service-rail-title")).toHaveText("NFL Retro Bowl '27");
    await expect(first.locator(".service-rail-cta-text")).toHaveText("Get started");
    await expect(first.locator("a")).toHaveAttribute(
      "href",
      "https://apps.apple.com/sg/app/nfl-retro-bowl-27/id6476767864",
    );
  });

  test("Apple Arcade models the dark Games-app band, the device grid and the FAQ", async ({ page }) => {
    await page.goto("/#/apple-arcade");
    await expect(
      page.getByRole("heading", { level: 2, name: "Your new destination for Apple Arcade." }),
    ).toBeVisible();
    await expect(page.locator(".service-features-intro")).toContainText(
      "puts all your games from the App Store and Apple Arcade in one place",
    );
    // the three-column bullet band (the inline-strong heads)
    const feats = page.locator(".service-feature");
    await expect(feats).toHaveCount(3);
    await expect(feats.first().locator(".service-feature-head")).toHaveText("Game your way.");
    await expect(feats.nth(2).locator(".service-feature-copy")).toContainText("rediscover older titles");
    // the external Learn-more pill
    await expect(page.locator(".service-features-cta-pill")).toHaveAttribute(
      "href",
      "https://games.apple.com/sg/home",
    );
    // the five-device grid
    const devices = page.locator(".service-device");
    await expect(devices).toHaveCount(5);
    await expect(devices.last().locator(".service-device-name")).toHaveText("Apple Vision Pro");
    // the 9-row FAQ + the Q4 links (the re-routed in-page anchor)
    const rows = page.locator(".service-faq-row");
    await expect(rows).toHaveCount(9);
    const row = page.getByRole("button", { name: "What does it cost?" });
    await row.click();
    await expect(page.locator(".service-faq-panel").first()).toContainText(
      "Apple Arcade is included with an iCloud+ subscription.",
    );
    // the closing band + the four measured footnotes
    await expect(page.locator(".service-closing-pill")).toHaveAttribute("href", "#/icloud");
    // the measured closing scale (S20-1 F-1): the 40px head + the regular 11px 21px pill
    await expect(page.locator(".service-closing-head")).toHaveCSS("font-size", "40px");
    await expect(page.locator(".service-closing-pill")).toHaveCSS("padding", "11px 21px");
    await expect(page.locator(".service-footnote")).toHaveCount(4);
  });

  test("Apple Podcasts renders the purple-pill hero and the standalone rails band", async ({ page }) => {
    await page.goto("/#/apple-podcasts");
    await expect(page).toHaveTitle("Apple Podcasts - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Apple Podcasts" })).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Listen, watch or read. Now we’re talking." }),
    ).toBeVisible();
    await expect(page.locator(".service-hero-intro")).toContainText(
      "the app built just for podcasts",
    );
    // D22 deviation (the Books ibooks:// precedent): the podcasts:// CTA
    // routes to the services hub
    await expect(page.locator(".service-pill-purple")).toHaveAttribute("href", "#/entertainment");
    await expect(page.locator(".service-pill-purple")).toHaveText("Open the app");
    // the standalone rails: the band's own heading + intro, then two rails
    await expect(
      page.getByRole("heading", { level: 2, name: "Hand-picked. For every passion." }),
    ).toBeVisible();
    await expect(page.locator(".service-rails-intro")).toContainText(
      "Immerse yourself in stories that will challenge your mind",
    );
    const rails = page.locator(".service-rail");
    await expect(rails).toHaveCount(2);
    for (const rail of await rails.all()) {
      await expect(rail.locator(".entertainment-card")).toHaveCount(24);
    }
    // the first card: show title + artist subtitle + the Listen-now CTA
    const first = rails.first().locator(".entertainment-card").first();
    await expect(first.locator(".service-rail-title")).toHaveText("Global News Podcast");
    await expect(first.locator(".service-rail-sub")).toHaveText("BBC World Service");
    await expect(first.locator(".service-rail-cta-text")).toHaveText("Listen now");
  });

  test("Apple Podcasts carries the feature band, the devices grid and the FAQ", async ({ page }) => {
    await page.goto("/#/apple-podcasts");
    // the seven-block feature band (the icon-join normalized)
    const heads = page.locator(".service-band-head");
    await expect(heads).toHaveCount(7);
    await expect(heads.first()).toHaveText("Hello, video.");
    await expect(heads.nth(5)).toHaveText("Personalised discovery.");
    await expect(heads.last()).toHaveText("Share your voice. Find your audience.");
    await expect(page.locator(".service-band-copy").first()).toContainText(
      "Watch podcasts in full screen",
    );
    // the eight-device grid + the links head + the external web link
    const devices = page.locator(".service-device");
    await expect(devices).toHaveCount(8);
    await expect(devices.first().locator(".service-device-name")).toHaveText("iPhone");
    await expect(devices.nth(1).locator(".service-device-name")).toHaveText("CarPlay");
    await expect(page.locator(".service-device-links-head")).toHaveText("More places to listen.");
    await expect(page.locator(".service-device-link a")).toHaveAttribute(
      "href",
      "https://podcasts.apple.com",
    );
    // the 11-row FAQ + the seven footnotes
    const rows = page.locator(".service-faq-row");
    await expect(rows).toHaveCount(11);
    const row = page.getByRole("button", { name: "What is Apple Podcasts?" });
    await row.click();
    await expect(page.locator(".service-faq-panel").first()).toContainText(
      "the best app for finding, following, and listening",
    );
    await expect(page.locator(".service-footnote")).toHaveCount(7);
  });

  test("the Podcasts marquee pauses on toggle (the shared state machine)", async ({ page }) => {
    await page.goto("/#/apple-podcasts");
    const rail = page.locator(".service-rail").first();
    await expect(rail).toHaveAttribute("data-paused", "false");
    await rail.locator(".entertainment-marquee-toggle").click();
    await expect(rail).toHaveAttribute("data-paused", "true");
    await rail.locator(".entertainment-marquee-toggle").click();
    await expect(rail).toHaveAttribute("data-paused", "false");
  });
});

test.describe("service pages (the session-19 D23 page — Apple Fitness+)", () => {
  test("Apple Fitness+ renders the ink hero, the green pill and the pricing band (D23)", async ({ page }) => {
    await page.goto("/#/apple-fitness");
    await expect(page).toHaveTitle("Apple Fitness+ - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Apple Fitness+" })).toBeVisible();
    await expect(
    page.getByRole("heading", { level: 2, name: "Gets you moving. Keeps you going." }),
    ).toBeVisible();
    // the plain-text ribbon: the family's only promo without a cta — the measured
    // LIGHT strip (S20-1 M-1: #f5f5f7, dark copy, the 34px rings figure)
    await expect(page.locator(".service-promo")).toContainText("Find it in the Fitness app.");
    await expect(page.locator(".service-promo a")).toHaveCount(0);
    await expect(page.locator(".service-promo")).toHaveCSS("background-color", "rgb(245, 245, 247)");
    await expect(page.locator(".service-promo p")).toHaveCSS("color", "rgb(29, 29, 31)");
    await expect(page.locator(".service-promo-rings")).toBeVisible();
    // the measured 34×34 figure (the S21-1 M-10 fix: 20px shipped for 2 cycles)
    await expect(page.locator(".service-promo-rings")).toHaveAttribute("width", "34");
    await expect(page.locator(".service-promo-rings")).toHaveAttribute("height", "34");
    // the measured #1d1d1f ink canvas + the brand-green pill (the campaign-stripped destination)
    await expect(page.locator(".service-hero")).toHaveCSS("background-color", "rgb(29, 29, 31)");
    await expect(page.locator(".service-pill-green")).toHaveAttribute(
    "href",
    "https://fitness.apple.com/sg/subscribe",
    );
    await expect(page.locator(".service-pill-green")).toHaveText("Try it free*");
    // the hero-pricing band: three statements + the two trial tiles
    const statements = page.locator(".service-pricing-statement");
    await expect(statements).toHaveCount(3);
    await expect(statements.first()).toContainText("12 workout types");
    await expect(statements.last()).toContainText("Real-time metrics from Apple Watch");
    const tiles = page.locator(".service-pricing-tile");
    await expect(tiles).toHaveCount(4);
    await expect(tiles.first().locator(".service-pricing-head")).toHaveText("Three months free");
    await expect(tiles.first().locator(".service-pricing-pill")).toHaveAttribute("href", "#/store");
    await expect(tiles.nth(1).locator(".service-pricing-head")).toHaveText("One month free");
    await expect(tiles.nth(1).locator(".service-pricing-pill")).toHaveAttribute(
    "href",
    "https://fitness.apple.com/sg/subscribe",
    );
  });

  test("Apple Fitness+ carries the routine tiles, the three trainer rails and the activity band", async ({ page }) => {
    await page.goto("/#/apple-fitness");
    // the two Get-Started feature tiles (the reference's video headers are D1 images)
    await expect(
    page.getByRole("heading", { level: 2, name: "Find a routine that works for you. And with you." }),
    ).toBeVisible();
    const feats = page.locator(".service-feature-head");
    await expect(feats).toHaveCount(2);
    await expect(feats.first()).toHaveText("Custom Plans that just get you.");
    await expect(page.locator(".service-feature-copy").first()).toContainText(
    "Jump straight in with a workout and meditation schedule",
    );
    // the metrics band: its own heading + intro, then the 28 + 14 + 14 trainer rails
    await expect(page.getByRole("heading", { level: 2, name: "Metrics that keep you on track." })).toBeVisible();
    const rails = page.locator(".service-rail");
    await expect(rails).toHaveCount(6);
    await expect(rails.nth(0).locator(".entertainment-card")).toHaveCount(56);
    await expect(rails.nth(1).locator(".entertainment-card")).toHaveCount(28);
    await expect(rails.nth(2).locator(".entertainment-card")).toHaveCount(28);
    const firstTrainer = rails.nth(0).locator(".entertainment-card").first();
    await expect(firstTrainer.locator(".service-rail-title")).toHaveText("LaShawn Jones");
    await expect(firstTrainer.locator("a")).toHaveAttribute(
    "href",
    "https://fitness.apple.com/sg/trainer/lashawn-jones/1521916046",
    );
    // the activities band: two rails of six NON-linked tiles (the 12 workout types)
    await expect(
    page.getByRole("heading", { level: 2, name: "More ways to make your move." }),
    ).toBeVisible();
    await expect(rails.nth(3).locator(".entertainment-card")).toHaveCount(12);
    await expect(rails.nth(4).locator(".entertainment-card")).toHaveCount(12);
    await expect(rails.nth(3).locator(".entertainment-card").first().locator(".service-rail-title")).toHaveText("Cycling");
    await expect(rails.nth(3).locator(".entertainment-card a")).toHaveCount(0);
    // the Instagram band: the follow cta above the rail, 14 art-only tiles
    await expect(
    page.getByRole("heading", { level: 2, name: "Join Fitness+ on Instagram for even more inspiration." }),
    ).toBeVisible();
    await expect(page.locator(".service-rail-cta")).toHaveAttribute(
    "href",
    "https://www.instagram.com/applefitnessplus/",
    );
    await expect(rails.nth(5).locator(".entertainment-card")).toHaveCount(28);
    await expect(rails.nth(5).locator(".entertainment-card").first().locator("a")).toHaveAttribute(
    "aria-label",
    "Apple Fitness+ on Instagram",
    );
  });

  test("Apple Fitness+ carries the devices grid, the FAQ and the Apple Music closing cross-sell", async ({ page }) => {
    await page.goto("/#/apple-fitness");
    const devices = page.locator(".service-device");
    await expect(devices).toHaveCount(4);
    await expect(devices.first().locator(".service-device-name")).toHaveText("iPhone");
    await expect(devices.nth(3).locator(".service-device-name")).toHaveText("Apple Watch");
    // the 13-row FAQ: the family-sharing row routes to the info page (the documented deviation)
    const rows = page.locator(".service-faq-row");
    await expect(rows).toHaveCount(13);
    const family = page.getByRole("button", { name: "Can I share with my family?" });
    await family.click();
    await expect(page.locator(".service-faq-panel").first()).toContainText(
    "You can share Apple Fitness+ with up to five family members",
    );
    // the closing: the Apple Music wordmark line + the dark pill + the info Learn-more link
    await expect(page.locator(".service-closing-mark")).toHaveText("Apple Music");
    await expect(page.locator(".service-closing-head")).toContainText(
    "Access over 100 million songs.",
    );
    await expect(page.locator(".service-closing-pill")).toHaveAttribute(
    "href",
    "https://music.apple.com/sg/subscribe",
    );
    // the measured marker position + the compact scale (S20-1 M-3/M-4): the
    // footnote 4 rides INSIDE the pill; the head is the 32px/600 compact scale
    await expect(page.locator(".service-closing-pill sup")).toHaveText("4");
    await expect(page.locator(".service-closing-head")).toHaveCSS("font-size", "32px");
    await expect(page.locator(".service-closing-head")).toHaveCSS("font-weight", "600");
    await expect(page.locator(".service-closing-head sup")).toHaveCount(0);
    // the Learn-more link is the reference's measured OUTLINED capsule (S20-1 L-8)
    await expect(page.locator(".service-closing-link")).toHaveAttribute("href", "#/apple-music");
    await expect(page.locator(".service-closing-link")).toHaveCSS("border-radius", "980px");
    await expect(page.locator(".service-closing-link")).toHaveCSS("border-width", "1px");
    await expect(page.locator(".service-closing-link")).toHaveCSS("text-decoration-line", "none");
    // the five footnotes (the *, 1-4 marker set)
    await expect(page.locator(".service-footnote")).toHaveCount(5);
  });

  test("the Fitness marquee pauses on toggle (the shared state machine)", async ({ page }) => {
    await page.goto("/#/apple-fitness");
    const rail = page.locator(".service-rail").first();
    await expect(rail).toHaveAttribute("data-paused", "false");
    await rail.locator(".entertainment-marquee-toggle").click();
    await expect(rail).toHaveAttribute("data-paused", "true");
    await rail.locator(".entertainment-marquee-toggle").click();
    await expect(rail).toHaveAttribute("data-paused", "false");
  });

  test("Apple Fitness+ carries the localnav brand row between the globalnav and the ribbon (S20-1 M-2)", async ({ page }) => {
    await page.goto("/#/apple-fitness");
    const nav = page.locator("nav.service-localnav");
    await expect(nav).toHaveCount(1);
    await expect(nav).toHaveAttribute("aria-label", "Local");
    // the measured sticky treatment: below the clone's globalnav, with the scrim
    await expect(nav).toHaveCSS("position", "sticky");
    await expect(nav).toHaveCSS("top", "44px");
    // the wordmark routes to the page's own service route (the reference's product index link)
    const wordmark = nav.locator(".service-localnav-title");
    await expect(wordmark).toHaveText("Apple Fitness+");
    await expect(wordmark).toHaveAttribute("href", "#/apple-fitness");
    await expect(wordmark).toHaveCSS("font-size", "21px");
    // the measured 12px black-on-green pill (the campaign-stripped destination)
    const pill = nav.locator(".service-localnav-cta");
    await expect(pill).toHaveText("Try it free*");
    await expect(pill).toHaveAttribute("href", "https://fitness.apple.com/sg/subscribe");
    await expect(pill).toHaveCSS("background-color", "rgb(170, 255, 0)");
    await expect(pill).toHaveCSS("font-size", "12px");
    // the localnav renders BELOW the globalnav and ABOVE the ribbon
    const ribbon = page.locator(".service-promo");
    expect((await nav.boundingBox())?.y).toBeLessThan(
      (await ribbon.boundingBox())?.y ?? Infinity,
    );
  });
});

test.describe("service pages (the session-20 D24 page — Apple Music)", () => {
  test("Apple Music renders the dark hero, the light pill and the trial-offer tiles (D24)", async ({ page }) => {
    await page.goto("/#/apple-music");
    await expect(page).toHaveTitle("Apple Music - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Apple Music" })).toBeVisible();
    // the measured 88px/600 statement (the xl scale)
    const statement = page.locator(".service-hero-statement");
    await expect(statement).toHaveText("All access. No ads. Sounds incredible.");
    await expect(statement).toHaveCSS("font-size", "88px");
    await expect(statement).toHaveCSS("font-weight", "600");
    await expect(page.locator(".service-hero")).toHaveCSS("background-color", "rgb(0, 0, 0)");
    // the measured near-white light pill
    await expect(page.locator(".service-pill-light")).toHaveAttribute(
      "href",
      "https://music.apple.com/sg/home",
    );
    await expect(page.locator(".service-pill-light")).toHaveCSS("background-color", "rgb(245, 245, 247)");
    // the dark localnav (S21-1 M-8): the wordmark self-route + the 12px/600 near-white pill
    const nav = page.locator("nav.service-localnav");
    await expect(nav).toHaveClass(/service-localnav-dark/);
    await expect(nav.locator(".service-localnav-title")).toHaveText("Apple Music");
    await expect(nav.locator(".service-localnav-title")).toHaveAttribute("href", "#/apple-music");
    await expect(nav.locator(".service-localnav-title")).toHaveCSS("color", "rgb(245, 245, 247)");
    await expect(nav.locator(".service-ln-pill-neutral")).toHaveCSS("background-color", "rgb(245, 245, 247)");
    await expect(nav.locator(".service-ln-pill-neutral")).toHaveCSS("font-weight", "600");
    // the dark ribbon with its Learn-more cta
    const promo = page.locator(".service-promo");
    await expect(promo).toContainText("Find live shows in your area with Concerts Near You.");
    await expect(promo.locator("a")).toHaveAttribute("href", "https://music.apple.com/sg/home");
    // the four trial-offer tiles: the 17px/600 heads + the 28px/600 lead/copy
    // ladder + the near-white capsule pills + the Compare-plans link (S21-1 M-7)
    const bandHead = page.locator(".service-pricing-band-head");
    await expect(bandHead).toHaveText("Start listening for free.");
    const compare = page.locator(".service-pricing-compare");
    await expect(compare).toHaveText("Compare plans");
    await expect(compare).toHaveAttribute("href", "#/apple-music");
    await expect(compare).toHaveCSS("color", "rgb(41, 151, 255)");
    const tiles = page.locator(".service-pricing-tile");
    await expect(tiles).toHaveCount(4);
    await expect(tiles.first().locator(".service-pricing-head")).toHaveText("New Subscriber");
    await expect(tiles.first().locator(".service-pricing-head")).toHaveCSS("font-size", "17px");
    await expect(tiles.first().locator(".service-pricing-lead")).toHaveText("One month free");
    await expect(tiles.first().locator(".service-pricing-lead")).toHaveCSS("font-size", "28px");
    await expect(tiles.first().locator(".service-pricing-copy")).toHaveCSS("color", "rgb(134, 134, 139)");
    await expect(tiles.first().locator(".service-pricing-pill")).toHaveCSS("background-color", "rgb(245, 245, 247)");
    await expect(tiles.nth(1).locator(".service-pricing-pill sup")).toHaveText("2");
    await expect(tiles.nth(3).locator(".service-pricing-pill sup")).toHaveText("4");
  });

  test("Apple Music carries the six blocks, the plan table, the devices and the FAQ (D24)", async ({ page }) => {
    await page.goto("/#/apple-music");
    // the six text blocks
    const blocks = page.locator(".service-block");
    await expect(blocks).toHaveCount(6);
    await expect(blocks.first().locator(".service-block-eyebrow")).toHaveText("Listening Experience");
    await expect(blocks.first().locator(".service-block-statement")).toHaveText("Music at its most immersive.");
    await expect(blocks.nth(3).locator(".service-block-statement")).toHaveText("It’s not karaoke. It’s way better.");
    await expect(blocks.nth(2).locator(".service-block-link sup")).toHaveText("8");
    await expect(blocks.nth(5).locator(".service-block-link")).toHaveAttribute(
      "href",
      "https://apps.apple.com/sg/app/shazam-find-music-concerts/id284993459",
    );
    // the measured per-block alternation (S21-1 M-6): the light panels carry
    // dark eyebrow/statement text + the #5d5d61 copy (the measured #6e6e73 is
    // 3.73:1 on the D1 tile — the documented WCAG deviation)
    await expect(blocks.nth(1)).toHaveClass(/service-block-light/);
    await expect(blocks.nth(1).locator(".service-block-eyebrow")).toHaveCSS("color", "rgb(29, 29, 31)");
    await expect(blocks.nth(1).locator(".service-block-copy")).toHaveCSS("color", "rgb(93, 93, 97)");
    await expect(blocks.nth(1)).toHaveCSS("background-color", "rgb(221, 221, 221)");
    await expect(blocks.nth(0).locator(".service-block-eyebrow")).toHaveCSS("color", "rgb(245, 245, 247)");
    await expect(blocks.nth(0).locator(".service-block-copy")).toHaveCSS("font-weight", "600");
    // the plan table: the lead + the three measured columns
    await expect(page.locator(".service-plantable-head")).toHaveText("Choose the plan that’s right for you.");
    await expect(page.locator(".service-plantable-lead")).toHaveText("No commitment. Cancel at any time.");
    const cols = page.locator(".service-plan-column");
    await expect(cols).toHaveCount(3);
    await expect(cols.first().locator(".service-plan-name")).toHaveText("Individual");
    await expect(cols.first().locator(".service-plan-price")).toContainText("S$11.98/month");
    await expect(cols.nth(1).locator(".service-plan-pill sup")).toHaveText("2");
    await expect(cols.nth(2).locator(".service-plan-bullets li")).toHaveCount(3);
    await expect(cols.first().locator(".service-plan-price")).toHaveCSS("font-weight", "600");
    await expect(cols.first().locator(".service-plan-price")).toHaveCSS("color", "rgb(134, 134, 139)");
    // the devices band: the 10 measured names + the store links under them
    // (S21-1 M-4) + the 70px/600 head + the single Set-up link
    await expect(page.getByRole("heading", { level: 2, name: "Listen to Apple Music on all your devices." })).toBeVisible();
    await expect(page.locator(".service-devices-head")).toHaveCSS("font-size", "70px");
    const devices = page.locator(".service-device");
    await expect(devices).toHaveCount(10);
    await expect(devices.nth(6).locator(".service-device-name")).toHaveText("Apple TV 4K");
    await expect(devices.nth(7).locator(".service-device-store-link a")).toHaveText("Find compatible vehicles");
    await expect(devices.nth(8).locator(".service-device-store-link a")).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=com.apple.android.music",
    );
    await expect(devices.nth(9).locator(".service-device-store-link a")).toHaveText("Download on Microsoft Store");
    await expect(page.locator(".service-device-links-head")).toHaveText("Even more places to get Apple Music.");
    await expect(page.locator(".service-device-links-head")).toHaveCSS("font-size", "32px");
    await expect(page.locator("li.service-device-link a")).toHaveAttribute(
      "href",
      "https://support.apple.com/en-sg/HT211087",
    );
    // the 10-row FAQ: the answer links + the 70px/600 head + the near-white
    // answers (S21-1 M-5/M-9) — the accordion keeps one row open at a time
    // (the reference's own state machine), so open each answer-link row in
    // turn and assert its measured link
    await expect(page.locator(".service-faq-head")).toHaveCSS("font-size", "70px");
    await expect(page.locator(".service-faq-row")).toHaveCount(10);
    const rowBtn = (name: string) => page.locator("button.service-faq-row", { hasText: name });
    await rowBtn("How can I listen to Apple Music?").click();
    await expect(page.locator(".service-faq-link")).toHaveText("music.apple.com/sg");
    await expect(page.locator(".service-faq-link")).toHaveAttribute("href", "https://music.apple.com/sg/");
    await rowBtn("Does Siri work with all plans?").click();
    await expect(page.locator(".service-faq-link")).toHaveText("Type to Siri");
    await rowBtn("What is Dolby Atmos music and how can I listen to it?").click();
    await expect(page.locator(".service-faq-link")).toHaveAttribute("href", "https://support.apple.com/en-sg/HT212182");
    await rowBtn("What is lossless audio and how can I listen to it?").click();
    await expect(page.locator(".service-faq-link")).toHaveAttribute("href", "https://support.apple.com/en-sg/HT212183");
    await expect(page.locator(".service-faq-panel")).toHaveCSS("color", "rgb(245, 245, 247)");
    // the working-with partners band + the measured intro (S21-1 M-3)
    await expect(page.locator(".service-partners-head")).toHaveText("Working with Apple Music.");
    await expect(page.locator(".service-partners-intro")).toContainText("Celebrate big moments with your fans");
    await expect(page.locator(".service-partners-intro")).toHaveCSS("color", "rgb(245, 245, 247)");
    await expect(page.locator(".service-partner")).toHaveCount(2);
    // the 13 footnotes + the two song credits (S21-1 M-2)
    await expect(page.locator(".service-footnote")).toHaveCount(15);
    await expect(page.locator(".service-footnote-credit")).toHaveCount(2);
  });
});

test.describe("service pages (the session-21 D25 page — iCloud+)", () => {
  test("iCloud+ renders the light localnav, the large-mark hero and the plan chips", async ({ page }) => {
    await page.goto("/#/icloud");
    await expect(page).toHaveTitle("iCloud+ - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "iCloud+" })).toBeVisible();
    // the light localnav: the wordmark self-route + the blue 12px pill
    const nav = page.locator("nav.service-localnav");
    await expect(nav.locator(".service-localnav-title")).toHaveText("iCloud+");
    await expect(nav.locator(".service-localnav-title")).toHaveAttribute("href", "#/icloud");
    await expect(nav.locator(".service-ln-pill-blue")).toHaveText("Get started");
    await expect(nav.locator(".service-ln-pill-blue")).toHaveCSS("background-color", "rgb(0, 113, 227)");
    // the light hero: the 28px/600 mark + the 72px/700 statement + the marked
    // subhead + the compact blue pill
    const statement = page.locator(".service-hero-statement");
    await expect(statement).toHaveText("All the storage you need. And then fun.");
    await expect(statement).toHaveCSS("font-size", "72px");
    await expect(statement).toHaveCSS("font-weight", "700");
    await expect(page.locator(".service-hero-mark")).toHaveCSS("font-size", "28px");
    const subhead = page.locator(".service-hero-subhead");
    await expect(subhead).toContainText("Subscribers get Apple TV and Apple Arcade included.*");
    await expect(subhead).toHaveCSS("font-size", "28px");
    const pill = page.locator(".service-pill-blue");
    await expect(pill).toHaveText("Get started");
    await expect(pill).toHaveCSS("background-color", "rgb(0, 113, 227)");
    await expect(pill).toHaveCSS("padding", "11px 21px");
    await expect(pill).toHaveCSS("font-weight", "400");
    // the plan-chips band: the head + the marked intro + the five chips
    await expect(page.locator(".service-plans-head")).toHaveText("Find your fit.");
    await expect(page.locator(".service-plans-head")).toHaveCSS("font-size", "56px");
    await expect(page.locator(".service-plans-intro")).toContainText("iCloud automatically keeps all your photos, files and more backed up");
    const chips = page.locator(".service-plans-chip");
    await expect(chips).toHaveCount(5);
    await expect(chips.first().locator(".service-plans-name")).toHaveText("50GB");
    await expect(chips.first().locator(".service-plans-price")).toHaveText("S$1.48/month per month");
    await expect(chips.nth(4).locator(".service-plans-name")).toHaveText("12TB");
    await expect(chips.first().locator(".service-plans-pill")).toHaveCSS("background-color", "rgb(0, 113, 227)");
  });

  test("iCloud+ carries the promo panel, the mosaic bands, the scroll row and the FAQ", async ({ page }) => {
    await page.goto("/#/icloud");
    // the New promo panel: the eyebrow + the bold-lead copy
    const panel = page.locator(".service-promo-panel");
    await expect(panel.locator(".service-promo-eyebrow")).toHaveText("New");
    await expect(panel.locator(".service-promo-copy")).toContainText("iCloud+ subscribers now get full access");
    await expect(panel).toHaveCSS("background-color", "rgb(245, 245, 247)");
    // the four mosaic bands + the closing pair
    const mosaics = page.locator("section.service-mosaic");
    await expect(mosaics).toHaveCount(5);
    await expect(mosaics.first().locator(".service-mosaic-head")).toHaveText("Everything that matters. Saved and sound.");
    await expect(mosaics.first().locator(".service-mosaic-head")).toHaveCSS("font-size", "80px");
    const tiles = mosaics.first().locator(".service-mosaic-tile");
    await expect(tiles).toHaveCount(5);
    await expect(tiles.first().locator(".service-mosaic-copy strong")).toHaveText("iCloud\u00a0Photos. ");
    await expect(tiles.nth(1).locator(".service-mosaic-copy")).toHaveCount(2);
    // the second band: six tiles, the emails/chat art absent
    const b2 = mosaics.nth(1).locator(".service-mosaic-tile");
    await expect(b2).toHaveCount(6);
    // the third band: the links + the generated-email art
    const b3 = mosaics.nth(2);
    await expect(b3.locator(".service-mosaic-link")).toHaveCount(2);
    await expect(b3.locator(".service-mosaic-email-line")).toHaveCount(3);
    // the fourth band: the chat bubbles
    const b4 = mosaics.nth(3);
    await expect(b4.locator(".service-mosaic-bubble")).toHaveCount(2);
    await expect(b4.locator(".service-mosaic-bubble").first()).toContainText("Hey, you still there?");
    // the closing pair on the art gradients
    const closing = mosaics.nth(4).locator(".service-mosaic-tile");
    await expect(closing).toHaveCount(2);
    await expect(closing.first().locator(".service-mosaic-tile-head")).toHaveText("Family Sharing");
    await expect(closing.first().locator(".service-mosaic-tile-link")).toHaveAttribute("href", "https://www.apple.com/sg/family-sharing/");
    // the six-column scroll row (the focusable scroller, the D14 rule)
    const scroll = page.locator(".service-plans-scroll");
    await expect(scroll).toHaveCount(1);
    await expect(scroll).toHaveAttribute("role", "region");
    await expect(scroll.locator(".service-plan-column")).toHaveCount(6);
    await expect(scroll.locator(".service-plan-name").first()).toHaveText("iCloud 5GB");
    await expect(scroll.locator(".service-plan-pill")).toHaveCount(5);
    await expect(scroll.locator(".service-plan-pill").first()).toHaveAttribute("href", "https://icq.icloud.com/?context=ZXh0ZXJuYWxBcHBfY29tLmFwcGxlLm1vYmlsZXNhZmFyaV9hcHBsZS5jb20=");
    // the 6-row FAQ + the seven footnotes
    await expect(page.locator(".service-faq-row")).toHaveCount(6);
    await expect(page.locator(".service-footnote")).toHaveCount(7);
    // the s22 M-2 head weight: the measured 56px/700 (the Music page's own
    // head stays 600 — the per-page knob)
    const plantableHead = page.locator(".service-plantable-head");
    await expect(plantableHead).toHaveClass(/service-plantable-head-700/);
    await expect(plantableHead).toHaveCSS("font-weight", "700");
    // the s22 M-5 steps: the Arcade row opens to its measured three-step list
    await page.locator(".service-faq-row", { hasText: "Apple Arcade" }).click();
    await expect(page.locator("ul.service-faq-steps li")).toHaveCount(3);
    await expect(page.locator("ul.service-faq-steps li").first()).toContainText("On your iPhone or iPad:");
  });
});

test.describe("the session-22 F-3 localnav sweep (TV/Books/Arcade/Podcasts)", () => {
  test("Apple TV carries the dark localnav with the white-gradient Stream-now pill", async ({ page }) => {
    await page.goto("/#/apple-tv");
    const nav = page.locator("nav.service-localnav");
    await expect(nav).toHaveCount(1);
    await expect(nav).toHaveClass(/service-localnav-dark/);
    const wordmark = nav.locator(".service-localnav-title");
    await expect(wordmark).toHaveText("Apple TV");
    await expect(wordmark).toHaveAttribute("href", "#/apple-tv");
    await expect(wordmark).toHaveCSS("color", "rgb(245, 245, 247)");
    const pill = nav.locator(".service-localnav-cta");
    await expect(pill).toHaveText("Stream now");
    await expect(pill).toHaveClass(/service-ln-pill-white/);
    await expect(pill).toHaveCSS("background-image", /linear-gradient/);
    await expect(pill).toHaveCSS("color", "rgb(29, 29, 31)");
  });

  test("Apple Books carries the light localnav with the orange Open-the-app pill", async ({ page }) => {
    await page.goto("/#/apple-books");
    const nav = page.locator("nav.service-localnav");
    await expect(nav).toHaveCount(1);
    await expect(nav).not.toHaveClass(/service-localnav-dark/);
    const wordmark = nav.locator(".service-localnav-title");
    await expect(wordmark).toHaveText("Apple Books");
    await expect(wordmark).toHaveAttribute("href", "#/apple-books");
    // the family CSS wordmark ink (#1d1d1f) — the reference measures pure
    // rgb(0,0,0) on its light bands (the INFO-class family deviation,
    // recorded in the session-22 ledger; #1d1d1f ships family-wide since S20-1)
    await expect(wordmark).toHaveCSS("color", "rgb(29, 29, 31)");
    const pill = nav.locator(".service-localnav-cta");
    await expect(pill).toHaveText("Open the app");
    await expect(pill).toHaveClass(/service-ln-pill-orange/);
    await expect(pill).toHaveCSS("background-color", "rgb(245, 99, 0)");
  });

  test("Apple Arcade carries the dark localnav with the red pill scrolling to the hero", async ({ page }) => {
    await page.goto("/#/apple-arcade");
    const nav = page.locator("nav.service-localnav");
    await expect(nav).toHaveCount(1);
    await expect(nav).toHaveClass(/service-localnav-dark/);
    const wordmark = nav.locator(".service-localnav-title");
    await expect(wordmark).toHaveText("Apple Arcade");
    await expect(wordmark).toHaveAttribute("href", "#/apple-arcade");
    const pill = nav.locator(".service-localnav-cta");
    await expect(pill).toHaveText("Get started");
    await expect(pill).toHaveClass(/service-ln-pill-red/);
    await expect(pill).toHaveCSS("background-color", "rgb(255, 77, 69)");
    // the measured in-page anchor adapted: scroll back to the hero without
    // routing (the hash stays on the page — no 404, the compare-link pattern)
    await page.evaluate(() => window.scrollTo(0, 2200));
    await pill.click();
    await page.waitForTimeout(900);
    expect(page.url()).toContain("#/apple-arcade");
    const heroBox = await page.locator("#service-hero").boundingBox();
    expect(heroBox && heroBox.y + heroBox.height > 0 && heroBox.y < 900, "hero back in view").toBeTruthy();
    await expect(page.locator("#service-hero")).toBeInViewport();
  });

  test("Apple Podcasts carries the dark localnav with the purple-on-white pill", async ({ page }) => {
    await page.goto("/#/apple-podcasts");
    const nav = page.locator("nav.service-localnav");
    await expect(nav).toHaveCount(1);
    await expect(nav).toHaveClass(/service-localnav-dark/);
    const wordmark = nav.locator(".service-localnav-title");
    await expect(wordmark).toHaveText("Apple Podcasts");
    await expect(wordmark).toHaveAttribute("href", "#/apple-podcasts");
    const pill = nav.locator(".service-localnav-cta");
    await expect(pill).toHaveText("Open the app");
    await expect(pill).toHaveClass(/service-ln-pill-purple/);
    await expect(pill).toHaveCSS("background-color", "rgb(251, 251, 253)");
    await expect(pill).toHaveCSS("color", "rgb(169, 69, 227)");
  });
});
