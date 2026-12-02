import { expect, test } from "@playwright/test";

// Session-13 e2e pins — the six nav-main marketing pages (D17: the
// reference's /sg/{x}/ family rendered at #/{x}). The pins cover the Mac
// page's measured model (chapternav, tabbed line-up, value props, closing
// directory), the D10 price derivation on the Home page's line-up (the
// reference quotes S$399 for Apple TV 4K; this clone's catalog says From
// S$229) and the hero-led Vision page. Session 14 (S14-11) added the
// text-fidelity fallout pins (the "best place" heading), the real directory
// pin, the unique-heading-id pin (S14-1), the vision hero's D12 deep-link and
// the MarketingAccordion interaction pin.

test("the Mac marketing page renders its measured model", async ({ page }) => {
  await page.goto("/#/mac");
  await expect(page).toHaveTitle("Mac - Apple (Singapore)");
  await expect(page.getByRole("heading", { level: 1, name: "Mac" })).toBeVisible();

  // chapternav: the measured 11 chips — F-23: the reference's own aria form
  // ("Mac Family of products", capital F — measured live 2026-12-01)
  const chapternav = page.getByRole("navigation", { name: "Mac Family of products" });
  await expect(chapternav.getByRole("link", { name: "MacBook Neo" })).toBeVisible();
  await expect(chapternav.getByRole("link", { name: "Shop Mac" })).toHaveAttribute("href", "#/store/mac");
  await expect(chapternav.getByRole("link", { name: "Accessories" })).toHaveAttribute("href", "#/store/mac/accessories");
  await expect(chapternav.getByRole("list").getByRole("link")).toHaveCount(11);

  // the line-up: the measured 4 filter tabs, 9 tiles in "All products"
  const tabs = page.getByRole("tablist", { name: "Product filter" }).getByRole("tab");
  await expect(tabs).toHaveText(["All products", "Laptops", "Desktops", "Displays"]);
  await expect(page.getByRole("tabpanel").getByRole("listitem")).toHaveCount(9);

  // the D10 derivation: the MacBook Pro (M6) tile quotes this clone's catalog
  const m6Tile = page.locator("li", { has: page.getByRole("heading", { name: "MacBook Pro 14″ a⁠n⁠d⁠ 1⁠6⁠″" }) });
  await expect(m6Tile).toContainText("From S$2,299");
  await expect(m6Tile.getByRole("link", { name: "Buy" })).toHaveAttribute("href", "#/product/macbook-pro-m6?buy");

  // the value props section (7 rows) and the closing directory — the heading
  // is the corrected running text (S14-4: the reference's own <br>-join
  // "bestplace" was a capture artifact, not the reference's typography)
  await expect(page.getByRole("heading", { name: "Why Apple is the best place to shop Mac." })).toBeVisible();
  // the closing directory: the measured link count and the S14-7 routing —
  // "Mac Accessories" routes to the per-category grid like the flyout does
  const directory = page.locator("section.marketing-directory");
  await expect(directory.getByRole("link", { name: "Mac Accessories" })).toHaveAttribute("href", "#/store/mac/accessories");
  await expect(directory.getByRole("listitem")).toHaveCount(26);

  // the superset band routes to the store
  await expect(page.getByRole("link", { name: "Shop Mac" }).last()).toHaveAttribute("href", "#/store/mac");
});

test("the line-up tabs switch (the WAI-ARIA tabs pattern)", async ({ page }) => {
  await page.goto("/#/mac");
  const laptopsTab = page.getByRole("tab", { name: "Laptops" });
  await laptopsTab.click();
  await expect(page.getByRole("tabpanel").getByRole("listitem")).toHaveCount(4);
  // keyboard: ArrowRight from Laptops lands on Desktops
  await laptopsTab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Desktops" })).toBeFocused();
  await expect(page.getByRole("tabpanel").getByRole("listitem")).toHaveCount(3);
});

test("the Home page's line-up derives catalog prices (D10) and deep-links the configurator (D12)", async ({ page }) => {
  await page.goto("/#/home");
  await expect(page).toHaveTitle("Home - Apple (Singapore)");

  // the reference quotes S$399 for the Apple TV 4K line-up card; this clone's
  // catalog says From S$229 — the derived price must win (D10).
  const tvTile = page.locator("li", { has: page.getByRole("heading", { name: "Apple\u00A0TV\u00A04K" }) });
  await expect(tvTile).toContainText("From S$229");
  await expect(tvTile).not.toContainText("S$399");
  await expect(tvTile.getByRole("link", { name: "Buy" })).toHaveAttribute("href", "#/product/apple-tv-4k?buy");

  // the HomeView tile derives too (the catalog's S$449, not the measured S$399)
  const hvTile = page.locator("li", { has: page.getByRole("heading", { name: "Apple\u00A0HomeView" }) });
  await expect(hvTile).toContainText("From S$449");
});

test("the Home page carries the reference's measured chapternav (F-22, live census 2026-12-01)", async ({ page }) => {
  await page.goto("/#/home");
  // the reference's /sg/home/ NOW ships nav[aria-label="Home family"] with 7
  // chips — the D17-era "home carries none" record was stale. NBSP joins on
  // the product-name chips; "Home app" ships a REGULAR space (the reference's
  // own inverse); the first three chips carry the New badges.
  const chapternav = page.getByRole("navigation", { name: "Home family" });
  await expect(chapternav.getByRole("list").getByRole("link")).toHaveCount(7);
  await expect(chapternav.getByRole("link", { name: "Apple\u00A0HomeView" })).toHaveAttribute("href", "#/product/apple-homeview");
  await expect(chapternav.getByRole("link", { name: "Apple\u00A0TV\u00A04K" })).toHaveAttribute("href", "#/product/apple-tv-4k");
  await expect(chapternav.getByRole("link", { name: "HomePod\u00A0mini\u00A02" })).toHaveAttribute("href", "#/product/homepod-mini-2");
  await expect(chapternav.getByRole("link", { name: "HomePod", exact: true })).toHaveAttribute("href", "#/product/homepod");
  await expect(chapternav.getByRole("link", { name: "Accessories" })).toHaveAttribute("href", "#/store/home/accessories");
  await expect(chapternav.getByRole("link", { name: "Shop\u00A0Home" })).toHaveAttribute("href", "#/store/home");
  await expect(chapternav.getByRole("link", { name: "Home app" })).toHaveAttribute("href", "#/info/home-app");
  // the three New badges (the reference's own chips 1-3)
  await expect(chapternav.locator(".chapternav-badge-overview")).toHaveCount(3);
});

test("the Vision page renders its hero-led statement family", async ({ page }) => {
  await page.goto("/#/vision");
  await expect(page).toHaveTitle("Apple Vision Pro - Apple (Singapore)");
  // F-22: the reference ships NO chapternav on /sg/vision/ (re-verified live:
  // no family nav) — the renderer must not ship an empty nav either
  await expect(page.locator("nav.marketing-chapternav")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1, name: "Apple\u00A0Vision\u00A0Pro" })).toBeVisible();
  // the hero statement + its CTAs
  await expect(page.getByRole("heading", { name: "New powerful M5\u00A0chip and comfortable\u00A0Dual\u00A0Knit\u00A0Band." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Buy" }).first()).toBeVisible();
  // S14-11 (the audit's F6): the hero's Buy deep-links the configurator (D12)
  await expect(page.getByRole("link", { name: "Buy" }).first()).toHaveAttribute("href", "#/product/apple-vision-pro?buy");
});

test("the Vision page carries the rebuilt measured structure (S14-8)", async ({ page }) => {
  await page.goto("/#/vision");
  // the foundation statements (the reference's section-foundation)
  await expect(page.getByText("The era of spatial computing is here.")).toBeVisible();
  // the five experiences subsections (the reference's section-experiences)
  for (const h2 of ["Entertainment", "Productivity", "Photos and Videos", "Connection", "Apps"]) {
    await expect(
      page.locator("section.marketing-statement").filter({ hasText: h2 }).getByRole("heading", { name: h2, exact: true }),
    ).toBeVisible();
  }
  // the two routers (the F5 fix: exactly one accessories + one developer)
  await expect(page.getByRole("heading", { name: "Explore Apple\u00A0Vision\u00A0Pro accessories." })).toHaveCount(1);
  await expect(
    page.getByRole("heading", { name: "An exciting new platform. A world of new opportunities for\u00A0developers." }),
  ).toHaveCount(1);
  // the experiences' corrected running text (S14-4's class)
  await expect(page.getByText("The ultimate theatre. Wherever you are.")).toBeVisible();
});

test("same-kind sections carry unique heading ids (S14-1)", async ({ page }) => {
  for (const route of ["/#/mac", "/#/iphone", "/#/vision", "/#/home"]) {
    await page.goto(route);
    const ids = await page.evaluate(() => [...document.querySelectorAll("[id^='marketing-']")].map((e) => e.id));
    expect(new Set(ids).size, `${route}: duplicate marketing-* ids`).toBe(ids.length);
  }
});

test("the MarketingAccordion interaction (expand reveals the panel)", async ({ page }) => {
  await page.goto("/#/iphone");
  // the first item ("iPhone and Mac") is open by default (useState(0)) — pin
  // the second item's collapsed -> expanded -> collapsed cycle
  const watch = page.getByRole("button", { name: "iPhone and Apple\u00A0Watch" });
  await expect(watch).toHaveAttribute("aria-expanded", "false");
  await watch.click();
  await expect(watch).toHaveAttribute("aria-expanded", "true");
  // the expanded panel reveals the measured continuity copy (the S14-5 full
  // text — 260+ chars, no mid-word cut)
  await expect(page.getByText("just tap your iPhone to continue the conversation there.")).toBeVisible();
  await watch.click();
  await expect(watch).toHaveAttribute("aria-expanded", "false");
});

test("the routing fixes land on their modeled surfaces (S14-7)", async ({ page }) => {
  await page.goto("/#/watch");
  // "Shop Apple Watch" routes to the store (the reference: goto/buy_watch)
  await expect(page.getByRole("link", { name: "Shop Apple Watch" }).first()).toHaveAttribute("href", "#/store/watch");
  // S38-1 M1: the closing superset band's headline carries
  // STORE_CATEGORY_LABELS.watch's reference bytes (F-17a NBSP) — the fifth
  // consumer of that label. This is a BYTE-EXACT pin: `textContent()` +
  // `toBe`/`toEqual` compares raw codepoints, so a regression to a regular
  // space fails it (`toBeVisible`/`getByRole` names normalize NBSP→space on
  // both sides and pass under either byte form — the s38 audit's L-2).
  expect(await page.locator(".marketing-shop-band-headline").textContent()).toBe("Shop Apple\u00A0Watch.");
  await page.goto("/#/iphone");
  // the AirTag card's Buy deep-links the configurator (AirTag IS a catalog
  // product — the D12 rule)
  const airTag = page.locator("li", { has: page.getByRole("heading", { name: "AirTag" }) });
  await expect(airTag.getByRole("link", { name: "Buy" })).toHaveAttribute("href", "#/product/airtag-4-pack?buy");
});

test("the F-21 closing directories render the measured grouped shapes", async ({ page }) => {
  // F-21 (s41, live census 2026-12-01): the reference's closing directory is
  // a grouped, large-type strip — a VISIBLE h2 + three h3-headed group
  // columns of big links. The NBSP forms are BYTE-EXACT pins
  // (`textContent()` + `toBe` — getByRole names normalize NBSP→space, the
  // s38 audit's L-2 lesson).
  await page.goto("/#/mac");
  const macDirectory = page.locator("section.marketing-directory");
  await expect(macDirectory.getByRole("heading", { level: 2, name: "Mac" })).toBeVisible();
  await expect(macDirectory.getByRole("heading", { level: 3 })).toHaveCount(3);
  expect(await macDirectory.locator(".marketing-directory-group-heading").nth(0).textContent()).toBe("Explore Mac");
  expect(await macDirectory.locator(".marketing-directory-group-heading").nth(1).textContent()).toBe("Shop Mac");
  expect(await macDirectory.locator(".marketing-directory-group-heading").nth(2).textContent()).toBe("More from Mac");
  // the re-byted family rows ship the reference's own NBSP join forms
  expect(await macDirectory.getByRole("link", { name: "MacBook Air" }).textContent()).toBe("MacBook\u00A0Air");

  await page.goto("/#/watch");
  // the reference's own h2 carries the NBSP join while its family links
  // (Series 12 / Ultra 4 / SE 3) stay regular — the inverse of the rail forms
  const watchDirectory = page.locator("section.marketing-directory");
  expect(await watchDirectory.locator(".marketing-directory-header").textContent()).toBe("Apple\u00A0Watch");
  expect(await watchDirectory.locator(".marketing-directory-group-heading").nth(0).textContent()).toBe("Explore Watch");
  // the reference's own 21st row — the F-21 census added it (routes to the
  // service page the watch chapternav already routes)
  await expect(watchDirectory.getByRole("link", { name: "Apple Fitness+" })).toHaveAttribute("href", "#/apple-fitness");

  await page.goto("/#/iphone");
  // the reference's inverse: every iphone link stays REGULAR while the group
  // HEADING carries the NBSP join
  const iphoneDirectory = page.locator("section.marketing-directory");
  expect(await iphoneDirectory.locator(".marketing-directory-group-heading").nth(0).textContent()).toBe("Explore\u00A0iPhone");
});

test("the nav main links route to the marketing pages", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Global" }).getByRole("link", { name: "Mac", exact: true })).toHaveAttribute("href", "#/mac");
  await expect(page.getByRole("navigation", { name: "Global" }).getByRole("link", { name: "Home", exact: true })).toHaveAttribute("href", "#/home");
  // airpods keeps its session-11 marketing destination
  await expect(page.getByRole("navigation", { name: "Global" }).getByRole("link", { name: "AirPods" })).toHaveAttribute("href", "#/store/airpods");
  // the store stays one click away via the flyout's "Shop Mac"
  await page.getByRole("navigation", { name: "Global" }).getByRole("link", { name: "Mac", exact: true }).hover();
  await expect(page.getByRole("link", { name: "Shop Mac", exact: true }).first()).toHaveAttribute("href", "#/store/mac");
});

test("the marketing pages ship the reference's measured top structure (F-23, live census 2026-12-01)", async ({ page }) => {
  // The reference's order on every chapternav-bearing page at every
  // breakpoint: h1 FIRST, the chapternav BELOW it (the clone's former
  // chapternav-above-h1 order is corrected); the per-page aria forms are the
  // reference's own (not a uniform "{h1} family").
  const pages = [
    ["mac", "Mac Family of products"],
    ["ipad", "iPad family of products"],
    ["iphone", "iPhone family"],
    ["watch", "Apple Watch family of products"],
    ["home", "Home family"],
  ] as const;
  for (const [route, aria] of pages) {
    await page.goto(`#/${route}`);
    const nav = page.getByRole("navigation", { name: aria });
    await expect(nav).toBeVisible();
    const h1Box = await page.locator("main h1").boundingBox();
    const navBox = await nav.boundingBox();
    expect(h1Box).not.toBeNull();
    expect(navBox).not.toBeNull();
    expect(h1Box!.y + h1Box!.height).toBeLessThanOrEqual(navBox!.y + 1);
  }
  // vision ships no chapternav nav at all (the F-22 pin holds)
  await page.goto("#/vision");
  await expect(page.locator("nav.marketing-chapternav")).toHaveCount(0);
});

test("the marketing h1 ships the reference's 80/64/40|48px type family (F-23)", async ({ page }) => {
  // The measured family: 80px/600 LH 84px LS -1.2px desktop, 64px/600 LH
  // 68px LS -0.576px tablet, and at mobile the gap-default pages ship the
  // 40px LH 44px form while the tall/flush pages ship the 48px LH 52px LS
  // -0.144px form (the reference's own coupling: the mobile h1 family
  // tracks the gap variant).
  await page.goto("#/mac");
  const macH1 = page.locator("main h1");
  await expect(macH1).toHaveCSS("font-size", "80px");
  await expect(macH1).toHaveCSS("font-weight", "600");
  await expect(macH1).toHaveCSS("line-height", "84px");
  await expect(macH1).toHaveCSS("letter-spacing", "-1.2px");
  await page.setViewportSize({ width: 834, height: 1216 });
  await expect(macH1).toHaveCSS("font-size", "64px");
  await expect(macH1).toHaveCSS("line-height", "68px");
  await expect(macH1).toHaveCSS("letter-spacing", "-0.576px");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(macH1).toHaveCSS("font-size", "40px");
  await expect(macH1).toHaveCSS("line-height", "44px");
  await expect(macH1).toHaveCSS("letter-spacing", "normal");

  // the tall-gap iphone page ships the 48px mobile family (back to desktop
  // first — the hash navigation carries the mobile viewport over)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("#/iphone");
  const iphoneH1 = page.locator("main h1");
  await expect(iphoneH1).toHaveCSS("font-size", "80px");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(iphoneH1).toHaveCSS("font-size", "48px");
  await expect(iphoneH1).toHaveCSS("line-height", "52.008px");
  await expect(iphoneH1).toHaveCSS("letter-spacing", "-0.144px");
});

test("the chapternav ships the reference's measured COLUMN chip family (F-24, live census 2026-12-02)", async ({ page }) => {
  // The reference's ChapterNav family: every chip is an ICON (h 64, iphone
  // 66) above the 14px/600 label, the "New" badge BELOW the label (10px/600
  // rgb(182,68,0)) — no pill (the former inline-pill family is corrected);
  // chip heights 92/108 (mac), 94/110 (iphone), 110/126 (watch, 2-line
  // labels); a-to-a gap 40px; single row with the ul's own horizontal
  // scroll (the s43-era wrap record was re-measured: the reference scrolls).
  await page.goto("#/mac");
  const chip = page.locator("nav.marketing-chapternav a.chapternav-chip").first();
  await expect(chip).toHaveCSS("display", "block");
  await expect(chip).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(chip).toHaveCSS("border-radius", "0px");
  await expect(chip).toHaveCSS("padding", "0px");
  const icon = chip.locator(".chapternav-icon");
  await expect(icon).toHaveCSS("display", "flex");
  await expect(icon).toHaveCSS("height", "64px");
  const label = chip.locator(".chapternav-label");
  await expect(label).toHaveCSS("font-size", "14px");
  await expect(label).toHaveCSS("font-weight", "600");
  await expect(label).toHaveCSS("letter-spacing", "-0.224px");
  await expect(label).toHaveCSS("color", "rgba(0, 0, 0, 0.8)");
  await expect(label).toHaveCSS("margin-top", "10px");
  // the icon→label gap: the label's top sits 10px under the 64px icon box
  const iconBox = await icon.boundingBox();
  const labelBox = await label.boundingBox();
  expect(iconBox).not.toBeNull();
  expect(labelBox).not.toBeNull();
  expect(Math.round(labelBox!.y - (iconBox!.y + iconBox!.height))).toBe(10);
  // the chip heights: 92 plain / 108 with the New badge below the label
  const chipBox = await chip.boundingBox();
  expect(chipBox).not.toBeNull();
  expect(Math.round(chipBox!.height)).toBe(92);
  const badgedChip = page.locator("nav.marketing-chapternav a.chapternav-chip").nth(2);
  await expect(badgedChip.locator(".chapternav-new")).toHaveText("New");
  await expect(badgedChip.locator(".chapternav-new")).toHaveCSS("font-size", "10px");
  await expect(badgedChip.locator(".chapternav-new")).toHaveCSS("font-weight", "600");
  await expect(badgedChip.locator(".chapternav-new")).toHaveCSS("letter-spacing", "-0.08px");
  await expect(badgedChip.locator(".chapternav-new")).toHaveCSS("color", "rgb(182, 68, 0)");
  const badgedBox = await badgedChip.boundingBox();
  expect(Math.round(badgedBox!.height)).toBe(108);
  // the a-to-a gap is a constant 40px
  const boxes = await page.locator("nav.marketing-chapternav a.chapternav-chip").evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, w: r.width, y: Math.round(r.y) };
    }),
  );
  for (let i = 1; i < boxes.length; i++) {
    expect(boxes[i]!.y).toBe(boxes[0]!.y); // one row
    expect(boxes[i]!.x - (boxes[i - 1]!.x + boxes[i - 1]!.w)).toBe(40);
  }
  // the ul's 4px optical bleed: the scroll area extends 4px past the
  // 1260px container on both sides (chips land at the container edge)
  const bleed = await page.evaluate(() => {
    const nav = document.querySelector("nav.marketing-chapternav");
    const ul = nav?.querySelector("ul") ?? null;
    const content = nav?.closest(".marketing-top-content") ?? null;
    if (!nav || !ul || !content) return null;
    return {
      navX: Math.round(nav.getBoundingClientRect().x),
      ulX: Math.round(ul.getBoundingClientRect().x),
      contentX: Math.round(content.getBoundingClientRect().x),
    };
  });
  expect(bleed?.ulX).toBe((bleed?.contentX ?? 0) - 4);

  // the iphone family: the 66px icon (chip heights 94/110)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("#/iphone");
  const iphoneChip = page.locator("nav.marketing-chapternav a.chapternav-chip").first();
  await expect(iphoneChip.locator(".chapternav-icon")).toHaveCSS("height", "66px");
  expect(Math.round((await iphoneChip.boundingBox())!.height)).toBe(110);
  const iphonePlain = page.locator("nav.marketing-chapternav a.chapternav-chip").nth(2);
  expect(Math.round((await iphonePlain.boundingBox())!.height)).toBe(94);

  // the watch family: the 2-line labels ("Apple Watch<br>Series 12") —
  // chip heights 110 plain / 126 badged (the label P is two 18px lines)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("#/watch");
  const watchChip = page.locator("nav.marketing-chapternav a.chapternav-chip").first();
  const watchLabel = watchChip.locator(".chapternav-label");
  await expect(watchLabel.locator("br")).toHaveCount(1);
  await expect(watchLabel.locator("span")).toHaveCount(2);
  await expect(watchLabel.locator("span").first()).toHaveText("Apple Watch");
  await expect(watchLabel.locator("span").last()).toHaveText("Series 12");
  expect(Math.round((await watchLabel.boundingBox())!.height)).toBe(36);
  expect(Math.round((await watchChip.boundingBox())!.height)).toBe(126);

  // the single-row scroll strip at mobile (re-measured: the reference
  // SCROLLS — the s43-era wrap record was wrong)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("#/mac");
  const strip = await page.evaluate(() => {
    const ul = document.querySelector("nav.marketing-chapternav ul");
    if (!ul) return null;
    const cs = getComputedStyle(ul);
    const rows = new Set<number>();
    for (const a of ul.querySelectorAll("a")) rows.add(Math.round(a.getBoundingClientRect().y));
    return {
      overflowX: cs.overflowX,
      flexWrap: cs.flexWrap,
      scrollable: ul.scrollWidth > ul.clientWidth + 2,
      rows: rows.size,
    };
  });
  expect(strip?.overflowX).toBe("auto");
  expect(strip?.flexWrap).toBe("nowrap");
  expect(strip?.scrollable).toBe(true);
  expect(strip?.rows).toBe(1);
});

test("the home chapternav ships the reference's own OVERVIEW chip family (F-24)", async ({ page }) => {
  // The reference's /sg/home/ family: the chip is a centered flex column
  // (icon 64 + label) at a fixed 116px width, 15px bottom padding; the
  // "New" badge sits INSIDE the label on its own line (12px/600
  // rgb(182,68,0)); the ul scrolls horizontally (no wrap).
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("#/home");
  const chip = page.locator("nav.marketing-chapternav a.chapternav-chip-overview").first();
  await expect(chip).toHaveCSS("display", "flex");
  await expect(chip).toHaveCSS("flex-direction", "column");
  await expect(chip).toHaveCSS("align-items", "center");
  await expect(chip).toHaveCSS("width", "116px");
  await expect(chip).toHaveCSS("padding-bottom", "15px");
  const box = await chip.boundingBox();
  expect(box).not.toBeNull();
  expect(Math.round(box!.height)).toBe(109);
  // the badge is INSIDE the label, on its own line
  const badge = chip.locator(".chapternav-badge-overview");
  await expect(badge).toHaveText("New");
  await expect(badge).toHaveCSS("font-size", "12px");
  await expect(badge).toHaveCSS("font-weight", "600");
  await expect(badge).toHaveCSS("letter-spacing", "-0.12px");
  await expect(badge).toHaveCSS("color", "rgb(182, 68, 0)");
  expect(chip.locator(".chapternav-label .chapternav-badge-overview")).toHaveCount(1);
  // the single-row scroll strip at mobile (the reference's ul scrolls)
  await page.setViewportSize({ width: 390, height: 844 });
  const strip = await page.evaluate(() => {
    const ul = document.querySelector("nav.marketing-chapternav ul");
    if (!ul) return null;
    const rows = new Set<number>();
    for (const a of ul.querySelectorAll("a")) rows.add(Math.round(a.getBoundingClientRect().y));
    return { overflowX: getComputedStyle(ul).overflowX, scrollable: ul.scrollWidth > ul.clientWidth + 2, rows: rows.size };
  });
  expect(strip?.overflowX).toBe("auto");
  expect(strip?.scrollable).toBe(true);
  expect(strip?.rows).toBe(1);
});

test("the valueprops family ships the reference's card-gallery re-model (F-26, live census 2026-12-02)", async ({ page }) => {
  // The reference's valueprops is a horizontal SCROLL-SNAP image-card
  // gallery, not the in-shell icon-row grid: the h2 in the 48/40/32px band
  // family with the measured <br> line anatomy, the 17px #06c head CTA
  // top-right on the h2's row (below the h2 at mobile), the single-row
  // scroll-snap gallery (cards 372/344/260 @ gap 20), the two-sentence card
  // anatomy (title 17px/600 flush at the card edge, head 28px/600, body
  // 17px/400, both indented +32), the bottom-anchored original art, and the
  // two 36px paddlenav arrows at the band edge.
  await page.goto("#/mac");
  const section = page.locator("section.marketing-valueprops");
  const h2 = section.locator("h2");

  // the h2 type family + the band edge at the three breakpoints
  await expect(h2).toHaveCSS("font-size", "48px");
  await expect(h2).toHaveCSS("font-weight", "600");
  await expect(h2).toHaveCSS("line-height", "52.0077px");
  await expect(h2).toHaveCSS("letter-spacing", "-0.144px");
  // the measured <br> line anatomy: exactly one <br>, two rendered lines
  expect(await h2.locator("br").count()).toBe(1);
  const h2Box = await h2.boundingBox();
  expect(h2Box).not.toBeNull();
  expect(Math.round(h2Box!.x)).toBe(90);
  expect(Math.round(h2Box!.height)).toBe(104); // two lines at LH 52.0077
  await page.setViewportSize({ width: 834, height: 1216 });
  await expect(h2).toHaveCSS("font-size", "40px");
  await expect(h2).toHaveCSS("line-height", "44px");
  await expect(h2).toHaveCSS("letter-spacing", "normal");
  const h2BoxT = await h2.boundingBox();
  expect(h2BoxT).not.toBeNull();
  expect(Math.round(h2BoxT!.x)).toBe(52);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(h2).toHaveCSS("font-size", "32px");
  await expect(h2).toHaveCSS("line-height", "36px");
  await expect(h2).toHaveCSS("letter-spacing", "0.128px");
  const h2BoxM = await h2.boundingBox();
  expect(h2BoxM).not.toBeNull();
  expect(Math.round(h2BoxM!.x)).toBe(24);
  await page.setViewportSize({ width: 1440, height: 900 });

  // the head CTA: 17px #06c, top-right on the h2's row (mobile: below, 14px)
  const cta = section.locator(".marketing-valueprops-cta");
  await expect(cta).toHaveText("Shop Mac");
  await expect(cta).toHaveCSS("font-size", "17px");
  await expect(cta).toHaveCSS("color", "rgb(0, 102, 204)");
  const ctaBox = await cta.boundingBox();
  expect(ctaBox).not.toBeNull();
  expect(ctaBox!.x).toBeGreaterThan(1150); // right-aligned at the band edge
  expect(ctaBox!.y).toBeGreaterThan(h2Box!.y); // on the h2's row
  expect(ctaBox!.y).toBeLessThan(h2Box!.y + h2Box!.height);
  await expect(cta).toHaveAttribute("href", "#/store/mac");
  // the ipad page ships NO CTA in its valueprops section (measured — its
  // "Shop iPad" link lives in the next MarcomSection on the reference)
  await page.goto("#/ipad");
  await expect(page.locator("section.marketing-valueprops .marketing-valueprops-cta")).toHaveCount(0);

  // the gallery: the single-row scroll-snap scroller + the card geometry
  await page.goto("#/mac");
  const scroll = section.locator(".marketing-valueprops-scroll");
  await expect(scroll).toHaveCSS("overflow-x", "scroll");
  await expect(scroll).toHaveCSS("scroll-snap-type", "x mandatory");
  const list = section.locator(".marketing-valueprops-list");
  await expect(list).toHaveCSS("column-gap", "20px");
  const card = section.locator(".marketing-valueprop").first();
  const cardBox = await card.boundingBox();
  expect(cardBox).not.toBeNull();
  expect(Math.round(cardBox!.x)).toBe(90); // first card at the band edge
  expect(Math.round(cardBox!.width)).toBe(372);
  const cards = section.locator(".marketing-valueprop");
  expect(await cards.count()).toBe(7);
  // uniform card heights (the tallest card sets the row height)
  const heights = new Set<number>();
  for (const c of await cards.all()) {
    const b = await c.boundingBox();
    if (b) heights.add(Math.round(b.height));
  }
  expect(heights.size).toBe(1);

  // the card anatomy: title 17/600 flush at the card edge, head 28/600,
  // body 17/400 both +32 indented, the footnote sup, the bottom art
  const title = card.locator(".marketing-valueprop-title");
  await expect(title).toHaveText("Financing");
  await expect(title).toHaveCSS("font-size", "17px");
  await expect(title).toHaveCSS("font-weight", "600");
  await expect(title).toHaveCSS("line-height", "21.0012px");
  await expect(title).toHaveCSS("letter-spacing", "-0.374px");
  const head = card.locator(".marketing-valueprop-head");
  await expect(head).toHaveText("Pay 0% interest for up to 24 months.");
  await expect(head).toHaveCSS("font-size", "28px");
  await expect(head).toHaveCSS("font-weight", "600");
  await expect(head).toHaveCSS("line-height", "32px");
  const body = card.locator(".marketing-valueprop-body");
  await expect(body).toHaveCSS("font-size", "17px");
  await expect(body).toHaveCSS("font-weight", "400");
  await expect(body).toHaveCSS("line-height", "21.0012px");
  await expect(body).toHaveCSS("color", "rgba(0, 0, 0, 0.88)");
  // the two-sentence corpus with the footnote sup after the body sentence
  expect(await card.locator(".marketing-valueprop-footnote").textContent()).toBe("**");
  // the card indents: title at the card edge, head/body indented +32
  const titleBox = await title.boundingBox();
  const headBox = await head.boundingBox();
  expect(Math.round(headBox!.x - cardBox!.x)).toBe(32);
  expect(Math.round(titleBox!.x - cardBox!.x)).toBe(0);
  // the original SVG art at the card bottom (the imagery deviation)
  const art = card.locator(".marketing-valueprop-art");
  await expect(art.locator("svg")).toHaveCount(1);
  const artBox = await art.boundingBox();
  expect(Math.round(artBox!.x - cardBox!.x)).toBe(0);
  expect(Math.round(artBox!.y + artBox!.height)).toBeLessThanOrEqual(Math.round(cardBox!.y + cardBox!.height) + 1);

  // the tablet/mobile card families: 344/260px cards, the 24/28/21px heads
  await page.setViewportSize({ width: 834, height: 1216 });
  const cardBoxT = await card.boundingBox();
  expect(cardBoxT).not.toBeNull();
  expect(Math.round(cardBoxT!.width)).toBe(344);
  await expect(head).toHaveCSS("font-size", "24px");
  await expect(head).toHaveCSS("line-height", "28px");
  await expect(title).toHaveCSS("font-size", "17px");
  await page.setViewportSize({ width: 390, height: 844 });
  const cardBoxM = await card.boundingBox();
  expect(cardBoxM).not.toBeNull();
  expect(Math.round(cardBoxM!.width)).toBe(260);
  expect(Math.round(cardBoxM!.x)).toBe(24);
  await expect(head).toHaveCSS("font-size", "21px");
  await expect(head).toHaveCSS("line-height", "25px");
  await expect(title).toHaveCSS("font-size", "14px");
  await expect(body).toHaveCSS("font-size", "14px");
  // the mobile CTA sits below the h2 (14px #06c)
  const ctaBoxM = await cta.boundingBox();
  const h2BoxM2 = await h2.boundingBox();
  expect(ctaBoxM).not.toBeNull();
  expect(h2BoxM2).not.toBeNull();
  expect(ctaBoxM!.y).toBeGreaterThan(h2BoxM2!.y + h2BoxM2!.height);
  await expect(cta).toHaveCSS("font-size", "14px");
  await page.setViewportSize({ width: 1440, height: 900 });

  // the paddlenav arrows: 36px targets at the band edge, click scrolls
  const arrows = section.locator(".marketing-valueprops-arrow");
  expect(await arrows.count()).toBe(2);
  const nextArrow = arrows.nth(1);
  const arrowBox = await nextArrow.boundingBox();
  expect(arrowBox).not.toBeNull();
  expect(Math.round(arrowBox!.width)).toBe(36);
  expect(Math.round(arrowBox!.height)).toBe(36);
  expect(Math.round(arrowBox!.x + arrowBox!.width)).toBe(1350); // band edge
  const before = await scroll.evaluate((el) => el.scrollLeft);
  await nextArrow.click();
  // the smooth scroll needs a beat to land (reduced-motion ships the instant jump)
  await page.waitForTimeout(700);
  const after = await scroll.evaluate((el) => el.scrollLeft);
  expect(after).toBeGreaterThan(before);

  // the watch page's section-level anatomy: the NBSP-joined CTA label ships
  // the reference's own bytes (byte-exact via textContent)
  await page.goto("#/watch");
  const watchCta = page.locator("section.marketing-valueprops .marketing-valueprops-cta");
  expect(await watchCta.textContent()).toBe("Shop Apple\u00A0Watch");
});
