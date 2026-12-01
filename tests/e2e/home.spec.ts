import { expect, test } from "@playwright/test";

// Desktop contract (1440×900): reference-token parity, tile structure, flyouts,
// the TV+ gallery state machine, the holiday play/pause, and the (RED)
// Collection + merged iPhone hero-tile pins (the F-15 re-model; the s36
// audit's L-1: the duo-reveal pin went with the tile it named).
// Console errors/warnings fail the run — the app must boot clean.

test.describe("home (desktop)", () => {
  test("title, tiles and nav anatomy", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Apple (Singapore)");
    // aria-controls exists only while a panel is mounted; the hamburger itself
    // is addressed by its accessible name and must be hidden on desktop.
    await expect(page.locator("button[aria-label='Menu']")).toBeHidden();
    await expect(page.locator(".section-hero .tile")).toHaveCount(3);
    await expect(page.locator(".section-promo .tile")).toHaveCount(6);
    await expect(page.locator("nav.globalnav-bar li")).toHaveCount(11);
  });

  test("flyout opens on hover with the reference's three-section structure", async ({ page }) => {
    await page.goto("/");
    await page.locator("a.globalnav-link", { hasText: "iPhone" }).hover();
    const flyout = page.locator("#flyout-iphone");
    await expect(flyout).toBeVisible();
    for (const heading of ["Explore iPhone", "Shop iPhone", "More from iPhone"]) {
      await expect(flyout.locator("p", { hasText: heading })).toBeVisible();
    }
    await expect(flyout.locator("a", { hasText: "iPhone 18 Pro" })).toBeVisible();
    await expect(flyout.locator("a", { hasText: "Explore All iPhone" })).toBeVisible();
    await expect(flyout.locator("a", { hasText: "Personal Setup" })).toBeVisible();
    // session-3 live capture: Wallet, Pay joined iPhone's More-from section
    await expect(flyout.locator("a", { hasText: "Wallet, Pay" })).toBeVisible();
    // session-4 live capture: the reference's Explore row lists the full
    // product family — iPhone Air / 17 / 17e / 16 included
    await expect(flyout.locator("a", { hasText: "iPhone Air" })).toBeVisible();
    await expect(flyout.locator("a", { hasText: "iPhone 16" })).toBeVisible();
    await page.mouse.move(700, 850); // beyond the reference-height flyout panel
    await expect(page.locator("#flyout-iphone")).toHaveCount(0);
  });

  test("Entertainment and Home flyouts match the reference's measured structures", async ({ page }) => {
    await page.goto("/");
    // Entertainment: Explore Entertainment + Support (session-3 — the reference
    // grew this flyout after the session-2 capture)
    await page.locator("a.globalnav-link", { hasText: "Entertainment" }).hover();
    const ent = page.locator("#flyout-entertainment");
    await expect(ent).toBeVisible();
    for (const heading of ["Explore Entertainment", "Support"]) {
      await expect(ent.locator("p", { hasText: heading })).toBeVisible();
    }
    // F-17a: the flyout's service labels carry the reference's NBSP no-wrap
    // joins. REACHABILITY pins: Playwright's `hasText` normalizes NBSP→space
    // on BOTH the element text and the expected string (the s38 audit's
    // L-2, verified empirically), so these pass under either byte form —
    // they pin that the labels render at all; the byte guarantee lives in
    // the unit `toEqual` pins (site-content.test.ts) and the byte-exact
    // `allTextContents`/`JSON.stringify` probes (smoke.mjs).
    await expect(ent.locator("a", { hasText: "Apple\u00A0Music" }).first()).toBeVisible();
    await expect(ent.locator("a", { hasText: "Apple\u00A0TV Support" })).toBeVisible();
    await page.mouse.move(700, 850);
    await expect(page.locator("#flyout-entertainment")).toHaveCount(0);
    // Home: the reference restructured this flyout again (session-4 capture) —
    // the full Explore Home / Shop Home / More from Home category model
    await page.locator("a.globalnav-link", { hasText: "Home" }).hover();
    const home = page.locator("#flyout-home");
    await expect(home).toBeVisible();
    for (const heading of ["Explore Home", "Shop Home", "More from Home"]) {
      await expect(home.locator("p", { hasText: heading })).toBeVisible();
    }
    await expect(home.locator("a", { hasText: "Apple HomeView" })).toBeVisible();
    await expect(home.locator("a", { hasText: "HomePod mini 2" })).toBeVisible();
    await expect(home.locator("a", { hasText: "Shop Home Accessories" })).toBeVisible();
    await expect(home.locator("a", { hasText: "AirPlay" })).toBeVisible();
    await page.mouse.move(700, 850);
    await expect(page.locator("#flyout-home")).toHaveCount(0);
  });

  test("computed tokens match the reference measurements", async ({ page }) => {
    await page.goto("/");
    const css = await page.evaluate(() => {
      const g = (s: string, pr: string) => {
        const el = document.querySelector(s) as Element;
        return getComputedStyle(el)[pr as keyof CSSStyleDeclaration];
      };
      return {
        h: g(".section-hero h2", "fontSize"),
        hw: g(".section-hero h2", "fontWeight"),
        sub: g(".section-hero .tile-subhead", "fontSize"),
        btnR: g(".tile .button", "borderTopLeftRadius"),
        btnBg: g(".tile .button", "backgroundColor"),
        tileH: g(".section-hero .tile", "minHeight"),
        promoH: g(".section-promo .tile", "minHeight"),
        navH: g(".globalnav", "height"),
        promoH3: g(".section-promo h3", "fontSize"),
        footerBg: g(".footer", "backgroundColor"),
      };
    });
    expect(css).toEqual({
      h: "56px", hw: "600", sub: "28px", btnR: "980px", btnBg: "rgb(0, 113, 227)",
      tileH: "692px", promoH: "580px", navH: "44px", promoH3: "40px", footerBg: "rgb(245, 245, 247)",
    });
  });

  test("TV+ gallery autoplays, pauses and takes arrow keys", async ({ page }) => {
    await page.goto("/");
    await page.locator(".gallery").scrollIntoViewIfNeeded();
    const first = await page.locator(".dotnav-dot[aria-selected=true]").getAttribute("id");
    // state-based polling instead of a fixed sleep: the dwell is 4.16 s
    await expect(async () => {
      expect(await page.locator(".dotnav-dot[aria-selected=true]").getAttribute("id")).not.toBe(first);
    }).toPass({ timeout: 12_000 });
    await page.getByRole("button", { name: "Pause Apple TV+ gallery" }).click();
    const s1 = await page.locator(".dotnav-dot[aria-selected=true]").getAttribute("id");
    await page.waitForTimeout(4600);
    expect(await page.locator(".dotnav-dot[aria-selected=true]").getAttribute("id")).toBe(s1);
    await page.locator(".dotnav-dot[aria-selected=true]").focus();
    await page.keyboard.press("ArrowRight");
    expect(await page.locator(".dotnav-dot[aria-selected=true]").getAttribute("id")).not.toBe(s1);
  });

  test("holiday tile play/pause toggles animation state", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 0));
    const playButton = page.getByRole("button", { name: "Pause Holiday 2026 animation" });
    // The flipping label is the state channel (the gallery's play/pause pattern);
    // a toggle-button pressed state would read as a contradictory second channel.
    await expect(playButton).not.toHaveAttribute("aria-pressed");
    await playButton.click();
    await expect(page.locator("[data-tile-id=holiday-2026]")).toHaveAttribute("data-playing", "false");
  });

  test("(RED) Collection and merged iPhone hero tiles render with the measured CTAs (F-15)", async ({ page }) => {
    // F-15 (s35, live capture 2026-11-30): the reference's hero row is the
    // (RED) seasonal state — the (RED) Collection tile (tile 2) and the MERGED
    // iPhone tile (tile 3; the iPhone Duo and iPhone 18 Pro tiles became
    // one). The old duo-subhead reveal went with the iPhone Duo tile.
    // F-16a/b (s36, live capture 2026-12-01): the reference's own NBSP
    // typography in all three hero subheads ("holiday\u00A0season",
    // "up\u00A0ever" — the clone had shipped regular spaces there).
    await page.goto("/");
    const holiday = page.locator("[data-tile-id=holiday-2026]");
    const holidaySubhead = await holiday.locator(".tile-subhead").textContent();
    expect(holidaySubhead).toBe("Find their perfect match this holiday\u00A0season.");
    const red = page.locator("[data-tile-id=red-collection]");
    await expect(red).toBeVisible();
    // the subhead carries the reference's own NBSP typography plus the
    // literal footnote marker — pinned via raw textContent (toHaveText's
    // whitespace normalization would collapse the NBSP before the match)
    const redSubhead = await red.locator(".tile-subhead").textContent();
    expect(redSubhead).toBe("Join us in the fight to end\u00A0AIDS.1");
    await expect(red.getByRole("link", { name: "Learn more, (RED) Collection" })).toHaveAttribute(
      "href",
      "#/info/join-us-in-the-fight-to-end-aids",
    );
    await expect(red.getByRole("link", { name: "Shop, (RED) Collection" })).toHaveAttribute("href", "#/store");
    const iphone = page.locator("[data-tile-id=iphone]");
    await expect(iphone).toBeVisible();
    const iphoneSubhead = await iphone.locator(".tile-subhead").textContent();
    expect(iphoneSubhead).toBe("Meet the most powerful iPhone line\u2060-\u2060up\u00A0ever.");
    await expect(iphone.getByRole("link", { name: "Learn more, iPhone" })).toHaveAttribute("href", "#/iphone");
    await expect(iphone.getByRole("link", { name: "Shop iPhone" })).toHaveAttribute("href", "#/store/iphone");
    // the two removed tiles are gone (the merged tile replaced them)
    await expect(page.locator("[data-tile-id=iphone-duo]")).toHaveCount(0);
    await expect(page.locator("[data-tile-id=iphone-18-pro]")).toHaveCount(0);
  });

  test("the (RED) Apple Pay donation ribbon renders with the measured sentence and Shop CTA (F-16c)", async ({ page }) => {
    // F-16c (s36, live capture 2026-12-01): the reference's ribbon is the
    // (RED) Apple Pay donation ribbon — the measured sentence with the
    // reference's own NBSPs/U+2019s, the "*" footnote marker (HOME_FOOTNOTES[0]'s
    // anchor lives on the ribbon) and the Shop CTA routing to the store index
    // (the reference's /sg/shop/goto/store). Pinned via raw textContent for
    // the NBSPs.
    await page.goto("/");
    const ribbon = page.locator(".ribbon");
    const sentence = await ribbon.locator(".ribbon-inner").textContent();
    expect(sentence).toContain(
      "For every purchase made with Apple\u00A0Pay at\u00A0Apple, we\u2019re making a donation to the Global Fund\u2019s fight to end\u00A0AIDS. Until\u00A04\u00A0December.*",
    );
    await expect(ribbon.getByRole("link", { name: "Shop, Red" })).toHaveAttribute("href", "#/store");
    // the "*" footnote marker scrolls to the home footnotes (the reference's
    // in-page #footnote-asterisk-1 anchor, mirrored without a hash-href) —
    // toBeVisible, not toBeAttached: the marker must actually scroll HERE
    // (the s36 audit's I-1 — toBeAttached would pass under display:none)
    await expect(ribbon.getByRole("button", { name: "Footnote * symbol" })).toBeVisible();
    await expect(page.locator("#home-footnotes")).toBeVisible();
  });

  test("zero console errors or warnings on load", async ({ page }) => {
    const bad: string[] = [];
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) bad.push(m.text()); });
    page.on("pageerror", (e) => bad.push(`pageerror ${e.message}`));
    await page.goto("/");
    await page.waitForTimeout(800);
    expect(bad, bad.join(" | ")).toEqual([]);
  });

  // S16-1 (the session-16 H-1 regression pin): every #/info/ href rendered
  // anywhere on the footer-bearing surfaces must land on a real info page —
  // never the 404. The session-15 footer re-routing left two component-local
  // info hrefs pointing at slugs that had left INFO_TITLES ("a retailer", the
  // Support topics), and every gate stayed green because nothing followed
  // them. This pin walks the whole rendered DOM and follows every unique
  // info href, so the class cannot ship again.
  // S17-2 (session-17 L-1): the walk now covers the whole class it claims —
  // all six marketing routes (their chapternavs/directories carry
  // component-local info links), the services entertainment page and the
  // accessories store page — not just three surfaces.
  test("every rendered #/info/ link resolves (no dead info hrefs)", async ({ page }) => {
    const found = new Set<string>();
    for (const hash of ["#/", "#/support", "#/mac", "#/ipad", "#/iphone", "#/watch", "#/vision", "#/home", "#/entertainment", "#/store/accessories"]) {
      await page.goto("/" + hash);
      await page.waitForTimeout(200);
      for (const href of await page.locator("a[href^='#/info/']").evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
        if (href) found.add(href);
      }
    }
    expect(found.size).toBeGreaterThan(20); // the footer directory carries dozens
    for (const href of found) {
      await page.goto("/" + href);
      await expect(page.getByRole("heading", { level: 1 }), href).not.toHaveText("We couldn’t find that page.");
    }
  });
});
