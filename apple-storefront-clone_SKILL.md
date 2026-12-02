---
name: apple-storefront-clone
description: >
  Complete engineering skill for the apple-storefront-clone codebase — a React 19 +
  TypeScript (strict) + Tailwind CSS v4 (CSS-first) + Vite 7 single-page clone of
  https://www.apple.com/sg/ with a working store superset. Use when extending,
  debugging, auditing, or replicating this codebase, or when onboarding a new agent
  to it. Covers the architecture, design tokens, the Tailwind v4 trap log, the
  three-tier test suite, the build/SEO posture, and the hard lessons of the 2026-11
  remediation cycle.
version: 2.35.0
last_updated: 2026-12-02
tags: [react, vite, tailwindcss-v4, typescript, spa, e-commerce-clone, e2e-testing, accessibility]
---

# apple-storefront-clone — Engineering Skill (v2.35.0)

> **What this is:** the distilled, codebase-verified engineering reference for
> the remediated `apple-storefront-clone`. Every number below was measured in
> the 2026-11-28 sessions. Companion documents: `README.md` (user-facing),
> `AGENTS.md` (agent traps, compact), `CLAUDE.md` (conventions),
> `Project_Architecture_Document.md` (deep architecture + ADRs),
> `docs/reference-investigation.md` (parity dossier),
> `docs/REMEDIATION_PLAN.md` (both cycles' audits).

## §1 Project Identity & Design Philosophy

An **educational, unaffiliated clone** of the Apple Singapore storefront with a
functional superset: catalog, configurable products, in-memory bag,
GST-inclusive Singapore checkout, order-status lookup, live search,
entertainment/support pages. Philosophy:

1. **Parity through measurement, not imitation** — the reference's tokens were
   read from its shipped CSS and are asserted in e2e (56px/600 headlines,
   980px button radius, 692px hero tiles, 734/1068 breakpoints, #0071e3 action).
2. **A pure, tested domain seam** — all logic lives in `src/lib/*`; React is a
   rendering layer over it.
3. **One artifact** — `vite-plugin-singlefile` inlines the whole app into one
   `dist/index.html` that runs from `file://` and any static host.
4. **Honest demo posture** — no backend, no persistence, no tracking; Apple's
   proprietary assets deliberately never copied (original SVG art instead).

## §2 Tech Stack & Environment (pinned)

| Layer | Version | Notes |
|---|---|---|
| React | 19.2.6 | Function components + hooks; StrictMode mount |
| TypeScript | 5.9.3 | `strict`, `noUnusedLocals/Parameters`, bundler resolution, `@/*` → `src/*` |
| Vite | 7.3.7 | `react()` + `@tailwindcss/vite` + `viteSingleFile()`; dep scan pinned to `index.html` |
| Tailwind CSS | 4.1.17 | CSS-first: `@theme` tokens in `src/index.css`; NO JS config; NO PostCSS config |
| Vitest | 4.1.12 (jsdom 29.1.1) | 25 files / 479 tests (20 seam, 400 cases — incl. the goto-pages spec with its session-15 text-fidelity guard, the entertainment-page spec with its session-16 guard tier, the service-pages spec with its session-17..21 measured models + href round-trips + no-new-slugs guard + the D22-fidelity restoration tier, the store-rails, category-rails, airpods-page, accessories-page, accessories-category-pages and marketing-pages specs with their session-14 text-fidelity guards, the s39 product-display spec (12 tests: the F-19 buy-h1/shelf-label/title-override corpus + the anti-typo normalized-equality guards), the s41 F-21 closing-directory corpus pins (11 tests: the five 3-group shapes with the full byte-exact link arrays + the vision-absence pin + the five per-item big/sep splits with the iphone tall-separator form) + the s42 F-22 home-chapternav corpus pin + the s43 F-23 top-structure corpus pin (the per-page aria forms + the top/gap variant assignments + the coupling guards) + the s44 F-24 chip-family corpus pin (the per-page icon corpus + the watch 2-line label forms + the badge text forms + the home overview family + the iphone 66px icon family), and the s33-hardened nbsp-tripwire (10 tests: the NBSP/WJ/U+2011 self-checks + the s37 F-17 + s38 F-18 + s39 F-19 + s40 F-20 alias-coverage self-checks + the s38 blanket alias-value pin + the 3178-label exhaustive walk) — + 4 render-level component specs, 67 cases: the ErrorBoundary + the service sections render family incl. the localnav pills + the scroll interception + the session-30 ProductArt geometry-bounds spec (45 cases — 38 one-per-ArtId (the s36 seam-derived exhaustive set), the s36 coverage pin, the s31 own-transform strengthening + the 6 stroke-extent cases incl. the s33 SVG-default-1/garbage-unset pins) + the s44 ChapterIcon glyph spec (3 cases: the render contract (aria-hidden, intrinsic size, viewBox) + the exact-sampling bounds + the two-tone palette)) |
| Playwright | 1.65.1 | 145 e2e over the production build (108 pins + 38 axe-core a11y scans); Chromium only (WebKit unavailable in the sandbox) |
| axe-core | @axe-core/playwright ^4.14.1 (devDep) | WCAG 2 A+AA scan tier (`tests/e2e/a11y.spec.ts`); nothing ships in the single-file artifact |
| ESLint | 10.15.0 (typescript-eslint 8.74.0) | Flat config; `skills/**` and `docs/**` ignored |
| (removed) | — | `clsx`/`tailwind-merge` and the dead `cn()` helper were dropped in session 3 (zero importers) |

Environment: **zero variables read by the app**; `VITE_SITE_URL` exists for the
sitemap generator only. Node ≥ 20 (verified 24); npm + `package-lock.json`.

## §3 Bootstrapping & Configuration

```bash
git clone https://github.com/nordeim/apple-storefront-clone.git
cd apple-storefront-clone
npm install
npm run dev                                   # http://localhost:5173
npm run gate                                  # lint → typecheck → typecheck:tests → test → build → test:e2e → test:smoke
```

Configuration files that EXIST: `vite.config.ts`, `vitest.config.ts`,
`playwright.config.ts`, `eslint.config.mjs`, `tsconfig.json`,
`tsconfig.tests.json`, `.env.example`, `docker-compose.yml` (optional PG 17).
Configuration files that must NEVER exist: `tailwind.config.*`,
`postcss.config.*` (the §9 trap #1), any config that scans `skills/` or `docs/`.

Optional local PostgreSQL 17 (repo-family standard, unused by the SPA):
`bash docs/setup_pg_z.sh` → `postgresql://postgres:postgres@127.0.0.1:5432/app_db`,
or `docker compose up -d` (same contract, loopback-bound).

## §4 The Design System (CSS-First)

All tokens in `src/index.css`'s `@theme`; component CSS in `@layer components`
so utilities win the cascade:

| Token | Value |
|---|---|
| `--font-display` / `--font-text` | SF Pro Display / SF Pro Text (+ SF Pro Icons, -apple-system, Helvetica Neue, Arial fallbacks) |
| `--color-ink` / `--color-ink-muted` | `#1d1d1f` / `#6e6e73` |
| `--color-canvas` / `--color-hairline` | `#f5f5f7` / `#d2d2d7` |
| `--color-link` / `--color-link-dark` | `#0066cc` / `#2997ff` |
| `--color-action` (+hover/active) | `#0071e3` / `#0077ed` / `#006edb` |
| `--breakpoint-tablet` / `--breakpoint-nav` / `--breakpoint-wide` | 735px / 834px / 1069px |

Type scale (reference-measured): tile headline 56/48/32px @600; subhead
28/24/19px @400; promo headline 40/32px; body 17px/1.47059/−0.022em;
nav 12px. Tile heights: hero 692/650/580, promo 580/570/500. Button:
980px radius pill. Gallery card 1250/668 aspect, 28px radius, dwell 4.16s.

**The `@source` contract** (§9 trap #3): Tailwind v4 auto-detects sources across
the whole repo; this repo vendors ~50 MB of prose in `skills/` + `docs/`, so
`src/index.css` must carry the full `@source not` exclusion set (skills, docs,
root markdown). Measured before/after scoping: CSS 136,456 → 31,632 bytes;
1,885 → 476 rules.

## §5 Component Architecture & Patterns

Layer model (PAD §3.1): Entry → Composition (`App.tsx`, `pages/*`) →
Components → ONE store (`context/BagContext.tsx`) → pure seam (`lib/*`) →
design system (`index.css`).

Key components: `GlobalNav` (253 lines — desktop flyouts in the reference's
per-category flyout content model (device categories Explore/Shop/More-from; Home a Quick-Links row; Entertainment and Accessories two-section), the **mobile bar measured off the live site**
(logo left; Search/Bag/hamburger right), the **mobile accordion menu** with
per-row conditional mounting, bag popover, search trigger), `SearchPanel`
(live overlay), `Tile`, `EntertainmentGallery` (153 lines — the TV+ state
machine: timed dwell, pause, dot nav, arrow keys, swipe), `ProductArt`
(449 lines — the original SVG art library), `Footer` (directory +
accordion ≤734px), `PageShell`/`ProductCard`/`Ribbon`/`Icons`,
`StoreRails` (98 lines — the store index's seven measured editorial rails:
400×500 white product cards with 28px/600 names over `ProductArt`, 313×500
accessory cards, theme-coloured editorial cards with the reference's measured
bg/fg pairs, a 20px-gap snap scroller, 28px/600 burgundy `#810831` headers;
plus the F-14 seasonal top band + bottom Quick Links section), `MarketingSections` (334 lines — the
nav-main marketing family: chapternav chips, the tabbed/plain line-up gallery,
value props, banner cards, the footer-accordion conventions, the links
directory, the vision statement sections).

**The overlay rule:** panels (`menu`/`search`/`bag`) MOUNT via React state —
`{panel === "menu" ? <div id="mobile-menu" …/> : null}` — and the mobile
menu's accordion section bodies mount per-row the same way — never via
JS-toggled Tailwind display utilities (§9 trap #2).

## §6 Custom Hooks Deep Dive

- `useRoute` (hooks/useRoute.ts): `useSyncExternalStore` over `hashchange` +
  `useMemo(parseHash)` — SSR-safe server snapshot `""`.
- `useMediaQuery` / `usePrefersReducedMotion` (hooks/browser.ts): MQL via
  `useSyncExternalStore` with proper subscribe; reduced-motion drives pauses.
- `useInView(threshold=0.35)`: IntersectionObserver one-shot reveal; returns
  `true` when IO is unavailable so content never stays hidden.

## §7 Catalog & Content Model

Typed constants, not a CMS: `src/lib/catalog.ts` (8 categories, 35 products,
option matrices with SGD deltas + colour hex swatches, id→product index,
token-substring AND-match search), `src/lib/site-content.ts` (nav links, the
`flyoutSections()` content model — the reference's measured per-category structures
per entry, shared by the desktop flyouts and the mobile accordion menu; the
full footer directory + info-page map via `slugify`), `src/lib/home-content.ts`
(hero/promo tile copy + footnotes), `src/lib/route-title.ts` (the tab-title
seam — full-form store labels matching the h1), `src/lib/cart.ts`'s
`bagLineSummary` (the bag-line summary grammar shared by the popover and the
checkout aside). The store-rails seam (`src/lib/store-rails.ts`) models the reference's seven
measured store editorial rails + the F-14 seasonal top band + bottom Quick Links section (68 cards; catalog
matches route to product pages with prices derived from THIS clone's catalog —
deviation D10; every other card carries the reference's measured text routed
to info pages). The marketing-pages seam (`src/lib/marketing-pages.ts`, session-13)
models the reference's six nav-main marketing pages (D17 — chapternavs, line-up
galleries, value props, cards/accordion/directory sections, the vision statement
family rebuilt to the measured structure in session 14; 358 measured items over
both of the reference's page generations, the session-13 caps' 20 mid-word cuts
corrected against the live reference in session 14;
`MARKETING_INFO_LABELS` joins the derivation). The goto-pages seam
(`src/lib/goto-pages.ts`, session-15) models the reference's five
`/sg/shop/{...}` goto destinations (D18 — Trade In's FAQ accordion with
seven filter chips / six groups / thirteen full Q&A pairs, Financing's six
partner banks, Personal Setup's two seven-card topic tabs, Shopping Help's
eleven-category hub, the Refurbished featured grid derived from THIS clone's
catalog at 15% savings; `GOTO_INFO_LABELS` joins the derivation). The /sg/services/ Entertainment
family (D20 — the measured 96px statement hero, the dark Apple One banner, the
five service sections carrying 110 measured rail cards (20/7/30/27/26) each
with the reference's own measured artwork base colour as its art (D1), the
marquee play/pause state machine, the light Apple One section and the four
measured footnotes; `ENTERTAINMENT_INFO_LABELS` joins the derivation).
The
sitemap seam (`src/lib/sitemap.ts`) enumerates 590 routes from exactly
these sources — the route set can never drift from the catalog.

## §8 Accessibility Implementation

Skip link (focus-visible, fixed top-left); `aria-expanded`/`aria-controls` on
flyouts, hamburger, search, bag; gallery tablist semantics (`aria-selected`
dots, arrow keys); live-region result counts in SearchPanel; focus moved to
`<main>` after navigation (with `preventScroll`); `:focus-visible` global ring;
`prefers-reduced-motion` honored globally (CSS pin + JS pauses). Not verified:
real screen readers (documented Unknown).

## §9 Anti-Patterns & Common Bugs (the trap log)

0. **The tool-display artifact (the phantom-bug class).** The bash
   tool's result display strips the two-character sequence `[h`, so
   `a[href` renders as `aref` in every rg/sed/cat/python-print readout —
   three cycles of audits (s20-s22) read the capture script's CORRECT
   `nav a[href…]` hover selectors as broken `nav aref…` and filed
   evidence-integrity findings against a bug that never existed. Fix:
   byte-verify selector claims (python byte counts, od byte lists —
   display-safe), never trust the rendered form of bracket-bearing
   strings. The smoke battery byte-verifies the four hover selectors'
   attribute form (the session-22 guard, immune to any rendering layer).
1. **PostCSS config existence = outage.** The replaced Next.js app's
   `postcss.config.mjs` (referencing an uninstalled plugin) shipped inside the
   SPA tree and broke BOTH `npm run build` AND dev (dev served a blank page:
   `/src/index.css` → 500 → React never mounted). Fix: the file must not
   exist; Tailwind runs through `@tailwindcss/vite`.
2. **JS-toggling Tailwind v4 display utilities.** v4 changed
   display-utility generation order; toggling `hidden` against `flex`/`block`
   is unreliable (tailwindlabs/tailwindcss#15884). Mount/unmount overlays via
   React state; static pairs like `hidden nav:flex` resolve by cascade ≥834px.
   Pinned by `tests/e2e/mobile-navigation.spec.ts`.
3. **Unscoped Tailwind source detection.** Without `@source not` for
   skills/docs prose, class-shaped tokens in the prose leak into the shipped
   CSS (`.bg-red-*`, `.container`, `.w-96` — measured 105 kB of dead CSS).
4. **Vite dep scan over vendored HTML.** `skills/**/reference.html` imports
   `three`, which is not a dependency — the scan fails noisily and
   pre-bundling is skipped. Fix: `optimizeDeps.entries: ["index.html"]`.
5. **`vite preview` on `localhost`.** Resolves to `::1` on some hosts;
   Playwright's `127.0.0.1` readiness probe then times out. Always
   `--host 127.0.0.1` (already in `playwright.config.ts`).
6. **Unlayered component CSS.** A rule outside `@layer components` (e.g. the
   `.globalnav` block) would beat `nav:hidden` in the cascade. Keep the layer.
7. **Count drift.** Test/route/screenshot counts appear in README, PAD §8.1
   and this file's project_state — sweep every copy in the same commit.
8. **Hand-maintained sitemaps/CDNs.** The sitemap derives from the live
   catalog seam; editing `public/sitemap.xml` by hand is reverted on the next
   `npm run sitemap`.
9. **Persistence creep.** Adding localStorage/DB to bag/order state changes
   the privacy story of a demo that claims it stores nothing (ADR-004).
10. **Path routing creep.** Any `history.pushState`/path router breaks the
    `file://` guarantee; `parseHash` and its 8 tests + hostile-route specs must
    change together with any routing work.

## §10 Debugging Guide

| Symptom | Root cause | Fix |
|---|---|---|
| Blank dev page; `/src/index.css` 500 | Stale PostCSS config | Delete `postcss.config.*`; restart dev server (Vite caches the PostCSS lookup) |
| `npm run build` "Invalid PostCSS Plugin" | Same | Same |
| Dev log "Failed to run dependency scan … three" | Dep scan reached `skills/**.html` | Keep `optimizeDeps.entries` scoped |
| Playwright webServer 120s timeout | Preview bound to `::1` | `--host 127.0.0.1` |
| Unknown classes in built CSS / CSS huge | Prose in the class graph | Restore the `@source not` set; rebuild and diff rule count (expect 476) |
| Menu won't open on mobile | Panel state or the display trap | Check `panel === "menu"` mounting; never toggle `hidden` via JS |
| Hydration-style flicker in tests | Measuring pre-hydration | The e2e suite runs against the BUILT artifact, not dev |
| A route renders 404 unexpectedly | Router grammar (order, slug regex) | Read `src/lib/router.ts` + run `router.test.ts` |

## §11 Pre-Ship Checklist

```bash
npm run lint && npm run typecheck && npm run typecheck:tests   # 0 / clean / clean
npm run test                       # 25 files / 479 tests
npm run build                      # dist/index.html ~829.29 kB (CSS 93.6 kB)
npm run test:e2e                   # 146/146 (108 pins + 38 axe scans)
npm run test:smoke                 # 220 assertions, 0 console errors
npm run sitemap                    # if routes changed: regenerate + re-check the
                                   #   count (590 / 517 info) and idempotency
```

Plus: counts swept in README/PAD/SKILL; no `TODO`/placeholder text; docs and
code in the same commit; `git status` clean before the SSH-wrapper push.

## §12 Lessons Learnt (the 2026-11 remediation cycle)

The session-44 additions (encoded this cycle):

- **A recorded measurement is a claim about the day it was taken — the
  reference evolves, so re-measure the surface before you model it, even
  when the record is one cycle old.** The s43-era census recorded the
  reference's marketing chapternav as "the chips wrap at mobile, no
  scroll strip"; the F-24 re-census (one cycle later, same breakpoints)
  measured a single-row horizontal SCROLLER at every breakpoint
  (scrollW 1377 > clientW 349 at 390, rowCount 1, overflow-x auto). The
  wrap family landed on the stale record; the F-24 arc corrected both the
  CSS and the record. The lesson: a measurement's age is itself a risk
  datum — when a new arc touches a surface an earlier arc already
  measured, re-verify the load-bearing numbers first (the census is cheap;
  the wrong family is not).
- **The same visual concept ships as different DOM families per surface —
  measure each surface's OWN anatomy, never promote one component family
  across surfaces.** All six chapternav surfaces carry "an icon above a
  label," but the reference ships THREE distinct families (the marketing
  ChapterNav column chips with the badge below the label at 10px; the home
  overview's centered 116px chips with the badge inside the label at 12px;
  the store re-family's grid chips at h 92/100 in an inner scroll
  container) — plus per-page icon heights (iphone's uniform 66) and
  per-chip badge texts ("New Colours"). One shared component shape would
  have been wrong on every surface but one; the model carries the family
  + height + badge-text as measured fields, and the renderer branches on
  them.

The session-43 additions:

- **A page's own per-page quirks are variant FIELDS, not noise — measure
  the axes, then let the field assignments carry the page-to-page
  differences.** The D47 top-structure census found the five
  chapternav-bearing pages split across two independent variant axes (the
  band's top padding: default/tall/flush ≠ the h1→chapternav gap: default/
  tall/flush — watch is top-tall but gap-default, iphone is both-tall, home
  is both-flush), plus a hidden coupling (the mobile h1 family tracks the
  GAP field, not the top field — the 48px mobile h1 ships exactly on the
  tall/flush gap pages). Modeling one "page family" enum would have forced
  a wrong value on watch; modeling the two axes as separate optional
  fields (the directory's own pad/gap precedent applied to the top band)
  let every page carry its measured assignment and the coupling ride the
  gap field where the reference carries it.
- **A shared class is a scope boundary — check what ELSE the selectors
  reach before re-scoping one surface.** The marketing chapternav shares
  `.accessories-chapternav` with the store accessories surfaces; resetting
  its paddings for the band was safe only because the marketing ul moved
  to its own class at (0,2,0) specificity — the accessories family's
  mobile scroll-strip rule (`.accessories-chapternav ul`, 0,1,1 — nowrap +
  horizontal scroll) would otherwise have reached the marketing band's
  list and turned the reference's wrapping chips into a scroll strip.
  When two surfaces share a class family, grep the selector's reach in
  BOTH surfaces' media queries before touching either.

The session-42 additions (encoded last cycle):

- **A measurement convention is itself a surface — pin the basis, not just
  the number.** The s41 directory census measured the compact header gaps
  text-to-text (18/10px, the glyph-to-glyph distance) but wrote them as
  BOX margins (`margin-bottom`), shipping a +4px systematic error at two
  breakpoints — and the default pages' mobile gap was modeled from the
  compact observation's text-gap (2px) rather than its own measurement
  (32px). The s42 audit's L-2 led to the full box-to-box matrix
  (default 48/40/32, compact 14/6/−2 — measured h2.bottom → first-h3.top,
  the clone's own margin convention), now pinned at all three breakpoints
  in the smoke battery. The guard consequence: when a measurement feeds a
  CSS box property, measure in the box's own terms, and pin the basis in
  the probe — a text-gap number in a margin slot drifts by the leading.
- **A stale "carries none" record is a live-site drift risk — the
  reference evolves.** The D17-era record "vision and home carry none"
  (chapternavs) was true when measured in session 13, but the reference's
  home page NOW ships a 7-chip chapternav (measured live: three New
  badges, NBSP joins, mapped hrefs — the F-22 arc). The guard
  consequence: a "none" record ages like a count — re-verify the absence
  surface in the census, don't inherit it; and a renderer that mounts a
  landmark for an empty list (the vision page's empty nav) is a bug the
  day the record flips.

The session-41 additions (encoded this cycle):

- **Measure the FULL surface before landing the corpus — the first-pass
  census that cuts early lands the wrong arc.** The D44 census measured the
  closing directories but cut at the first 10 links per directory, so D45
  recorded the surface as a name-form re-byte. The S41 full-directory
  census (the D44 caution note: "the next cycle measures the FULL
  directories first") revealed the dominant gap was STRUCTURAL +
  TYPOGRAPHIC — the reference ships a visible 48px h2 + three h3-headed
  group columns of big/small links the clone modeled as a hidden-heading
  flat 14px strip. The 17 NBSP re-bytes were the smallest part of the arc.
  The guard consequence: a caution note that the census under-measured a
  surface is a scope-changing datum — the next cycle pays it BEFORE writing
  the plan, because the full measurement rewrites the plan's shape.
- **A first-element CSS measurement generalizes to nothing — measure per
  item.** The S41 first CSS anatomy pass read the FIRST directory link's
  computed style (28px/600) and wrote it as the family's typography; the
  per-item pass found the reference's own itemElevated split (the first
  two-to-eight product rows at 28px, EVERY other row at 17px/600 with
  ls -0.374px and mb 14px — a completely different scale) + the 30px
  Compare separator + a 1px h3-margin quirk. The clone's first CSS
  re-model rendered every link at 28px — the wrap even broke the 1069px
  breakpoint (the wider columns wrapped 2+1). The guard consequence:
  when a list's items can differ, measure EVERY item's computed style —
  dedup the per-item table, never sample the first.

The session-40 additions (encoded that cycle):

- **The reference's per-surface inconsistency is TOTAL — and it inverts
  across ADJACENT surfaces of the same page.** The F-20 census measured the
  same product names on four surfaces of one page and every surface carries
  its own bytes: the iphone page ships "iPhone\u00A0Duo" on its chapternav
  and its line-up tiles but REGULAR "iPhone Duo" on its closing directory;
  the watch page ships REGULAR "Apple Watch" on its chapternav family chips
  but "Apple\u00A0Watch Series 12" on its line-up tiles (the join on the
  family word only); the home page joins every family on its tiles
  ("HomePod\u00A0mini\u00A02") but regular on its directory. The goto
  trade-in TITLE ships the NBSP form (the inverse of the regular-title
  pattern every product page follows). The guard consequence: pin every
  surface byte-exactly against its OWN measurement — never promote one
  surface's form to a canonical form, and never assume a pattern (like
  "titles stay regular") holds beyond the pages it was measured on —
  re-measure the adjacent surface, it may be the inverse.
- **Array.includes is element equality — a heading that embeds its CTA is
  never "included".** The F-20 smoke probes first pinned
  `wheads.includes('Why Apple is the best place to buy Apple\u00A0Watch.')`
  and it failed on a page where the heading WAS correct — because the h2
  embeds the section CTA ("… buy Apple\u00A0Watch. Shop Apple Watch"), so
  no array ELEMENT equals the bare heading. Element-equality pins only work
  on headings that are the whole element; for composite headings use
  `some((t) => t.startsWith(...))` (or a substring pin). The same class:
  JS `\u00A0` escapes in smoke pins are runtime-equal to the raw bytes —
  write them as escapes, not pasted characters, so the pin source stays
  reviewable.

The session-39 additions (encoded in the prior cycle):

- **A partial-override map is a measured surface — pin its SHAPE, its
  bytes, AND its normalized equality to the catalog.** The F-19 per-product
  name-form seam (PRODUCT_BUY_NAMES/PRODUCT_SHELF_NAMES) models the
  reference's own per-surface byte variants of the same products. Three
  guard classes make it self-policing: the SHAPE pin (the exact key set —
  an unmeasured entry or a stale key fails), the byte-exact value pins
  (`toEqual` on the raw \u00A0 forms — never `hasText`/`getByRole`, which
  normalize NBSP→space on both sides, empirically verified at s38), and the
  normalized-equality guard (every override's whitespace-normalized form
  MUST equal its product's catalog name — a mis-transcribed name fails
  loudly; the reference's own different-NAME forms (the combined 18 Pro
  card, the shelf's no-"with" PROLED form) are DOCUMENTED exceptions in the
  guard, not silent gaps in it). The blanket alias-value pin caught a wrong
  product id mid-landing exactly as designed — the map's typo class is
  covered by existing machinery, not new machinery.

The session-38 additions (encoded in the prior cycle):

- **Count the scroller SLOTS, not the card elements, when measuring a
  rail's anatomy — and a JSX attribute string literal is not a JS string.**
  The s38 census first read the reference's "Only at Apple." shelf as NINE
  single-link `.rf-ccard` elements (a seeming anatomy regression from the
  s34 two-link model) — but the scroller holds SEVEN item views, two of
  which contain a stacked PAIR of `rf-ccard-17` cards: the s34 two-link
  model was correct all along, and the DOM-card count was an over-count of
  a nested structure. The same census landed the first footnote marker
  rendered via a JSX attribute (`marker="\u2206"`) — which rendered the
  LITERAL six characters `\u2206`, because JSX attribute string literals
  do not process JS escapes; the expression form `marker={"\u2206"}` is
  required (the pin class that caught it: the smoke battery's byte-exact
  textContent equality). Both lessons generalize: measure the VISUAL unit
  (the slot), not the DOM unit, when they disagree; and escapes live in
  TS string literals and JSX expressions, never in JSX attribute strings.
- **The reference's per-surface inconsistency is total — never promote a
  measured form to a canonical form.** The same product NBSP-joins on one
  surface and ships regular on the next ("MacBook\u00A0Neo" on the store
  rail's card, "Buy MacBook Neo" regular on its own buy page — measured;
  "Apple\u00A0HomeView" on the rail, "Buy Apple HomeView" regular; the
  buy-watch tab title regular while its h1 is NBSP on the same page; and
  the same MacBook Pro PROLED carries its NBSP-joined form on the rail
  card and buy shelf but a REGULAR-space different-NAME form ("Buy MacBook
  Pro with PROLED XDR Display") as its buy h1). So the catalog keeps
  ONE canonical regular name (the clone's internal surfaces), and every
  reference-facing surface pins its OWN measured bytes through the label
  + alias machinery — a rename of catalog.ts to the NBSP form would fix
  one surface and break two.

The session-37 additions (encoded in the prior cycle):

- **A diff harness's normalization is a blind spot — pin the raw bytes of
  every surface the harness normalizes.** The flyout diff's `norm`
  collapsed NBSP→space, so the reference's own NBSP no-wrap typography was
  invisible to every standing harness for 36 sessions while the label
  corpus shipped regular spaces. The F-16 cycle started byte-pinning hero
  subheads; this cycle's census found the same typography class across
  ~45 labels (flyouts, footer, search overlay, chip row, footnotes, the
  (RED) card title) — and the reference's NBSP usage is PER-SURFACE
  inconsistent ("Apple Podcasts" NBSP-joined in the flyout but regular in
  the footer; the flyout's "Apple Trade In" regular while the footer's is
  doubly joined), so every surface must be byte-measured and modeled with
  its own bytes, never normalized to a canonical form. slugify mapping
  \u00A0 → "-" keeps every derived slug stable — the sitemap delta was
  ZERO — but the product-naming NBSP spellings need raw-byte alias
  entries or familyLink-style resolvers silently info-route (the tripwire
  detector caught the chip label exactly this way). Lesson: wherever a
  harness normalizes, add a byte-exact pin for the same surface — the
  normalization that makes the diff pass is the same normalization that
  hides the drift.

The session-36 additions (encoded this cycle):

- **A guard's exhaustive list is a pin, not a comment — derive it from the
  seams it guards.** The s35 audit found the two new hero arts shipped
  outside the ProductArt bounds guard because ART_IDS was a literal list
  ("catalog arts + holiday") whose comment claimed exhaustiveness the list
  had silently lost. The fix derives ART_IDS from every seam that names an
  ArtId (the catalog + the hero/promo tiles), so a new tile art joins the
  bounds loop by construction, and a meta-pin asserts the coverage —
  RED-confirmed before the fix. Any "the only X" comment in front of a
  hand-maintained list is a latent lie; derive the list or pin the claim.
- **A component's accessible description is part of the artifact — audit the
  label against what the SVG actually draws.** The (RED) tile's artLabel
  named five objects while the art drew four; every gate stayed green
  because no test renders-and-counts SVG objects. The artLabel of a
  role="img" is the only description screen-reader users get, so
  label/artifact consistency is a parity surface, not prose polish.
- **The reference's in-page anchors cannot be copied verbatim under a hash
  router — mirror the intent, not the href.** The (RED) ribbon's "*"
  footnote anchor is `href="#footnote-asterisk-1"` on the reference (path
  routing); under this repo's hash routing a raw `#...` href parses as a
  route and 404s (trap #6). The clone's marker is a scroll control that
  jumps to `id="home-footnotes"` — same intent, no router contract break.
  Measure where the reference anchors a footnote before assuming a
  footnote set is anchorless (the s35 audit's L-2 was answered by the
  ribbon, not by any tile).

The session-35 additions (encoded this cycle):

- **A sentinel pin must fail when its target is deleted — verify the
  "unique to it" claim by replaying the walk minus the seam.** The s34
  tripwire sentinels ("Connect with a Specialist", "Your Saves") were
  vacuous: both labels also reach the label pool via the INFO_TITLES
  derivation, so deleting the seams' own walk calls left every pin green
  while the comment claimed "unique to it". No full-power label sentinel
  exists for a seam whose every label is duplicated elsewhere in the walk —
  pin the seam's SHAPE directly instead, and say so in the comment. A guard
  whose comment claims more than its pins can fail is a latent lie.
- **A utility on a component-classed element is a silent cascade win — pin
  the geometry, not the intent.** The s34 `items-start` utility silently
  beat the component layer's `align-items: flex-end` (the repo's own
  trap-#5 contract), shipping left-packed CTAs where the reference's model
  is right-aligned — invisible to every gate because no pin asserted the
  box. Computed-style/geometry pins (bounding-box right-edge equality) are
  what make alignment bugs legible to the suite.
- **A long-lived dev server goes stale across a heavy edit session —
  restart it before visual verification.** After ~20 source edits with HMR
  streaming, the dev server rendered a blank root (`#root` 0 children, zero
  console errors) while the built artifact ran the full smoke battery
  clean. The dev server is not the build — and after many hot updates it
  is not even the dev server. Restart before verifying; trust the artifact
  gates.
- **Sitemap deltas are MEASURED, never predicted — sibling seams re-seed
  "de-listed" labels.** The F-15 prediction (−10 info labels from the
  "Colourful finds." rail) was wrong by two: "Lots of bright ideas." stayed
  seeded via the Accessories page's promo card and the Beats 360
  Pink-with-Pink card via the per-category accessories grids. The
  count-lockstep sentinel fired on the wrong prediction exactly as designed
  — let it, and write the measured bases into the ledger comment.

The session-34 additions (encoded this cycle):

- **Pin the ABSENCE only while the absence is measured — a negative pin is a
  drift detector pointed backwards.** The s24 cycle pinned the absence of the
  pay-over-time/specialist-setup sub-links on the "Only at Apple." rail
  (the reference had dropped those cards that season). When the reference
  re-added them as second headline links, the absence pins failed to
  distinguish "still absent" from "wrongly absent" — the flip to presence
  pins (with the goto hrefs) is what made the F-14 drift measurable at all.
  A negative pin documents a snapshot; re-measure it against the live
  reference before trusting it as a guard.
- **A card with two destinations is two SIBLING links, never a nested `<a>`**
  — nesting a link inside a link is invalid HTML and a WCAG
  nested-interactive violation, and it silently breaks strict-mode locators
  (the outer link's text contains the inner link's text, so text filters
  resolve to two elements). The reference's own two-link card anatomy is
  two stacked sibling links — model it exactly.
- **The reference's own mobile defects are not parity targets.** The
  reference's store top band overflows horizontally at 390px (scrollWidth
  1024); the clone stacks the band under the h1 and keeps the
  no-overflow contract — a documented superset improvement, the same class
  as the reference's own WCAG contrast fails (which the a11y suite documents
  as measured-reference exclusions rather than reproducing).

The session-26 additions (encoded this cycle):

- **A catalog product's value is the routing seam it unlocks — when a
  product lands, every exact-name surface upgrades itself, but static
  model data does not.** The F-6 mac line-up expansion needed ONE
  model edit (the catalog) and the derived seams re-routed automatically
  (the flyout family links, the store-rail cards, the first shelf, the
  search, the sitemap product routes) — but the marketing page's
  chapternav/tiles/directory were static model data and required manual
  conversions (fourteen tiles, five chips, five directory rows, the info
  directory sweep). The lesson generalizes the D12 honesty rule: a
  productId conversion is only complete when every static surface that
  quoted the model's measured price de-quotes it (the rendered price
  derives from the catalog at render) and every static href naming the
  product re-routes (the S10-1 set-equality guard enforced the info
  directory sweep automatically).
- **The superset direction is incremental — land one category's line-up
  per cycle, measured.** The reference's five other category line-ups
  (ipad 1/4, iphone 2/6, watch 1/5, home 2/4 models) stay the documented
  D12 deviation this cycle; each needs its own measured capture +
  configurator + art work, the same shape as this cycle's mac sweep.
  [Status as of session 30: mac 9/9, ipad 4/4 (F-7), iphone 6/6 (F-8),
  watch 5/5 (F-9) and home 4/4 (F-10) landed; airpods 2/5 is the last
  remaining candidate — the D-ledger records the order.]

The session-29 additions (encoded this cycle):

- **A line-up expansion is NOT always sitemap-net-zero — the Hermès
  pattern.** The F-9 watch expansion joined +4 product routes and
  de-listed only −2 info routes: the two Hermès models carry no
  dedicated info slugs to abandon because their family label "Apple
  Watch Hermès" stays seeded by four non-converting surfaces (the
  flyout family row, the marketing chapternav + directory, the
  MARKETING_INFO_LABELS entry). Count the dedicated slugs a new model
  actually abandons — a family label shared by multiple models seeds
  no per-model slug. The delta prediction (595 → 597 total) matched
  the measured result exactly.
- **A family's exact-name locator lesson applies to non-prefix
  families too — uniformity is cheaper than reasoning per-case
  (session-29).** The watch flyout labels share no prefix (Series 12 /
  Ultra 4 / SE 3 / Nike / Hermès are distinct words), yet the F-9 pins
  all carry `{ exact: true }` from birth — the s28 lesson applied as a
  family convention rather than a per-locator decision. The one-line
  cost buys immunity from any future label that introduces a collision.

The session-28 additions (encoded this cycle):

- **SVG art geometry needs the same audit as the data — check every
  rect against the viewBox floor.** The s28 audit's one Low was pure
  geometry: `IpadMiniArt`'s body rect (`y=300 h=420`) extended 20 SVG
  units past the Frame's 0-700 viewBox floor, and the browser silently
  clipped it — a flat-cut bottom on every shipped iPad mini render,
  invisible to every gate (the CSS is byte-identical, the DOM asserts
  pass, axe passes; geometry is untested). The family convention is
  now pinned in the art: end every device's body on the y=700 baseline
  (the L-1 fix moved the rect to `y=280 h=420` — flush with Pro/Air),
  and new art is drawn against the same rule. Corollary: an
  exhaustiveness guard (`const _exhaustive: never = id`) now
  type-enforces the ProductArt switch — a future ArtId without a case
  fails the build instead of silently rendering undefined (the I-2 fix).
- **The prefix family needs exact-match locators (session-28).** The
  F-8 e2e pin `getByRole("link", { name: "iPhone 17" })` strict-mode
  failed on its first run: the accessible-name matcher resolves by
  containment, and "iPhone 17e" also contains "iPhone 17". When a
  family's labels are prefixes of each other (17/17e, Air/airpods),
  the pins need `{ exact: true }` — the F-7 pins passed only because
  "iPad Air" has no longer sibling. The line-up-order pins scoped to
  the specific `li` (nth) are immune; the flyout pins are not.

The session-27 additions (encoded this cycle):

- **A line-up expansion can be sitemap-net-zero — count the seeding
  surfaces of every de-listed slug before predicting the route delta.**
  The F-7 ipad expansion joined +3 product routes and de-listed −3 info
  routes for a net-zero 595→595 total — because all three seeding
  surfaces of the three ipad slugs (MARKETING_INFO_LABELS, the flyout
  family row, the store-rail card) converted in the same change. The
  s24 lesson generalizes: measure the delta AFTER the change, and grep
  the natural label across every seam first — the accessories-category
  labels ("Smart Folio for iPad Pro …") are longer different strings
  whose slugs were never at risk.
- **The audit's dead-data Lows are the next increment's landing cost.**
  The s26 audit's I-2 (dormant measured-price strings at converted
  store-rails call sites) was paid forward this cycle: the iPad mini
  card dropped its dead desc ON the landing commit (with the pin flip
  in the same edit), and the two F-6 sites dropped theirs in the fix
  tree — the F-7 lesson: when a conversion makes an argument dead, drop
  it in the same commit, not in a later audit's fix tree.

The session-25 additions (encoded this cycle):

- **The same seasonal drift hits every surface carrying the same cards —
  sweep the whole family, not the named surface.** The session-24 F-4 sweep
  re-measured the store rails and found the pay-over-time and
  specialist-setup cards dropped — but the same two cards still lived on
  the six category buy-pages' own "Only at Apple." shelves (the s24
  sentinel's honest NOTE anticipated exactly this). The session-25 F-5
  sweep re-measured the family: the two slugs de-listed at last, three
  more dropped cards surfaced (the AT-WORK pair, the Hermès strap), and
  one ADDED card (the vision ZEISS inserts — whose slug was already
  seeded by another seam, so the sitemap did not grow). When a card
  sentence appears on multiple surfaces, measure every surface in the
  same cycle — the sitemap arithmetic only becomes true when the last
  seeding surface drops it.
- **The audit's docs-count Lows are the increment's own residue — sweep
  the tables the increment itself staled.** The s24 increment added
  the 19th store-flow test but PAD §7.1 still said 18: the count-table
  sweep (README headline figures) was in lockstep, the per-file table
  was not. When a test/spec count changes, `rg` the OLD number across
  every doc, not just the mandated sweep set.

The session-24 additions (encoded this cycle):

- **Seasonal content drifts in ORDER as well as in SET — re-measure the
  placement, not just the membership.** The session-24 F-4 re-measurement of
  the store rails found the seven headers/subheads byte-stable but three
  rails' card ORDER drifted (the editorial cards now interleave with the
  accessory cards — a block-to-interleave migration) and one rail's SET
  shrank 9 → 7. Order pins (the full label sequence per rail) catch what
  count pins cannot: a count-pinned rail can silently re-order. Verify the
  capture's DOM order against the cards' bounding boxes before trusting it
  (a scroller's DOM order is the visual order — but verify, not assume).
- **Cross-seam slug collisions invalidate planned sitemap arithmetic —
  measure the delta after the change, not before.** The plan predicted
  601 → 599 for the two dropped Only-at-Apple cards; the category pages'
  own "Only at Apple." shelves still seed both sentence slugs, so the
  sitemap held at 601. The collision check must search the LABEL text the
  slugify derivation would produce, not just the slug form — grep the
  natural sentence, not only its hyphenated descendant.

The session-23 additions (encoded this cycle):

- **The reference restructures its URL families — measure against the live
  tree, not the remembered one.** The session-23 F-2 measurement opened the
  reference's `/sg/store/{mac,ipad,iphone,watch,home}` pages and found HTTP
  404s: the whole category family moved to `/sg/shop/buy-{cat}` this season.
  A capture script that assumed the old URLs would have measured empty pages
  and filed a false parity finding (the category-page body never hydrates on
  a 404 — only the nav shell renders). Curl the route, or assert a body h1,
  before trusting a capture.
- **The reference's own destinations drift between surfaces.** The store
  rails' MUSIC/TV/ARCADE cards now route to seasonal deep content (a playlist,
  a movie, a game) while the accessories family's promos route to the service
  marketing pages — the same sentence label, different surfaces, different
  destinations. Pin the per-surface measurement, never a family-wide
  assumption; the s21-era note ("/sg/apple-music/ and /sg/apple-tv/ confirmed
  live") was true of the pre-restructure store and false of the current one.

The session-22 additions (encoded this cycle):

- **The rendered bash output lies about bracket-bearing strings.** The
  display layer strips `[h`, so `a[href` reads as `aref` — and three cycles
  of audits filed phantom evidence-integrity findings against a selector bug
  that never existed (the s20 "I-3", the s21 "M-11", the s22 "H-1" — all the
  same artifact, each "verified with my own eyes" through the same rendered
  pipe). Byte-verify selector claims; the smoke battery now byte-checks the
  hover selectors' attribute form.
- **A faithful NBSP restoration can break the layout.** The reference's
  br-join heading ("More privacy.More protection.More peace of mind.")
  carries NBSPs because IT breaks the lines with explicit <br> elements; the
  clone's single-string heading restored those NBSPs and turned the whole
  three-segment run into one 578px unbreakable unit — a 145px horizontal
  overflow at 390px that every unit/e2e gate missed (the mobile no-overflow
  loop does not cover #/icloud) and only the live verification caught.
  Measured-model fidelity is per-medium: text that exists FOR a layout
  mechanism the clone does not replicate (br lines) keeps its clone-idiomatic
  form, and the live 390px overflow check must run on every changed page.
- **The capture pipeline's paragraph normalizer strips NBSPs silently.** The
  s21 FAQ captures normalized whitespace, so the model's flattened NBSPs
  looked capture-faithful until a fresh raw-textContent census (the s22
  `nbsp-census.json`) proved the live page carries them. Capture scripts
  that join text with `.replace(/\s+/g, ' ')` lose the measurement; keep
  raw textContent and normalize only at the comparison boundary.

1. **A wholesale code-drop is not a codebase.** Overwriting a tree while
   leaving the old app's configs in place produced a repo whose build was
   broken at HEAD while its docs claimed a green gate. Audit what EXISTS,
   not what the docs say shipped.
2. **One stale 5-line config file was the whole outage** — `postcss.config.mjs`
   broke build AND dev. Reproduce first (blank `#root`, CSS 500), then
   delete-with-evidence, then pin the class with tests/docs.
3. **Tailwind v4's auto-detection is a feature you must defend against.**
   Measured: 77% of the shipped CSS was prose leakage from vendored docs.
4. **Vendored libraries need an explicit scope contract in every toolchain**
   — ESLint, TS, Vitest, Playwright, Tailwind, Vite — or one of them will
   eventually read the prose.
5. **Port the evidence, not just the code.** The original 45-assertion smoke
   battery was ported into `@playwright/test` specs so the parity evidence
   lives in the gate, not in an optional script.
6. **Generate what you can derive.** The sitemap seam derives the full route
   set (559 URLs at the 2026-11-28 session-12 measurement — the store-rails, category-rails, airpods-page and accessories-page info labels all joined the derivation) from the catalog + content
   seam; hand-maintained artifacts drift by construction. The flyout content
   model and the robots.txt renderer are derived by the same rule.
7. **Extract a tab-title seam the moment two surfaces disagree about a label**
   (session 5): the store h1 and the browser tab rendered different category
   labels for one shared concept — one label map in the seam (`route-title.ts`)
   now feeds both, and an e2e test pins the agreement.
8. **Query-string grammar is exact-match territory** (session 5): a substring
   `includes("?buy")` accepts a superset nobody specified (`?buyfoo`,
   `?q=buy`); the grammar belongs to one exact parser (`hasBuyParam`,
   URLSearchParams) next to the href factory that builds it.
9. **ARIA attributes that reference conditionally-mounted DOM should exist
   only while that DOM exists** (session 5): dangling `aria-controls` on
   closed panels is the price of the mount/unmount rule — gate the attribute
   on the same state that mounts the panel, and keep spec locators on
   stable attributes (aria-label/role), never on the gated one.
10. **Verify focus/a11y behavior on the production artifact, not the dev
   server** (session 6): StrictMode's double effect invocation re-runs child
   effects after a parent's focus grab, masking real focus-steal defects in
   dev (the `?buy` heading focus looked correct in dev and was stolen by the
   shell's `<main>` focus in the shipped build). Reproduce on `vite preview`
   — the artifact is the truth; pin with an e2e assertion on
   `document.activeElement` after a real in-app click.
11. **Separator grammar belongs in one tested seam** (session 6): a
   presentation string built as `join(" · ") + " · more"` leaks a stray
   leading separator when the joined list is empty — build the whole line as
   one join (`[...parts, "Qty n"].join(" · ")`) in a pure seam
   (`bagLineSummary`), test the empty-part case first, and let both surfaces
   (popover, checkout aside) consume it.
12. **One state channel per button** (session 7): the holiday play/pause
   button carried BOTH a flipping label and `aria-pressed` — the APG
   anti-pattern (screen readers can announce a contradictory pair). Pick one
   channel: a flipping label (the gallery's pattern) XOR a stable label +
   `aria-pressed`. Pin the choice with an e2e attribute assertion.
13. **Degrade, never blank** (session 7): a render throw in a route view
   unmounts the whole SPA unless a page-level `ErrorBoundary` owns it — the
   nav, bag state and footer must survive the crash so the user can still
   navigate away. The boundary is the one place a `console.error` is
   sanctioned in `src/` (observability beats silence), and its spec is the
   repo's first render-level component test (React 19 `act` in jsdom — no
   new dependencies needed).
14. **A latched error boundary is a half-landed recovery** (session 8): the
   boundary that never re-arms strands the user on the fallback for every
   route until a full reload — the affordance it advertises ("the rest of
   the site keeps working") silently breaks. Own the recovery in the
   component (`resetKey` + `componentDidUpdate` reset — the
   react-error-boundary `resetKeys` pattern) rather than relying on consumer
   key discipline, pin it with a re-arm spec, and pin the re-latch case too
   (a crash on the NEXT route must show the fallback again).
15. **Scan the reference before "fixing" its a11y findings** (session 8):
   the axe tier flagged the ribbon link (2.9:1) and dimmed gallery cards —
   and the live reference measured EXACTLY the same design (#2997ff link,
   no underline, on #1d1d1f; aria-hidden dimmed cards). Fix what the clone
   got wrong versus the reference (the missing sr-only h1 the reference
   ships; the `li[role=tabpanel]` list-rule break), and document the
   reference's own inaccessible-by-design surfaces as exclusions with the
   measured values in the spec header — never silently disable, never
   "improve" past parity without a decision. Also: settle animations
   (ribbon 2.6 s) and pause auto-advancing carousels before scanning, or
   axe measures mid-flight states.
16. **A measured content surface is a seam, and its prices must be honest**
   (session 9): the reference's store editorial rails landed as one pure
   content module (7 rails × header/subhead/cards) consumed by one
   presentational component — same layering as the flyout model, so the
   rails and the sitemap share one derivation (`RAIL_INFO_LABELS` →
   `INFO_TITLES`). Two traps the cycle hit: (a) card prices that name a
   catalog product must derive from THIS clone's catalog (deviation D10) —
   a rail quoting the reference's "From S$1,899" beside a product page
   saying S$1,799 is a functional lie, so the seam stores `productId` and
   the price grammar ("From S$X" iff options exist) derives at render;
   (b) a colour measured on one surface (the eyebrow's #424245 on the
   reference's WHITE product cards) fails on another surface (the dark
   editorial cards) — the axe tier caught it; themes must inherit, not
   carry one hardcoded colour.
17. **Generated hrefs must round-trip the router, and a product-looking card
   must BE a product** (session 10): (a) the session-9 rails shipped nine
   dead links through a fully green gate — every href matched the shape
   regex, but the router's 60-char slug cap 404'd the 61–70-char slugs.
   The fix was two-layered: raise the cap to cover the longest measured
   label (126 → cap 130, boundary-pinned) AND make every content seam's
   spec round-trip its hrefs through `parseHash` — a shape assertion
   proves nothing about routeability; (b) the category pages' "All models."
   shelf renders ONLY the clone's catalog products (deviation D12): a card
   with a price and a Buy pill must be a product the clone can configure
   and sell — the D10 lesson generalized from prices to the whole card
   anatomy, with the Buy pill deep-linking the working configurator (the
   superset play: the reference's Buy is a marketing link); (c) the
   reference ships real duplications (the CONTINUITY card twice on its
   iPhone page) — measured content is kept verbatim and the component keys
   carry the index, because label keys collide on faithful data.
18. **A nav destination's page FAMILY is the parity unit, and lookup maps
   key by what they claim to key by** (session 11): (a) the nav's AirPods
   link opens a marketing page and the Accessories link a filtered grid —
   neither is a "Shop X" shelf sequence, so parity meant modeling each
   family on its own terms (D14/D15: the sr-only h1 pattern, the chapternav,
   the tabs) rather than stretching the shelf model to fit; (b) the audit's
   dead-key finding — `PRODUCT_EYEBROWS` keyed one entry by the product's
   ArtId while every other key was a catalog id, so the measured tag silently
   never rendered and no gate saw it: a map's keys must be pinned to their
   key-domain (every key a real catalog id — the S11-1 guard); (c) the axe
   tier caught a text-only horizontal scroller (`scrollable-region-focusable`)
   — a scroller whose cards carry no links has no keyboard path at all, so
   it takes `tabIndex={0}` itself; (d) a reference price quoted beside a
   contradicting catalog is a functional lie even when the label matches
   (the L-1 HomeView card: measured S$399 vs the clone's From S$449 on the
   same page) — catalog-named cards derive, always (the S11-2 guard).
19. **A reference page family generalizes as a parameterized component, and a
  label used in a href must be pinned by set-equality (session-12):** the
  per-category accessories grids landed by parameterizing the session-11
  section components with an optional model prop (defaults keep the pinned
  all-page rendering byte-identical — one family, eight pages, zero new CSS);
  the airpods seam's hand-listed INFO_LABELS was the one seam without the
  set-equality guard — a dropped label is a silent 404 through a fully green
  gate (the S12-1 fix: every content seam's info-labels export is pinned
  set-equal to the hrefs its models actually render); a same-route view flag
  (airpods + view=accessories) must gate the marketing-family branch or both
  families render on one page — caught in live verification, not by any gate.
20. **A count sweep and a screenshot are both tests with pins (session-13):** the
  audit found 11 stale current-claim counts across 4 of the 6 named docs — trap
  T7's own contract was broken by the process that defined it, because each
  feature commit updated only the counts it knew about (a count sweep is a
  per-cycle gate over `rg "<old number>"`, never a per-file nicety); and the
  capture script's four flyout-hover selectors (`aref*=` — never a valid
  selector) had matched nothing for three sessions — every "flyout" screenshot
  was silently the resting nav, because PNG validity was checked but CONTENT
  wasn't. A capture's pin is what it must show (the flyout open), and a
  reference figure is verified by reproducing the measurement method, not by
  trusting the previous sweep's number.
21. **A textContent capture is not running text (session-14):** the reference's
  own `textContent` joins its `<br>`-split words and sentences ("the
  best<br>place" reads "bestplace"), and a converter's length caps cut strings
  mid-word silently — both classes shipped through four fully-green gates
  because every pin asserted the corrupted bytes too (the e2e literally pinned
  "bestplace"). The fixes: normalize br-joins to running text at capture time,
  never cap a measured string, and give every content seam a no-artifact guard
  (the S14-3/S14-9 tiers: fixed-cap mid-word endings, sentence/colon joins,
  separator joins — RED-proven against the shipped artifacts before the fix).
22. **A guard regex sees only the defect it was written for (session-15):** the
  S14-9 separator guard tested `/&[A-Z]/` (the missing space AFTER "&") while
  the shipped seam also carried the inverse class — the missing space BEFORE
  "&" ("Headphones& Speakers", six label+ariaLabel pairs + their INFO_LABELS
  mirrors) — invisible to the guard and user-visible on four of seven pages.
  Guard classes need both directions of every separator pattern (the S15-4
  `[a-z]&` extension), and the set-equality pins for INFO-label derivations
  must compare in SLUG space, not label space (a context-routed "Learn more"
  CTA legitimately carries its card headline's slug — label-space comparison
  false-fails on exactly the cases the context-label model exists for).
23. **A green gate follows only the links a test follows (session-16):** the
  session-15 footer re-routing left two component-local `#/info/…` hrefs
  pointing at a slug that had silently left `INFO_TITLES` — the site-wide
  footer's "a retailer" link and a Support topic card both 404ed through a
  fully-green gate because every pin asserted rendered content, never link
  destinations. The class guard walks the DOM: every rendered `#/info/` href
  on the footer-bearing routes gets navigated and must land on a real info
  page (the S16-1 pin). Two corollaries: a href built outside the INFO_TITLES
  derivation (component-local literals) is invisible to every set-equality
  guard; and a routing migration is only as complete as its last seam —
  "the footer re-routes" is not "the app re-routes" (the S16-2 sweep found
  sixteen more hrefs across five seams still routing to the placeholders).


The session-30 additions (encoded this cycle):

- **SVG art geometry needs a TEST, not a lesson comment — the bounds-test
  catch.** Two consecutive cycles shipped viewBox-floor violations (s28:
  IpadMiniArt y=720; s29: two Ultra watch straps at y=716) that every gate
  was blind to, and the s29 "lesson comment" (claiming in-bounds geometry)
  was itself false when written. The s30 `ProductArt.test.tsx` bounds spec
  (33 cases — one per ArtId) renders each art, parses every path
  anchor/control point, rect/circle corner and text anchor, applies every
  ancestor `rotate()` transform and asserts 0 ≤ x ≤ 1000 / 0 ≤ y ≤ 700 —
  and it immediately caught a FOURTH violation the manual path-trace audit
  missed: the rotated Iphone18ProArt body (a `<g transform="rotate(-7 …)">`
  group) reached y=746 at its bottom-left corner — pre-transform geometry
  checks are insufficient when the art carries transforms; the rotated hull
  is the render truth. Encode visual invariants as executable pins, and
  trace TRANSFORMED coordinates, not source coordinates.
- **A sitemap delta prediction must be re-derived, not extrapolated — the
  mis-summed sentinel.** The s30 plan predicted 597 → 599 (+2 product, −1
  info) but the measured truth was 598: the plan summed "+2 product routes
  join" and "−1 info route de-lists" as 597+2 (net-zero framing) instead
  of 597+2−1. The RED sentinel pinned the MEASURED number first
  (599 → RED → re-measured 598 → corrected pin), which is the right order:
  the sentinel exists to catch exactly this class of arithmetic drift.
  When a delta has mixed signs, re-derive the total from the enumeration,
  never extrapolate from the previous cycle's total.
- **A dead argument is a finding wherever a helper drops it silently — the
  third instance.** The PROLED rail card's dead measured-price desc (s29
  audit L-1) survived three cycles because the `productCard` helper
  silently ignores its third argument when the exact-name rule resolves.
  The house rule firms up: when a helper's signature has conditional
  effect (an argument only honored on one branch), grep the OTHER call
  sites of the branch on every flip — the s27/s28/s29/s30 sequence each
  found one more. Consider asserting the dead-arg shape in the helper
  itself (a dev-time warning) the next time a fifth instance appears.




The session-31 additions (encoded this cycle):

- **A geometry bounds spec must apply the element's OWN transform — the
  unrotated-coordinate false pass.** The s30 bounds spec walked transforms
  from `el.parentElement`, so any element carrying its own
  `transform="rotate(...)"` was bounds-checked at its SOURCE coordinates,
  not its rendered hull — a latent false-pass class in the very spec whose
  job is that contract (the audit hand-verified all 10 such elements were
  in-bounds, so nothing shipped wrong — but the guard wasn't guarding).
  The s31 strengthening starts the walk at the element itself, applies the
  chain innermost-first (the correct SVG composition — the old
  `.reverse()` applied the outermost first, wrong for nested rotates),
  and FAILS on any transform string outside the modeled
  `rotate(a px py)` grammar instead of silently skipping it. Lesson: a
  verification tool's own blind spots are findings — audit the auditor,
  and make unsupported grammar an explicit failure, never a silent skip.
- **Reference typography hides in the bytes — the NBSP exact-name miss.**
  The sitemap sentinel flagged one unpredicted de-list residue; the trace
  found the accessories landing's curated card labeled "AirPods 5" with
  U+00A0 (the reference's own no-wrap typography) between the words —
  invisible to every grep with a regular space and to the exact-name
  router rule (the catalog name carries a plain space). The fix follows
  the word-joiner alias precedent (the "a⁠n⁠d⁠" aliases): alias the exact
  measured bytes. Lesson: when a label's routing doesn't flip as
  predicted, dump the bytes (`cat -A`) before assuming the seam logic —
  and keep the alias map as the one place where reference typography
  variants are normalized.
- **Stroke extents are geometry too — the anchor-sampling false pass.** The
  s32 audit found the bounds spec sampled anchors/corners/cardinals but
  never inflated by `stroke-width/2` — while the art carried strokes up to
  34 units. The fix walks the element's ancestor chain for the effective
  stroke-width (jsdom does not inherit SVG presentation attributes) and
  pads every sampled point by half of it, axis-aligned — conservative and
  sound (a painted stroke cannot cross the viewBox without a padded point
  crossing first). The strengthened spec immediately caught FOUR real
  sub-unit overshoots invisible to anchor sampling (the iphone-18-pro
  rotated body corner at 699.1 + sw/2, three ipad bodies sitting exactly
  at y=700). Lesson: audit the auditor's own approximations — and a spec's
  documented-approximation ledger must be complete or it is false-by-
  omission; when the spec is finally honest, expect it to catch the very
  things its ledger glossed over.
- **A cross-seam tripwire beats a one-seam fix — the NBSP guard class.** The
  s31 NBSP lesson was fixed at ONE seam (the store-rails alias map); the s32
  audit flagged the same class as latent at every OTHER seam. The
  nbsp-tripwire guard walks all 19 label-bearing exports and fails on any
  un-aliased NBSP/U+2060 spelling that names a product modulo whitespace —
  turning a debugging detective story into a permanent gate. Lesson: when
  a lesson costs a debugging detour, encode it as a standing tripwire the
  same cycle, not a comment — the next seam to copy reference typography
  trips the wire before it ships.
- **A guard's coverage claim is a spec, not a comment — pin the sentinels.**
  The s33 audit audited the s32 tripwire itself and found the guard's own
  claim wider than its walk: 8 label-seam modules imported while the
  comment said "EVERY label-bearing seam"; the collector read only `label`
  fields so the marketing line-up's WJ `name:` spellings were invisible;
  the detector normalized U+00A0/U+2060 but not U+2011 — the non-breaking
  hyphen the reference's own typography uses in "USB‑C"/"11‑inch" — one
  codepoint family over the lesson it was built from. The hardening: the
  walk now covers every routing-label seam the audit listed (3068 labels,
  string[]/Record/Map exports pushed explicitly), the collector reads
  label/name/title/headline, the detector's net spans all three variant-
  byte families (U+2011 normalizes to "-", pinned by direction), and the
  coverage is pinned by sentinels — the marketing WJ name, the TV gallery
  title, the goto cta — so deleting any walk call fails a test by name.
  Lesson: a guard is code — audit it like code, and pin its coverage with
  sentinel assertions instead of prose that can silently overclaim.

- **A pin's basis is part of its contract — pin the composed metric you
  measured, and re-check the basis when a sibling arc shifts the ground.**
  The s45 cycle: the I-1 comment fix changed the marketing ul's top margin
  0 → −4 to "match the reference's all-four-sides bleed" — and silently
  moved every marketing chapternav 4px up, breaking the F-23 gap matrix the
  same file pins (the raw reference CSS was already netted into the MEASURED
  matrix; the clone's `margin: 0 -4px` was the calibrated equivalent). The
  smoke battery's CSS-level box probe caught what the e2e computed-style pin
  could not see (margin-top still reads 52px through the collapse). Lessons:
  a computed-style pin is not a geometry pin — pin boxes, not just property
  values; and before "normalizing" a value toward the reference's raw CSS,
  check which measured pin already absorbs the difference.
- **A shared component's utility classes are load-bearing — check the
  cascade before adding a wrapper class.** The F-25 aside shipped
  `p-0` utilities alongside the component CSS's `padding-top: 13px` — the
  utility silently won (the trap-#5 cascade rule, hit from the writing side:
  component CSS owns the box; the utilities on a component-classed element
  must not touch the same properties the component CSS sets).
- **Measure the gap's decomposition before pinning it.** The reference's
  mobile h1→chapternav distance (131px) decomposes as the 78px stacked
  right-section + a 53px gap — pinning the raw 131 would have coupled the
  pin to the aside's internal row structure. Pin each surface at the basis
  the reference itself composes (the section bottom → the strip top), and
  record the decomposition in the plan so the next census re-measures the
  parts, not just the total.
- **Re-measure the premise of an audit finding before paying it (the s46
  M-1).** The s45 audit's only Medium claimed the accessories right-section
  switched at 835 (from the D49 record's wording) and the clone's ≤734
  stacking was a parity bug. The s46 census re-measured the reference live
  at 735 AND 834: it ships the section BESIDE at both — the record's
  breakpoint prose was imprecise (measured only at 834/390, never between).
  The pay became the comment reword + the unpinned tablet-aside pin, not a
  breakpoint change. Lesson: a recorded breakpoint is a claim about the
  widths it was measured at — probe between the recorded points before
  "fixing" toward it.
- **A CSS scroll-snap gallery needs its snapport inset — the ul's padding
  is not it.** The F-26 gallery's first card kept rendering at x 0: the
  mandatory snap consumed the ul's 90px padding-left as the first snap
  offset (the browser aligns the card's start to the container's left
  edge). `scroll-padding-left` on the scroller (the snapport inset) is what
  holds the card at the band edge AND keeps the snap points aligned — the
  same pattern the reference's own Gallery scroll container ships.
- **textContent is not the rendered text — a `<br>` joins without a space.**
  The F-26 `<br>` anatomies changed the h2s' textContent to the DOM's
  byte-level "bestplace" join (the very artifact the s14-4 correction
  described as a capture artifact — it was the reference's real DOM all
  along). The byte-precision smoke pins now read the child nodes and join
  `<br>` as the rendered space; and Playwright's toHaveText normalizes NBSP
  on both sides, so NBSP byte pins read textContent directly (the s45
  audit's L-1, paid).
- **padding-inline indents the text inside the box; the reference offsets
  the box.** The F-26 card's head/body sit at x +32 — the reference's
  feature-card content container carries the padding, so the measured p
  boxes are at +32. Modeling the offset as the paragraph's own
  padding-inline left the boxes flush (the text indented, the boxes not) —
  the geometry pins (box x) exposed it. When a census measures an element
  box, the model must offset that box (margin-inline), not its text.

## §13 Pitfalls to Avoid

- Renaming `tests/e2e/smoke.mjs` away from `file://` (its whole point).
- "Upgrading" the pinned `@theme` tokens to Tailwind defaults (oklch drift —
  the v3-era values are deliberate).
- Adding a `tailwind.config.js` to "help" — v4 is CSS-first by design.
- Loosening `tsconfig`/ESLint to make a gate pass; fix the code instead.
- Committing `.env`, keys, or `playwright-report/` (gitignored — keep it so).

## §14 Best Practices

- TDD for seam logic: write `src/lib/<module>.test.ts` red, implement green.
- Measure computed styles for styling truth; read the seam for logic truth.
- Keep components presentational; move logic to `lib` the moment it needs a test.
- Use `routeHref.*` factories everywhere — never hand-build `#/…` strings.
- Ship evidence labels (Verified/Reasoned/Assumed) in docs and worklog.
- Update AGENTS/CLAUDE/PAD/SKILL in the same commit as behavior changes.

## §15 Coding Patterns

```ts
// Pattern A — route factory (never hand-build hashes)
routeHref.store(c.id)                 // "#/store/mac"
routeHref.search(q)                    // "#/search?q=…" (encoded)

// Pattern B — conditional overlay mounting (the v4-safe way)
{panel === "search" ? <SearchPanel onClose={…} /> : null}

// Pattern C — the pure reducer seam
dispatch({ type: "setQuantity", key: lineKey(productId, selections), quantity })

// Pattern D — measured-token assertion in e2e
expect(css).toEqual({ h: "56px", hw: "600", …btnBg: "rgb(0, 113, 227)" })
```

## §16 Coding Anti-Patterns

```ts
// ❌ hand-built hash + unencoded query
href={`#/search?q=${query}`}
// ✅ routeHref.search(query)

// ❌ display toggling via JS
el.classList.toggle("hidden")
// ✅ mount/unmount via React state

// ❌ string-concatenated SQL-ish logic anywhere near user input
// ✅ this app has no queries; keep it that way (validation in lib/checkout.ts)
```

## §17 Responsive Breakpoint Reference

| Variant | Min width | Used for |
|---|---|---|
| `tablet:` | 735px | 2-col promo grid; side gutters; mobile menu < nav |
| `nav:` | 834px | hamburger ↔ desktop link row switch |
| `wide:` | 1069px | max-width containers |
| Raw media queries | ≤734 / ≤1068 | the reference's own tile-height typography ladder |

Mobile-first base = no prefix; the CSS also mirrors the reference's max-width
ladder (`@media (max-width: 734px/1068px)`) for the tile/typography steps.

## §18 Z-Index Layer Map

| Layer | z-index | Where |
|---|---|---|
| Skip link (on focus) | 100 (`focus:z-[100]`) | `App.tsx` |
| Global nav (sticky) | 50 | `.globalnav` |
| Tile overlays | 1 (link) / 2 (content) / 3 (CTAs) / 4 (play) | `.tile-*` |
| Gallery card link | 2 | `.gallery-card a` |

Overlays (flyout/menu/search/bag) are absolutely positioned inside the sticky
header — no portals, no z-index escalation needed.

## §19 Color Reference (Complete)

`@theme`: ink `#1d1d1f`, ink-muted `#6e6e73`, canvas `#f5f5f7`, link
`#0066cc`, link-dark `#2997ff`, action `#0071e3` (hover `#0077ed`, active
`#006edb`), hairline `#d2d2d7`. Component-layer values: globalnav
`rgba(22,22,23,.8)` + blur(20px); flyout `rgba(22,22,23,.96)`; mobile menu
`rgba(22,22,23,.98)`; nav hairline `#424245`; button focus ring = action color;
gallery dotnav `rgba(210,210,215,.64)`. Dark-tile text `#f5f5f7`; footer
links `#424245`.

## §20 The Complete TypeScript Interface Reference

```ts
// src/lib/router.ts
type Route = { name: "home" } | { name: "store"; category?: CategoryId }
  | { name: "product"; id: string } | { name: "bag" } | { name: "checkout" }
  | { name: "confirmation"; orderNo: string } | { name: "search"; query: string }
  | { name: "entertainment" } | { name: "support" } | { name: "info"; slug: string }
  | { name: "not-found" };

// src/lib/catalog.ts
interface Category { id: CategoryId; label: string; blurb: string }
interface OptionChoice { id: string; label: string; deltaSgd: number; hex?: string }
interface ProductOption { id: string; label: string; choices: OptionChoice[] }
interface Product { id: string; name: string; category: CategoryId; tagline: string;
  summary: string; art: ArtId; basePrice: number; options: ProductOption[]; highlights: string[] }

// src/lib/cart.ts
interface CartLine { productId: string; selections: Record<string, string>; quantity: number }
type CartAction = { type: "add"; line: CartLine } | { type: "setQuantity"; key: string; quantity: number }
  | { type: "remove"; key: string } | { type: "clear" };

// src/lib/checkout.ts
interface CheckoutForm { fullName: string; email: string; phone: string; address: string; postalCode: string }
type CheckoutErrors = Partial<Record<CheckoutField, string>>;

// src/context/BagContext.tsx
interface PlacedOrder { orderNo: string; lines: readonly CartLine[]; total: number; email: string }

// src/lib/sitemap.ts
interface SiteRoute { path: string; priority: number; changefreq: "daily" | "weekly" | "monthly" }
```

## Appendix A — The Meticulous Approach (six-phase workflow)

ANALYZE (read everything relevant in full; reproduce failures) → PLAN
(smallest correct sequential verifiable plan) → VALIDATE (against configs,
lockfiles, running app) → IMPLEMENT (small typed test-backed increments) →
VERIFY (the full gate, browser-verified UI) → DELIVER (atomic conventional
commits to `main`, docs lockstep, evidence labels, deferred-debt honesty).

## Appendix B — project_state (measured 2026-12-02, session 46)

- Unit: **25 files / 479 tests** (20 seam files, 404 cases — cart (+ `bagLineSummary`),
  catalog, checkout, the per-category flyout content model, home tiles,
  money, router (+ `hasBuyParam` + the per-category accessories view + the six
  D17 marketing routes + the five D18 goto routes), route-title (+ the seven D16
  view titles + the six D17 marketing titles + the five D18 goto titles + the
  s39 F-19 product "Buy X" titles with the two measured title exceptions),
  goto-pages (13 tests: the five pages' measured models — the FAQ
  chips/groups/13 pairs, the six banks, the two seven-card topic tabs, the
  eleven categories, the catalog-derived featured grid, the href round-trips,
  the text-fidelity guard tier, the slug-space INFO-labels set-equality), entertainment-page (11 tests: the /sg/services/ family — hero, banner, chapternav, the five service models with CTAs, the measured card sets 20/7/30/27/26 incl. the same-named fitness pair, the Apple One section, the footnotes, the round-trip + INFO-labels derivation, the session-16 text-fidelity guard tier), accessories-category-pages
  (15 tests: the seven per-category models — h1s, chips, galleries, the
  measured tab card counts, badge totals, the D10/D11/D12 rules, the
  INFO_LABELS set-equality, the parseHash round-trip),
  marketing-pages (the six nav-main models — titles/h1s/chip counts/section-kind
  sequences, the line-up tile counts, the D10 no-measured-price-on-productId
  guard, the D12 buyHref round-trip, the INFO_LABELS set-equality, the
  parseHash round-trip; the s44 F-24 chip-family corpus pin — the per-page
  icon corpus + the watch 2-line labels + the badge texts + the home
  overview family + the iphone 66px icons),
  store-rails (20 tests: the seven measured rails' headers/subheads/cards,
  `railCardHref`, `productPriceLabel`, the F-14 top band + bottom Quick Links
  section + the two-link card sublinks routing to the working goto pages, the
  s35 F-15 (RED). rail model (the four (RED) alias spellings routing to
  product pages with catalog-derived prices per D10, the AirTag-with-key-ring
  measured-price card, the editorial promo's shared (RED) info destination),
  the s24 F-4 re-measured card order + the Only at Apple. 7-card set — plus
  the parseHash round-trip guard with the goto grammar), category-rails (20 tests: the six device pages'
  measured shelf counts/subheads, the D12 catalog-derived product cards with
  Buy deep links, the trailing editorial cards, the content shelves' card
  sets, the round-trip + info-labels derivation, the session-11 dead-key +
  D10 price-derivation guards — the F-19b shelf labels carry the measured
  NBSP/combined/no-"with" forms via PRODUCT_SHELF_NAMES, pinned in
  product-display.test.ts), airpods-page (6 tests: the chapternav, the
  three heroes, the compare module, the consider rail, the music promo, the
  round-trip + info-labels derivation — session 31 F-11: every hero, compare
  column and chapternav chip product-routed, the measured price strings
  dropped for the catalog-derived ones), accessories-page (8 tests: the chapter
  nav, the gallery, the five-tab curated grid with the measured card counts,
  the D10/D11/D12 routing rule, the value props, the index nav, the info-labels
  set-equality), service-pages (92 tests: the five measured per-service models —
  the TV promo/hero/statements/featured 7/rails 2×10/devices 16/FAQ 11/cross-
  sell/closing + the Books hero/features/devices 6/FAQ 3/partners + the session-18
  D22 pair (Arcade: the red-pill hero, the six value props, the light river's
  featured banner + 3×10 badge-taxonomy rails, the dark Games band, devices 5,
  FAQ 9, footnotes 4; Podcasts: the purple-pill hero with the three-marker intro,
  the standalone Hand-picked rails 2×12 with artist subtitles, the seven-block
  band, devices 8 + links head, FAQ 11, footnotes 1–7; the session-19 D23 page:
  Fitness+ — the plain-text ribbon, the ink hero + green pill, the pricing band,
  the routine tiles, the 28+14+14 trainer rails, the 12-type activity rails,
  the Instagram art-only rail with its aria guard, devices 4, FAQ 13, the Apple
  Music closing cross-sell), the footnotes, the href round-trips, the
  tracking-stripped external links (the strip list grew `cid`), the no-new-slugs
  guard, the service-factory round-trip, the session-17..19 text-fidelity tier,
  the D22-fidelity restoration tier (M-1..M-3) + the Explicit/inline-digit guard
  classes), the s33-hardened nbsp-tripwire (10 tests: the NBSP fires/aliased pair,
  the U+2011 fires/direction/aliased triple, the s37 F-17 + s38 F-18 + s39 F-19 + s40 F-20 alias-coverage self-checks, the s38 blanket alias-value pin, and the exhaustive 3178-label walk
  over every routing-label seam incl. the s34 store-rails home seam — the
  sentinels pin the marketing WJ name, the TV gallery title, the goto cta,
  the aliased rail card and the F-14 band/section labels), sitemap + robots — plus the render-level
  component specs (`ErrorBoundary.test.tsx` with 4 cases incl. the resetKey
  re-arm/re-latch pair; `ProductArt.test.tsx` with 45 cases — 38 one-per-ArtId
  viewBox-floor pins + the 6 stroke-extent cases (the s32 sw/2 padding family +
  the s33 SVG-faithful pair: an unparseable stroke-width counts as unset and a
  painted stroke with no declared width falls back to the default 1);
  `ServiceSections.test.tsx` with 15 cases: the M-4 hostile shapes + the
  consecutive-headed-rails band boundary + the regression tier + the
  session-20 localnav/light-ribbon/closing-marker renders + the headless
  standalone-cta guard — the service-pages spec grows the D24 model block:
  the plan-table/blocks/plantable/canvas pins, the marked-link pills, the
  10-row FAQ, the 13 footnotes and the de-seed expectation updates)
- E2e: **146 tests** (home 10 (incl. the S16-1 no-dead-info-links class guard),
  entertainment 6 (the measured model, the rails, the marquee state machine),
  service-pages 25 (the per-service family: the TV promo/hero/statements, the
  featured 7 + both rails 2×20 with each rail's own first card, the play/pause
  state machine, the 16-device grid, the FAQ + cross-sell, the Books model;
  the session-18 D22 pair — Arcade's red-pill hero + value props + the light
  games river + the Games band + the Podcasts purple-pill hero + the
  standalone rails + the feature band + the shared marquee state machine; the
  session-19 D23 page — the ink hero + green pill + pricing band, the routine
  tiles + the three trainer rails + the activity band, the devices + FAQ + the
  Apple Music closing cross-sell, the localnav brand row + the light
  ribbon with its rings figure, the shared marquee state machine; the
  session-20 D24 page — the dark hero + light pill, the trial tiles, the
  blocks + plantable + devices + FAQ; the session-21 S21-1 fixes — the dark
  localnav + the lead/compare trial-tile ladder + the alternating blocks +
  the 70px dark heads; the session-21 D25 page — the iCloud+ light hero +
  plan chips + the promo panel + the mosaic bands + the scroll row + the
  FAQ + the closing art pair),
  mobile-navigation 11, store-flow 28 (the s44 F-24 store re-family chip anatomy pin + the s24 F-4 seasonal-placement pin + the s25 F-5
  category-shelf card-set pin + the s26 F-6, s27 F-7, s28 F-8, s29 F-9, s30 F-10 and
  s31 F-11 full line-up pins join), marketing 15 (the s44 F-24 chip-family anatomy tests — the column chips + the home overview family; the F-22 home chapternav test
  + the vision no-nav pin + the F-23 top-structure test with the per-page aria
  forms + the h1 type-family test at the three breakpoints),
  goto 9 — the session-15 goto pins: the five pages' measured models, the FAQ
  accordion state machine (filter + expand/aria-expanded/mount), the topic
  tabs, the D10/D12 featured-grid derivation, the footer/mobile-menu
  re-routing, the 390px no-overflow — a11y 38: the routes incl.
  `#/store/mac`, `#/store/airpods`,
  `#/store/accessories`, `#/store/mac/accessories`, `#/mac` + `#/vision` +
  the five goto routes + mobile resting/menu-open states — the session-26
  route addition: `#/product/mac-mini`; the session-27 route addition:
  `#/product/ipad-mini`; the session-28 route addition:
  `#/product/iphone-17e`; the session-29 route addition:
  `#/product/apple-watch-se-3`; the session-30 route addition:
  `#/product/homepod-mini-2`; the session-31 route additions:
  `#/product/airpods-5`, `#/product/airpods-5-with-wireless-charging-case`,
  `#/product/airpods-max-2`)
  over `vite preview --host 127.0.0.1:4173`; the a11y tier =
  `tests/e2e/a11y.spec.ts` (axe-core WCAG 2 A+AA, two measured-reference
  exclusions documented in the spec header)
- Smoke: **220 assertions**, `file://dist/index.html`, 0 console errors — the
  battery is now JSDoc-typed and covered by `typecheck:tests`; the green
  check counts the FAIL lines too (the session-21 lesson: the fix tree
  shipped two latent smoke FAILs a count-only check missed)
- Sitemap: **590 routes / 517 info pages** generated from the seam (session 31: the F-11
  watch line-up expansion is NOT net-zero — the four new product routes join and only
  the two abandoned watch info routes de-list (−2), because the two Hermès models
  carry no dedicated info slugs to abandon — their family label "Apple Watch Hermès"
  stays seeded by four non-converting surfaces; 531 → 529 info; session 28: the F-8
  iphone line-up expansion is NET-ZERO on the total — the four new product routes
  join and the four abandoned iphone info routes de-list as all five seeding
  surfaces (MARKETING_INFO_LABELS, the chapternav/tiles/directory, the flyout
  family row, the store-rail "iPhone 17" card) convert in the same change —
  535 → 531 info; session 27: the F-7
  ipad line-up expansion is NET-ZERO on the total — the three new product routes
  join and the three abandoned ipad info routes de-list as all three seeding
  surfaces (MARKETING_INFO_LABELS, the flyout family row, the store-rail card)
  convert in the same change — 538 → 535 info; session 26: the F-6
  mac line-up expansion — seven new product routes join and the eight abandoned
  mac info routes de-list as the marketing page's chapternav/tiles/directory and
  the flyout family links re-route to the product pages — 596 → 595, 546 → 538,
  collision-checked by natural-label grep, the info split machine-pinned in the
  sentinel; session 23: the F-2
  service-card sweep re-routed the 23 store/category/accessories service-editorial
  sites to their measured destinations (the deep-content trio + the service pages
  + the marketing pages) — the 11 sentence slugs de-listed, 564 → 551 info pages;
  session 24: the F-4 Only-at-Apple card drops hold the count at 601 — the
  two sentence slugs stay seeded by the category shelves' own card sets
  (the cross-seam collision measured after the change); session 25: the
  F-5 category-shelf re-measurement de-lists the two anticipated slugs at
  last plus the three this sweep measured (AT-WORK pair, Hermès strap) —
  601 → 596, the ZEISS card's slug already seeded by the accessories seam;
  session 9:
  the store rails' 48 info-routed labels; session 10: the category shelves'
  134; session 11: the airpods marketing page's 7 + the accessories grid's
  45; session 13: the marketing pages' labels joined the `INFO_TITLES` derivation;
  session 14: the S14-7 re-routes moved nine labels out of the info set and the
  canonical re-slugs consolidated the rest — 552 info pages;
  session 15: the goto seam's 26 labels joined (573 info pages — the
  footer re-routing only moved two labels out; three more stayed seeded
  through the un-migrated seams); session 16: the S16-2 D11 completion sweep
  moved apple-trade-in, financing, personal-setup and order-status out and
  the services seam joined — 569 info pages; session 17: the per-service
  routing sweep re-routed every apple-tv/apple-books seed (entertainment
  chapternav + TV learn CTA, flyout ×2, footer, marketing Home directory,
  goto shopChip) — 567 info pages; session 18: the D22 sweep re-routed the
  apple-arcade/apple-podcasts seeds (the chapternav chips + learn CTAs, the
  flyout's Explore-Entertainment rows, the footer Entertainment group) —
  565 info pages, 612 unchanged both cycles: +2 service −2 info; session 19:
  the D23 sweep re-routed every apple-fitness seed (the entertainment
  chapternav chip + the Fitness section's Learn CTA, the site-content
  Entertainment/Watch/AirPods flyout rows + the footer Entertainment group,
  the marketing Watch chapternav + directory, the accessories curated-grid
  promo) — 564 info pages, 612 unchanged again: +1 service −1 info);
  robots.txt rendered by the same seam + generator (one `VITE_SITE_URL` stamps
  both; the value resolves from the shell or a `.env` file via Vite `loadEnv`)
- Build: `dist/index.html` **829.29 kB / 206.17 kB gzip**; CSS **96,948 characters (96,954 UTF-8 bytes) /
  1,355 rules** (the s46 F-26 growth: the valueprops card-gallery family — the band head + the h2
  three-breakpoint family + the snapport insets + the card anatomy with the measured rhythm + the
  per-card --art-h art region + the paddlenav arrows; the s43 F-23 growth: the marketing top band's h1 family + the three variant matrices at the three breakpoints + the chapternav left-aligned wrap family; the s42 F-22 home chapternav chips + the directory gap-matrix correction; the s41 F-21 grouped large-type directory family replaced the flat strip; the session-17 `service-*` family added ~7.5 kB / 100 rules,
  the session-18 D22 block ~4 kB / 52 rules, the session-19 D23 families
  ~1.3 kB / 15 rules + the session-21 S21-1/D25 families ~6.3 kB / 84 rules,
  all inside `@layer components` — the smoke guard
  byte-checks the layer span + asserts nothing unlayered between components
  and utilities); build time ~1.5 s
- Gate: `npm run gate` — lint 0 errors · typecheck clean · tests green · build · e2e · smoke
- A11y posture (session 8): the home page ships the sr-only `<h1>` the
  reference itself ships (`Apple (Singapore)` vs the reference's `Apple`);
  the gallery track is `div[role=tabpanel]` cards (no `li[role]` override);
  `ErrorBoundary` re-arms on route change via `resetKey`
- Flyout model (session-4, re-verified sessions 5+6+7+8): Home is the reference's
  restructured three-section model (Explore/Shop/More from Home, 16 links);
  Mac/iPad/iPhone/Watch/AirPods Explore rows carry the reference's full
  product-family labels (family labels that match a catalog product route to
  its product page — MacBook Pro, iPad, iPhone Duo, iPhone 18 Pro, Apple Watch
  Series 12, AirPods Pro 3 — the rest to info routes; catalog-only products
  stay reachable via the store — deviation D6 as revised in session 4);
  sessions 5–8 re-extracted all eleven live models and diffed them against the
  seam — all match
- Store surfaces (session-4): the chip row matches the reference's measured
  order and full-form labels (+ AirTag chip; the leading All chip is the
  superset affordance); category h1s are full-form ("Shop Apple Watch"), and
  the tab title matches via the `route-title` seam (session-5)
- Store index editorial rails (session-9): the reference's seven measured
  rails render in the reference's order (h1 + the F-14 seasonal top band beside it → chip row →
  rails) with the superset "All products." grid below;
- Category shelves (session-10): the six device category pages carry their
  measured shelf models (mac 7 · ipad 7 · iphone 6 · watch 8 · vision 7 ·
  home 5; 233 measured cards) — the "All models." shelf derives from the
  clone's catalog (D12: 9 product cards with clone-honest prices and Buy
  pills deep-linking `?buy`), the content shelves carry the reference's
  measured text routed by the established rule, and the superset grid
  follows below; catalog-matched rail cards route to product pages with
  clone-derived prices (deviation D10), every other card carries the
  reference's measured text routed to info pages (deviation D11); the eyebrow
  colour inherits the card theme on editorial cards (the axe-tier fix)
- AirPods marketing page (session-11, D14): `#/store/airpods` renders the
  reference's `/sg/airpods/` family — the six-link chapternav, the sr-only
  h1 (the reference's 1px pagetitle pattern), three product heroes (the
  AirPods Pro 3 hero's Buy deep-links the working configurator), the
  four-column compare module, the keyboard-focusable consider rail (the axe
  tier's `scrollable-region-focusable` catch: a text-only scroller needs
  focus) and the Apple Music promo, with the superset store below
- Accessories grid page (session-11, D15): `#/store/accessories` renders the
  reference's `/sg/shop/accessories/all` family — the nine-chip chapter nav,
  the eight-card media gallery, the five-tab curated grid over 53 measured
  cards (the WAI-ARIA tabs pattern: roving tabindex + arrow keys), four value
  props and the three-group index-nav directory, with the superset below; the
  three catalog-matched cards derive their prices from this clone's catalog
  (the reference's S$149/S$59 strings contradict it — D10); the colour-swatch
  strips drop (D1: each swatch is product photography)
- Per-category accessories grids (session-12, D16): `#/store/{cat}/accessories`
  (mac/ipad/iphone/watch/vision/airpods/home) render the reference's
  `/sg/shop/{cat}/accessories` family — the same grid sections with
  per-category measured content (226 curated cards incl. 26 promos, 41 chips,
  16 gallery cards, 25 value props, 121 index links / 58 distinct destinations), the flyouts' "X
  Accessories" links and the all-page chapternav's device chips route to them;
  the nine catalog-matched items derive their prices from this clone's catalog
  (the reference quotes S$399 for the Apple TV 4K card while this catalog says
  From S$229 — D10); the one video promo is modeled as a text promo with its
  caption (D1, the Beats 360 pattern)
- Nav-main marketing pages (session-13, D17): `#/mac`, `#/ipad`, `#/iphone`,
  `#/watch`, `#/vision`, `#/home` render the reference's `/sg/{x}/` family —
  the chapternav chips, the "Explore the line-up." galleries (tabbed on Mac),
  the "Why Apple is the best place to shop X." value props, the banner-card/
  accordion/essentials sections, the closing links directories and (vision)
  the hero-led statement family; 358 measured items captured across both of
  the reference's page generations (React MarcomSection + legacy chapternav,
  one dual-generation extractor); the catalog-matched tiles derive their
  prices from this clone's catalog (D10 — the reference quotes S$399 for both
  HomeView and Apple TV 4K; this catalog says From S$449 / From S$229) and
  deep-link the configurator (D12 — incl. the vision hero's Buy); the nav
  main links route here (the reference's behavior); the store pages stay one
  click away via the flyouts' "Shop X" links, the marketing chapternav chips
  and the store chip row; every page closes with the superset "Shop X" band
- Local PG 17 (optional): `postgresql://postgres:postgres@127.0.0.1:5432/app_db` — installed rootless, unused by the SPA
- Localnav family (session 22, F-3): ALL seven per-service pages carry their
  measured localnavs — Fitness green/Music neutral-dark/iCloud blue (s20-21)
  + TV white-gradient (dark band, 1px border), Books orange (light band),
  Arcade red (dark, the scrollTarget hero-scroll adaptation of the
  reference's #section-tryitfree), Podcasts purple-on-white (dark) — the
  three sub-4.5:1 pills are the a11y spec's documented measured-reference
  exclusions (3.13/3.28/4.37:1 at 12px/400, re-measured live)
- The s22 iCloud+ fidelity restorations: the measured NBSP ladder (~25
  strings, the br-join heading excepted), the single mid-text HomeKit
  marker-5, the Apple Invites marker-6 inside the strong lead + its full
  copy, the b2 band's section intro ("iCloud.com." + the Visit link), the
  Arcade FAQ answer's three-step list, and the 700-weight plan-table head
  (the per-page headWeight knob — Music's own head stays 600)
- Mobile nav parity (sessions 5–8 + 13 re-measure at 390×844): bar geometry byte-equal
  (logo x=0 w=48, Search x=246, Bag x=294, Menu x=342); all 11 accordion rows
  carry expand buttons; open/expand/navigate/close all verified live with zero
  console errors — no Tailwind v4 display-toggling defect
- Hygiene (sessions 5–8): `aria-controls` exists only while its panel is mounted;
  the `?buy` deep link is an exact query-key grammar (`hasBuyParam`), and on in-app
  navigation into it the Configurator heading owns focus (shell focus reset gated,
  e2e-pinned on the artifact); the dead `.button-neutral`/`.section-ribbon-host` CSS
  rules are gone; the bag-line summary row is one component
  (`components/BagLineRow.tsx`) fed by the tested `bagLineSummary` seam (no stray
  separator for option-less products); the order-number regex lives once in
  `router.ts` (`ORDER_NO` export)
