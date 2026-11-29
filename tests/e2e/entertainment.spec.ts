import { expect, test } from "@playwright/test";

// The /sg/services/ Entertainment family (session-16 D20): the measured
// model pin — the statement hero, the Apple One banner, the five service
// sections with their marquee rails (the reference's own duplicated tracks),
// the play/pause state machine, the footnote markers, the chapternav and the
// Apple One section. The 390px no-overflow is pinned by the standing loop in
// mobile-navigation.spec.ts; the axe-core scan by a11y.spec.ts.

test.describe("entertainment (the /sg/services/ family)", () => {
  test("renders the measured hero, banner and chapternav", async ({ page }) => {
    await page.goto("/#/entertainment");
    await expect(page).toHaveTitle("Entertainment - Services - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Meet the A-list of entertainment." })).toBeVisible();
    // the 7-chip chapternav in the measured order
    const chips = page.locator(".entertainment-chapternav a");
    await expect(chips).toHaveCount(7);
    await expect(chips.first()).toHaveText("iCloud+");
    await expect(chips.nth(6)).toHaveText("Apple Books");
    // session-17 D21 + session-18 D22: the Apple TV, Apple Books, Apple Arcade
    // and Apple Podcasts chips route to the per-service pages now; the three
    // other services stay on info pages
    await expect(chips.nth(1)).toHaveAttribute("href", "#/apple-tv");
    await expect(chips.nth(3)).toHaveAttribute("href", "#/apple-arcade");
    await expect(chips.nth(4)).toHaveAttribute("href", "#/apple-fitness");
    await expect(chips.nth(2)).toHaveAttribute("href", "#/apple-music");
    await expect(chips.nth(5)).toHaveAttribute("href", "#/apple-podcasts");
    await expect(chips.nth(6)).toHaveAttribute("href", "#/apple-books");
    await expect(chips.first()).toHaveAttribute("href", "#/info/icloud");
    // the dark banner strip with its footnote marker and the Learn-more CTA
    const banner = page.locator(".entertainment-banner-copy");
    await expect(banner).toContainText("Get Apple TV and Apple Arcade with an iCloud+ subscription.");
    await expect(banner.locator("a", { hasText: "Learn more" })).toHaveAttribute("href", "#/info/icloud");
  });

  test("renders the five service sections with measured h2/h3 and CTAs", async ({ page }) => {
    await page.goto("/#/entertainment");
    const sections = page.locator(".entertainment-service");
    await expect(sections).toHaveCount(5);
    const names = await sections.locator("h2").allTextContents();
    // the TV name carries the reference's own NBSP (measured: Apple&nbsp;TV)
    expect(names).toEqual(["Apple\u00a0TV", "Apple Music", "Apple Arcade", "Apple Fitness+", "Apple Podcasts"]);
    const first = sections.nth(0);
    await expect(first.getByRole("heading", { level: 3 })).toHaveText("Stream award-winning Apple Originals on every screen.");
    await expect(first.locator(".entertainment-service-ctas a", { hasText: "Get started" })).toHaveAttribute(
      "href",
      "https://tv.apple.com/sg",
    );
    // session-17 D21: the reference's Apple TV Learn-more destination is the
    // per-service page — re-routed off the (now de-listed) info slug
    await expect(first.locator(".entertainment-service-ctas a", { hasText: "Learn more" })).toHaveAttribute(
      "href",
      "#/apple-tv",
    );
    // the music h3 carries its superscript footnote marker as a separate sup
    const musicHead = sections.nth(1).getByRole("heading", { level: 3 });
    await expect(musicHead).toContainText("All music. Highest audio quality.");
    await expect(musicHead).toContainText("Zero ads.");
    await expect(sections.nth(1).locator(".entertainment-service-subhead sup")).toHaveText("1");
    // the try-it-free CTAs carry their own markers
    const fitnessCta = sections.nth(3).locator(".entertainment-service-ctas a", { hasText: "Try it free" });
    await expect(fitnessCta.locator("sup")).toHaveText("3");
    // session-18 D22: the Arcade + Podcasts sections' Learn-more CTAs now
    // route to the per-service pages (their info slugs are de-listed);
    // session-19 D23: Fitness+ joins them
    await expect(sections.nth(2).locator(".entertainment-service-ctas a", { hasText: "Learn more" })).toHaveAttribute(
      "href",
      "#/apple-arcade",
    );
    await expect(sections.nth(3).locator(".entertainment-service-ctas a", { hasText: "Learn more" })).toHaveAttribute(
      "href",
      "#/apple-fitness",
    );
    await expect(sections.nth(4).locator(".entertainment-service-ctas a", { hasText: "Learn more" })).toHaveAttribute(
      "href",
      "#/apple-podcasts",
    );
  });

  test("renders the five marquee rails with the measured card counts and first-card anatomy", async ({ page }) => {
    await page.goto("/#/entertainment");
    const services = page.locator(".entertainment-service");
    // the reference's own seamless loop duplicates every track once (2× cards)
    for (const [i, count] of [20, 7, 30, 27, 26].entries()) {
      await expect(services.nth(i).locator(".entertainment-card")).toHaveCount(count * 2);
    }
    // the TV rail's first card: art + the hover CTA + title + genre
    const firstCard = services.nth(0).locator(".entertainment-card").first();
    await expect(firstCard.locator(".entertainment-card-title")).toHaveText("Where’s Wanda?");
    await expect(firstCard.locator(".entertainment-card-sub")).toHaveText("Drama");
    await expect(firstCard.locator(".entertainment-card-cta")).toHaveText("Stream now");
    await expect(firstCard.locator("a")).toHaveAttribute("href", /^https:\/\/tv\.apple\.com\/sg\/show\/wheres-wanda/);
    // the music rail's first playlist card
    const musicCard = services.nth(1).locator(".entertainment-card").first();
    await expect(musicCard.locator(".entertainment-card-title")).toHaveText("Best Songs of 2026");
    await expect(musicCard.locator(".entertainment-card-cta")).toHaveText("Listen now");
  });

  test("the marquee play/pause state machine (the aria label + the animation state)", async ({ page }) => {
    await page.goto("/#/entertainment");
    const tv = page.locator(".entertainment-service").nth(0);
    const marquee = tv.locator(".entertainment-marquee");
    const toggle = tv.locator(".entertainment-marquee-toggle");
    // autoplaying (headless Chromium has no reduced-motion preference);
    // the TV name carries the reference's own NBSP
    await expect(toggle).toHaveAttribute("aria-label", "Pause Apple\u00a0TV video and gallery");
    await expect(marquee).toHaveAttribute("data-paused", "false");
    await expect(tv.locator(".entertainment-marquee-track")).toHaveCSS(
      "animation-play-state",
      "running",
    );
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-label", "Play Apple\u00a0TV gallery");
    await expect(marquee).toHaveAttribute("data-paused", "true");
    await expect(tv.locator(".entertainment-marquee-track")).toHaveCSS("animation-play-state", "paused");
  });

  test("renders the Apple One section and the four measured footnotes", async ({ page }) => {
    await page.goto("/#/entertainment");
    const one = page.locator(".entertainment-one");
    // the footnote marker renders as a <sup> inside the h2 — the text content
    // includes it
    await expect(one.getByRole("heading", { level: 2 })).toHaveText(
      /All the storage you need\. Now with Apple TV and Apple Arcade included\.\*/,
    );
    await expect(one.locator("a", { hasText: "Learn more" })).toHaveAttribute("href", "#/info/icloud");
    const footnotes = page.locator(".entertainment-footnote");
    await expect(footnotes).toHaveCount(4);
    await expect(footnotes.first()).toContainText("* Subscription required.");
    await expect(footnotes.nth(2)).toContainText("S$11.98/month after free trial");
  });

  test("zero console errors or warnings on load", async ({ page }) => {
    const bad: string[] = [];
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) bad.push(m.text()); });
    page.on("pageerror", (e) => bad.push(`pageerror ${e.message}`));
    await page.goto("/#/entertainment");
    await page.waitForTimeout(800);
    expect(bad, bad.join(" | ")).toEqual([]);
  });
});
