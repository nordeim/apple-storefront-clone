import { expect, test } from "@playwright/test";

// Session-15 e2e pins — the five goto marketing pages (D18: the reference's
// /sg/shop/{...} family rendered at #/trade-in, #/financing,
// #/personal-setup, #/shopping-help, #/refurbished). The pins cover each
// page's measured model (section sequences, card counts, the FAQ accordion
// state machine, the topic tabs), the D10/D12 superset derivation on the
// refurbished featured grid, and the footer re-routing that lands on the
// five routes.

test("the Trade In page renders its measured model", async ({ page }) => {
  await page.goto("/#/trade-in");
  await expect(page).toHaveTitle("Apple Trade In - Apple (Singapore)");
  await expect(page.getByRole("heading", { level: 1, name: "Trade in. Upgrade. Save. Or recycle it for free." })).toBeVisible();

  // the device chips: the reference's five device types, info-routed (D11)
  await expect(page.getByRole("heading", { name: "Select your device:" })).toBeVisible();
  const chips = page.locator(".goto-device-chip");
  await expect(chips).toHaveCount(5);
  await expect(chips.first()).toHaveAttribute("href", "#/info/smartphone");

  // the three-step process
  await expect(page.getByRole("heading", { name: "Get credit via bank transfer." })).toBeVisible();
  for (const eyebrow of ["STEP 1", "STEP 2", "STEP 3"]) {
    await expect(page.getByText(eyebrow, { exact: true })).toBeVisible();
  }

  // the six quick-answer cards + the five value cards
  await expect(page.getByRole("heading", { name: "Quick answers about trading in online." })).toBeVisible();
  await expect(page.locator(".goto-answer-card")).toHaveCount(6);
  await expect(page.locator(".goto-value-card")).toHaveCount(5);
  // the reference's own heading carries the earth emoji (measured verbatim)
  await expect(page.getByRole("heading", { name: /All the reasons to trade in with Apple\. Including one very big 🌍ne\./ })).toBeVisible();
});

test("the Trade In FAQ accordion filters and expands (the mount/unmount contract)", async ({ page }) => {
  await page.goto("/#/trade-in");
  await expect(page.getByRole("heading", { name: "More questions? More answers." })).toBeVisible();

  // the seven filter chips: All + the six categories (S16-6: the reference's
  // chips are a filter row — toggle buttons with aria-pressed, not tabs)
  const tabs = page.getByLabel("FAQ categories").getByRole("button");
  await expect(tabs).toHaveText([
    "All",
    "Device Eligibility",
    "Device Value and Credit",
    "Timing and Process",
    "Device Prep and Data Transfer",
    "Tracking and Changes",
    "Recycling",
  ]);

  // All shows the six category groups; the filter narrows to one
  // S17-3 (session-17 L-2): pin the S16-6 aria-pressed toggle semantics — the
  // chips are a filter row (pressed = active), not a tablist (aria-selected).
  await expect(tabs.nth(0)).toHaveAttribute("aria-pressed", "true");
  for (const i of [1, 2, 3, 4, 5, 6]) await expect(tabs.nth(i)).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".goto-faq-category")).toHaveCount(6);
  await tabs.nth(6).click();
  await expect(page.locator(".goto-faq-category")).toHaveCount(1);
  await expect(page.locator(".goto-faq-category")).toHaveText("Recycling");
  await expect(tabs.nth(6)).toHaveAttribute("aria-pressed", "true");
  await expect(tabs.nth(0)).toHaveAttribute("aria-pressed", "false");

  // the accordion rows expand/collapse via React state (the v4 contract)
  const row = page.getByRole("button", { name: "Does Apple offer recycling?" });
  await expect(row).toHaveAttribute("aria-expanded", "false");
  await row.click();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Yes. Apple Trade In lets you recycle any Apple device (including devices from Apple-owned brands)")).toBeVisible();
  await row.click();
  await expect(row).toHaveAttribute("aria-expanded", "false");
});

test("the Financing page renders its measured model", async ({ page }) => {
  await page.goto("/#/financing");
  await expect(page).toHaveTitle("0% Interest Instalments for Apple Products - Apple (Singapore)");
  await expect(page.getByRole("heading", { level: 1, name: "Get 0% instalments for up to 24 months." })).toBeVisible();

  // the six partner banks with the measured offers
  await expect(page.getByRole("heading", { name: "Partner Banks" })).toBeVisible();
  const banks = page.locator(".goto-bank-card");
  await expect(banks).toHaveCount(6);
  await expect(banks.first()).toContainText("DBS/POSB");
  await expect(banks.first()).toContainText("0% interest for 12 or 24 months.");
  await expect(banks.last()).toContainText("Trust Bank");
  await expect(banks.last()).toContainText("0% interest for 6, 9 or 12 months.^");

  // the important-information list and the two T&C footnotes
  await expect(page.getByRole("heading", { name: "Important Information" })).toBeVisible();
  await expect(page.locator(".goto-info-item")).toHaveCount(4);
  await expect(page.locator(".goto-footnote-block")).toHaveCount(2);
});

test("the Personal Setup page renders its topic tabs", async ({ page }) => {
  await page.goto("/#/personal-setup");
  await expect(page).toHaveTitle("Personal Setup - Online Personal Sessions - Apple (Singapore)");
  await expect(page.getByRole("heading", { level: 1, name: "Join a Personal Setup session to get your new device ready." })).toBeVisible();

  // the two topic tabs, seven cards each (S16-6: the full tabs pattern —
  // roving tabindex, aria-controls on the active tab only)
  const tabs = page.getByRole("tablist", { name: "Session topics" }).getByRole("tab");
  await expect(tabs).toHaveText(["Setup Focus", "Feature Focus"]);
  await expect(tabs.nth(0)).toHaveAttribute("aria-controls", "goto-setup-panel");
  await expect(tabs.nth(1)).toHaveAttribute("tabindex", "-1");
  // Arrow keys move the active tab (the WAI-ARIA pattern)
  await tabs.nth(0).focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("heading", { name: "Feature Focus. See what your device can do." })).toBeVisible();
  await expect(tabs.nth(1)).toHaveAttribute("aria-controls", "goto-setup-panel");
  await expect(tabs.nth(1)).toHaveAttribute("tabindex", "0");
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("heading", { name: "Setup Focus. Get your new Apple device ready to use." })).toBeVisible();
  await expect(page.locator(".goto-topic-card")).toHaveCount(7);

  // switching tabs swaps the grid (state-driven mounting)
  await tabs.nth(1).click();
  await expect(page.getByRole("heading", { name: "Feature Focus. See what your device can do." })).toBeVisible();
  await expect(page.locator(".goto-topic-card")).toHaveCount(7);
  await expect(page.getByRole("heading", { name: "Gestures" })).toBeVisible();

  // the perks band: the six shop links land on the working store pages
  const perks = page.getByRole("heading", { name: "The perks of buying from Apple." }).locator("..");
  await expect(perks.getByRole("link", { name: "Shop iPhone" })).toHaveAttribute("href", "#/store/iphone");
  await expect(perks.getByRole("link", { name: "Shop Apple Vision Pro" })).toHaveAttribute("href", "#/store/vision");
});

test("the Shopping Help page renders the hub with the order CTA and the 11-category directory", async ({ page }) => {
  await page.goto("/#/shopping-help");
  await expect(page).toHaveTitle("Help - Apple (Singapore)");
  await expect(page.getByRole("heading", { level: 1, name: "How can we help?" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Help yourself." })).toBeVisible();

  // the order CTA lands on the clone's order-status lookup (the superset play)
  await expect(page.getByRole("link", { name: "Go to your order" })).toHaveAttribute("href", "#/support");

  // the 11 categories, info-routed (D11)
  const directory = page.locator(".goto-section").last();
  await expect(directory.getByRole("listitem")).toHaveCount(11);
  await expect(directory.getByRole("link", { name: "Shipping & Pickup" })).toHaveAttribute("href", "#/info/shipping-pickup");
});

test("the Refurbished page derives its featured grid from the clone catalog (D10/D12)", async ({ page }) => {
  await page.goto("/#/refurbished");
  await expect(page).toHaveTitle("Certified Refurbished Products - Apple (Singapore)");
  await expect(page.getByRole("heading", { level: 1, name: "Designed for an encore." })).toBeVisible();

  // the six shop chips; the three clone categories route to the working store
  const chips = page.locator(".goto-device-chip");
  await expect(chips).toHaveCount(6);
  await expect(chips.filter({ hasText: "Mac" })).toHaveAttribute("href", "#/store/mac");
  await expect(chips.filter({ hasText: "Accessories" })).toHaveAttribute("href", "#/store/accessories");

  // the featured grid: three catalog-derived cards with 15% savings
  const featured = page.locator(".goto-featured-card");
  await expect(featured).toHaveCount(3);
  const m6 = featured.filter({ hasText: "Refurbished MacBook Pro" }).first();
  await expect(m6).toContainText("S$1,954.15");
  await expect(m6.getByRole("link", { name: "Learn more" })).toHaveAttribute("href", "#/product/macbook-pro-m6");

  // the trade-in cross-sell routes within the goto family
  const crossSell = page.locator(".goto-plate").filter({ has: page.getByRole("heading", { name: "Apple Trade In" }) });
  await expect(crossSell.getByRole("link", { name: "Learn more" })).toHaveAttribute("href", "#/trade-in");
});

test("the footer and flyout goto links land on the five routes", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo", { name: "Apple footer" });
  await expect(footer.getByRole("link", { name: "Apple Trade In" })).toHaveAttribute("href", "#/trade-in");
  await expect(footer.getByRole("link", { name: "Financing" })).toHaveAttribute("href", "#/financing");
  await expect(footer.getByRole("link", { name: "Certified Refurbished" })).toHaveAttribute("href", "#/refurbished");
  await expect(footer.getByRole("link", { name: "Shopping Help" })).toHaveAttribute("href", "#/shopping-help");

  // navigating: the footer's Trade In link opens the real page
  await footer.getByRole("link", { name: "Apple Trade In" }).click();
  await expect(page).toHaveTitle("Apple Trade In - Apple (Singapore)");
  await expect(page.getByRole("heading", { level: 1, name: "Trade in. Upgrade. Save. Or recycle it for free." })).toBeVisible();
});

test("the mobile menu's Quick Links route to the goto family (Personal Setup)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  // the Store row carries the reference's Quick Links incl. Personal Setup
  await page.getByRole("button", { name: "Store menu" }).click();
  const setupLink = page.locator("#mobile-menu a", { hasText: "Personal Setup" });
  await expect(setupLink).toHaveAttribute("href", "#/personal-setup");
  await setupLink.click();
  await expect(page).toHaveTitle("Personal Setup - Online Personal Sessions - Apple (Singapore)");
  await expect(page.locator("#mobile-menu")).toHaveCount(0);
});

test("no horizontal overflow on the goto routes at 390px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const hash of ["#/trade-in", "#/financing", "#/personal-setup", "#/shopping-help", "#/refurbished"]) {
    await page.goto(`/${hash}`);
    await expect(page.locator("#mobile-menu")).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, hash).toBeLessThanOrEqual(0);
  }
});
