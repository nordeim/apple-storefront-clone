import { expect, test } from "@playwright/test";

// Store flow (desktop): live search, the product configurator, the bag and
// popover, GST-inclusive totals, Singapore checkout validation, order
// confirmation, order-status lookup, and hostile-route handling.

test.describe("store flow (desktop)", () => {
  test("live search and results page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search apple.com" }).click();
    // F-16d (s36, live capture 2026-12-01): the empty-query panel carries the
    // reference's measured five-label Quick Links set (the initial build's
    // set was never measured). AirPods routes to the marketing family
    // (session-11 D14); Apple Trade In to the working goto page; the info
    // links round-trip the router.
    const quick = page.locator("#search-panel ul a");
    // F-17c: the last label carries the reference's own NBSP (raw
    // textContent — allTextContents preserves the byte)
    expect(await quick.allTextContents()).toEqual([
      "Shop Gifts",
      "Find a Store",
      "AirPods",
      "Apple Intelligence",
      "Apple Trade\u00A0In",
    ]);
    await expect(quick.nth(2)).toHaveAttribute("href", "#/store/airpods");
    await expect(quick.nth(4)).toHaveAttribute("href", "#/trade-in");
    await page.locator("#site-search").fill("macbook");
    const hits = page.locator("#search-panel a", { hasText: "MacBook Pro" });
    expect(await hits.count()).toBeGreaterThanOrEqual(2);
    await page.locator("#site-search").press("Enter");
    await expect(page).toHaveURL(/#\/search\?q=macbook/);
    await expect(page.locator("main ul > li").first()).toBeVisible();
    await page.keyboard.press("Escape");
  });

  test("configurator changes price; add to bag; popover and bag page", async ({ page }) => {
    await page.goto("/#/product/iphone-18-pro?buy");
    await page.reload();
    // The ?buy deep link scrolls to the configurator, not the page top.
    await expect(page.locator("#configure-heading")).toBeVisible();
    await page.locator("label", { hasText: "512GB" }).click();
    await expect(page.getByText("S$2,099").first()).toBeVisible();
    await page.getByRole("button", { name: "Add to Bag" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Added iPhone 18 Pro" })).toBeVisible();
    await expect(page.locator(".globalnav-badge")).toHaveText("1");
    await page.getByRole("button", { name: /Shopping Bag/ }).click();
    await expect(page.locator("#bag-popover", { hasText: "iPhone 18 Pro" })).toBeVisible();
    await page.getByRole("link", { name: "Review Bag" }).first().click();
    await expect(page).toHaveURL(/#\/bag$/);
    await page.locator("select[id^='qty-']").selectOption("2");
    await expect(page.getByText("S$4,198").first()).toBeVisible();
    await expect(page.getByText("Includes GST (9%)")).toBeVisible();
  });

  test("checkout validation: errors, focus, then a confirmed order", async ({ page }) => {
    await page.goto("/#/product/iphone-18-pro?buy");
    await page.reload();
    await page.getByRole("button", { name: "Add to Bag" }).click();
    await page.getByRole("button", { name: /Shopping Bag/ }).click();
    await page.getByRole("link", { name: "Review Bag" }).first().click();
    await page.getByRole("link", { name: "Check Out" }).click();
    await page.getByRole("button", { name: "Place Order" }).click();
    await expect(page.locator("[role=alert]")).toHaveCount(5);
    expect(await page.evaluate(() => document.activeElement?.getAttribute("name"))).toBe("fullName");
    await page.fill("[name=fullName]", "Tan Wei Ming");
    await page.fill("[name=email]", "w@example.com");
    await page.fill("[name=phone]", "91234567");
    await page.fill("[name=address]", "1 Raffles Place");
    await page.fill("[name=postalCode]", "12345");
    await page.getByRole("button", { name: "Place Order" }).click();
    await expect(page.getByText("Postal codes in Singapore have 6 digits.")).toBeVisible();
    await page.fill("[name=postalCode]", "048616");
    await page.getByRole("button", { name: "Place Order" }).click();
    await expect(page).toHaveURL(/#\/confirmation\/EL-[A-Z0-9]{8}$/);
    await expect(page.getByTestId("order-number")).toHaveText(/^EL-/);
    await expect(page.locator(".globalnav-badge")).toHaveCount(0);
  });

  test("order-status lookup from the support page", async ({ page }) => {
    await page.goto("/#/product/iphone-18-pro?buy");
    await page.reload();
    await page.getByRole("button", { name: "Add to Bag" }).click();
    await page.getByRole("button", { name: /Shopping Bag/ }).click();
    await page.getByRole("link", { name: "Review Bag" }).first().click();
    await page.getByRole("link", { name: "Check Out" }).click();
    await page.fill("[name=fullName]", "Tan Wei Ming");
    await page.fill("[name=email]", "w@example.com");
    await page.fill("[name=phone]", "91234567");
    await page.fill("[name=address]", "1 Raffles Place");
    await page.fill("[name=postalCode]", "048616");
    await page.getByRole("button", { name: "Place Order" }).click();
    const orderNo = await page.getByTestId("order-number").textContent();
    await page.goto("/#/support");
    await page.fill("#order-lookup", orderNo ?? "");
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText(`Order ${orderNo} is confirmed`)).toBeVisible();
  });

  test("hostile routes 404 and XSS payloads render as text", async ({ page }) => {
    await page.goto("/#/product/<img src=x onerror=alert(1)>");
    await page.reload();
    await expect(page.getByText("We couldn’t find that page.")).toBeVisible();
    await page.goto("/#/search?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E");
    await page.reload();
    expect(await page.locator("script", { hasText: "alert(1)" }).count()).toBe(0);
    await expect(page.getByText("<script>alert(1)</script>").first()).toBeVisible();
  });

  test("info page resolves a footer destination", async ({ page }) => {
    await page.goto("/#/info/privacy");
    await expect(page).toHaveTitle(/^Privacy/);
  });

  test("store tab title matches the store h1's full-form category label", async ({ page }) => {
    // The tab title and the visible h1 must share the STORE_CATEGORY_LABELS
    // map — "Shop Apple Watch", never the short category label.
    await page.goto("/#/store/watch");
    await expect(page).toHaveTitle("Shop Apple Watch - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Shop Apple Watch" })).toBeVisible();
    await page.goto("/#/store");
    await expect(page).toHaveTitle("Store - Apple (Singapore)");
  });

  test("store index renders the seven measured editorial rails in order", async ({ page }) => {
    // Session-9 parity surface: the reference's /sg/store body is seven
    // editorial rails; the clone's superset product grid follows below.
    await page.goto("/#/store");
    const headers = page.locator(".store-rail-header");
    // F-15 (s35, live capture 2026-11-30): the (RED) seasonal state — the
    // "(RED)." rail renders in slot 2 (World AIDS Day) and "Colourful
    // finds." is gone. The other six rails' text is byte-stable.
    await expect(headers).toHaveCount(7);
    await expect(headers.first()).toHaveText(/The latest\. Wonderful and colourful choices\./);
    await expect(headers.nth(1)).toHaveText(/\(RED\)\. Make a purchase with purpose\./);
    await expect(headers.nth(2)).toHaveText(/Personalisation\. Leave a lasting impression\./);
    await expect(headers.nth(3)).toHaveText(/Holiday picks\. Get them all decked out\./);
    await expect(headers.nth(4)).toHaveText(/Home essentials\. More room to amaze\./);
    await expect(headers.nth(5)).toHaveText(/Only at Apple\. The total package\./);
    await expect(headers.nth(6)).toHaveText(/Savings and offers\. Exclusive deals, special stores and more\./);
    // the (RED). rail's measured card set: five "New"-badged product cards
    // + the editorial promo (the four product-naming cards route to the
    // clone's product pages via the (RED) aliases)
    const redRail = page.locator(".rail-scroller").nth(1);
    await expect(redRail.locator("li")).toHaveCount(6);
    await expect(redRail.locator("a", { hasText: "HomePod mini 2 (RED) - Red - New" })).toHaveAttribute(
      "href",
      "#/product/homepod-mini-2",
    );
    await expect(redRail.locator("a", { hasText: "Apple Watch Series 12 with Sport Band (RED)" })).toHaveAttribute(
      "href",
      "#/product/apple-watch-series-12",
    );
    await expect(redRail.locator("a", { hasText: "AirPods Max 2 - Silver (RED) - New" })).toHaveAttribute(
      "href",
      "#/product/airpods-max-2",
    );
    await expect(redRail.locator("a", { hasText: "AirTag with AirTag FineWoven Key Ring (RED)" })).toHaveAttribute(
      "href",
      "#/info/airtag-with-airtag-finewoven-key-ring-red-new",
    );
    // F-17f: the fifth card's title carries the reference's own five-word
    // NBSP no-wrap join. REACHABILITY pin: `hasText` normalizes NBSP→space
    // on both sides (the s38 audit's L-2), so it passes under either byte
    // form — the byte guarantee lives in the unit `toEqual` pin
    // (store-rails.test.ts).
    await expect(redRail.locator("a", { hasText: "AirPods\u00A0Pro\u00A03\u00A0with Wrist\u00A0Strap\u00A0(RED) - New" })).toHaveAttribute(
      "href",
      "#/product/airpods-pro-3",
    );
    await expect(redRail.locator("a", { hasText: "Join us in the fight to end AIDS." })).toHaveAttribute(
      "href",
      "#/info/join-us-in-the-fight-to-end-aids",
    );
    // every (RED) product card carries the measured "New" badge
    await expect(redRail.locator(".rail-card-eyebrow")).toHaveCount(5);
    await expect(redRail.locator(".rail-card-eyebrow").first()).toHaveText("New");
    // The F-2 s23 sweep: the Home essentials. service cards route to the
    // reference's measured deep-content destinations (fresh as_loc=SG capture).
    const homeEssentials = page.locator(".rail-scroller").nth(4);
    await expect(homeEssentials.locator("a", { hasText: "Get 3 months of Apple Music free." })).toHaveAttribute(
      "href",
      "https://music.apple.com/sg/playlist/carols-covered/pl.bf978d2a2be54842a241d8dc5b0332fe",
    );
    await expect(homeEssentials.locator("a", { hasText: "Get 3 months of Apple TV free" })).toHaveAttribute(
      "href",
      "https://tv.apple.com/sg/movie/a-charlie-brown-christmas/umc.cmc.mbxalimrwrtq72wj4h601pyf",
    );
    await expect(homeEssentials.locator("a", { hasText: "Get 3 months of Apple Arcade free." })).toHaveAttribute(
      "href",
      "https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019",
    );
    // "The latest." carries the reference's twelve measured product cards.
    const latestCards = page.locator(".rail-scroller").first().locator("li");
    await expect(latestCards).toHaveCount(12);
    // A catalog-matched rail card navigates to the clone's product page.
    const iPhoneCard = latestCards.filter({ hasText: "iPhone 18 Pro" }).first();
    await expect(iPhoneCard.locator("a")).toHaveAttribute("href", "#/product/iphone-18-pro");
    await iPhoneCard.locator("a").click();
    await expect(page).toHaveURL(/#\/product\/iphone-18-pro$/);
    // F-19a (s39): the product page's h1 carries the reference's own
    // "Buy <name>" form ("Buy iPhone\u00A018\u00A0Pro" — the byte guarantee
    // lives in the unit pins + the smoke JSON probes; this is a reachability
    // pin over a whitespace-normalizing matcher)
    await expect(page.getByRole("heading", { level: 1, name: "Buy iPhone 18 Pro" })).toBeVisible();
  });

  test("the seasonal rail placement matches the re-measured reference (F-4)", async ({ page }) => {
    // Fresh as_loc=SG capture (s24): the reference interleaves the
    // Personalisation. editorial cards with the accessory cards, and the
    // Only at Apple. rail carries seven cards (the pay-over-time and
    // specialist-setup cards dropped this season). The DOM order pin guards
    // the render path against any future re-sorting of the model.
    await page.goto("/#/store");
    // F-15 (s35): Personalisation. moved to rail index 2 (the "(RED)." rail
    // took slot 2, pushing Personalisation./Holiday picks. down by one).
    const personalisation = page.locator(".rail-scroller").nth(2).locator("li");
    await expect(personalisation).toHaveCount(10);
    await expect(personalisation.locator("a").first()).toHaveText(/It’s your thought that counts\./);
    // position 2 and 3 are the AirPods Pro 3 / iPad accessory cards — the
    // editorial pair no longer leads the rail as a block
    await expect(personalisation.nth(1).locator("a")).toHaveText(/AirPods Pro 3/);
    await expect(personalisation.nth(2).locator("a")).toHaveText(/iPad/);
    await expect(personalisation.nth(4).locator("a")).toHaveText(/Style an Apple Watch just for them\./);
    const onlyAtApple = page.locator(".rail-scroller").nth(5).locator("li");
    await expect(onlyAtApple).toHaveCount(7);
    // F-14 (s34): the reference re-added the pay-over-time and
    // specialist-setup destinations as SECOND headline links on the
    // trade-in/returns cards — the s24 absence pins flipped to presence
    // pins, routing to the clone's working goto pages.
    const tradeInCard = onlyAtApple.filter({ hasText: "Trade in your device, get credit towards a new one." });
    await expect(tradeInCard).toHaveCount(1);
    await expect(tradeInCard.locator("a", { hasText: "Pay in full or pay over time. Your choice." })).toHaveAttribute("href", "#/financing");
    const returnsCard = onlyAtApple.filter({ hasText: "Free extended returns between now and 8/1/2027." });
    await expect(returnsCard).toHaveCount(1);
    await expect(returnsCard.locator("a", { hasText: "Set up your new device with help from a Specialist." })).toHaveAttribute("href", "#/personal-setup");
    await expect(onlyAtApple.locator("a").first()).toHaveText(/Put your bow on it\./);
  });

  test("store top band renders the seasonal subhead and CTAs beside the h1 (F-14)", async ({ page }) => {
    // The reference's measured store-page order (F-14, s34): h1 with the
    // seasonal top band beside it → the chip row. The old five-label
    // quick-links strip de-lists (Shop Gifts · Find a Store · AirPods ·
    // Apple Intelligence · Apple Trade In — replaced by the reference's
    // seasonal band).
    await page.goto("/#/store");
    const band = page.locator(".store-top-band");
    await expect(band).toBeVisible();
    // the subhead carries the reference's own NBSP typography — pinned via
    // raw textContent (toHaveText's whitespace normalization would collapse
    // the NBSP before the match)
    const subhead = await band.locator(".store-top-band-subhead").textContent();
    expect(subhead).toBe("Find gifts they\u2019ll love this\u00A0holiday.");
    await expect(band.getByRole("link")).toHaveCount(2);
    await expect(band.getByRole("link", { name: "Connect with a Specialist" })).toHaveAttribute("href", "#/info/connect-with-a-specialist");
    await expect(band.getByRole("link", { name: "Find an Apple Store" })).toHaveAttribute("href", "#/info/find-an-apple-store");
    // S35-1 L-1 (the s34 audit): the reference's CTAs are RIGHT-ALIGNED under
    // the right-aligned subhead — both CTA right edges align with the
    // subhead's right edge at desktop. The s34 tree shipped them left-packed
    // (the `items-start` utility silently beat the component rule's
    // align-items: flex-end — the trap-#5 cascade, invisible to every gate
    // because no pin asserted the geometry). Bounding-box pins close that gap.
    const box = async (sel: string) => {
      const b = await band.locator(sel).boundingBox();
      if (!b) throw new Error(`missing ${sel}`);
      return b;
    };
    const subheadBox = await box(".store-top-band-subhead");
    const cta1 = await box("a[href='#/info/connect-with-a-specialist']");
    const cta2 = await box("a[href='#/info/find-an-apple-store']");
    expect(Math.round(cta1.x + cta1.width)).toBe(Math.round(subheadBox.x + subheadBox.width));
    expect(Math.round(cta2.x + cta2.width)).toBe(Math.round(subheadBox.x + subheadBox.width));
    // the old strip is gone
    await expect(page.locator(".store-quick-links")).toHaveCount(0);
    // the chip row still follows the h1/band row
    await expect(page.locator("nav[aria-label='Product categories']")).toBeVisible();
  });

  test("store bottom Quick Links section renders after the rails with the measured destinations (F-14)", async ({ page }) => {
    // F-14 (s34): after "Savings and offers.", the reference renders its
    // Quick Links section — five secondary buttons. Order Status routes to
    // the clone's working Support lookup; Shopping Help to the goto page.
    await page.goto("/#/store");
    const ql = page.locator(".store-page-quick-links");
    await expect(ql).toBeVisible();
    await expect(ql.getByRole("heading", { name: "Quick Links" })).toBeVisible();
    await expect(ql.getByRole("link")).toHaveCount(5);
    await expect(ql.getByRole("link", { name: "Find a Store" })).toHaveAttribute("href", "#/info/find-a-store");
    await expect(ql.getByRole("link", { name: "Order Status" })).toHaveAttribute("href", "#/support");
    await expect(ql.getByRole("link", { name: "Shopping Help" })).toHaveAttribute("href", "#/shopping-help");
    await expect(ql.getByRole("link", { name: "Returns" })).toHaveAttribute("href", "#/info/returns");
    await expect(ql.getByRole("link", { name: "Your Saves" })).toHaveAttribute("href", "#/info/your-saves");
    // the section follows the rails and precedes the superset grid
    const qlBox = await ql.boundingBox();
    const gridHead = page.getByRole("heading", { name: "All products." });
    const gridBox = await gridHead.boundingBox();
    expect(qlBox && gridBox && qlBox.y < gridBox.y).toBe(true);
  });

  test("category page renders its measured shelf model with working buy deep links", async ({ page }) => {
    // Session-10 parity surface: the reference's /sg/shop/buy-mac body is a
    // shelf sequence; the clone's superset product grid follows below.
    await page.goto("/#/store/mac");
    const headers = page.locator(".store-rail-header");
    await expect(headers).toHaveCount(7);
    await expect(headers.first()).toHaveText(/All models\. Take your pick\./);
    await expect(headers.nth(1)).toHaveText(/Mac picks\. More power to them\./);
    await expect(headers.nth(2)).toHaveText(/Ways to save\. Find what works for you\./);
    await expect(headers.nth(3)).toHaveText(/Only at Apple\. The total package\./);
    await expect(headers.nth(6)).toHaveText(/Savings and offers\. Exclusive deals, special stores and more\./);
    // "All models." carries the clone's catalog Macs (D12) + the measured
    // COMPARE editorial card — F-6: the full nine-model line-up + the
    // compare card = ten cards, the reference's measured buy-mac shelf.
    const firstShelf = page.locator(".rail-scroller").first();
    await expect(firstShelf.locator("li")).toHaveCount(10);
    // The F-2 s23 sweep: the "The Mac experience." shelf's service cards route
    // to the measured destinations (the deep-content trio + the clone's iCloud
    // service page + the creator-studio marketing page).
    const macExperience = page.locator(".rail-scroller").nth(5);
    await expect(macExperience.locator("a", { hasText: "Get 3 months of Apple Music free." })).toHaveAttribute(
      "href",
      "https://music.apple.com/sg/playlist/carols-covered/pl.bf978d2a2be54842a241d8dc5b0332fe",
    );
    await expect(macExperience.locator("a", { hasText: "Get 3 months of Apple TV free" })).toHaveAttribute(
      "href",
      "https://tv.apple.com/sg/movie/a-charlie-brown-christmas/umc.cmc.mbxalimrwrtq72wj4h601pyf",
    );
    await expect(macExperience.locator("a", { hasText: "All the storage you need." })).toHaveAttribute("href", "#/icloud");
    await expect(macExperience.locator("a", { hasText: "Get 3 months free when you buy a Mac." })).toHaveAttribute(
      "href",
      "https://www.apple.com/sg/apple-creator-studio/",
    );
    // The measured per-product tag renders on the MacBook Pro (M6) card.
    const proCard = firstShelf.locator("li").filter({ hasText: "NEW 14” WITH M6" }).first();
    await expect(proCard.getByText("NEW 14” WITH M6")).toBeVisible();
    await expect(proCard.getByText(/From S\$/)).toBeVisible();
    // The superset grid follows the shelves (the working store below).
    await expect(page.getByRole("heading", { name: "All products." })).toBeVisible();
    // The Buy pill deep-links the working configurator.
    await expect(proCard.getByRole("link", { name: /Buy MacBook Pro/ })).toHaveAttribute("href", "#/product/macbook-pro-m6?buy");
    await proCard.getByRole("link", { name: /Buy MacBook Pro/ }).click();
    await expect(page).toHaveURL(/#\/product\/macbook-pro-m6\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
    // The iCloud re-route navigates within the clone (the working service
    // page) — verified last so the shelf assertions above keep their page.
    await page.goto("/#/store/mac");
    await page.locator(".rail-scroller").nth(5).locator("a", { hasText: "All the storage you need." }).click();
    await expect(page).toHaveURL(/#\/icloud$/);
    await expect(page.locator(".service-localnav-title")).toHaveText(/iCloud\+|iCloud/);
  });

  test("category pages render the re-measured seasonal shelf card sets (F-5)", async ({ page }) => {
    // Session-25 F-5 parity surface: the reference's buy-pages re-measured
    // live — the four Only-at-Apple card sets shrank to the reference's
    // current 5-6 cards, the Mac/iPad experience shelves dropped APPLE AT
    // WORK, the watch picks dropped the Hermès Rocabar strap, and the vision
    // line-up shelf gained the ZEISS Optical Inserts card.
    await page.goto("/#/store/mac");
    const macOnly = page.locator(".store-rail").filter({ hasText: "Only at Apple." });
    await expect(macOnly.locator("li")).toHaveCount(6);
    await expect(macOnly.getByText("Customise their Mac.")).toBeVisible();
    await expect(macOnly.getByText("Pay in full or pay over time. Your choice.")).toHaveCount(0);
    await expect(macOnly.getByText("Set up your new device with help from a Specialist.")).toHaveCount(0);
    const macExperience = page.locator(".store-rail").filter({ hasText: "The Mac experience." });
    await expect(macExperience.locator("li")).toHaveCount(10);
    await expect(macExperience.getByText("Power your workplace with Apple hardware, software and services.")).toHaveCount(0);

    await page.goto("/#/store/watch");
    const watchPicks = page.locator(".store-rail").filter({ hasText: "Apple Watch picks." });
    await expect(watchPicks.locator("li")).toHaveCount(10);
    await expect(watchPicks.getByText("Apple Watch Hermès - 42mm Bleu Nuit/Orange Rocabar Club")).toHaveCount(0);
    const watchOnly = page.locator(".store-rail").filter({ hasText: "Only at Apple." });
    await expect(watchOnly.locator("li")).toHaveCount(5);

    await page.goto("/#/store/vision");
    const visionFirst = page.locator(".store-rail").first();
    await expect(visionFirst.locator("li")).toHaveCount(3);
    const zeiss = visionFirst.locator("li").filter({ hasText: "ZEISS Optical Inserts" });
    await expect(zeiss).toHaveCount(1);
    await expect(zeiss.getByText("FREE ENGRAVING")).toBeVisible();
    await expect(zeiss.getByText("From S$149")).toBeVisible();
  });

  test("the buy-mac first shelf renders the full measured line-up with working configurators (F-6)", async ({ page }) => {
    // Session-26 F-6 parity surface: the reference's buy-mac "All models."
    // shelf carries nine models + the compare card. The clone's mac catalog
    // now carries all nine — every card is a working configurator (the
    // production-superset direction: the reference's Buy is a marketing
    // link, this one opens the configurator).
    await page.goto("/#/store/mac");
    const firstShelf = page.locator(".rail-scroller").first();
    await expect(firstShelf.locator("li")).toHaveCount(10);
    // the measured card order (fresh .scratch/s26 capture)
    await expect(firstShelf.locator("li").nth(0).getByText("MacBook Neo")).toBeVisible();
    await expect(firstShelf.locator("li").nth(1).getByText("MacBook Air")).toBeVisible();
    await expect(firstShelf.locator("li").nth(2).getByText("NEW 14” WITH M6")).toBeVisible();
    await expect(firstShelf.locator("li").nth(4).getByText("NEW")).toBeVisible();
    await expect(firstShelf.locator("li").nth(4).getByText("iMac")).toBeVisible();
    await expect(firstShelf.locator("li").nth(5).getByText("Mac mini")).toBeVisible();
    await expect(firstShelf.locator("li").nth(6).getByText("Mac Studio")).toBeVisible();
    await expect(firstShelf.locator("li").nth(7).getByText("Studio Display")).toBeVisible();
    await expect(firstShelf.locator("li").nth(8).getByText("Studio Display XDR")).toBeVisible();
    await expect(firstShelf.locator("li").nth(9).getByText("Which Mac is right for you?")).toBeVisible();
    // a new-model Buy pill deep-links and focuses the working configurator
    // (the bag walk for a new model is the live verification's contract —
    // the bag flow itself is pinned by the earlier iPhone walk below)
    const miniCard = firstShelf.locator("li").filter({ hasText: "Mac mini" }).first();
    await expect(miniCard.getByRole("link", { name: "Buy Mac mini" })).toHaveAttribute("href", "#/product/mac-mini?buy");
    await miniCard.getByRole("link", { name: "Buy Mac mini" }).click();
    await expect(page).toHaveURL(/#\/product\/mac-mini\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
    await expect(page.getByRole("heading", { level: 1, name: "Buy Mac mini" })).toBeVisible();
    // the flyout family links re-route to the new product pages (the
    // exact-name rule — the info placeholders de-list)
    await page.goto("/#/mac");
    await page.locator("a.globalnav-link", { hasText: "Mac" }).hover();
    const flyout = page.locator("#flyout-mac");
    await expect(flyout.getByRole("link", { name: "MacBook Neo" })).toHaveAttribute("href", "#/product/macbook-neo");
    await expect(flyout.getByRole("link", { name: "iMac" })).toHaveAttribute("href", "#/product/imac");
    // the marketing mac page's line-up tiles convert to product destinations
    const neoTile = page.locator(".marketing-tile").filter({ hasText: "MacBook Neo" }).first();
    await expect(neoTile.locator(".link-cta")).toHaveAttribute("href", "#/product/macbook-neo");
    await expect(neoTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/macbook-neo?buy");
  });

  test("the buy-ipad first shelf renders the full measured line-up with working configurators (F-7)", async ({ page }) => {
    // Session-27 F-7 parity surface: the reference's buy-ipad "All models."
    // shelf carries four models + the compare card + the accessories card.
    // The clone's ipad catalog now carries all four — every product card is
    // a working configurator (the production-superset direction).
    await page.goto("/#/store/ipad");
    const firstShelf = page.locator(".rail-scroller").first();
    await expect(firstShelf.locator("li")).toHaveCount(6);
    // the measured card order (fresh .scratch/s27 capture)
    await expect(firstShelf.locator("li").nth(0).getByText("iPad Pro")).toBeVisible();
    await expect(firstShelf.locator("li").nth(1).getByText("iPad Air")).toBeVisible();
    await expect(firstShelf.locator("li").nth(2).getByText("iPad", { exact: true })).toBeVisible();
    await expect(firstShelf.locator("li").nth(3).getByText("NEW")).toBeVisible();
    await expect(firstShelf.locator("li").nth(3).getByText("iPad mini")).toBeVisible();
    await expect(firstShelf.locator("li").nth(4).getByText("Which iPad is right for you?")).toBeVisible();
    await expect(firstShelf.locator("li").nth(5).getByText("Explore all iPad accessories.")).toBeVisible();
    // a new-model Buy pill deep-links and focuses the working configurator
    // (the bag flow itself is pinned by the earlier iPhone walk)
    const miniCard = firstShelf.locator("li").filter({ hasText: "iPad mini" }).first();
    await expect(miniCard.getByRole("link", { name: "Buy iPad mini" })).toHaveAttribute("href", "#/product/ipad-mini?buy");
    await miniCard.getByRole("link", { name: "Buy iPad mini" }).click();
    await expect(page).toHaveURL(/#\/product\/ipad-mini\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
    await expect(page.getByRole("heading", { level: 1, name: "Buy iPad\u00A0mini" })).toBeVisible();
    // the flyout family links re-route to the new product pages (the
    // exact-name rule — the info placeholders de-list)
    await page.goto("/#/ipad");
    await page.locator("a.globalnav-link", { hasText: "iPad" }).hover();
    const flyout = page.locator("#flyout-ipad");
    await expect(flyout.getByRole("link", { name: "iPad Pro" })).toHaveAttribute("href", "#/product/ipad-pro");
    await expect(flyout.getByRole("link", { name: "iPad Air" })).toHaveAttribute("href", "#/product/ipad-air");
    await expect(flyout.getByRole("link", { name: "iPad mini" })).toHaveAttribute("href", "#/product/ipad-mini");
    // the marketing ipad page's line-up tiles convert to product destinations
    const proTile = page.locator(".marketing-tile").filter({ hasText: "iPad Pro" }).first();
    await expect(proTile.locator(".link-cta")).toHaveAttribute("href", "#/product/ipad-pro");
    await expect(proTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/ipad-pro?buy");
    const miniTile = page.locator(".marketing-tile").filter({ hasText: "iPad mini" }).first();
    await expect(miniTile.locator(".link-cta")).toHaveAttribute("href", "#/product/ipad-mini");
    await expect(miniTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/ipad-mini?buy");
  });

  test("the buy-iphone first shelf renders the full measured line-up with working configurators (F-8)", async ({ page }) => {
    // Session-28 F-8 parity surface: the reference's buy-iphone "All models."
    // shelf carries six models + the compare card + the accessories card.
    // The clone's iphone catalog now carries all six — every product card is
    // a working configurator (the production-superset direction).
    await page.goto("/#/store/iphone");
    const firstShelf = page.locator(".rail-scroller").first();
    await expect(firstShelf.locator("li")).toHaveCount(8);
    // the measured card order (fresh .scratch/s28 capture)
    await expect(firstShelf.locator("li").nth(0).getByText("iPhone Duo")).toBeVisible();
    await expect(firstShelf.locator("li").nth(1).getByText("iPhone 18 Pro")).toBeVisible();
    await expect(firstShelf.locator("li").nth(2).getByText("iPhone Air")).toBeVisible();
    await expect(firstShelf.locator("li").nth(3).getByText("iPhone 17")).toBeVisible();
    await expect(firstShelf.locator("li").nth(4).getByText("iPhone 17e")).toBeVisible();
    await expect(firstShelf.locator("li").nth(5).getByText("iPhone 16")).toBeVisible();
    await expect(firstShelf.locator("li").nth(6).getByText("Which iPhone is right for you?")).toBeVisible();
    await expect(firstShelf.locator("li").nth(7).getByText("Explore iPhone accessories.")).toBeVisible();
    // a new-model Buy pill deep-links and focuses the working configurator
    // (the bag flow itself is pinned by the earlier iPhone walk)
    const eCard = firstShelf.locator("li").filter({ hasText: "iPhone 17e" }).first();
    await expect(eCard.getByRole("link", { name: "Buy iPhone 17e" })).toHaveAttribute("href", "#/product/iphone-17e?buy");
    await eCard.getByRole("link", { name: "Buy iPhone 17e" }).click();
    await expect(page).toHaveURL(/#\/product\/iphone-17e\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
    await expect(page.getByRole("heading", { level: 1, name: "Buy iPhone\u00A017e" })).toBeVisible();
    // the flyout family links re-route to the new product pages (the
    // exact-name rule — the info placeholders de-list)
    await page.goto("/#/iphone");
    await page.locator("a.globalnav-link", { hasText: "iPhone" }).hover();
    const flyout = page.locator("#flyout-iphone");
    await expect(flyout.getByRole("link", { name: "iPhone Air", exact: true })).toHaveAttribute("href", "#/product/iphone-air");
    await expect(flyout.getByRole("link", { name: "iPhone 17", exact: true })).toHaveAttribute("href", "#/product/iphone-17");
    await expect(flyout.getByRole("link", { name: "iPhone 17e", exact: true })).toHaveAttribute("href", "#/product/iphone-17e");
    await expect(flyout.getByRole("link", { name: "iPhone 16", exact: true })).toHaveAttribute("href", "#/product/iphone-16");
    // the marketing iphone page's line-up tiles convert to product destinations
    const airTile = page.locator(".marketing-tile").filter({ hasText: "iPhone Air" }).first();
    await expect(airTile.locator(".link-cta")).toHaveAttribute("href", "#/product/iphone-air");
    await expect(airTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/iphone-air?buy");
    const eTile = page.locator(".marketing-tile").filter({ hasText: "iPhone 17e" }).first();
    await expect(eTile.locator(".link-cta")).toHaveAttribute("href", "#/product/iphone-17e");
    await expect(eTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/iphone-17e?buy");
  });

  test("the buy-watch first shelf renders the full measured line-up with working configurators (F-9)", async ({ page }) => {
    // Session-29 F-9 parity surface: the reference's buy-watch "All models."
    // shelf carries five models + the compare card + the accessories card.
    // The clone's watch catalog now carries all five — every product card is
    // a working configurator (the production-superset direction).
    await page.goto("/#/store/watch");
    const firstShelf = page.locator(".rail-scroller").first();
    await expect(firstShelf.locator("li")).toHaveCount(7);
    // the measured card order (fresh .scratch/s29 capture)
    await expect(firstShelf.locator("li").nth(0).getByText("Apple Watch Series 12")).toBeVisible();
    await expect(firstShelf.locator("li").nth(1).getByText("Apple Watch Ultra 4")).toBeVisible();
    await expect(firstShelf.locator("li").nth(2).getByText("Apple Watch SE 3")).toBeVisible();
    await expect(firstShelf.locator("li").nth(3).getByText("Apple Watch Hermès Series 12")).toBeVisible();
    await expect(firstShelf.locator("li").nth(4).getByText("Apple Watch Hermès Ultra 4")).toBeVisible();
    await expect(firstShelf.locator("li").nth(5).getByText("Which Apple Watch is right for you?")).toBeVisible();
    await expect(firstShelf.locator("li").nth(6).getByText("Explore all Apple Watch accessories.")).toBeVisible();
    // a new-model Buy pill deep-links and focuses the working configurator
    // (the bag flow itself is pinned by the earlier store walk)
    const seCard = firstShelf.locator("li").filter({ hasText: "Apple Watch SE 3" }).first();
    await expect(seCard.getByRole("link", { name: "Buy Apple Watch SE 3" })).toHaveAttribute("href", "#/product/apple-watch-se-3?buy");
    await seCard.getByRole("link", { name: "Buy Apple Watch SE 3" }).click();
    await expect(page).toHaveURL(/#\/product\/apple-watch-se-3\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
    await expect(page.getByRole("heading", { level: 1, name: "Buy Apple Watch SE\u00A03" })).toBeVisible();
    // the measured option groups render: Finish / Case size / Strap (the
    // reference's measured configurator panel)
    await expect(page.locator("legend", { hasText: "Finish" })).toBeVisible();
    await expect(page.locator("legend", { hasText: "Case size" })).toBeVisible();
    await expect(page.locator("legend", { hasText: "Strap" })).toBeVisible();
    await expect(page.locator("label", { hasText: "Midnight" })).toBeVisible();
    await expect(page.locator("label", { hasText: "Starlight" })).toBeVisible();
    await expect(page.locator("label", { hasText: "40mm" })).toBeVisible();
    await expect(page.locator("label", { hasText: "44mm" })).toBeVisible();
    // the flyout family links re-route to the new product pages (the
    // exact-name rule — the info placeholders de-list; exact: true for
    // family uniformity, the s28 lesson applied from birth)
    await page.goto("/#/watch");
    await page.locator("a.globalnav-link", { hasText: "Watch" }).hover();
    const flyout = page.locator("#flyout-watch");
    await expect(flyout.getByRole("link", { name: "Apple Watch Ultra 4", exact: true })).toHaveAttribute("href", "#/product/apple-watch-ultra-4");
    await expect(flyout.getByRole("link", { name: "Apple Watch SE 3", exact: true })).toHaveAttribute("href", "#/product/apple-watch-se-3");
    await expect(flyout.getByRole("link", { name: "Apple Watch Nike", exact: true })).toHaveAttribute("href", "#/info/apple-watch-nike");
    await expect(flyout.getByRole("link", { name: "Apple Watch Hermès", exact: true })).toHaveAttribute("href", "#/info/apple-watch-herm-s");
    // the marketing watch page's line-up tiles convert to product destinations
    const ultraTile = page.locator(".marketing-tile").filter({ hasText: "Apple Watch Ultra 4" }).first();
    await expect(ultraTile.locator(".link-cta")).toHaveAttribute("href", "#/product/apple-watch-ultra-4");
    await expect(ultraTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/apple-watch-ultra-4?buy");
    const seTile = page.locator(".marketing-tile").filter({ hasText: "Apple Watch SE 3" }).first();
    await expect(seTile.locator(".link-cta")).toHaveAttribute("href", "#/product/apple-watch-se-3");
    await expect(seTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/apple-watch-se-3?buy");
  });

  test("the buy-home first shelf renders the full measured line-up with working configurators (F-10)", async ({ page }) => {
    // Session-30 F-10 parity surface: the reference's buy-home "Apple Home."
    // shelf carries four models + the accessories card (no compare card —
    // the reference's home shelf ships none). The clone's home catalog now
    // carries all four — every product card is a working configurator (the
    // production-superset direction).
    await page.goto("/#/store/home");
    const firstShelf = page.locator(".rail-scroller").first();
    await expect(firstShelf.locator("li")).toHaveCount(5);
    // the measured card order (fresh .scratch/s30 capture)
    await expect(firstShelf.locator("li").nth(0).getByText("Apple HomeView")).toBeVisible();
    await expect(firstShelf.locator("li").nth(1).getByText("Apple TV 4K")).toBeVisible();
    await expect(firstShelf.locator("li").nth(2).getByText("HomePod mini 2")).toBeVisible();
    await expect(firstShelf.locator("li").nth(3).getByText("HomePod", { exact: true })).toBeVisible();
    await expect(firstShelf.locator("li").nth(4).getByText("Explore all smart home accessories.")).toBeVisible();
    // a new-model Buy pill deep-links and focuses the working configurator
    // (the bag flow itself is pinned by the earlier store walk)
    const miniCard = firstShelf.locator("li").filter({ hasText: "HomePod mini 2" }).first();
    await expect(miniCard.getByRole("link", { name: "Buy HomePod mini 2" })).toHaveAttribute("href", "#/product/homepod-mini-2?buy");
    await miniCard.getByRole("link", { name: "Buy HomePod mini 2" }).click();
    await expect(page).toHaveURL(/#\/product\/homepod-mini-2\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
    await expect(page.getByRole("heading", { level: 1, name: "Buy HomePod\u00A0mini\u00A02" })).toBeVisible();
    // the measured option group renders: Colour — the reference's five
    // finishes (the reference's measured configurator panel)
    await expect(page.locator("legend", { hasText: "Colour" })).toBeVisible();
    await expect(page.locator("label", { hasText: "White" })).toBeVisible();
    await expect(page.locator("label", { hasText: "Pink" })).toBeVisible();
    await expect(page.locator("label", { hasText: "Blue" })).toBeVisible();
    await expect(page.locator("label", { hasText: "Green" })).toBeVisible();
    await expect(page.locator("label", { hasText: "Midnight" })).toBeVisible();
    // the flyout family links re-route to the new product pages (the
    // exact-name rule — mini 2's info placeholder de-lists; exact: true for
    // the prefix family, the s28 lesson applied from birth: "HomePod" is a
    // prefix of "HomePod mini 2")
    await page.goto("/#/home");
    await page.locator("a.globalnav-link", { hasText: "Home" }).hover();
    const flyout = page.locator("#flyout-home");
    await expect(flyout.getByRole("link", { name: "HomePod", exact: true })).toHaveAttribute("href", "#/product/homepod");
    await expect(flyout.getByRole("link", { name: "HomePod mini 2", exact: true })).toHaveAttribute("href", "#/product/homepod-mini-2");
    await expect(flyout.getByRole("link", { name: "Apple HomeView", exact: true })).toHaveAttribute("href", "#/product/apple-homeview");
    // the marketing home page's line-up tiles convert to product destinations
    // (the tagline anchors disambiguate the two HomePod tiles)
    const miniTile = page.locator(".marketing-tile").filter({ hasText: "Room-filling sound in a compact design." }).first();
    await expect(miniTile.locator(".link-cta")).toHaveAttribute("href", "#/product/homepod-mini-2");
    await expect(miniTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/homepod-mini-2?buy");
    const homepodTile = page.locator(".marketing-tile").filter({ hasText: "Immersive, high-fidelity audio. Profound sound." }).first();
    await expect(homepodTile.locator(".link-cta")).toHaveAttribute("href", "#/product/homepod");
    await expect(homepodTile.locator(".marketing-buy-pill")).toHaveAttribute("href", "#/product/homepod?buy");
  });

  test("the airpods marketing page renders the full measured line-up with working configurators (F-11)", async ({ page }) => {
    // Session-31 F-11 parity surface: the reference's /sg/airpods/ family
    // sells four models (the measured compare columns — AirPods 5, the
    // Wireless Charging Case variant, Pro 3, Max 2). The clone's airpods
    // catalog now carries all four — the LAST category gap closed; every
    // hero and compare column is a working configurator (the production-
    // superset direction).
    await page.goto("/#/store/airpods");
    // the three measured heroes render with the catalog-derived prices (the
    // measured price strings dropped, D10 — the reference quotes
    // "Starting at S$199"/"S$749", the clone derives S$99 / From S$649)
    const heroes = page.locator(".airpods-hero");
    await expect(heroes).toHaveCount(3);
    await expect(heroes.filter({ hasText: "AirPods 5" }).first().getByText("S$99")).toBeVisible();
    await expect(heroes.filter({ hasText: "AirPods Pro 3" }).first().getByText("S$349")).toBeVisible();
    await expect(heroes.filter({ hasText: "AirPods Max 2" }).first().getByText("From S$649")).toBeVisible();
    // a new-model hero Buy deep-links and focuses the working configurator
    await heroes.filter({ hasText: "AirPods Max 2" }).first().getByRole("link", { name: "Buy AirPods Max 2" }).click();
    await expect(page).toHaveURL(/#\/product\/airpods-max-2\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
    await expect(page.getByRole("heading", { level: 1, name: "Buy AirPods Max 2" })).toBeVisible();
    // the measured option group renders: Colour — the reference's five
    // finishes (the reference's measured configurator panel)
    await expect(page.locator("legend", { hasText: "Colour" })).toBeVisible();
    for (const finish of ["Purple", "Blue", "Midnight", "Starlight", "Orange"]) {
      await expect(page.locator("label", { hasText: finish })).toBeVisible();
    }
    // the full bag walk: pick the measured Purple finish, add, open the bag
    // popover, the line carries the clone-honest derived price
    await page.locator("label", { hasText: "Purple" }).click();
    await page.getByRole("button", { name: "Add to Bag" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Added AirPods Max 2" })).toBeVisible();
    await page.getByRole("button", { name: /Shopping Bag/ }).click();
    await expect(page.locator("#bag-popover", { hasText: "AirPods Max 2" })).toBeVisible();
    await expect(page.locator("#bag-popover", { hasText: "Purple · Qty 1" })).toBeVisible();
    await expect(page.locator("#bag-popover", { hasText: "S$649" })).toBeVisible();
    // the compare module's new columns deep-link their configurators (the
    // reference's own two AirPods 5 Buy destinations — with and without the
    // wireless charging case — land on the clone's two configurators)
    await page.goto("/#/store/airpods");
    const compare = page.locator(".airpods-compare-column");
    await expect(compare).toHaveCount(4);
    await expect(compare.filter({ hasText: "AirPods 5" }).first().getByRole("link", { name: "Buy AirPods 5" })).toHaveAttribute("href", "#/product/airpods-5?buy");
    await expect(compare.filter({ hasText: "AirPods 5 Wireless Charging Case" }).first().getByRole("link", { name: "Buy AirPods 5 Wireless Charging Case" })).toHaveAttribute("href", "#/product/airpods-5-with-wireless-charging-case?buy");
    // the chapternav chips re-route to the product pages (the Pro chip's
    // own convention)
    await expect(page.locator(".airpods-chapternav a", { hasText: "AirPods" }).first()).toHaveAttribute("href", "#/product/airpods-5");
    await expect(page.locator(".airpods-chapternav a", { hasText: "AirPods Max" }).first()).toHaveAttribute("href", "#/product/airpods-max-2");
    // the flyout's shop rows re-route to the product pages (the Pro 3 row's
    // own convention — the info placeholders de-list)
    await page.goto("/#/home");
    await page.locator("a.globalnav-link", { hasText: "AirPods" }).hover();
    const flyout = page.locator("#flyout-airpods");
    await expect(flyout.getByRole("link", { name: "Shop AirPods 5", exact: true })).toHaveAttribute("href", "#/product/airpods-5");
    await expect(flyout.getByRole("link", { name: "Shop AirPods Pro 3", exact: true })).toHaveAttribute("href", "#/product/airpods-pro-3");
    await expect(flyout.getByRole("link", { name: "Shop AirPods Max 2", exact: true })).toHaveAttribute("href", "#/product/airpods-max-2");
    await expect(flyout.getByRole("link", { name: "AirPods 5", exact: true })).toHaveAttribute("href", "#/product/airpods-5");
    await expect(flyout.getByRole("link", { name: "AirPods Max 2", exact: true })).toHaveAttribute("href", "#/product/airpods-max-2");
    // the search finds the new models (the catalog seam derives
    // automatically)
    await page.goto("/#/store");
    await page.getByRole("button", { name: "Search apple.com" }).click();
    await page.getByRole("searchbox").fill("AirPods Max");
    await expect(page.locator("#search-panel a", { hasText: "AirPods Max 2" })).toBeVisible();
    await page.getByRole("searchbox").fill("Wireless Charging Case");
    await expect(page.locator("#search-panel a", { hasText: "AirPods 5 with Wireless Charging Case" })).toBeVisible();
  });

  test("over-long rail labels navigate to their info page, not the 404", async ({ page }) => {
    // S10-1 regression pin: nine session-9 rail labels slugify past the
    // router's old 60-char cap and landed on the 404 page; the cap now
    // covers every measured label (longest 126) and the round-trip specs
    // guard the boundary. F-15 (s35): the Beats 360 Pink card's store-rail
    // home (the "Colourful finds." rail) de-listed with the rail — the
    // card lives on in the per-category accessories grids (session-12),
    // so the pin targets the mac accessories view now.
    await page.goto("/#/store/mac/accessories");
    // the curated grid is tabbed (the WAI-ARIA tabs pattern) — the Beats 360
    // Pink card lives on the "Mac Must-Haves" tab (index 2), not the default
    await page.getByRole("tab", { name: "Mac Must-Haves" }).click();
    const card = page
      .locator(".accessories-curated-card")
      .filter({ hasText: "Beats 360 Over‑Ear Headphones – Pink" })
      .first();
    // the curated grid lazy-renders — bring the card into view first
    await card.scrollIntoViewIfNeeded();
    await card.locator("a").first().click();
    await expect(page).toHaveURL(/#\/info\/beats-360-over-ear-headphones-pink-with-pink-performance-knit-cushions$/);
    await expect(page.getByRole("heading", { level: 1, name: "Beats 360 Over‑Ear Headphones – Pink with Pink Performance Knit Cushions" })).toBeVisible();
  });

  test("airpods page renders the measured marketing model with the configurator deep link", async ({ page }) => {
    // Session-11 parity surface (D14): the nav's AirPods destination is the
    // reference's /sg/airpods/ marketing family — chapternav → sr-only h1 →
    // three heroes → compare → consider → music, with the superset below.
    await page.goto("/#/store/airpods");
    await expect(page).toHaveTitle("AirPods - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "AirPods", exact: true })).toBeAttached();
    const chapternav = page.locator(".airpods-chapternav");
    await expect(chapternav.getByRole("link")).toHaveCount(6);
    await expect(chapternav.getByRole("link", { name: "Compare" })).toHaveAttribute("href", "#/info/compare-airpods");
    const headlines = page.locator(".airpods-hero-headline");
    await expect(headlines).toHaveCount(3);
    await expect(headlines.first()).toHaveText("AirPods 5");
    await expect(headlines.nth(1)).toHaveText("AirPods Pro 3");
    await expect(headlines.nth(2)).toHaveText("AirPods Max 2");
    await expect(page.getByRole("heading", { name: "Compare AirPods models" })).toBeVisible();
    await expect(page.locator(".airpods-compare-column")).toHaveCount(4);
    await expect(page.getByRole("heading", { name: "Get to know AirPods." })).toBeVisible();
    await expect(page.locator(".airpods-feature-card")).toHaveCount(5);
    // D12: the catalog-matched hero's Buy deep-links the working configurator.
    const proHero = page.locator(".airpods-hero").nth(1);
    await expect(proHero.getByRole("link", { name: "Buy AirPods Pro 3" })).toHaveAttribute("href", "#/product/airpods-pro-3?buy");
    await proHero.getByRole("link", { name: "Buy AirPods Pro 3" }).click();
    await expect(page).toHaveURL(/#\/product\/airpods-pro-3\?buy$/);
    await expect(page.locator("#configure-heading")).toBeFocused();
  });

  test("accessories page renders the measured grid model with catalog-matched cards", async ({ page }) => {
    // Session-11 parity surface (D15): the reference's
    // /sg/shop/accessories/all — chapternav → gallery → curated tabs → value
    // props → index nav, with the superset below.
    await page.goto("/#/store/accessories");
    await expect(page).toHaveTitle("Accessories - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Accessories", exact: true })).toBeVisible();
    await expect(page.locator(".accessories-chapternav a")).toHaveCount(9);
    await expect(page.getByRole("heading", { name: "Say hello to what’s new." })).toBeVisible();
    await expect(page.locator(".accessories-gallery-card")).toHaveCount(8);
    await expect(page.getByRole("heading", { name: "Our top picks. Their next favourites." })).toBeVisible();
    // The gallery's Apple TV 4K Buy CTA routes to the clone's product page.
    const tvCard = page.locator(".accessories-gallery-card").filter({ hasText: "Apple TV 4K" });
    await expect(tvCard.getByRole("link", { name: "Buy Apple TV 4K" })).toHaveAttribute("href", "#/product/apple-tv-4k?buy");
    // The value props + the index nav.
    await expect(page.getByRole("heading", { name: "Why Apple is the best place to buy accessories." })).toBeVisible();
    await expect(page.locator(".accessories-value-props li")).toHaveCount(4);
    await expect(page.getByRole("heading", { name: "Shop by Product" })).toBeVisible();
    await expect(page.locator(".accessories-index-nav a")).toHaveCount(24);
    // The superset grid follows (the working store below).
    await expect(page.getByRole("heading", { name: "All products." })).toBeVisible();
  });

  test("accessories curated tabs switch panels and catalog-matched cards route to products", async ({ page }) => {
    // The WAI-ARIA tabs pattern (session-11): five tabs over the measured
    // card sets; the three catalog-matched cards derive their prices (D10)
    // and route to the clone's product pages.
    await page.goto("/#/store/accessories");
    const tabs = page.locator(".accessories-tab");
    await expect(tabs).toHaveCount(5);
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    // The Holiday Picks panel carries its measured 11 items.
    await expect(page.locator("#accessories-panel-0 .accessories-curated-card")).toHaveCount(11);
    // Switch to Travel Ready: the AirTag 4 pack card routes to the product
    // page and quotes the catalog's price (S$135, not the reference's S$149
    // — the money seam's whole-price grammar drops the cents).
    await tabs.nth(2).click();
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    const airTagCard = page.locator("#accessories-panel-2 .accessories-curated-card").filter({ hasText: "AirTag 4 pack" });
    await expect(airTagCard.getByText("S$135")).toBeVisible();
    await expect(airTagCard.locator("a")).toHaveAttribute("href", "#/product/airtag-4-pack");
    // Keyboard operation: ArrowLeft from Travel Ready lands on Colourful Finds.
    await tabs.nth(2).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#accessories-panel-1 .accessories-curated-card")).toHaveCount(11);
  });

  test("the accessories chapternav ships the reference's measured re-family column chips (F-24, live census 2026-12-02)", async ({ page }) => {
    // The reference's /sg/shop/accessories/all re-chapternav: every chip is
    // an icon (h 64) above the 14px/600 label in a grid layout — chip h 92,
    // a-to-a gap 40, single row with the inner scroll container scrolling
    // at mobile widths (scrollW 1137 at 390 on the reference).
    await page.goto("/#/store/accessories");
    await page.setViewportSize({ width: 1440, height: 900 });
    const chip = page.locator(".accessories-chapternav a.chapternav-chip-store").first();
    await expect(chip).toHaveCSS("display", "grid");
    await expect(chip).toHaveCSS("padding", "0px");
    await expect(chip).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    const icon = chip.locator(".chapternav-icon");
    await expect(icon).toHaveCSS("height", "64px");
    const label = chip.locator(".chapternav-label");
    await expect(label).toHaveCSS("font-size", "14px");
    await expect(label).toHaveCSS("font-weight", "600");
    await expect(label).toHaveCSS("letter-spacing", "-0.224px");
    await expect(label).toHaveCSS("color", "rgba(0, 0, 0, 0.8)");
    expect(Math.round((await chip.boundingBox())!.height)).toBe(92);
    // the a-to-a gap is a constant 40px, one row
    const boxes = await page.locator(".accessories-chapternav a.chapternav-chip-store").evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, w: r.width, y: Math.round(r.y) };
      }),
    );
    expect(boxes).toHaveLength(9);
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i]!.y).toBe(boxes[0]!.y);
      expect(boxes[i]!.x - (boxes[i - 1]!.x + boxes[i - 1]!.w)).toBe(40);
    }
    // the single-row scroll strip at mobile: the inner items container
    // scrolls (the reference's re-chapternav-items, overflow scroll)
    await page.setViewportSize({ width: 390, height: 844 });
    const strip = await page.evaluate(() => {
      const items = document.querySelector(".accessories-chapternav-items");
      if (!items) return null;
      const rows = new Set<number>();
      for (const a of items.querySelectorAll("a")) rows.add(Math.round(a.getBoundingClientRect().y));
      return { overflowX: getComputedStyle(items).overflowX, scrollable: items.scrollWidth > items.clientWidth + 2, rows: rows.size };
    });
    expect(strip?.overflowX).toBe("auto");
    expect(strip?.scrollable).toBe(true);
    expect(strip?.rows).toBe(1);
    // the mobile chip grows to the 100px form (the reference's own 72px
    // icon + label at 390)
    expect(Math.round((await page.locator(".accessories-chapternav a.chapternav-chip-store").first().boundingBox())!.height)).toBe(100);
  });

  test("the store accessories top structure ships the reference's measured marcom header (F-25, live census 2026-12-01/02)", async ({ page }) => {
    // The reference's /sg/shop/accessories/all header, measured live at
    // 1440/834/390 (re-measured 2026-12-02 for the s45 audit's M-1): the h1
    // at the marcom band's left edge in the 80/64/48px family (the marketing
    // top's own type scale, the tall/flush mobile form), the top matrix
    // gnav-bottom→h1-top 80/80/56, the right-section (the two specialist
    // links, 17px/400 #06c) beside the h1 at ≥735 (the reference ships it
    // beside at 735 AND 834 — re-measured live; the D49 record's "≥835"
    // wording was imprecise) and stacked below at mobile, the composed gap to
    // the chapternav strip 65/65/53, and the header band's own width matrix
    // 1260 @ x 90 / 730 @ x 52 / 341 @ x 24.
    await page.goto("/#/store/accessories");
    await page.setViewportSize({ width: 1440, height: 900 });
    const h1 = page.locator(".accessories-h1");
    await expect(h1).toHaveText("Accessories");
    await expect(h1).toHaveCSS("font-size", "80px");
    await expect(h1).toHaveCSS("font-weight", "600");
    await expect(h1).toHaveCSS("line-height", "84px");
    await expect(h1).toHaveCSS("letter-spacing", "-1.2px");
    const band = page.locator(".accessories-top-content");
    const bandBox = await band.boundingBox();
    expect(Math.round(bandBox!.x)).toBe(90);
    expect(Math.round(bandBox!.width)).toBe(1260);
    const h1Box = await h1.boundingBox();
    expect(Math.round(h1Box!.x)).toBe(90);
    expect(Math.round(h1Box!.y)).toBe(124); // the top matrix: gnav 44 + 80
    // the right-section: the two specialist links beside the h1, first row
    // 13px below the h1's top, right-aligned at the band's right side
    const aside = page.locator(".accessories-header-aside");
    const chat = aside.getByRole("link", { name: "Connect with a Specialist" });
    await expect(chat).toHaveAttribute("href", "#/info/connect-with-a-specialist");
    await expect(aside.getByRole("link", { name: "Find an Apple Store" })).toHaveAttribute("href", "#/info/find-an-apple-store");
    await expect(chat).toHaveCSS("font-size", "17px");
    await expect(chat).toHaveCSS("font-weight", "400");
    await expect(chat).toHaveCSS("color", "rgb(0, 102, 204)");
    const chatBox = await chat.boundingBox();
    expect(Math.round(chatBox!.y - h1Box!.y)).toBe(13);
    // the composed gap: the h1 bottom → the chapternav strip top 65
    const chip = page.locator(".accessories-chapternav a.chapternav-chip-store").first();
    const chipBox = await chip.boundingBox();
    expect(Math.round(chipBox!.y - (h1Box!.y + h1Box!.height))).toBe(65);
    // the chapternav band at tablet: the marcom 730px band @ x 52
    await page.setViewportSize({ width: 834, height: 1216 });
    await expect(h1).toHaveCSS("font-size", "64px");
    await expect(h1).toHaveCSS("line-height", "68px");
    await expect(h1).toHaveCSS("letter-spacing", "-0.576px");
    const nav = page.locator("nav.accessories-chapternav");
    const navBoxT = await nav.boundingBox();
    expect(Math.round(navBoxT!.x)).toBe(52);
    expect(Math.round(navBoxT!.width)).toBe(730);
    // the s45-audit M-1 pay — the tablet aside pin (unpinned until now): the
    // right-section stays BESIDE the h1 at 834 (re-measured live 2026-12-02:
    // the reference ships it beside at 834 — asideX 475, the first row 5px
    // below the h1's top — and at 735 too; the stacked form is the mobile
    // breakpoint's own, ≤734)
    const h1BoxT = await h1.boundingBox();
    const chatBoxT = await chat.boundingBox();
    expect(chatBoxT!.x).toBeGreaterThan(h1BoxT!.x + 300); // beside, right side
    expect(Math.round(chatBoxT!.y - h1BoxT!.y)).toBe(5); // +5px tablet offset
    expect(chatBoxT!.y).toBeLessThan(h1BoxT!.y + h1BoxT!.height);
    // mobile: the 48px h1 family, the aside stacked below (18px under the h1),
    // the 24px band gutters, the composed gap 53
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(h1).toHaveCSS("font-size", "48px");
    await expect(h1).toHaveCSS("line-height", "52.0077px");
    await expect(h1).toHaveCSS("letter-spacing", "-0.144px");
    const h1BoxM = await h1.boundingBox();
    expect(Math.round(h1BoxM!.x)).toBe(24);
    // the stacked right-section: the first link's box sits 18px under the h1
    // (the aside's own padding lives inside its border box)
    const chatBoxM = await chat.boundingBox();
    expect(Math.round(chatBoxM!.y - (h1BoxM!.y + h1BoxM!.height))).toBe(18);
    const navBoxM = await nav.boundingBox();
    expect(Math.round(navBoxM!.x)).toBe(24);
    // the s45-audit I-1 pay — the mobile band width pin (the clone's own
    // 342px arithmetic: 390 − 2 × 24px gutters, the nav's 2px escape from
    // the shell's 22px; the docs' "341" figure is the marketing family's
    // container convention — this pin pins the runtime width)
    expect(Math.round(navBoxM!.width)).toBe(342);
    const chipBoxM = await chip.boundingBox();
    // the s45-audit L-5 pay — the row pitch pinned directly (the reference's
    // two right-section rows land 37px apart, not merely in order)
    const storeBoxM = await page
      .locator(".accessories-header-aside")
      .getByRole("link", { name: "Find an Apple Store" })
      .boundingBox();
    expect(Math.round(storeBoxM!.y - chatBoxM!.y)).toBe(37);
    const asideBoxM = await aside.boundingBox();
    expect(Math.round(chipBoxM!.y - (asideBoxM!.y + asideBoxM!.height))).toBe(53);
  });

  test("the per-category accessories pages carry the measured top structure + the vision tight variant (F-25)", async ({ page }) => {
    // The reference's /sg/shop/{cat}/accessories headers: the same h1 family
    // at the band edge with NO right-section, and the per-page gap matrices —
    // six pages at 60/60/46, the vision page's own tighter 51/51/37 (its h1
    // also wraps at tablet). The vision h1 carries the reference's NBSP join.
    await page.goto("/#/store/mac/accessories");
    await page.setViewportSize({ width: 1440, height: 900 });
    const h1 = page.locator(".accessories-h1");
    await expect(h1).toHaveText("Mac Accessories");
    await expect(h1).toHaveCSS("font-size", "80px");
    await expect(h1).toHaveCSS("line-height", "84px");
    const h1Box = await h1.boundingBox();
    expect(Math.round(h1Box!.x)).toBe(90);
    expect(Math.round(h1Box!.y)).toBe(124);
    expect(await page.locator(".accessories-header-aside").count()).toBe(0);
    const chip = page.locator(".accessories-chapternav a.chapternav-chip-store").first();
    const chipBox = await chip.boundingBox();
    expect(Math.round(chipBox!.y - (h1Box!.y + h1Box!.height))).toBe(60);
    // vision: the tighter gap 51 + the NBSP h1 form — the s45-audit L-1 pay:
    // toHaveText normalizes NBSP on both sides (JS \s matches U+00A0), so the
    // byte pin reads textContent directly instead
    await page.goto("/#/store/vision/accessories");
    const vH1 = page.locator(".accessories-h1");
    expect(await vH1.evaluate((el) => el.textContent)).toBe("Apple Vision\u00A0Pro Accessories");
    const vBox = await vH1.boundingBox();
    const vChip = page.locator(".accessories-chapternav a.chapternav-chip-store").first();
    expect(Math.round((await vChip.boundingBox())!.y - (vBox!.y + vBox!.height))).toBe(51);
    // mobile: the mac gap 46 + the 2-line h1 wrap
    await page.goto("/#/store/mac/accessories");
    await page.setViewportSize({ width: 390, height: 844 });
    const h1BoxM = await h1.boundingBox();
    expect(Math.round(h1BoxM!.height)).toBe(104); // the 2-line wrap (2 × 52)
    expect(Math.round((await chip.boundingBox())!.y - (h1BoxM!.y + h1BoxM!.height))).toBe(46);
  });

  test("the store chapternav band escape is pinned at the ≥1300 guard (the s44 audit's M-1)", async ({ page }) => {
    // F-24's band escape: the store band is the marcom 1260px width @ x 90 at
    // wide viewports (a constant −140px at the shell's 1024), guarded to
    // ≥1300 so the escaped band never exceeds the viewport. The M-1 audit
    // pin: the escape's own runtime behavior (on at 1440, OFF at 1299).
    await page.goto("/#/store/accessories");
    await page.setViewportSize({ width: 1440, height: 900 });
    const nav = page.locator("nav.accessories-chapternav");
    await expect(nav).toHaveCSS("margin-left", "-140px");
    const box = await nav.boundingBox();
    expect(Math.round(box!.x)).toBe(90);
    expect(Math.round(box!.width)).toBe(1260);
    // just under the guard: the escape is off, the band rides the shell
    await page.setViewportSize({ width: 1299, height: 900 });
    await expect(nav).toHaveCSS("margin-left", "0px");
    const boxNarrow = await nav.boundingBox();
    expect(Math.round(boxNarrow!.width)).toBeLessThan(1000);
  });

  test("per-category accessories grid renders the measured model (session-12 D16)", async ({ page }) => {
    // The reference's /sg/shop/mac/accessories — the same grid family with
    // per-category content: h1 → 9 chips → gallery → 4 tabs → value props →
    // index nav, with the superset below.
    await page.goto("/#/store/mac/accessories");
    await expect(page).toHaveTitle("Shop Mac Accessories - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Mac Accessories", exact: true })).toBeVisible();
    await expect(page.locator(".accessories-chapternav a")).toHaveCount(9);
    await expect(page.getByRole("heading", { name: "Just in for Mac." })).toBeVisible();
    await expect(page.locator(".accessories-gallery-card")).toHaveCount(2);
    await expect(page.getByRole("heading", { name: "More to love for Mac." })).toBeVisible();
    const tabs = page.locator(".accessories-tab");
    await expect(tabs).toHaveCount(4);
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    // the Gear Up panel carries its measured 12 items (11 cards + 1 promo)
    await expect(page.locator("#accessories-panel-0 .accessories-curated-card")).toHaveCount(12);
    await expect(page.locator(".accessories-value-props li")).toHaveCount(3);
    await expect(page.locator(".accessories-index-nav a")).toHaveCount(21);
    // the index-nav "Shop by Product" group routes the device links to the
    // per-category grids (D16) — and the superset grid follows below
    const iPhoneIndexLink = page.locator(".accessories-index-nav a").filter({ hasText: /^iPhone$/ });
    await expect(iPhoneIndexLink).toHaveAttribute("href", "#/store/iphone/accessories");
    await expect(page.getByRole("heading", { name: "All products." })).toBeVisible();
    // the index-nav iPhone link navigates to its per-category grid
    await iPhoneIndexLink.click();
    await expect(page).toHaveTitle("Shop iPhone Accessories - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "iPhone Accessories", exact: true })).toBeVisible();
    await expect(page.locator(".accessories-tab")).toHaveCount(5);
  });

  test("per-category grid derives catalog prices where the reference contradicts them (D10)", async ({ page }) => {
    // The reference's Home accessories page quotes S$399 for the Apple TV 4K
    // curated card and its gallery Buy CTA — this clone's catalog says From
    // S$229 (the reference's string is a functional lie here; the card
    // derives, always).
    await page.goto("/#/store/home/accessories");
    await expect(page).toHaveTitle("Home Accessories - Apple (Singapore)");
    await expect(page.getByRole("heading", { level: 1, name: "Home Accessories", exact: true })).toBeVisible();
    // the Home Essentials panel (first tab) carries the Apple TV 4K card
    const tvCard = page.locator("#accessories-panel-0 .accessories-curated-card").filter({ hasText: "Apple TV 4K" });
    await expect(tvCard.getByText("From S$229")).toBeVisible();
    await expect(tvCard.locator("a")).toHaveAttribute("href", "#/product/apple-tv-4k");
    // the gallery card's Buy CTA deep-links the working configurator (D12)
    const tvGallery = page.locator(".accessories-gallery-card").filter({ hasText: "Apple TV 4K" });
    await expect(tvGallery.getByRole("link", { name: "Buy Apple TV 4K" })).toHaveAttribute("href", "#/product/apple-tv-4k?buy");
  });

  test("in-app Buy CTA keeps the configurator heading focused", async ({ page }) => {
    // In-app navigation into ?buy (not a fresh load): the Configurator's
    // heading must own focus — the shell's <main> focus reset must not
    // steal it back on this path. F-15 (s35): the iPhone Duo hero tile's
    // Buy CTA went with the merged tile — the first promo tile's Buy CTA
    // carries the same deep-link contract.
    await page.goto("/");
    await page.getByRole("link", { name: "Buy, Apple HomeView" }).first().scrollIntoViewIfNeeded();
    await page.getByRole("link", { name: "Buy, Apple HomeView" }).first().click();
    await expect(page).toHaveURL(/#\/product\/apple-homeview\?buy$/);
    await expect(page.locator("#configure-heading")).toBeVisible();
    expect(await page.evaluate(() => document.activeElement?.id)).toBe("configure-heading");
    // The popstate path (back, then forward) re-enters the same ?buy route
    // through the hash router without a shell focus steal.
    await page.goBack();
    // Back lands on the bare entry URL (the browser collapses the hash);
    // the app renders home.
    await expect(page.getByRole("heading", { name: /Gifts they/ })).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL(/#\/product\/apple-homeview\?buy$/);
    await expect(page.locator("#configure-heading")).toBeVisible();
    expect(await page.evaluate(() => document.activeElement?.id)).toBe("configure-heading");
  });

  test("?buy on a ghost product still resets focus to main (404 path)", async ({ page }) => {
    // The App.tsx focus gate's false branch: an in-app navigation to an
    // unknown product id degrades to not-found, and the shell's standard
    // focus reset runs (the Configurator that would own focus never mounts).
    // Fresh loads never move focus (the effect's isNavigation guard), so the
    // pin drives an in-app hash navigation.
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Gifts they/ })).toBeVisible();
    await page.evaluate(() => {
      window.location.hash = "#/product/ghost?buy";
    });
    await expect(page.getByText("We couldn’t find that page.")).toBeVisible();
    expect(await page.evaluate(() => document.activeElement?.id)).toBe("main");
  });
});
