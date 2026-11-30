I'll start by internalizing the operating instructions and then work through this comprehensive task systematically. Let me set up a task list first.
Repo cloned successfully — 3461 files, on `main` branch. Now let me review the key documentation files. Starting with the smaller core docs.
Now let me read README.md and explore the docs structure.
Sessions 1-54 exist. Now let me read the key session docs the user highlighted.
Sessions 53/54 understood — the repo is at S33 cycle complete (2c73c1b). Now let me read the REMEDIATION_PLAN and worklog tails.
Now I have the full picture of the standing workflow — this is the 18th renewal (Session 34 / S34 cycle). Let me read the remaining key docs: the SKILL.md header, PAD revision blocks, and reference-investigation.
I now have a solid understanding of the doc set. Let me validate against the codebase — check the src structure, package.json, and repo skills catalog.
Now validating the codebase against the documented baseline. Installing deps and running the fast gate trio.
Fast trio verified: lint 0 (+3 accepted), typecheck ×2 clean, unit **22 files / 412 tests** — byte-matches the docs. Now verifying build + setting up PostgreSQL.
Build verified: **775.20 kB / 195.00 kB gzip** — byte-matches docs. Now setting up the repo's PostgreSQL contract via `docs/setup_pg_z.sh`.
PostgreSQL 17 contract verified (postgres@app_db @ 127.0.0.1:5432). Updating progress, then launching the increment audit.
The s33 code delta is exactly 2 test files (`src/components/ProductArt.test.tsx`, `src/lib/nbsp-tripwire.test.ts`). Launching the read-only audit subagent, and in parallel reviewing the homenest-store-s reference repo.
Audit returned **0C/0H/1M/2L/4I** — the M-1 finding: the tripwire walk omits the store-rails seam's own labels. Now reviewing homenest-store-s tech-stack patterns and starting the dev server.
homenest-store-s is the Next.js 16 sibling — tech-stack pattern source confirmed (same family conventions: flat ESLint, typecheck ×2, Vitest/Playwright, count lockstep). Now starting the dev server for the parity pass.
Dev server is live on 5173. Now running the mobile-nav standing verification at 390×844 — the critical Tailwind v4 display-toggling check.
Bar geometry byte-equal: logo x=0 w=48, Search@246, Bag@294, Menu@342 — all 48×48 flush right. Now opening the mobile menu.
Mac expansion: 3 sections (Explore Mac / Shop Mac / More from Mac) confirmed; sub-link navigated to #/product/macbook-air. Now the critical **re-open trap check** (Tailwind v4 display-toggling defect).
**Re-open trap check PASSES** — menu cleanly remounts (display=block, visibility=visible, 11 rows/expanders). No Tailwind v4 display-toggling defect. Now the 21-route overflow scan + console error check.
Mobile-nav standing verification: **ALL PASS** (geometry byte-equal, 11 expanders, 3-section Mac expansion, sub-link navigation, re-open trap clear, 20 routes zero overflow, zero console errors). Now the F-14 drift re-measurement against the live reference.
Reference is live — seasonal hero "Gifts they'll love." matches the clone's landed state. Setting the SG locale cookie to suppress the region overlay, then measuring the five buy shelves.
The Continue button went to HK. Setting the cookie properly and navigating back to /sg/.
Overlay dismissed, seasonal state confirmed. Now measuring the five buy shelves on the live reference.
The tile extraction needs the raw-window approach (the s33 lesson: prices hide behind headline levels). Let me extract more carefully.
9-card mac line-up confirmed. Need card 4's price (PROLED XDR Display). Checking it against the clone's catalog.
Mac shelf byte-stable (9 cards, From S$999/1,899/2,699/3,999/2,099/1,299/3,499/2,199/4,499 — matches D33). Now the remaining four buy shelves.
All five buy shelves byte-stable. Now the airpods family and the eleven flyouts.
Prices all present. The names miss on plain indexOf — the NBSP lesson again. Confirming with an NBSP-aware check.
Airpods family byte-stable (NBSP-lesson re-confirmed on home ground). Now the eleven-flyout DOM-side comparison.
The reference renders all flyouts in one mega-container (200 links). Extracting the full structured dump for comparison with the clone's `flyoutSections()`.
Now extracting the clone's flyoutSections() for a programmatic diff.
Building the reference flyout map and running the programmatic diff.
Diffs need boundary verification. Let me extract the reference's flyout structure precisely (headings + per-section link lists).
All three diffs were boundary errors in my reference JSON — the reference's actual DOM: "Certified Refurbished" IS in Shop Special Stores, "Better with iPhone" IS in Mac's More-from, and Support has 3 sections. Fixing the JSON and re-running.
Let me fix the scratch diff script's bug (extra links weren't failing the check) and re-verify rigorously.
**F-14 drift re-measurement: ALL ELEVEN FLYOUTS MATCH** — zero reference drift, the third consecutive zero-drift cycle. Now verifying the sitemap and store chip row.
Chip row 11/11 confirmed (NBSP-normalized). **F-14: zero reference drift across every standing surface.** Now verifying `.env.example` and checking the test-suite configs the user asked about.
All configs verified — vitest/playwright suites present (the user's request was satisfied in earlier cycles), sitemap/SEO implemented, `.env.example` matches. Now running the remaining gate legs (e2e + smoke).
Playwright's browser needs installing in this fresh sandbox. Installing Chromium.
**Full baseline gate GREEN**: lint 0+3 · tc ×2 · unit 22/412 · build 775.20/195.00 · e2e 133/133 · smoke 157/157 · sitemap 594/521 — all byte-match the docs. Now examining the tripwire + store-rails seams to plan the S34 fix tree precisely.
Now checking sentinel uniqueness and the store-rails test's existing pin structure.
The audit's M-1 analysis confirmed. Let me quickly verify the reference's store rails (part of a thorough F-14 sweep) before writing the plan.
Possible drift on the store quick-links strip. Investigating more carefully — dumping the full store page text.
Need to rule out lazy-rendering. Scrolling through the full page and re-dumping.
**REAL DRIFT FOUND** — the reference's store page top region changed: the quick-links strip is now a seasonal "Find gifts they'll love this holiday." band with two CTAs. Let me extract the reference's full rail set to scope the drift.
Substantial rail drift detected. Dumping the clone's STORE_RAILS model for a precise diff.
"The latest.", "Personalisation.", "Holiday picks." rails byte-match. Need the tail rails to complete the comparison.
The rails are byte-stable, but the **store index quick-links strip has drifted**: the reference replaced it with a seasonal band ("Find gifts they'll love this holiday." + two CTAs). Extracting the exact structure of this new band.
The reference's store top: h1 + right-aligned burgundy subhead "Find gifts they'll love this holiday." (28px/600) + two CTAs. Checking the clone's current store top and chip row.
The chip row is stable (9 chips, matches session-8 record; the clone's "All" is its documented superset filter). Let me complete the "Colourful finds." rail check to finish the drift sweep.
"Colourful finds." byte-matches. One detail to verify — the "Only at Apple." rail's sub-descs.
Confirmed: a secondary fidelity gap — the reference carries two sub-descs the clone's model lacks. Extracting the exact card structures for the fix tree.
This is a goldmine — the full measured structure. Checking whether the clone models the bottom "Quick Links" section and the two-line "Only at Apple." cards.
The clone doesn't model the bottom Quick Links section. Extracting its hrefs to complete the F-14 scope.
Extracting complete. Checking the clone's existing modeling for these destinations before writing the plan.
The clone's order lookup lives on the Support page. Quick final check — the home page tile sequence, then I'll write the plan.
Home page byte-stable ("PROLED XDR Display" present, line-wrapped). F-14 measurement complete. Checking the e2e pins that the F-14 tree must update.
Critical discovery: the e2e spec **pins the absence** of those two sub-links — the reference ADDED them since s24 (real drift). Let me check the smoke battery's store probes, then write the plan.
Now checking the reference's mobile layout for the new top band — needed for the responsive model.
The reference's own mobile store page ships horizontal overflow (scrollWidth 1024 vs 390) — the clone's no-overflow pin is a superset improvement, so the band must stack responsively. I have all measurements. Writing the S34 remediation plan.
Plan appended. Now validating it against the codebase — checking the sitemap de-list claims for the old strip labels.
Plan validated: "Shop Gifts" stays seeded (flyout), "Apple Intelligence" de-lists (−1), four new labels join (+4) → predicted 597 routes / 524 info. Now executing S34-1 TDD — RED pins first.
I added both pins and walk calls in one edit — for proper TDD I need to confirm RED first. Temporarily removing the walk calls.
**RED confirmed** — sentinel pins fail without the walk extension. Now GREEN: adding the walk calls.
Missing imports — extending the store-rails import.
GREEN. Measuring the new walk count to update the threshold comment.
**3139 labels** (3068 + 71 — exactly the audit's prediction). Updating the threshold comment and applying the L-1 rename + I-4 exclusions comment.
Let me check the current state of all my intended edits.
All S34-1 edits are in place. Now the I-2 fix — the ProductArt ledger line.
S34-1 complete and GREEN. Now S34-2 (the F-14 feature tree). Reading the store-rails model types first.
Now checking the h1 rendering in StorePage and the routeHref API.
Now implementing the F-14 feature tree with TDD. RED pins first in store-rails.test.ts.
Now adding the RED pins for the two-link cards.
**RED confirmed** — 4 failing tests. Now GREEN: implementing the data model in store-rails.ts.
Now replacing STORE_QUICK_LINKS with the new STORE_TOP_BAND + STORE_PAGE_QUICK_LINKS exports.
Now updating the components. First the StoreRails.tsx render — the sublink and the new sections.
Now replacing the StoreQuickLinks component with StoreTopBand + StorePageQuickLinks.
Now the CSS (in `@layer components`) and the StorePage layout.
Now updating StorePage.tsx — the h1 row layout with the band, and the bottom section placement.
Cleaning up the remaining STORE_QUICK_LINKS references — the tripwire walk and the old unit pins.
Now fixing the remaining store-rails.test.ts references — the old import and the old STORE_QUICK_LINKS describe block.
The ROUTE_RE needs the goto grammar. Extending it with the five goto ids.
The sitemap count-lockstep sentinel fired exactly as predicted: 594 → **597** routes (−1 de-list +4 new). Updating the sitemap spec's pins.
Unit suite GREEN: **22 files / 414 tests**. Now updating the e2e spec — re-pinning the strip test and flipping the absence pins.
Wait — Playwright's `toHaveText` normalizes whitespace (JS `\s` matches NBSP), so the NBSP pin must use raw textContent. Let me check how existing specs pin NBSP text.
Now updating the smoke battery — flipping the absence pin and adding the new surface probes.
Now building and visually verifying the new surfaces on the dev server.
The band renders but sits below the h1 — the reference has it right-aligned BESIDE the h1. Restructuring the h1 row.
Desktop layout correct — h1 left, band right-aligned same row. Now the mobile check.
Mobile stacks cleanly, zero overflow. Now verifying the two-link cards and bottom section render.
All F-14 surfaces verified. Running the full e2e suite + smoke battery.
Nested `<a>` inside `<a>` — invalid HTML and an a11y hazard. Restructuring the two-link card with sibling links (matching the reference's own anatomy).
Updating the CSS for the two-link card anatomy (both links measured 24px/600).
**e2e GREEN: 134/134.** Now the smoke battery.
**Smoke GREEN: 160/160, zero console errors.** Running the complete clean gate in order.
Change set clean. Re-running the mobile-nav standing verification on the remediated tree.
Viewport was still desktop. Setting 390×844 and redoing the mobile verification.
Bar geometry byte-equal (menu was left open from desktop test). Closing and running the full state machine + re-open trap check.
Mobile-nav verification on the final tree: **ALL PASS** (re-open trap clear, 20 routes zero overflow, zero console errors). Now re-capturing the standing screenshot set.
99/99 valid screenshots with content. Re-verifying `.env.example` against the codebase.
`.env.example` verified. Now the docs lockstep sweep — finding all stale counts and the store-page narrative.
Counts swept. Verifying the actual CSS figures I claimed in DEPLOYMENT.md.
Now updating the store-page narrative in README (the quick-links strip description) and checking the SKILL's store-rails figures.
Now adding the PAD v2.23 revision block and the SKILL version bump.
Now updating the PAD §7.1 distribution and §8.1 figures.
The §7.1 table's unit rows are stale (348/59 — the s32-era figures missed by the s33 sweep). Fixing with the current figures.
Historical blocks correctly untouched. Now the SKILL.md version bump — v2.23.0 with the s34 lesson.
Now adding the §12 s34 lesson to the SKILL.
Now the reference-investigation D38 row.
D38 placed correctly. Now the worklog Task 146 and the session log.
Session log written. Now the final verification — checking the change set, cleaning scratch, and re-running the gate.
Change set complete, no stale counts. Running the final full clean gate on the final tree.
Full gate GREEN. Now the atomic commits — first reconstructing the intermediate S34-1-only tripwire state so the fix commit is self-contained and bisectable.
The intermediate state FAILED but the commit went through — bad. Diagnosing and fixing with an amend.
The intermediate state isn't self-contained (esbuild makes the missing import undefined). Resetting and using a clean interlock-aware split.
Bad commit reset cleanly. Now the proper commit sequence — commit 1: the independent I-2 ledger fix.
All 4 atomic commits created, tree clean. Now the SSH-wrapper push — reading the push skill first.
Now executing the SSH-wrapper push sequence. First checking the shim and ssh availability.
The repo bundles the shim as `docs/ssh.sh`. Deploying it outside the repo per the rules.
Dry-run passed (remote @ 2c73c1b, fast-forward to ec925d1). Executing the real push.
**Push complete and verified** — remote main @ ec925d1 == local HEAD, key shredded, tree clean. Final cleanup.
**Session 34 (S34) cycle complete and pushed** — remote `main @ ec925d1` verified equal to local HEAD, operator key shredded, working tree clean.

## What was done

**Workspace & docs**: Fresh clone at `2c73c1b`; all core docs (AGENTS/CLAUDE/README/PAD v2.22/SKILL v2.22.0 + session_53/54, REMEDIATION_PLAN, worklog Task 145) read and validated against the codebase — every baseline gate byte-matched the docs (lint 0+3 · typecheck ×2 · unit 22/412 · build 775.20/195.00 kB · e2e 133 · smoke 157 · sitemap 594/521). PostgreSQL 17.12 contract re-verified via `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432). homenest-store-s pulled as the tech-stack pattern source.

**Audit (read-only subagent, s33 increment)**: **0C/0H/1M/2L/4I** — all six machine-claims Verified (the 3068-label walk replayed exactly). The MEDIUM: the tripwire's home seam (store-rails) was unwalked.

**F-14 drift re-measurement**: zero drift on all standing surfaces (five buy shelves, airpods family, seasonal home, chip row, all seven rails' text, **all eleven flyouts** re-diffed programmatically — MATCH). But the **store index's top band drifted** — the first real drift since F-2..F-11: the seasonal subhead band ("Find gifts they'll love this holiday." with the reference's own NBSP + 2 CTAs) replaced the five-label quick-links strip, the "Only at Apple." cards gained second headline links (previously absence-pinned), and a bottom "Quick Links" section appeared.

**Mobile-nav verification (390×844, before AND after changes)**: ALL PASS — geometry byte-equal, 11 expanders, 3-section Mac expansion, sub-link navigation, **the re-open trap check clear** (React-state mounting — no Tailwind v4 display-toggling defect), zero overflow on 20 routes, zero console errors.

**TDD remediation** (RED confirmed first, then GREEN): S34-1 guard hardening (home seam walked — 3139 labels with sentinels, vacuous pin renamed, ledger + exclusions documented) + S34-2 F-14 re-model (STORE_TOP_BAND with the NBSP subhead, bottom Quick Links routing Order Status → the working Support lookup, two-link cards as sibling links → working goto pages; sitemap 594→597/524, exactly as predicted).

**Final gate — all GREEN**: lint 0+3 · typecheck ×2 · unit **22/414** · build **777.63/195.42 kB** · e2e **134/134** · smoke **160/160** zero console errors · sitemap idempotent. 99/99 screenshots re-captured (valid PNGs). `.env.example` verified.

**Delivery**: 4 atomic commits to main (fix → feat → docs → session log) pushed via the SSH wrapper (dry-run first, remote verified, key shredded). Docs swept in lockstep: PAD v2.23, SKILL v2.23.0 with three new §12 lessons, D38 ledger row, worklog Task 146, session_55.md.

**Deferred debt (unchanged)**: Safari/WebKit + Firefox real-device verification — not executable in this sandbox (headless Chromium only).
