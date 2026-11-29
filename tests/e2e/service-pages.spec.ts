import { expect, test } from "@playwright/test";

// The per-service pages (session-17 D21): the reference's /sg/apple-tv/ and
// /sg/apple-books/ destinations behind the services chapternav's chips —
// the measured model pin: the promo strip + typographic hero, the statement
// band, the featured family + both marquee rails (the reference's own
// duplicated tracks), the play/pause state machine, the 16/6-device grids,
// the 11/3-row FAQ accordions, the cross-sell pair + closing band and the
// footnote markers. The 390px no-overflow is pinned by the standing loop in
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
      "#/info/icloud",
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
    await expect(page.locator(".service-closing-pill")).toHaveAttribute("href", "#/info/icloud");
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
