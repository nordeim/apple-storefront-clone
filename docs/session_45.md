# Session 29 — the watch catalog line-up expansion (F-9)

The session-29 cycle continued the standing review prompt on `apple-storefront-clone`. The pulled tree was `851d660` (the pushed session-28 tree `0512dca` + the operator's chat-log paste as `docs/session_44.md`).

## Baseline + environment (Verified)

Every baseline gate byte-matched the docs before any change: lint 0 (+3 accepted warnings) · typecheck ×2 · unit 20 files / 346 tests · build 754.45 kB / 191.23 kB gzip (CSS 85,718 B / 1,192 rules) · e2e 125/125 · smoke 148/148 · sitemap 595 routes / 531 info, idempotent. Rootless PostgreSQL 17.12 re-verified on the contract via the idempotent `docs/setup_pg_z.sh` (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`); the homenest reference re-pulled (already up to date).

## The audit (read-only subagent, `skills/` excluded) — 0C / 0H / 0M / 0L / 3I

The seventh clean increment in a row. All machine-claims Verified (data shapes, slug lengths, price arithmetic, viewBox geometry including rotated corners, the exhaustiveness guard, the dead-desc drops, the sitemap route math 595 = 595 + 4 − 4). The three Informationals:

- **I-1** — the iphone-air 1TB storage delta (+900) deviates from the duo/18-pro family ladder (+600): the divergence is reference-faithful (each model mirrors its own measured reference deltas — the reference's Air ladder is 0/+300/+900). **Decision: record, not change** (a comment at the catalog entry).
- **I-2** — the F-8 flyout locator `iPhone Air` lacked `exact: true` while the 17/17e/16 locators carried it. **Decision: one-line uniformity edit** (no collision today — Playwright strict mode would fail loudly).
- **I-3** — the capture-script evals swallow failures (`2>&1`): pre-existing house convention on non-gating tooling. **Decision: record only.**

## The live parity pass (the standing mobile-nav focus + the F-9 measurement)

Mobile navigation at 390×844: **ALL PASS** — the bar geometry byte-equal (logo x=0 48×48; Search x=246 → Bag x=294 → Menu x=342, all 48×48 flush right); 11 rows + 11 independent expanders; the Mac expansion's three sections (Explore Mac / Shop Mac / More from Mac) with 26 links; the sub-link navigation (`#/store/mac`) with the menu unmount; zero horizontal overflow on the nine standing routes; zero console errors on fresh load. No Tailwind v4 display-toggling defect (React-state mounting, `#mobile-menu` 0/1).

The F-9 measurement (fresh as_loc=SG captures under `.scratch/s29/`, 1440×900, DOM order monotonic): the reference's buy-watch "All models." shelf carries **5 product cards** — Apple Watch Series 12 From S$599 NEW → Apple Watch Ultra 4 From S$1,199 NEW → Apple Watch SE 3 From S$349 → Apple Watch Hermès Series 12 From S$1,999 NEW → Apple Watch Hermès Ultra 4 From S$2,149 NEW — + the compare + accessories cards, while the clone's watch catalog carried 1. The five product cards were byte-stable vs the s28 capture (no drift). The four new models' reference configurator panels measured live: Ultra 4 (Black/Natural Titanium + 49mm fixed + 4 band styles), SE 3 (Midnight/Starlight + 40mm S$349/44mm S$389 + Rubber/Textile/Stainless Steel straps), Hermès Series 12 (Silver/Radiant Gold + 42mm S$1,999/46mm S$2,079 + 6 Hermès band styles), Hermès Ultra 4 (Gris Titane fixed + Grand H Titane/Scub'H Diving/En Mer). The Hermès taglines measured from the collection page hero sections.

## The plan (S29-1..S29-8)

Written to `docs/REMEDIATION_PLAN.md` and validated against the codebase: the seeding surfaces grep-checked (`#/info/apple-watch-ultra-4|apple-watch-se-3` seeded by exactly the five converting surfaces), the sitemap delta predicted **NOT net-zero** — 595 → 597 routes / 531 → 529 info (+4 product, −2 info; the Hermès models carry no dedicated info slugs to abandon), the natural-label collision checks clean, the round-trip guards in place.

## Execution (TDD)

- **S29-1 (fix tree):** the I-1 divergence comment + the I-2 locator edit — the tree stayed green (346/346, lint 0).
- **S29-2 (RED):** 11 failing F-9 pins across 6 specs (catalog ×3, category-rails, marketing-pages ×2, site-content, store-rails, sitemap ×2 blocks) — confirmed RED before any GREEN edit.
- **S29-3 (GREEN):** the catalog grew 1 → 5 watch products (Ultra 4 / SE 3 / Hermès Series 12 / Hermès Ultra 4 after the existing Series 12) with the measured option shapes + D6 pricing (1,099 / 249 / 1,899 / 2,049); 4 new ArtIds + hand-drawn SVG art (all geometry inside the 0-700 viewBox); PRODUCT_EYEBROWS gains the 3 measured NEW tags; the marketing watch page's 2 chapternav chips, 2 line-up tiles, 2 directory rows + the 2-label MARKETING_INFO_LABELS sweep; the store-rail Ultra 4 card's dead measured-price desc dropped.
- **S29-4:** the e2e F-9 test (127 total = 93 pins + 34 axe) + the a11y route `#/product/apple-watch-se-3` + the two smoke probes (150).
- **S29-5..S29-6:** live verification at both viewports (the seven-card shelf with clone-honest prices; the SE 3 configurator → Add to Bag → "Midnight · 40mm · Rubber S$249" bag line; the tiles/flyout/search conversions; zero overflow; zero console errors) + screenshots 91-93 (93/93 valid PNGs; one capture-script eval-syntax fix on the way — the script's `set -e` killed it on a malformed ternary).

## Final gates (Verified)

lint 0 (+3) · typecheck ×2 · unit **20 files / 352 tests** · build **765.02 kB / 193.26 kB gzip** (CSS 85,718 B / 1,192 rules — byte-identical CSS; the new content is data) · e2e **127/127** · smoke **150/150** · sitemap **597 routes / 529 info** (idempotent; the +4/−2 prediction matched exactly).

## Delivered

4 atomic Conventional Commits on `main` (fix → feat → docs → log), pushed via `docs/ssh_git_wrapper_v3.py` with the dry-run first; the remote verified via the independent https path; the key shredded. Docs swept in lockstep: README / AGENTS / CLAUDE / DEPLOYMENT, PAD → v2.18, SKILL → v2.18.0 (the two §12 s29 lessons: the Hermès sitemap pattern + the uniform-locator lesson), reference-investigation (D32 annotated landed + the D33 row), worklog Task 141, this log.

## Next-cycle candidates on the D33 ledger

The home line-up expansion (2 missing models: HomePod 2 + AirPods Max... measured next cycle) and the airpods line-up (3) — one per cycle, each needing its own measured capture + configurator + art; plus the standing deferred debt (the s22 pill-ternary flattening + hover states; Safari/Firefox real-device verification).
