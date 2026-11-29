# Session 18 — the D22 per-service pair: Apple Arcade + Apple Podcasts

The operator's standing review prompt (session 18 on this repo). HEAD at start: `9ab7361` (the session-17 tree + the operator's session-17 chat-log paste as `docs/session_22.md`; my log for this cycle is `docs/session_23.md`, worklog Task 130).

## Environment

- Pulled tree (fast-forward `3d1e89d..9ab7361`; `session_22.md` brought in as the session-17 chat log — no new operator instructions in it, the regular cycle). The baseline reproduced the documented session-17 numbers exactly (only the excluded-from-gates log file differed).
- PostgreSQL 17 rootless: the sandbox had reaped the server; the idempotent `docs/setup_pg_z.sh` brought it back (accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db`).
- The sandbox's background-process reaping stands: every dev-server + browser measurement runs inside one batched helper script (`.scratch/s18/` — the session-16/17 lesson still operational).

## Baseline (byte-matching the docs)

lint 0 errors + 3 accepted warnings · typecheck ×2 clean · unit 19 files / 239 tests · build 609.91 kB / 158.46 kB gzip · e2e 93/93 (68 pins + 25 axe) · smoke 65/65, zero console errors · sitemap 612 routes idempotent. The docs and the codebase agree.

## Audit (read-only, web-application methodology, `skills/` excluded)

**0 CRITICAL / 0 HIGH / 0 MEDIUM / 4 LOW / 8 INFO.** The session-17 increment itself verified clean end-to-end: the de-seed sweep provably complete (`rg '#/info/apple-tv|#/info/apple-books'` over `src/` returns only negative test assertions; the re-seed class machine-guarded by the sitemap spec), both CSS blocks brace-verified inside `@layer components` (opens line 34, closes at EOF), the router seam edge-pinned, no security surface (zero `target=`/`dangerouslySetInnerHTML`; static typed hrefs). The findings were all guardrail gaps:

- **L-1:** five stale doc figures (AGENTS self-contradicting smoke 52-vs-65; the a11y twenty-one-vs-twenty-three routes ×2; SKILL's smoke 52 and the false-alarm sitemap 616).
- **L-2:** the route-title service case pinned only at e2e/smoke (every comparable family has a unit pin).
- **L-3:** the marquee state machine duplicated verbatim across `ServiceSections.tsx` and `EntertainmentSections.tsx`, with diverging aria-label conventions.
- **L-4:** no machine pin on the sitemap total — the last-cycle 613-vs-612 catch was a human comparison, and the docs DID rot again (L-1's "616").
- **I-1..I-8:** the switch exhaustiveness, the rails-render-only-via-featured + the degenerate `href="#"` anchor, the three hand-kept copies of the id/title set, the mobile-390px coverage being no-overflow-only, the round-trip guard skipping FOOTER_GROUPS/LEGAL_LINKS, the sitemap spec hardcoding the id list, the `#/apple-fitness-plus` unknown-pin representing nothing (slugify drops the +), and the layering guard sampling only 4 selectors.

## Live parity (the standing mobile-nav check + the D22 scoping)

Mobile navigation re-confirmed working at 390×844 (bar byte-equal: 48px bar, Search 246, Bag 294, Menu 342; menu top=48 h=796 rgba(22,22,23,.98), 11 rows + 11 expanders with independent toggles — the footer-accordion convention documented in the component; sub-link navigates + unmounts; zero console errors; no Tailwind v4 defect).

The five remaining per-service pages measured and scoped by weight: iCloud+ 10 sections/16.5k px (a 19-row plan-comparison table; 13 seed sites), Music 7/11.7k (a 4.5k gallery + plan tables; 15 sites), Fitness+ 8/12.2k (a 113-cta metrics grid; 11 sites), Arcade 7/9k (4 sites), Podcasts 5/9.8k (4 sites). **D22 lands Arcade + Podcasts** — the two lightest de-seed sweeps, both on the established renderer grammar (the shared marquee, the FAQ accordion, the devices grid, the closing band). Both measured in full: structured captures + a model-ready parts extractor that walks the reference DOM's child nodes so footnote markers land as separate `{footnote}` parts (no manual transcription), plus the per-card picture-element background palette (the reference's own inline hints — the same class the entertainment seam models). The probe details that shaped the model: the Arcade ribbon is rgb(51,51,54) (not TV's black); the Arcade hero's wordmark is an image lockup with the a11y h1 "Apple Arcade is open" (D1: the typographic mark + full statement); the "Get started" pill is the Games red rgb(255,77,69) at 18px 31px; the value props are six stacked `<strong>` 51px/600 red + `<br>` + 51px/400 #1d1d1f statements; the games river is a LIGHT band (the wide 1080×334 Sneaky Sasquatch banner + 3 marquee rails × 10, each rail duplicated as 2 cloned tracks — deduped; cards carry category badges: 11 measured categories); the Games band is black (90px head, 24px intro, 3-col bullets); the Podcasts hero is the Books-family shape (17px mark + 72px statement) with a THREE-marker intro and the white/purple pill rgb(251,251,253)/rgb(169,69,227); the Hand-picked band is standalone rails (72px head + intro + 2 rails × 12 Listen-now cards 195×244 with artist subtitles); the feature band is 7 blocks at 51px (the "Personaliseddiscovery." h2 joins through an inline icon — normalized per the S14-3 lesson); the devices band carries the "More places to listen." links head.

## The D22 execution (TDD, the plan validated against the codebase first)

The de-seed map re-verified by independent grep before execution (the D21 lesson): 4 sites per slug — the entertainment chapternav chips + Learn-more CTAs, the flyout's Explore-Entertainment rows, the footer Entertainment group; the category-rails/store-rails "Apple Arcade" hits are display copy, not href seeds (no action).

- The D22 spec block written RED first (12 failing cases), then the seam grammar grew additively: the hero `pill` field, the intro parts array (Books migrated mechanically), the featured family's heading/intro/theme/wide, the standalone rails band, the rail card's badge/subtitle/cta, the new `valueprops` + `band` kinds, the features theme/intro/cta, the devices linksHead. The models generated from the captures; the FAQ answers flattened with a prose-space join (the first attempt's raw join produced the "require one.Learn how" br-join class — the existing fidelity guard caught it).
- The router seam: `SERVICE_PAGE_IDS` + the four case labels; `route-title` now derives `SERVICE_PAGE_TITLES` from `SERVICE_PAGES` (the I-3 unification); the entertainment `SERVICE_CHIPS` table keyed on the router's own `ServicePageId`.
- The renderer: valueprops/band/wide-featured/standalone-rails renderers; the section switch groups featured+following rails and standalone rail runs (the I-2 fix made load-bearing). The first CSS edit dropped the mobile-media close — Tailwind's "Missing closing }" caught it fail-fast before any gate.
- The sweep: all six seed sites → `routeHref.service(...)`; the site-content set-equality guard flagged ROUTE_RE exactly as the plan predicted; sitemap +2 service −2 info = 612 again, idempotent.

**The axe tier caught two real visual-fidelity classes before any human look:** (1) the light river's card text + toggle glyphs were the black-band's light tokens on the light band (the base `.service-rail-title` is #f5f5f7 and the base marquee strip paints #000 — both flipped for the light band; a fully-green e2e suite had passed over the invisible cards twice), and (2) the measured pill pairs fail AA at the reference's own 17px/600 (3.28:1 white-on-red, 4.43:1 purple-on-near-white) — bumped to 19px/700 where the large-text 3:1 threshold applies, the documented WCAG deviation. The dark bands' card CTA text uses the measured #2997ff rather than #0066cc (3.77:1 on black at 15px).

## Gates (all green, on the committed tree)

lint 0 errors (3 accepted warnings unchanged) · typecheck ×2 clean · unit **19 files / 253 tests** · build **645.67 kB / 166.42 kB gzip** (CSS 72,272 B / 1,011 rules — every service-*/entertainment-* rule byte-verified inside the layer span + nothing unlayered between components and utilities) · e2e **101/101** (74 pins + 27 axe scans) · smoke **88/88**, zero console errors · sitemap **612 routes / 565 info pages** (unchanged total: +2 service −2 info; idempotent). Live verification: both pages render the measured models at 1440×900 + 390×844, the marquee animates + pauses, zero horizontal overflow, zero console errors.

## Screenshots

55/55 valid PNGs — the standing 50 + shots 51-55 (the Arcade hero, the paused light-river close-up, the dark Games band, the Podcasts hero, the mobile Arcade hero).

## Docs lockstep

README (the per-service paragraph grown to four pages; all counts), AGENTS + CLAUDE (counts), DEPLOYMENT (all figures), PAD → v2.7 (the revision block; the tree's MarqueeRail + the extended renderer kinds; §7.1's seam 235 → 249, service-pages 6 → 12, a11y 25 → 27 rows; the checklist), SKILL → v2.7.0 (§2 figures, the e2e breakdown, Appendix B project_state = session-18), reference-investigation (the D22 deviation row + the session-18 audit/parity/gate rows; the count sweep's over-reach into the v2.6/session-17 historical rows caught and reverted — history stays frozen), worklog Task 130, `.env.example` re-verified unchanged (the app still reads zero env vars at runtime).

## Next-cycle candidates (recorded for the plan)

iCloud+ (10 sections/16.5k px, a 19-row plan-comparison table, 13 seed sites), Music (a 4.5k gallery + plan-table grammar, 15 sites), Fitness+ (a 113-cta metrics grid, 11 sites) — the three remaining per-service pages, all measured and scoped this cycle; the goto sub-page family and the accessories INFO debt stand as before.
