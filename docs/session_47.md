# Session 30 — the home catalog line-up expansion (F-10) + the s29 audit findings

The session-30 cycle continued the standing review prompt on `apple-storefront-clone`. The pulled tree was `8bd59c5` (the pushed session-29 tree; no operator paste this cycle).

## Baseline + environment (Verified)

Every baseline gate byte-matched the docs before any change: lint 0 (+3 accepted warnings) · typecheck ×2 · unit 20 files / 352 tests · build 765.02 kB / 193.26 kB gzip (CSS 85,718 B / 1,192 rules) · e2e 127/127 · smoke 150/150 · sitemap 597 routes / 529 info, idempotent. Rootless PostgreSQL 17 re-verified on the contract via the idempotent `docs/setup_pg_z.sh` (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`); the homenest reference re-pulled (its Tailwind v4 trap log + the superset methodology re-read as the tech-stack pattern source).

## The audit (read-only subagent, `skills/` excluded) — 0C / 0H / 1M / 2L / 2I

The first M-class finding in three cycles; all machine-claims Verified by execution (the unit/e2e/smoke/sitemap counts re-ran byte-identical; the sitemap regeneration idempotent; no weakened assertions; the regression scans clean — no postcss/tailwind config, the nine `@source not` exclusions, zero env reads, no JS-toggled display utilities, no console.log, no eval/innerHTML). The findings:

- **M-1** — WatchUltra4Art + WatchHermesUltra4Art bottom straps terminate at on-curve anchors **y=716 — 16 SVG units past the 0-700 viewBox floor**, while the code comment, the worklog and the D33 ledger row all claimed in-bounds geometry (the false-claim class). Fixed by shortening the straps (natural curves kept).
- **L-1** — the "MacBook Pro PROLED XDR Display" rail card passes a dead third argument (`"From S$3,999"`) the `productCard` helper silently ignores (the exact-name alias resolves the productId and drops desc). Dropped.
- **L-2** — the pre-existing WatchArt (Series 12) strap reaches y=708 — 8 over. Fixed alongside M-1.
- **I-1** — SVG art geometry had no test coverage; two consecutive increments shipped floor violations the gates cannot see. **Landed as the bounds spec.**
- **I-2** — the "Apple Watch Hermès" family label stays info-routed while the catalog sells two Hermès models — the documented exact-name convention (recorded so the next auditor doesn't flag it).

## The mobile-nav standing verification (the s28/s29 focus + the re-open check): ALL PASS

Mobile navigation at 390×844: the bar geometry byte-equal (logo x=0 48×48; Search x=246 → Bag x=294 → Menu x=342, all 48×48 flush right); 11 rows + 11 independent expanders; the Mac expansion's three sections (Explore Mac / Shop Mac / More from Mac) with 26 links; the sub-link navigation (`#/store/mac`) with the menu unmount; **the menu re-open check** (open → close → re-open — the Tailwind v4 display-toggle trap's exact symptom class; mounts via React state, `#mobile-menu` 0/1 — no defect); zero horizontal overflow on the nine standing routes; zero console errors on fresh load.

## The fix tree (S30-1, TDD: RED first)

The new `src/components/ProductArt.test.tsx` geometry-bounds spec — 33 cases (one per ArtId): renders each art, parses every path anchor/control point, rect/circle corner and text anchor, applies every ancestor `rotate()` transform, asserts **0 ≤ x ≤ 1000 / 0 ≤ y ≤ 700**. RED confirmed on FOUR components — the audit's three straps **plus a fourth the manual path-trace audit missed: the rotated Iphone18ProArt body rect's bottom-left corner reached y=746** (pre-transform y=262+470=732, rotated −7° → 746.1; clipped flat since the art shipped). GREEN: the three straps end ≤700; the whole rotated iPhone group shifted up 47 units (pivot 500,700 → 500,653) so every rotated corner clears the floor. The PROLED dead arg dropped. Tree green: 390 unit (352 + 33 bounds + 5 new F-10 seam its).

## The F-10 measurement (fresh as_loc=SG captures under `.scratch/s30/`)

The reference's buy-home "Apple Home." shelf carries **4 product cards** — Apple HomeView From S$399 NEW → Apple TV 4K From S$399 NEW → HomePod mini 2 From S$199 NEW → HomePod From S$499 — + the "Explore all smart home accessories." closing card (NO compare card), while the clone's home catalog carried 2. The two reference configurators measured live: **HomePod mini 2** — Colour White/Pink/Blue/Green/Midnight (5 finishes, flat-priced); **HomePod** — Colour White/Midnight.

## The plan (S30-1..S30-8)

Written to `docs/REMEDIATION_PLAN.md` and validated against the codebase: the nine seeding surfaces grep-checked (the homepod-mini-2 slug's inventory: the accessories landing promo CTA + INFO_LABELS, the home accessories grid gallery CTA + label list, the marketing tile + directory row + MARKETING_INFO_LABELS, the flyout familyLink, the store-rail + accessories-rail cards), the collision checks clean ("HomePod mini 2 - Pink" / "HomePod - Midnight" are different strings), the sitemap delta predicted **+2 product / −1 info** (the plan's first-draft total mis-summed 599 — the sentinel's measured truth corrected it to 598).

## Execution (TDD)

- **S30-1 (fix tree):** the bounds spec RED → the four geometry fixes + the dead arg → green.
- **S30-2 (RED):** 12 failing F-10 pins across 8 specs (catalog ×3, category-rails, marketing ×2, site-content, store-rails, accessories-page, accessories-category-pages, sitemap ×2) — confirmed RED before any GREEN edit.
- **S30-3 (GREEN):** the catalog grew 2 → 4 home products (mini 2 + HomePod after TV 4K) with the measured option shapes + D6 pricing (S$99 / S$399 — exactly S$100 below the reference's measured From prices); 2 new ArtIds + hand-drawn SVG art (in-bounds — pinned); PRODUCT_EYEBROWS + the mini 2 NEW tag; the marketing home page's 2 tiles + 2 directory rows + the 2-label MARKETING_INFO_LABELS sweep; the accessories landing promo CTA + curated rail card + the home accessories grid gallery card (the sibling Apple TV 4K productId pattern); the store-rails dead desc dropped.
- **S30-4:** the e2e F-10 test (129 total = 94 pins + 35 axe; the a11y route list gains `#/product/homepod-mini-2`) + the two smoke probes (152).
- **S30-5..S30-6:** live verification at both viewports (the five-card shelf with clone-honest prices; the HomePod mini 2 configurator → Pink → Add to Bag → "HomePod mini 2 Pink · Qty 1 S$99" bag popover walk; the marketing tiles; the flyout re-routes; the search; zero overflow; zero console errors) + screenshots 94-96 (96/96 valid PNGs; the full capture script re-run over the final tree).

## Final gates (Verified)

lint 0 (+3) · typecheck ×2 · unit **21 files / 390 tests** (18 seam / 338 + 3 component / 52) · build **768.77 kB / 194.02 kB gzip** (CSS 85,796 B / 1,194 rules) · e2e **129/129** (94 pins + 35 axe) · smoke **152/152** · sitemap **598 routes / 528 info** (idempotent; the +2/−1 prediction matched the corrected arithmetic exactly).

## Delivered

4 atomic Conventional Commits on `main` (fix → feat → docs → log), pushed via `docs/ssh_git_wrapper_v3.py` with the dry-run first; the remote verified via the independent https path; the key shredded. Docs swept in lockstep: README / AGENTS / CLAUDE / DEPLOYMENT, PAD → v2.19, SKILL → v2.19.0 (the three s30 lessons: the bounds-test-not-lesson-comment lesson, the mis-summed-sentinel lesson, the dead-arg-uniform-grep lesson), reference-investigation (D33 annotated landed + its geometry claim corrected + the D34 row), worklog Task 142, this log, `.env.example` re-verified unchanged.

## Next-cycle candidate on the D34 ledger

The airpods line-up expansion — the LAST remaining category (3 missing models: AirPods 5, AirPods Max 2, +1) — needing its own measured capture + configurators + art; plus the standing deferred debt (Safari/Firefox real-device verification).
