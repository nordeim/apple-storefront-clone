# Session 31 — the airpods catalog line-up expansion (F-11) + the s30 audit findings

The session-31 cycle continued the standing review prompt on `apple-storefront-clone`. The pulled tree was `41d8866` (the pushed session-30 tree + its session log; no operator paste this cycle).

## Baseline + environment (Verified)

Every baseline gate byte-matched the docs before any change: lint 0 (+3 accepted warnings) · typecheck ×2 · unit 21 files / 390 tests · build 768.77 kB / 194.02 kB gzip (CSS 85,796 B / 1,194 rules) · e2e 129/129 · smoke 152/152 · sitemap 598 routes / 528 info, idempotent. Rootless PostgreSQL 17 re-verified on the contract via the idempotent `docs/setup_pg_z.sh` (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`); the homenest reference re-pulled (its Tailwind v4 trap log + the superset methodology re-read as the tech-stack pattern source).

## The audit (read-only subagent, `skills/` excluded) — 0C / 0H / 1M / 1L / 4I

The increment shipped clean — both findings live in the NEW bounds spec's own machinery, not the shipped art:

- **M-1** — `applyAncestorTransforms` walks from `el.parentElement`, so an element carrying its own `transform="rotate(...)"` is bounds-checked at its unrotated source coordinates. No current false pass (the 10 own-rotate elements hand-verified in-bounds — rotated extremes ≈ (121.7, 592.0), (936.9, 637.6), the activity rings rotate about their own centers), but a future edit moving such an element out of bounds would stay green — in the spec whose sole job is that contract.
- **L-1** — the nested-rotate application order is reversed (`[...rotates].reverse()` applies the outermost first; SVG composition applies the innermost first). Latent only — no art nests two rotates.
- **I-1** — the spec's sampling approximations (arcs at endpoints only, text anchors only, circles at four cardinals) — documented in the spec header this cycle.
- **I-2** — the s30 claim imprecision: site-content.ts carried no diff in the range (the flyout re-routed via the exact-name rule automatically; the "nine seeding surfaces" enumeration counted a no-diff file).
- **I-3** — the zero-margin straps (WatchUltra4/Hermès terminate at exactly y=700 — legal, zero headroom; recorded).
- **I-4** — the "Colour" vs the 17-strong "Finish" option-group label convention on the two F-10 products (the reference's measured configurator label, deliberate, pinned by e2e — recorded so the next auditor doesn't flag it).
- **The standing dead-arg sweep (the s30 L-1's pattern class)** — the three aliased accessoryCard call sites still passed dead measured-price args (`AirPods Pro 3 - Free engraving` / `Apple TV 4K - New` / `Apple HomeView - New` — the helper's productId branch discards `desc`). Swept this cycle.

All machine-claims Verified by execution (the unit/e2e/smoke/sitemap counts re-ran byte-identical; the regression scans clean — no postcss/tailwind config, the nine `@source not` exclusions, zero env reads, no JS-toggled display utilities, no console.log, no eval/innerHTML).

## The mobile-nav standing verification: ALL PASS

Mobile navigation at 390×844: the bar geometry byte-equal (logo x=0 48×48; Search x=246 → Bag x=294 → Menu x=342, all 48×48 flush right); 11 rows + 11 independent expanders; the Mac expansion's three sections with 26 links; the sub-link navigation (`#/store/mac`) with the menu unmount; **the menu re-open check** (open → close → re-open — the Tailwind v4 display-toggle trap's exact symptom class; mounts via React state, `#mobile-menu` 0/1 — no defect); zero horizontal overflow on the 23 standing routes; zero console errors on fresh load.

## The fix tree (S31-1, TDD)

The strengthened `ProductArt.test.tsx`: the transform walk starts at the element itself (the own `transform` attribute applies before the ancestors'), the chain applies innermost-first (`.reverse()` dropped — the correct SVG composition order), and a grammar guard FAILS any transform string outside the modeled `rotate(a px py)` grammar instead of silently skipping it; the sampling approximations documented in the header. The strengthened spec re-ran GREEN over the whole tree (33/33 — the audit's hand-math held). The three dead price args dropped at the aliased accessoryCard call sites, pinned by the tightened store-rails pins (the F-8 iPhone 17 pattern). Tree green through the fix.

## The F-11 measurement (fresh captures under `.scratch/s31/`)

The reference's `/sg/airpods/` family sells **4 models** (the compare module's measured columns — AirPods 5 S$199 NEW, AirPods 5 Wireless Charging Case S$219 NEW, AirPods Pro 3 S$349, AirPods Max 2 S$749; the reference's own two AirPods 5 Buy destinations — with and without the wireless charging case), while the clone's airpods catalog carried only the Pro 3 — **the LAST remaining category gap** (the D34-recorded candidate). The buy-page configurators measured live: the AirPods 5's "Choose your model" radios (no colour group), the Pro 3's (no options — the clone's existing entry is correct parity), and the Max 2's **Colour** group (Purple/Blue/Midnight/Starlight/Orange, five finishes flat-priced). The reference's AirPods flyout captured live.

## The plan (S31-1..S31-8)

Written to `docs/REMEDIATION_PLAN.md` and validated against the codebase: the ~20 slug sites enumerated (the marketing page's chapternav/heroes/compare, the flyout's two shop rows, the store-rails cards, the accessories landing + the four accessories grids' gallery/curated cards, the label-list derivations), the collision checks clean (the colour-suffixed Max 2 variants are different strings, stay info), the sitemap delta predicted **598 → 594 routes / 528 → 521 info (+3 product, −7 info)** — the prediction matched the measured truth exactly.

## Execution (TDD)

- **S31-1 (fix tree):** the strengthened bounds spec → GREEN over the whole tree; the dead-arg sweep → the three aliased call sites' price args dropped.
- **S31-2 (RED):** 16 failing pins across 7 specs (catalog ×4, airpods-page, accessories-category-pages, accessories-page, site-content, store-rails, sitemap) — confirmed RED before any GREEN edit.
- **S31-3 (GREEN):** the catalog grew 1 → 4 airpods products in the measured compare order (airpods-5 → airpods-5-with-wireless-charging-case → the existing Pro 3 → airpods-max-2) with the measured option shapes + D6 pricing (S$99 / S$119 / S$649 — exactly S$100 below the reference's measured prices); 3 new ArtIds + hand-drawn SVG art (in-bounds — pinned by the strengthened spec, 36/36); TEN derived surfaces converted in the one change (the marketing page's heroes/compare/chapternav, the flyout's shop rows + family links, the store-rail "The latest." card + the accessories-rail "- New" alias card, **the NBSP-spelled landing sibling** — the sitemap sentinel flagged one unpredicted de-list residue; the debug derivation dump found the landing curated card's label "AirPods 5" carrying U+00A0 between the words, invisible to every space-grep and to the exact-name rule; fixed via the word-joiner alias precedent + the productId conversion — the accessories landing's gallery promo CTA + curated card, the four accessories grids' gallery cards + six exact-name curated cards + the two WCC cards, and the ipad accessories shelf's card (the S11-2 D10 guard caught the exact-name flip making the measured price a functional lie).
- **S31-4:** the e2e F-11 test (the converted heroes with the derived prices, the Max 2 Buy deep-link + the five-finish Colour panel + the full bag walk — Purple → Add to Bag → "AirPods Max 2 / Purple · Qty 1 / S$649", the compare deep-links, the chapternav/flyout re-routes, the search finds the new models) + the a11y route list gains the 3 new product routes (129 → 133 = 95 pins + 38 axe); the five smoke probes (152 → 157).
- **S31-5..S31-6:** live verification at both viewports (the marketing page renders the converted heroes/compare/chapternav; the configurator → bag walk; the flyout re-routes; the search; zero overflow on 24 routes at both viewports; zero console errors) + screenshots 97-99 (99/99 valid PNGs; the full capture script re-run over the final tree).

## Final gates (Verified)

lint 0 (+3) · typecheck ×2 · unit **21 files / 398 tests** (18 seam / 343 + 3 component / 55 — the bounds spec 36 cases) · build **775.07 kB / 194.94 kB gzip** (CSS 85,796 B / 1,194 rules) · e2e **133/133** (95 pins + 38 axe) · smoke **157/157** · sitemap **594 routes / 521 info** (idempotent; the prediction matched exactly).

## Delivered

4 atomic Conventional Commits on `main` (fix → feat → docs → log), pushed via `docs/ssh_git_wrapper_v3.py` with the dry-run first; the remote verified via the independent https path; the key shredded. Docs swept in lockstep: README / AGENTS / CLAUDE / DEPLOYMENT, PAD → v2.20, SKILL → v2.20.0 (the two s31 lessons: the audit-the-auditor own-transform lesson + the NBSP-bytes lesson), reference-investigation (the D34 row annotated landed + the D35 row — the LAST category closed), worklog Task 143, this log, `.env.example` re-verified unchanged.

## The standing deferred debt

The LAST category gap is closed — no recorded next-cycle candidate remains. The standing deferred debt: Safari/Firefox real-device verification (the environment runs Chromium only).
