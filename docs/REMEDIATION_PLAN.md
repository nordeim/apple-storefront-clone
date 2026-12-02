- H-1 → **DISMISSED (PHANTOM — the display artifact)**: the audit claimed `scripts/capture-screenshots.sh:45/54/146/155` ship broken `nav aref…` hover selectors "still at HEAD, verified with my own eyes". Byte-level verification disproves it: `aref` occurs ZERO times in the file at HEAD and in every historical commit; the four selectors read `nav a[href…` (byte list: 110,97,118,32,97,91,104,114,101,102 = "nav a[href"). The rendered bash output (rg/sed/cat-A) displays `a[href` as `aref` because the tool-result display strips the sequence `[h` — reproduced deterministically with a control file (`.scratch/s22/` test + the od/python divergence). The lineage this invalidates: the s20 audit's I-3 ("shots 11/12/14/15 hovered nothing"), the s21 audit's M-11 ("the fix never shipped") and this cycle's H-1 — all phantom, all born from the same display layer. What stays real: the commit messages of `9b01f5f` and `f85a70e` claim selector fixes their commits do not carry — false claims about phantom bugs (the evidence-integrity class survives, inverted: the claimed bug was the artifact, not the tree). The S22-1 response: no tree change (the file is byte-identical to HEAD — verified), a smoke probe that byte-verifies the hover selectors' attribute form (a real guard against a real future regression, immune to the display artifact), and the correction recorded here + in the cycle logs (the frozen historical logs stay as-written, per the convention).
# Remediation Plan — audit of the `sonnet 5.5 v1` code-drop (2026-11-27)

**Mode C audit → remediation.** The repo's `main` (HEAD `7cca678`) carries the
"sonnet 5.5 v1" wholesale code replacement (commit `eb47784`): the old
Next.js/ElyBeauty tree was overwritten with the React 19 + Vite 7 + Tailwind v4
single-file SPA, while **the old app's infrastructure files were left behind in
place**. The `skills/` folder is out of audit scope (excluded from checking,
testing and compilation by operator contract).

## Audit summary (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 2 | dev+build broken (postcss.config.mjs); verification ledger false as-committed |
| HIGH | 4 | skills/ scanned by Vite + Tailwind; dead Playwright config; no ESLint gate; 23 MB dead imagery |
| MEDIUM | 5 | stale .env.example; SEO/sitemap absent; stale next/prisma/scripts artifacts; missing gate scripts; stale docs set |
| LOW/INFO | 5 | nordhem docker-compose; .gitignore gaps; README needs enhancement; dist payload notes |

### Verified evidence

- `npx tsc --noEmit` → clean; `npx vitest run` → 5 files / 44 tests pass.
- `npm run build` → **FAILS**: `Invalid PostCSS Plugin found at: plugins[0] (@postcss.config.mjs)` — `postcss.config.mjs` references `@tailwindcss/postcss`, which is not a dependency (the app uses `@tailwindcss/vite`).
- `npm run dev` → serves a **blank page**: `/src/index.css` → HTTP 500 (same root cause), `#root` has 0 children. Removing the file → dev renders (4 root children, header `.globalnav`), CSS 200, and the 45-assertion smoke suite passes 45/45 with zero console errors.
- Vite dev log: `Failed to run dependency scan … three (imported by skills/design/design-templates/saas-landing/reference.html)` — the vendored `skills/` folder is inside the scan scope.
- Built CSS (136,456 bytes / 1,885 rules) contains utilities used nowhere in `src/` — `.bg-red-*` (7 rules), `.container` (9), `.w-96`, `.h-screen`, `.m-4`, `.grid-cols-4` — Tailwind v4 auto-content-detection picks class candidates out of `skills/` and root markdown (`@source not "../docs"` exists; `skills/` and the root `*.md` are NOT excluded).
- `public/images/` = 23 MB of ElyBeauty product PNGs referenced nowhere in `src/` or `index.html`; copied into `dist/` on every build.
- Mobile navigation (operator focus) **verified working** via agent-browser at 390×844: hamburger (48px bar) → menu opens (`#mobile-menu`, `top:48px`, `100dvh−48px`, `rgba(22,22,23,.98)`), links 28px/600 SF Pro Display on `#424245` hairlines, all 11 links + Search; click-through navigates and closes; desktop (≥834px) hides hamburger via the custom `nav:` breakpoint (offsetParent null) and shows the link row as `flex`. **No Tailwind v4 display-toggling bug**: the menu mounts/unmounts via React state (the homenest trap-log rule), and `src/` contains no `space-y/space-x` usage (v4 selector-rewrite trap not applicable). The one real v4-related defect class in this repo is C1+H1 (stale PostCSS config + unscoped source scanning).
- SEO: no `public/sitemap.xml`, no `public/robots.txt`, no OG/Twitter/canonical meta, no JSON-LD in `index.html` (title + description + theme-color only). Hash routing is not separately indexable (documented deviation D7).

## Remediation ToDo list

Order is the execution order; TDD applies wherever a behavior is assertable.

### Phase 1 — restore the gate (CRITICAL/HIGH)

| # | Item | TDD / regression evidence |
|---|---|---|
| T1 | Delete `postcss.config.mjs` (stale ElyBeauty config; the app's Tailwind path is the `@tailwindcss/vite` plugin) | RED: `npm run build` fails, dev blank → GREEN: build exit 0, `#root` renders |
| T2 | `vite.config.ts`: `optimizeDeps.entries: ["index.html"]` (+ watch-ignore skills) | dev log free of the `three` dependency-scan error |
| T3 | `src/index.css`: extend `@source not` with `../skills` and root markdown (AGENTS/CLAUDE/PAD/SKILL/worklog/README) | built CSS shrinks; unused-class probes (`.bg-red`, `.container`, `.w-96`) disappear from `dist` |
| T4 | Delete `public/images/` (23 MB dead ElyBeauty imagery; the app ships original SVG art) | `dist/` contains only the single-file build + SEO files |
| T5 | Delete stale infra: `next.config.ts`, `prisma/`, `scripts/` (ElyBeauty tooling), `tsconfig.tests.json` (will be re-created correctly in T8) | `tsc --noEmit` still clean; no dangling references in repo root |
| T6 | `package.json`: rename to `apple-storefront-clone`; add gate scripts (`lint`, `typecheck`, `typecheck:tests`, `test`, `build`, `preview`, `test:e2e`, `test:smoke`); add devDeps `@playwright/test`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `eslint` | `npm run lint` exits 0 |
| T7 | Rewrite `eslint.config.mjs` as an ESLint 9 flat config for React+TS (ignores `skills/**`, `docs/**`, `dist/**`, `playwright-report/**`, `test-results/**`) | `npm run lint` exit 0 on the current tree |
| T8 | Rewrite `playwright.config.ts` for THIS app: `@playwright/test`, webServer = `vite preview` over the single-file build, projects `desktop-chromium` (1440×900) + `mobile-navigation` (iPhone 13 viewport); new `tsconfig.tests.json` covering `tests/**`, `playwright.config.ts`, `vitest.config.ts`, `vite.config.ts`, `eslint.config.mjs`, `scripts/**`; port the smoke assertions into real specs (`home.spec.ts`, `mobile-navigation.spec.ts`, `store-flow.spec.ts`) | `npm run test:e2e` green against the production build |

### Phase 2 — SEO / sitemap (TDD-first)

| # | Item | TDD / regression evidence |
|---|---|---|
| T9 | New pure seam `src/lib/sitemap.ts` — enumerates the real route set (home, store × categories, product × catalog, bag, entertainment, support, info pages) and renders the `sitemap.xml` document; **tests first** in `src/lib/sitemap.test.ts` (route-set derivation, XML escaping, urlset correctness, base-URL handling) | RED → GREEN via `npx vitest run` |
| T10 | `scripts/build-sitemap.mjs` writes `public/sitemap.xml` from the seam | file exists, parses, lists the enumerated routes |
| T11 | `public/robots.txt`; `index.html` gains OG/Twitter meta, canonical, and JSON-LD (Organization + WebSite; store page links) — honest for an educational clone | agent-browser/page-source checks |
| T12 | Rewrite `.env.example` to match THIS codebase (client-only SPA; `VITE_SITE_URL` for the sitemap/canonical base; no database, no auth, no Stripe) | every var documented is actually read by the repo (or explicitly marked build-time) |

### Phase 3 — documentation set (aligned to the remediated tree)

| # | Item |
|---|---|
| T13 | Enhance `README.md` (keep the accurate bones; add quick start + verify, commands, env, testing, SEO notes, screenshots, deployment link) |
| T14 | Rewrite `AGENTS.md` (compact, high-signal, agents-md skill conventions) |
| T15 | Rewrite `CLAUDE.md` (claude-md skill template: core identity, six-phase workflow, standards, env, testing) |
| T16 | Rewrite `Project_Architecture_Document.md` (PAD skill: stack table with pinned versions, ADRs, topology, layer model, directory tree, patterns, design tokens, security, testing, build/deploy, known issues) |
| T17 | Rewrite `docs/DEPLOYMENT.md` aligned to the single-file SPA (rootless PostgreSQL 17 via `docs/setup_pg_z.sh` as the documented local DB; adapted `docker-compose.yml` as the alternative); `docker-compose.yml` adapted to this repo's contract (PG 17, `app_db`, loopback bind) |
| T18 | Update `docs/reference-investigation.md` verification ledger to the remediated truth |
| T19 | Create `apple-storefront-clone_SKILL.md` via `skills/distill-codebase-skill` + `skills/to-distill-project-into-skill` |
| T20 | Append `worklog.md` session entry |

### Phase 4 — evidence & delivery

| # | Item |
|---|---|
| T21 | Capture dev-server screenshots → `docs/screenshots/` (desktop home, mobile home, mobile menu open, store, product, bag, checkout, entertainment) |
| T22 | Full gate: `npm run lint && npm run typecheck && npm run typecheck:tests && npm run test && npm run build && npm run test:e2e && npm run test:smoke` |
| T23 | Conventional, atomic commits to `main` (no new branches) |
| T24 | `git push` via `docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git` (paramiko shim; key shredded after) |

## Plan validation notes (against the codebase)

- Every deletion target above was re-verified to exist and to be referenced by nothing in `src/`/`index.html` (`next.config.ts`, `prisma/`, `scripts/`, `public/images/`, `postcss.config.mjs`, old `tsconfig.tests.json`).
- The doc rewrites' source of truth is the current `src/` tree (verified by reading every component/page/lib file) plus this session's measured evidence.
- The PostgreSQL 17 instance required by the operator contract was installed rootless via `docs/setup_pg_z.sh` (Verified: `postgresql://postgres:postgres@127.0.0.1:5432/app_db` accepting connections); the app itself reads no database — the DEPLOYMENT rewrite documents it honestly as the local standard environment for the repo family, with the docker-compose as the alternative.

---

# Remediation Plan — session 2: the live-parity pass (2026-11-27, evening)

**Mode C audit → remediation.** The prior cycle left a green, verified gate at `059f675`
(pushed). This cycle re-ran the full ritual on the pulled tree (`e9ee951` = 059f675 +
`docs/session_1.md`, docs-only): baseline gates (all green, exact counts re-observed),
a read-only subagent audit of the remediation commits using the `web-application`
skill methodology, and an **agent-browser live-parity pass against
`https://www.apple.com/sg/`** (desktop 1440×900 + mobile 390×844). `skills/` remains
out of audit scope.

## Audit + live-parity findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 4 | robots.txt generator gap; mobile bar layout; mobile menu structure; flyout depth |
| LOW | 3 | unused devDeps; scripts/ not typechecked; timing-based e2e waits |
| INFO | 4 | OG image/og:url absent (documented); docker creds (documented); cart no-op copies; hash-route SEO (ADR-007) |

### Verified evidence (live reference, agent-browser)

- **Mobile bar (390×844, measured):** reference = Apple logo **left** (x=0, w=49) +
  Search (x=246) + Bag (x=294) + hamburger "Menu" (x=342) right cluster; the hamburger
  is on the **far right** (`globalnav-menutrigger-bread`), and a back-chevron replaces
  it while the menu is open. Clone = hamburger left + logo center + bag right, no
  search icon in the bar (search was a row inside the menu). **P-1.**
- **Mobile menu (real click interaction):** reference = two-level accordion — 11
  category rows ("Store menu"/"Mac menu" buttons, `aria-expanded`), each expanding to
  headed sub-link groups (Store: "Shop" / "Quick Links" / "Shop Special Stores" with
  Find a Store, Order Status, Apple Trade In, Financing, Personal Setup, Certified
  Refurbished, Education, Business). Clone = flat 11 links + in-menu Search row. **P-2.**
- **Desktop flyouts (hover, captured):** reference = three headed sections —
  "Explore X" (Explore All X, models, Compare X, Switch from…), "Shop X" (Shop X,
  X Accessories, Apple Trade In, Financing, Personal Setup), "More from X" (X Support,
  AppleCare, macOS 27 / iOS 27, Apple Intelligence and Siri, Apps by Apple, iCloud+, …);
  Support = "Explore Support"/"Get Help"/"Helpful Topics". Clone = one flat
  catalog-derived section. **P-3.**
- **Parity confirmed (no action):** TV+ gallery **auto-advances on a clean load** at
  the reference dwell ≈4.16 s (measured item 1→3→4 over 17 s; an earlier paused
  observation was the region-modal artifact); holiday colour animation autoplays;
  ribbon/hero/promo tiles, nav link sets, footer directory + legal rows and the
  footer accordion all match.
- **Audit (subagent):** `build-sitemap.mjs` writes only `sitemap.xml`, but
  `.env.example` claims `VITE_SITE_URL` also stamps `public/robots.txt` — the
  `Sitemap:` line is hardcoded localhost, silently breaking the documented deploy
  path. **M-1.** Unused devDeps `@testing-library/react`+`/dom`; `scripts/` outside
  `tsconfig.tests.json`; fixed `waitForTimeout` races in the gallery/duo specs.

## Remediation ToDo list (session 2 — S2-*)

Execution order = the table order; TDD wherever a behavior is assertable
(seam tests red first; e2e specs updated before/with the implementation).

### Phase 1 — content seam (TDD)

| # | Item | TDD / regression evidence |
|---|---|---|
| S2-1 | `src/lib/sitemap.ts`: new `renderRobots(base)` (full robots.txt document, `Sitemap:` stamped from the base); tests first in `sitemap.test.ts` | RED → GREEN; `scripts/build-sitemap.mjs` writes BOTH `public/sitemap.xml` and `public/robots.txt`; regenerate at default base; custom-base run verified then restored |
| S2-2 | `src/lib/site-content.ts`: new `flyoutSections(link)` seam — the reference's three-section model per nav entry (Explore/Shop/More from; Store = Shop/Quick Links/Special Stores; Support = Explore Support/Get Help/Helpful Topics), labels from the captured live sets, hrefs only from `routeHref.*` factories; new informational labels join the `INFO_TITLES` derivation (sitemap + info routes stay derived, never hand-listed) | new `src/lib/site-content.test.ts` RED → GREEN: section shape, every href matches `#/…` route grammar, every info slug resolves in `INFO_TITLES` |

### Phase 2 — GlobalNav restructure (e2e-first)

| # | Item | TDD / regression evidence |
|---|---|---|
| S2-3 | Mobile bar: logo left; Search + Bag + hamburger right cluster (48px targets); mobile search button `nav:hidden` (desktop keeps its own); drop the in-menu Search row (the bar icon is the reference's entry point) | `mobile-navigation.spec.ts` rewritten against the live-measured geometry (RED on the old code → GREEN) |
| S2-4 | Mobile menu → accordion: top row = category link (navigates) + "`X menu`" expand button (`aria-expanded`/`aria-controls`, chevron); expanded body renders `flyoutSections` (smaller type, headed groups); independent toggles (the clone's footer-accordion convention); panel scrolls; **conditional mounting preserved** (the v4 display-trap contract) | same spec: accordion expand/collapse, sub-link navigate + menu closes, no-overflow, console-zero |
| S2-5 | Desktop flyout: render the three-section `flyoutSections` content (headings + link grid), replacing the flat catalog list | `home.spec.ts` flyout test asserts the 3 headings + representative links (incl. "iPhone 18 Pro") |

### Phase 3 — hygiene + gates

| # | Item |
|---|---|
| S2-6 | Remove unused devDeps `@testing-library/react` + `@testing-library/dom` (npm uninstall; lockfile via npm only) |
| S2-7 | `home.spec.ts`/`smoke.mjs`: replace fixed sleeps with state-based polling (`expect.poll`) where a DOM state is observable (gallery dot change, duo reveal) — assertion strength preserved |
| S2-8 | `tsconfig.tests.json`: evaluate `checkJs` coverage for `scripts/`; if it adds noise without value, document as accepted LOW (single .mjs, exercised by `npm run sitemap`) |

### Phase 4 — regeneration, evidence, docs, delivery

| # | Item |
|---|---|
| S2-9 | `npm run sitemap` — regenerate sitemap.xml + robots.txt; count the new route total; **lockstep sweep** of the route/test counts across README/AGENTS/CLAUDE/PAD/SKILL/reference-investigation |
| S2-10 | Recapture affected screenshots (mobile home with the new bar, mobile menu accordion open, desktop home/flyout) + re-validate the full set |
| S2-11 | Docs sweep: README (mobile-menu description), PAD (§3 patterns, §7 counts, §8.1, §10, §11), SKILL (§5/§7/§9/project_state), reference-investigation (deviations D4 → measured flyouts; ledger refresh), worklog Task 114 |
| S2-12 | Full gate `npm run gate` → atomic Conventional Commits on `main` → SSH-wrapper push |

## Plan validation notes (session 2, against the codebase)

- `src/lib/sitemap.ts` (55 lines) exports `buildSitemapXml(base)`; `renderRobots(base)` is
  additive and follows the same base-handling contract (`routeUrl` normalizes the
  trailing slash). `scripts/build-sitemap.mjs` already loads the seam via
  `vite.ssrLoadModule` — adding the second `writeFile` is a two-line change.
- `src/lib/site-content.ts` already owns `flyoutLinks(category)` + `INFO_TITLES`
  (derived from footer/legal labels); `flyoutSections` extends the same file and the
  same derivation, so `sitemap.ts`'s `INFO_TITLES.keys()` loop picks the new routes up
  automatically — no hand-maintained route list is introduced anywhere.
- `GlobalNav.tsx` (230 lines): the `Panel` state machine, `hashchange` close,
  outside-pointerdown close, Escape handling and the conditional-mount rule
  (`{panel === "menu" ? … : null}`) stay untouched; only the bar layout, the mobile
  menu body and the `Flyout` renderer change. `tests/e2e/mobile-navigation.spec.ts`
  (8 tests) and the smoke battery's mobile section were read in full — the top-level
  category links remain links, so "mobile nav navigates + closes" pins survive the
  restructure by design.
- The e2e count will move (8 → ~10 mobile tests, flyout assertions extended); the
  sitemap route count will grow from 82 (5 core + 8 categories + 12 products + 57 info)
  by the new informational labels — the exact total is measured after S2-2 and swept
  through the doc set in the same commit (the AGENTS.md count-lockstep rule).
- Risk control: the live-parity evidence is Chromium-only; the reference-side captures
  are stored in this document, and the accordion-expansion semantics (independent vs
  exclusive toggles) could not be conclusively measured on the live site in this
  environment — the clone follows its own footer-accordion convention (Reasoned, not
  Verified).

---

# Session 3 (2026-11-27, evening — the full-sweep parity cycle)

Inputs: the operator's `docs/session_2.md` paste (the completed session-2 log) +
the standing review prompt, on the pulled tree (9841cb1 = 0bd9d7d + the paste).
Baseline re-observed exactly as documented (lint 0 errors · 2× typecheck clean ·
7 files/62 unit · build 305.52 kB · e2e 24/24 · smoke 45, zero console errors ·
sitemap 123 routes · robots stamped). A read-only subagent audit (web-application
methodology, `skills/` excluded) ran on the session-2 commits; the live-parity
pass this cycle swept **all eleven nav flyouts** on the live reference (the
session-2 capture covered Store/Mac/iPhone/Support only) plus the mobile bar,
accordion, search and store routes.

## Session-3 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 1 | `.env.example` documents a `.env` copy path that never reaches the generator (`build-sitemap.mjs` reads `process.env.VITE_SITE_URL` before Vite exists — a silent localhost-stamped production deploy) |
| LOW | 3 | dead `src/utils/cn.ts` + unused runtime deps `clsx`/`tailwind-merge`; 9 orphan info routes (INFO_TITLES over-derivation); mobile accordion sub-links ≈19px hit area (reference: 33px) |
| INFO | 6 | axe-core absent / focus-trap / Escape-focus-return; duplicated slug logic in StaticPages; locale-sensitive sort assertion; `home-content.ts` hand-built href; `smoke.mjs` outside both typecheck gates; no React error boundary |

### Verified live-parity evidence (agent-browser, reference logged-out)

**Confirmed green (no code change):** mobile bar geometry byte-equal on both sites
(logo x=0 [ref w=49 / clone w=48], Search x=246, Bag x=294, menu x=342 — all 48px);
mobile menu open/expand/navigate/close functional with zero console errors; search
typeahead matches; `/store` h1 parity; baseline gates exactly as documented.

**Content-model deltas (the reference's flyout content has evolved past the
session-2 capture):**

1. **Entertainment has a flyout on the live reference** (measured, 490px panel):
   `Explore Entertainment` (Explore Entertainment, Apple TV, Apple Music, Apple
   Arcade, Apple Fitness+, Apple Podcasts, Apple Books, App Store) + `Support`
   (Apple TV Support, Apple Music Support). The clone renders no Entertainment
   flyout at all (the seam returns `[]`).
2. **Home flyout is a single `Quick Links` section** (measured, 44px single-row
   panel): Shop Gifts, Find a Store, AirPods, Apple Intelligence, Apple Trade In.
   The clone renders the generic three-section category model.
3. **Accessories flyout is two sections**: `Shop Accessories` (Shop All
   Accessories, Mac, iPad, iPhone, Apple Watch, Apple Vision Pro, AirPods, Home)
   + `Explore Accessories` (Made by Apple, Beats, AirTag). The clone renders the
   generic three-section model.
4. **Store flyout's first Shop label is `Shop Gifts`** (the reference's seasonal
   swap; the clone ships `Shop All`).
5. **Support `Explore Support` carries 9 rows on the reference** (iPhone, Mac,
   iPad, Watch, Apple Vision Pro, AirPods, Music, TV, Explore Support) — the clone
   adds a 10th (`Home`) the reference does not render.
6. **Per-category label drift** (live capture vs the seam's current model):
   Mac More-from +`Education`; iPhone More-from +`Wallet, Pay`; iPad More-from
   +`iPadOS 27`, `Apple Creator Studio`, `Education`, `Apple at Work`; Watch —
   reference order is Apple Watch Support, AppleCare, `watchOS 27`, `Apple Watch
   For Your Kids`, Apps by Apple, `Apple Fitness+`, `Education` (no AI-and-Siri /
   iCloud+ rows), +`Apple Watch Straps` in Shop; Vision — reference order is
   Apple Vision Pro Support, AppleCare, `visionOS 27`, `Apple Vision Pro for
   Enterprise`, Shop swaps Trade In for `Book a Demo`, Explore is
   `Explore Apple Vision Pro` + `Tech Specs`; AirPods — More-from is AirPods
   Support, AppleCare, `Hearing Health`, `Apple Music`, `Apple Fitness+`, Shop is
   the three model shops + Accessories.
7. **Mobile accordion rows**: every one of the reference's 11 rows carries an
   expand button (measured on the reference's dialog); the clone's Entertainment
   row lacks one (follows from delta 1).

## Remediation ToDo list (session 3 — S3-*)

### Phase 1 — content seam (TDD-first)

- **S3-1.** Rewrite `flyoutSections()` in `src/lib/site-content.ts` to the
  live-measured per-category structures: explicit section models for `store`
  (Shop Gifts swap), `support` (drop `Home`), `home` (single Quick Links),
  `entertainment` (Explore Entertainment + Support), `accessories` (Shop
  Accessories + Explore Accessories); per-category label lists for
  mac/ipad/iphone/watch/vision/airpods per the capture above. Catalog products
  stay in the Explore rows (the documented D6 deviation). Tests RED first
  (`site-content.test.ts` rewritten to pin the captured model: structures,
  labels, the routeHref-factory grammar, the no-dead-slugs invariant).
- **S3-2.** Fix the `INFO_TITLES` over-derivation (audit LOW-2) in the same seam
  change: derive titles only from links that actually route to `#/info/`
  (footer + legal + the flyout model's own info links) — the 9 store-routed
  footer labels stop seeding orphan `/info/*` routes.

### Phase 2 — env contract + hygiene

- **S3-3.** `scripts/build-sitemap.mjs`: resolve `VITE_SITE_URL` via Vite's
  `loadEnv` so the `.env.example` documented `cp .env.example .env` path actually
  stamps the base (shell env still wins). Verified by a custom-base `.env` run.
- **S3-4.** Delete dead `src/utils/cn.ts`; `npm rm clsx tailwind-merge`
  (audit LOW-1 — zero importers verified).
- **S3-5.** Mobile accordion sub-links: `py-2` touch padding (≈35px hit area,
  reference measures 33px) — audit LOW-3.

### Phase 3 — e2e + regeneration

- **S3-6.** Update `tests/e2e/mobile-navigation.spec.ts` (all 11 rows carry
  expand buttons; sub-link height ≥ 32px) and `tests/e2e/home.spec.ts` (flyout
  content assertions to the new model).
- **S3-7.** Regenerate `public/sitemap.xml` + `public/robots.txt`; measure the
  new route count; count-lockstep sweep across the doc set.

### Phase 4 — evidence & delivery

- **S3-8.** Screenshots (the 10-shot family, re-captured on the remediated dev
  server), docs sweep (README/AGENTS/CLAUDE/PAD/SKILL/reference-investigation/
  DEPLOYMENT + worklog Task 115), atomic commits, SSH-wrapper push to `main`.

## Plan validation notes (session 3, against the codebase)

- `flyoutSections()` is the single seam feeding the desktop flyouts, the mobile
  accordion bodies and (via `INFO_TITLES`) the sitemap's info routes — one change
  propagates everywhere by design; `NAV_LINKS` and the `MobileMenuRow`
  expand-button logic (`sections.length > 0`) pick the Entertainment/Home/
  Accessories flyouts up with no component change.
- Blast radius on tests: `site-content.test.ts` (9 tests, rewritten), 
  `sitemap.test.ts` (route-count derivations hold — they iterate `INFO_TITLES`),
  `mobile-navigation.spec.ts` (2 assertions flip), `home.spec.ts` (flyout labels),
  `smoke.mjs` (label-dependent assertions checked before run). Count lockstep:
  unit count may move; sitemap route count moves; both swept in the same commit.
- `scripts/build-sitemap.mjs` already imports from `vite` (`ssrLoadModule`);
  `loadEnv` is an additive import from the same package — no new dependency.
- Risk control: the reference's seasonal `Shop Gifts` label is the live state at
  capture time and will rotate again; it is modeled as content, not hardcoded
  structure, and can be re-captured next cycle. The accordion-expansion semantics
  (independent toggles) keep the clone's footer convention (unchanged from
  session 2's Reasoned disposition).

---

# Session 4 (2026-11-27, night — the store-surface parity cycle)

Inputs: the operator's standing review prompt on the pulled tree (7b8a3ec =
e16a436 + two operator docs commits: the session_3.md log paste and a worklog
trim). Baseline re-observed exactly as documented (lint 0 errors · 2× typecheck
clean · 7 files/71 unit · build 307.09 kB · e2e 25/25 · smoke 45, zero console
errors · sitemap 128 routes · PG 17 rootless accepting connections). A
read-only subagent audit (web-application methodology, `skills/` excluded) ran
on the tree; the live-parity pass this cycle re-captured **all eleven reference
flyouts fresh** (with section headings), the mobile bar/menu, the /sg/store
page chip row and the category-page h1.

## Session-4 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 2 | Home flyout restructured on the live reference; Explore product-family rows missing in 5 categories |
| LOW | 5 | audit LOW-1 (phone `65` strip); audit LOW-2 (`?buy` grammar unowned + hand-built hrefs); PAD §7 stale counts; store chip row label/order/count; category-page h1 short forms |
| INFO | 8 | audit INFO set (slugify duplication, router leniency, cart no-op refs, smoke.mjs gate gap, locale sort, a11y posture, error boundary, react-refresh warnings — posture items documented as deferred) |

### Verified evidence (this cycle, both sites)

- **Mobile navigation (operator's standing focus): CONFIRMED WORKING.** Clone
  bar at 390×844: logo x=0/w=48, Search x=246, Bag x=294, Menu x=342, all 48px
  targets — byte-equal to the reference's pinned measurements (logo w=49 is the
  documented 1px deviation). Menu opens at top=48, height 796, rgba(22,22,23,.98);
  all 11 rows carry expand buttons; Mac expansion shows 21 links across 3
  sections; sub-links 39px; "Compare Mac" click → `#/info/compare-mac`, menu
  closed, h1 "Compare Mac", zero console errors. **No Tailwind v4 bug** (the
  mount/unmount-via-state contract holds; e2e pins it).
- **Home flyout (M-1):** the live reference RESTRUCTURED its Home flyout from
  the session-3 "single Quick Links" model to a full three-section model
  (measured both at 390×844 and 1440×900 — desktop = mobile):
  Explore Home (Explore Home, Apple HomeView, Apple TV 4K, HomePod, HomePod
  mini 2) / Shop Home (Shop Home, Shop Home Accessories, Personal Setup) /
  More from Home (Home Support, AppleCare for Apple TV, AppleCare for HomePod,
  Apple TV app, Apple TV, Home app, Apple Music, AirPlay) — 16 links. The clone
  still renders the single Quick Links row (5 links).
- **Explore product-family rows (M-2):** the reference's Explore sections list
  the full product family per category — Mac: MacBook Neo, MacBook Air, MacBook
  Pro, iMac, Mac mini, Mac Studio, Displays (7 rows); iPad: iPad Pro, iPad Air,
  iPad, iPad mini, Apple Pencil, Keyboards (6); iPhone: iPhone Duo, iPhone 18
  Pro, iPhone Air, iPhone 17, iPhone 17e, iPhone 16 (6); Watch: Apple Watch
  Series 12, Ultra 4, SE 3, Nike, Hermès (5); AirPods: AirPods 5, Pro 3, Max 2
  (3). The clone renders only its catalog products (2/1/2/1/1) — the session-3
  D6 disposition. Shop/More-from sections match byte-for-byte in every category;
  Store/Support/Entertainment/Accessories/Vision flyouts match exactly.
- **Store chip row (measured at 1440×900, y=126):** reference = Mac, iPhone,
  iPad, Apple Watch, Apple Vision Pro, Home, AirPods, AirTag, Accessories (9
  chips, full-form labels, iPhone before iPad). Clone = All, Mac, iPad, iPhone,
  Watch, Vision, AirPods, Home, Accessories (short forms, no AirTag).
- **Category-page h1:** reference `/sg/shop/buy-watch` → "Shop Apple Watch"
  (full form). Clone `#/store/watch` → "Shop Watch" (short form).
- **/sg/store page:** h1 "Store" parity confirmed; the reference's body is an
  editorial layout (The latest. / Personalisation. / Holiday picks. …) while
  the clone renders the functional catalog — the documented superset posture
  (README "What is in it"); full editorial mirroring is deferred as the
  next-cycle target (product-page sweep).
- **Audit (subagent, read-only):** 0 CRITICAL/HIGH/MEDIUM · 2 LOW + 8 INFO, all
  evidence-backed; 13/13 doc anchors PASS. LOW-1: `checkout.ts` strips a bare
  `65` prefix (a valid 8-digit SG number starting 65 is rejected with a
  contradictory error). LOW-2: home tiles hand-build `#/product/x?buy` hrefs —
  the `?buy` deep-link grammar is owned by no factory and pinned by no test;
  `home-content.ts` is the only untested `src/lib` module. FYI: PAD §7 still
  carries pre-session-3 counts (7/62, 24) — a missed lockstep sweep.

## Remediation ToDo list (session 4 — S4-*)

### Phase 1 — content seam (TDD-first)

- **S4-1.** `flyoutSections()` Home case → the measured three-section model
  (16 links): Apple HomeView and Apple TV 4K route to their catalog product
  pages; Explore Home/Shop Home → `#/store/home`; Shop Home Accessories →
  `#/store/accessories`; the remaining labels → info routes. The single
  Quick-Links model is replaced (its "Apple Intelligence" info route retires
  with it — the reference moved it; no other consumer links it).
- **S4-2.** `flyoutSections()` Explore rows for mac/ipad/iphone/watch/airpods
  → the reference's full product-family label lists. Labels that match a
  catalog product route to its product page (MacBook Pro, iPad, iPhone Duo,
  iPhone 18 Pro, Apple Watch Series 12, AirPods Pro 3); all other family
  labels route to info pages. **D6 revised:** the reference's family labels are
  the flyout model; catalog-only products (MacBook Pro with PROLED XDR
  Display, AirTag 4-Pack, MagSafe Charger) stay reachable via the store pages —
  the superset contract, one click deeper.
- Tests RED first in `site-content.test.ts` (Home test inverted to 3 sections;
  family-row label lists pinned per category; product-route assertions for the
  6 matching labels; the routeHref grammar + no-dead-slugs invariants unchanged).

### Phase 2 — audit fixes (TDD)

- **S4-3.** `src/lib/checkout.ts` phone normalization: strip only an explicit
  `+65` country code (`.replace(/^\+65/, "")`); regression tests for
  "65123456" (valid, must pass) and "+65 6512 3456" (valid, must pass).
- **S4-4.** `src/lib/router.ts`: add `routeHref.productBuy(id)`; use it in
  `home-content.ts` (both CTA hrefs + the `#/store` fallback via
  `routeHref.store()` in `Tile.tsx`); NEW `src/lib/home-content.test.ts` —
  every tile CTA href satisfies the route grammar and every product id resolves
  in the catalog (closes the untested-module gap).
- **S4-5.** Store chip row → the measured model: `All` (superset affordance,
  documented deviation — the reference has none), then Mac, iPhone, iPad,
  Apple Watch, Apple Vision Pro, Home, AirPods, AirTag, Accessories. AirTag chip
  → `#/info/airtag` (resolves in INFO_TITLES via the Accessories flyout). Chip
  label map exported from the content seam; category h1 → full form
  ("Shop Apple Watch") via the same map.
- **S4-6.** Opportunistic INFO one-liners: `StaticPages.tsx` uses `slugify()`
  from the seam (drops the duplicated transform); `tsconfig.tests.json` includes
  `tests/**/*.mjs` (smoke battery under checkJs); `cart.ts` returns the same
  reference on rejected actions (React bail-out); `sitemap.test.ts` expected
  sort uses `localeCompare` (locale-safe assertion).
- **S4-7.** PAD §7.1/§7.3 stale counts (7/62, 24 → the current numbers) — the
  missed session-3 lockstep sweep, folded into this cycle's doc sweep.

### Phase 3 — e2e + regeneration

- **S4-8.** `home.spec.ts`: Home flyout test rewritten to the three-section
  model; iPhone flyout test extended with a family-row pin (iPhone Air).
  `mobile-navigation.spec.ts` and `smoke.mjs` pins audited (MacBook Pro /
  iPhone 18 Pro survive the model change — no edits).
- **S4-9.** `npm run sitemap` — regenerate; measure the new route count
  (~128 + ~29 new info labels − 1 retired); count-lockstep sweep across the
  doc set in the same commit.

### Phase 4 — evidence & delivery

- **S4-10.** Screenshots: re-capture the affected shots (desktop Home flyout,
  desktop Mac flyout with the family rows, mobile Home expansion) + re-validate
  the family via the capture script.
- **S4-11.** Docs sweep: README (Home-flyout prose), AGENTS.md (counts),
  CLAUDE.md (counts), PAD v1.3 revision block (§7 counts), SKILL v1.3.0
  (project_state + D6 revision), reference-investigation (D6 rewritten +
  deviations refresh), worklog Task 116.
- **S4-12.** Full gate → atomic Conventional Commits on `main` → SSH-wrapper
  push.

## Plan validation notes (session 4, against the codebase)

- `flyoutSections()` remains the single seam feeding the desktop flyouts, the
  mobile accordion bodies and (via `INFO_TITLES`) the sitemap's info routes —
  the Home and family-row changes propagate with no component edits (the
  `Flyout` and `MobileMenuRow` renderers are content-agnostic, read in full).
- Blast radius verified by reading every consumer: `home.spec.ts` Home-flyout
  test (rewritten), `site-content.test.ts` Home + Mac-Explore tests (rewritten),
  `mobile-navigation.spec.ts` (pins Mac/iPhone section structure + MacBook Pro +
  iPhone 18 Pro — both labels survive the new model), `smoke.mjs` (pins
  flyout "iPhone 18 Pro" + search "MacBook Pro" — both survive), store-flow
  specs (no flyout/chip pins). Unit and sitemap counts move; both swept
  lockstep in the same commit.
- The AirTag chip's `#/info/airtag` destination resolves in INFO_TITLES today
  (the Accessories flyout's Explore "AirTag" label) — no new derivation needed.
- Risk control: the reference's product-family lists are its live state at
  capture time (Season 2026 lineup); they are modeled as content in the seam,
  re-capturable next cycle. The clone's catalog is untouched — the superset
  (12 products, configurator, bag, checkout) is fully preserved; only the
  flyout's label surface moves to the reference's model.

---

# Session 5 (2026-11-28 — the verification + hygiene cycle)

Inputs: the operator's standing review prompt on a fresh clone (HEAD `4390746` = run-116's docs commit + the session_4.md log paste). Baseline re-observed exactly as documented (lint 0 errors · 2× typecheck clean · 8 files/86 unit · build 309.56 kB / 93.18 kB gzip · e2e 25/25 · smoke 45/45, zero console errors · sitemap 156 routes · PG 17 rootless accepting connections). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the whole tree with the session-4 diffs (`7b8a3ec..4390746`) first; the live-parity pass re-measured the clone's mobile navigation and re-extracted **all eleven reference flyout models + the home tile/gallery surfaces** from the live DOM.

## Session-5 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 0 | — |
| LOW | 2 | PAD §7.1 table still carries pre-session-4 counts (7 files/62 tests, e2e-desktop 7); `routeTitle` uses the short category label while the store h1 uses the full form ("Shop Watch" tab vs "Shop Apple Watch" h1) |
| INFO | 4 | `?buy` deep link matched by substring (`hash.includes("?buy")`) in App/ProductPage; dead CSS (`.button-neutral` + `.section-ribbon-host`, zero references); dangling `aria-controls` while panels are unmounted; bag-line `<li>` block duplicated (BagPopover + CheckoutPage) |

### Verified evidence (this cycle)

- **Baseline:** every documented gate re-run and green (counts above) — the docs' claims hold at HEAD.
- **Live parity (agent-browser, both sites):** clone mobile navigation fully working at 390×844 (bar geometry byte-equal to the pins: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, all 48px; menu opens at top=48/h=796, rgba(22,22,23,.98), 11 rows; Mac expansion renders the 3-section content; sub-links 39px; "Compare Mac" → `#/info/compare-mac` + menu closes + h1 correct) — **no Tailwind v4 display-toggling defect** (conditional mounting holds; e2e pins it). The live reference's DOM was extracted fresh and diffed programmatically against `flyoutSections()`: **all eleven flyout content models match exactly** (headings + link lists; NBSP-normalized). Nav order, hero sequence ("Gifts they'll love." / iPhone Duo / iPhone 18 Pro), promo sequence (Apple HomeView / iPad / Apple Watch Series 12 / MacBook Pro ×2 / AirPods Pro 3) and the TV+ gallery titles (9/9) all match. **No reference drift found this cycle** — the session-4 parity state holds. (The reference's own menu dialog and chip-row page measurements remain flaky in this environment — hidden-flyout DOM contaminates page-level probes — so the session-4 captures stand as the evidence base.)
- **Audit:** session-4 diffs verified correct (phone normalization edge cases, `routeHref.productBuy` grammar, cart bail-out, chip/h1 modeling all confirmed); 13/14 doc anchors PASS (the miss = LOW DOC-1, PAD §7.1).
- **Test suites:** `vitest.config.ts` + `playwright.config.ts` present and passing (8 files/86 unit; 25 e2e over the production build; 45-assertion file:// smoke battery) — the standing instruction "add vitest and playwright suites via config files" is satisfied by the existing configs; this cycle extends the suites with regression tests for the fixes below.
- **SEO:** `public/sitemap.xml` (156 `<url>` routes) + `public/robots.txt` (stamped, honest hash-route caveat) + OG/Twitter/JSON-LD in `index.html` verified; `.env.example` matches the codebase exactly (zero app-env reads; `VITE_SITE_URL` generator-only, shell > `.env` precedence verified by the audit).

## Remediation ToDo list (session 5 — S5-*)

### Phase 1 — TDD seam fixes

- **S5-1 (LOW UI-1).** Extract `routeTitle()` from `App.tsx` into a pure seam `src/lib/route-title.ts` that uses `STORE_CATEGORY_LABELS` (full-form, matching the store h1) — tests RED first in `src/lib/route-title.test.ts` (per-route title grammar incl. `#/store/watch` → "Shop Apple Watch - Apple (Singapore)"); `App.tsx` imports it from the seam.
- **S5-2 (INFO ROUTE-1).** Own the `?buy` grammar exactly: new `hasBuyParam(hash)` in `src/lib/router.ts` (URLSearchParams-based, not substring) — `router.test.ts` RED first (`"?buy"` true; `"?buyfoo"`/`"?q=buy"`/`"#/store?buyfoo"` false); `App.tsx` + `ProductPage.tsx` consume it.
- **S5-3 (INFO CSS-1).** Delete the dead `.button-neutral` (+ `:hover`) and `.section-ribbon-host` rules from `src/index.css` (zero references verified); the built CSS shrinks accordingly.
- **S5-4 (INFO A11Y-1).** Gate `aria-controls` on the nav icon buttons, the desktop nav links and the mobile accordion rows to the mounted state (attribute present only while the panel/flyout/section exists); the two spec locators + one smoke locator that address the hamburger via `aria-controls` move to `aria-label`/role (pin strength preserved — the hamburger itself is still asserted hidden on desktop).
- **S5-5 (INFO MAINT-1).** Extract the shared bag-line `<li>` block into `src/components/BagLineRow.tsx`; `BagPopover` and `CheckoutPage` consume it (BagPage keeps its rich layout — it shares only the seam calls).

### Phase 2 — e2e + verification

- **S5-6.** e2e: pin the store tab title's full form inside an existing store-flow assertion (no count change); the mobile-navigation/home/smoke locator updates above keep the hamburger contract.
- **S5-7.** Full gate; live dev-server re-verification of the touched surfaces (store tab title, `?buy` deep-link scroll, bag popover rendering, aria attributes).

### Phase 3 — evidence, docs, delivery

- **S5-8.** Re-capture the 17-shot screenshot family via `scripts/capture-screenshots.sh` on the remediated dev server.
- **S5-9.** Docs lockstep sweep: PAD §7.1 + revision block v1.4; SKILL → v1.4.0 (project_state, counts, §20 seam list); README/AGENTS/CLAUDE counts; `docs/reference-investigation.md` ledger note (session-5 flyout re-verification); worklog Task 117; `.env.example` re-verified unchanged.
- **S5-10.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 5, against the codebase)

- `route-title.ts` imports `{getProduct}` (catalog) + `{INFO_TITLES, STORE_CATEGORY_LABELS}` (site-content) + `Route` (router) — no import cycle (site-content already imports router); the layer rule holds (logic that needs a test lives in Layer 4).
- `hasBuyParam` lives in `router.ts` next to `parseSearchQuery` (same query-parsing family); `URLSearchParams` handles the `"?buy"` bare-key form; both consumers currently substring-match (`App.tsx:89`, `ProductPage.tsx:20` — read in full).
- The aria-controls gating touches exactly three pinned locators: `mobile-navigation.spec.ts:34` (→ role locator), `home.spec.ts:11` (→ `aria-label='Menu'`), `smoke.mjs:33` (→ same) — each keeps asserting the same behavior through a stable attribute; the accordion/nav-link aria-controls have no spec consumers (verified by grep).
- `BagLineRow` is purely presentational over the existing seam (`describeSelections`/`unitPrice`/`lineKey`); both consumer blocks were read in full and are byte-identical apart from surrounding layout.
- Counts will move (unit files 8 → 9, tests 86 → ~100; CSS bytes/rules drop; build size ~unchanged) — the lockstep sweep (S5-9) covers README/AGENTS/CLAUDE/PAD/SKILL in the same commit.

---

# Session 6 (2026-11-28 — the re-verification + grammar-hygiene cycle)

Inputs: the operator's standing review prompt on a fresh pull (HEAD `6a3f2be` = run-117's docs commits + the session_5.md log paste; `git pull` brought in the log only). Baseline re-observed exactly as documented (lint 0 errors · typecheck ×2 clean · 9 files/99 unit · build 309.24 kB / 93.24 kB gzip · e2e 26/26 · smoke 45/45, zero console errors · sitemap 156 routes · rootless PostgreSQL 17 re-established via `docs/setup_pg_z.sh`, accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db`). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the session-5 diffs (`4390746..6a3f2be`) first; the live-parity pass re-measured the clone's mobile navigation, re-extracted **all eleven reference flyout models from the live DOM and re-diffed them programmatically against `flyoutSections()`** (scripts/parity-diff-6.mjs — Vite ssrLoadModule harness), and spot-checked the reference's hero/promo/gallery surfaces.

## Session-6 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 0 | — |
| LOW | 2 | stray leading "·" separator in bag-line rows for option-less products (AirTag (4 Pack) · Qty 1"; AirPods Pro 3) — reproduced live on the bag popover; the audit's "?buy focus lands on `<main>`" claim **reproduced on the production artifact** (dev-server probing was misleading: StrictMode's double effect invocation re-focuses the heading after the shell steals focus, so dev looks right while prod — the artifact that ships — leaves focus on `<main>`) |
| INFO | 4 | `ORDER_NO` regex duplicated (router.ts + StaticPages.tsx); "Apple (Singapore)" site-name constant static-shell duplication (accepted); store sort resets on category-chip remount (deliberate); impure random initializer for the holiday tile palette (StrictMode double-render) |

### Verified evidence (this cycle)

- **Baseline:** every documented gate re-run and green (counts above) — the docs' claims hold at HEAD.
- **Live parity (agent-browser, both sites):** clone mobile navigation working at 390×844 (bar byte-equal to the pins: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, all 48px; menu opens at top=48/h=796, rgba(22,22,23,.98); 11 rows (Store…Support), 11 expand buttons; Mac expansion renders the 3-section content; "Compare Mac" navigates + closes; the second Menu tap closes the menu; zero console errors/warnings) — **no Tailwind v4 display-toggling defect**. The live reference's bar pins re-measured byte-equal (logo w=49 at x=0, Search x=246, Bag x=294, Menu x=342). All eleven reference flyout models re-extracted fresh (the Home flyout lives at `globalnav-submenu-link-tv-home`) and diffed programmatically against the seam: **ALL ELEVEN MATCH** (headings + link sets; NBSP-normalized). Reference hero ("Gifts they'll love." → iPhone Duo → iPhone 18 Pro), promo sequence (Apple HomeView · iPad · Apple Watch Series 12 · MacBook Pro PROLED · MacBook Pro M6 · AirPods Pro 3) and TV+ gallery titles (9/9) all match — **no reference drift this cycle**.
- **Audit:** 2 LOW + 4 INFO; 8 project traps all PASS; count lockstep exact (9/99 · 26 e2e · 45 smoke · 156 routes · 309.2 kB). LOW-1 (?buy focus steal) disproved by direct reproduction — live behavior is correct (the Configurator's heading focus survives the Shell's `<main>` focus on in-app navigation); the audit's own "Reasoned" confidence label flagged it as un-executed, and execution disproved the reasoning.
- **Test suites:** `vitest.config.ts` + `playwright.config.ts` present and passing — the standing instruction is satisfied by the existing configs; this cycle adds regression pins for the fixes below.

## Remediation ToDo list (session 6 — S6-*)

### Phase 1 — TDD seam fixes

- **S6-1 (LOW-1, real on the artifact).** The audit's finding holds on the production build (verified live against `vite preview`: in-app Buy CTA click → `document.activeElement` = `<main>`, the Configurator's heading focus stolen by the Shell's unconditional `mainRef.focus()`; the dev server masked it via StrictMode re-invocation). Fix: gate the shell's scroll+focus reset so it does not run when the route is a product page carrying the `?buy` deep link — `if (!(route.name === "product" && hasBuyParam(hash))) { window.scrollTo(0, 0); mainRef.current?.focus({ preventScroll: true }); }` — the Configurator's child effect owns focus exactly when it exists. Regression pin (RED first, the failing e2e): store-flow.spec.ts gains "in-app Buy CTA keeps the configurator heading focused" (home → real click on "Buy, iPhone Duo" → activeElement is `#configure-heading`); e2e 26 → 27.
- **S6-2 (LOW-2).** Extract the bag-line summary grammar into a tested pure seam — `bagLineSummary(product, quantity, selections)` in `src/lib/cart.ts` returning `[...describeSelections(...), `Qty ${quantity}`].join(" · ")` (so option-less products render "Qty 1" with no stray separator); `bagLineSummary.test.ts` RED first (option-less product → "Qty 1"; configured product → "256GB · Natural Titanium · Qty 1"; multi-option join); `BagLineRow.tsx` consumes it. No existing spec pins the old text (verified by grep) — behavior change is safe.
- **S6-3 (INFO-1).** Dedupe the order-number grammar: export `ORDER_NO` from `src/lib/router.ts` and import it in `StaticPages.tsx` (delete the local `ORDER_NO_PATTERN` copy). Pure refactor over the already-tested regex; no behavior change.
- **S6-4 (INFO-4) — accepted as-is after re-verification, no code change.** The random lazy initializer (`useState(() => HOLIDAY_COLORS[Math.floor(Math.random() …)] ?? "pink")`) is React's documented idiom for CSR-only random initial state; there is no SSR/hydration surface in this SPA, and StrictMode's double render commits one consistent value. A deterministic start would REMOVE the documented parity behavior (the reference's holiday hero carries 4 colourways — `docs/reference-investigation.md` row 16) and contradict the README's "colour-cycling holiday tile" claim. The e2e pins (`data-playing`, play/pause) do not touch the initial color. Decision: keep the random initializer; record the rationale here.

### Phase 2 — verification

- **S6-5.** Full gate; live dev-server re-verification of the touched surfaces (bag popover line text for an option-less product; in-app CTA focus; holiday tile renders).

### Phase 3 — evidence, docs, delivery

- **S6-6.** Re-capture the 17-shot screenshot family via `scripts/capture-screenshots.sh` on the remediated dev server.
- **S6-7.** Docs lockstep sweep: counts (unit 99 → +N, e2e 26 → 27) across README/AGENTS/CLAUDE/PAD §7.1/SKILL project_state; PAD revision block v1.5; SKILL → v1.5.0; `docs/reference-investigation.md` session-6 re-verification row; worklog Task 118; `.env.example` re-verified unchanged.
- **S6-8.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 6, against the codebase)

- `bagLineSummary` lives in `cart.ts` next to `describeSelections`/`lineKey` (same domain family); it needs `Product` from catalog (cart.ts already imports it). `BagLineRow.tsx`, both consumers (`GlobalNav.tsx:104`, `CheckoutPage.tsx:106`), and `cart.ts` were read in full; the component stays purely presentational over the seam (the repo's layer rule).
- The audit's LOW-1 was first probed on the dev server (heading stayed focused — a StrictMode artifact: the double effect re-invocation re-runs the Configurator's heading focus after the Shell's `<main>` focus, masking the steal) and then **confirmed on the production artifact** (`vite preview`, `document.activeElement` = `<main>`), matching the e2e RED run. The fix gates the Shell effect's focus+scroll on `!(route.name === "product" && hasBuyParam(hash))` — read in full in `App.tsx:54-62`; the Configurator effect (`ProductPage.tsx:19-23`) remains the focus owner on exactly that path (valid product routes always render it; `#/product/ghost?buy` degrades to not-found, where the normal main focus applies).
- `ORDER_NO` at `router.ts:17` is module-private today; exporting it adds a consumer in `StaticPages.tsx:40` (deleting the duplicate) — no new tests needed (the regex is pinned in `router.test.ts`; the support-page lookup flow is pinned in store-flow e2e).
- INFO-2 (SITE name duplication with the static `index.html` boot title) is **accepted as-is**: the shell title is deliberately static pre-hydration (no generator exists to stamp it; adding an export with zero TS consumers would be dead code — the repo forbids it). INFO-3 (sort reset on chip switch) is the documented remount-key decision — no change. INFO-4 (random holiday initializer) is likewise accepted (see S6-4: React's documented CSR idiom; removing the randomness would break the 4-colourway parity behavior).
- Counts will move: unit 99 → 102 (+3 bagLineSummary tests, S6-2), e2e 26 → 27 (+1 in-app focus pin, S6-1) — the lockstep sweep (S6-7) covers README/AGENTS/CLAUDE/PAD/SKILL in the same commit.

# Session 7 (2026-11-28 — the robustness + lockstep-integrity cycle)

Inputs: the operator's standing review prompt on a fresh pull (HEAD `9ffb287` = the session-6 docs sweep + the session_6.md log paste; `git pull` brought in the log only). Baseline re-observed exactly as documented (lint 0 errors + 3 accepted warnings · typecheck ×2 clean · 9 files/102 unit · build 309.27 kB / 93.24 kB gzip · e2e 27/27 · smoke 45/45, zero console errors · sitemap 156 routes · PostgreSQL 17.12 accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db` — data dir and server survived the sandbox recycle this cycle). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the session-5+6 diffs plus a full-tree hygiene sweep; the live-parity pass re-measured the clone's mobile navigation, re-extracted **all eleven reference flyout models from the live DOM and re-diffed them programmatically against `flyoutSections()`** (the session-6 Vite ssrLoadModule harness, re-run), and spot-checked the reference's hero/promo surfaces.

## Session-7 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 0 | — |
| LOW | 2 | `README.md:48` Quick-start block still says `26 passed` for the e2e suite (the one count-lockstep drift — session-6's sweep missed it); `Tile.tsx:91` carries `aria-pressed={!playing}` on a label-flipping play/pause button (APG anti-pattern: pressed-state + changing label are contradictory channels; the gallery's play/pause is the correct label-flip-only pattern) |
| INFO | 5 | no ErrorBoundary anywhere (a render throw blanks the whole SPA — deferred debt from sessions 5+6, landed this cycle); `BagSummary` still exported from `pages/BagPage.tsx` and imported page→page by `CheckoutPage.tsx` (the session-5/6 refactor pattern missed this straggler); BagPopover non-modal focus announcement (accepted as-is); `flyoutSections()` recomputed per render (accepted — microseconds); audit-scope notes (documentation only) |

### Verified evidence (this cycle)

- **Baseline:** every documented gate re-run and green at HEAD (counts above) — the docs' claims hold, except the single README:48 drift.
- **Audit:** 0 C/H/M · 2 LOW + 5 INFO; 8 project traps all PASS; count lockstep verified everywhere except README:48. The session-6 seams re-audited clean: the `?buy` focus gate's edge routes probed at runtime (ghost product → 404 gets the standard `<main>` focus reset — correct; `?buy` on non-product routes inert; discrete query-key grammar holds), `bagLineSummary`/`ORDER_NO` single-sourcing intact, XSS surface clean (no `innerHTML`/`dangerouslySetInnerHTML`/`eval` anywhere in `src/`).
- **Live parity (agent-browser, both sites):** clone mobile navigation working at 390×844 (bar byte-equal to the pins: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342; menu opens top=48/h=796, rgba(22,22,23,.98); 11 rows; Mac expansion renders the 3-section / 26-link content; "Compare Mac" navigates + closes; zero console errors) — **no Tailwind v4 display-toggling defect**. All eleven reference flyout models re-extracted fresh from the live DOM and diffed against the seam: **ALL ELEVEN MATCH**. Reference hero ("Gifts they'll love." → iPhone Duo → iPhone 18 Pro), 6-promo sequence (HomeView · iPad · Watch S12 · MacBook Pro ×2 · AirPods Pro 3) and bar pins re-measured — **no reference drift this cycle**. Environment-limited: the reference's TV+ gallery rail did not lazy-load into this session's headless render; gallery parity rests on the session-4/5/6 live extractions (9/9 titles) + the clone's own e2e gallery pins (9 cards / 9 dots verified in the DOM this cycle).
- **Test/SEO surface:** `vitest.config.ts` + `playwright.config.ts` present and passing (the standing config-file instruction); sitemap 156 routes regenerated from the seam; robots.txt/meta surface verified unchanged.

## Remediation ToDo list (session 7 — S7-*)

### Phase 1 — TDD fixes and pins

- **S7-1 (LOW-1, docs lockstep).** `README.md:48`: `26 passed` → `27 passed` (the e2e count in the Quick-start verify block). Pure docs fix.
- **S7-2 (LOW-2, RED first).** Drop `aria-pressed={!playing}` from the holiday play/pause button (`Tile.tsx:91`); the flipping `aria-label` ("Pause/Play Holiday 2026 animation") is the state channel, matching the gallery's play/pause pattern. TDD: extend `home.spec.ts`'s holiday test with a RED assertion — the button must NOT carry `aria-pressed` (it fails today: the attribute is present).
- **S7-3 (coverage pin, unit).** `cart.test.ts` bagLineSummary block gains "drops unknown choice ids without leaking separators" — `bagLineSummary(phone, { selections: { color: "bogus", storage: "256" } })` → `"256GB · Qty 1"` (already-correct behavior pinned; `describeSelections` skips unknown ids).
- **S7-4 (coverage pin, e2e +1).** `store-flow.spec.ts` gains "?buy on a ghost product still resets focus to main (404 path)": `#/product/ghost?buy` → not-found copy visible + `document.activeElement.id === "main"` — pins the App.tsx gate's false branch, previously only reasoned.
- **S7-5 (coverage pin, same test).** The existing "in-app Buy CTA keeps the configurator heading focused" test gains back/forward assertions: `goBack()` → home, `goForward()` → `#/product/iphone-duo?buy` + URL + `#configure-heading` still focused — the popstate path, previously unpinned (no count change).
- **S7-6 (INFO-2 → landed, RED first).** `src/components/ErrorBoundary.tsx` — a class boundary (`static getDerivedStateFromError`) rendering a graceful fallback ("Something went wrong." + a "Return to the homepage" link + a reload link) styled as a PageShell-compatible section; `App.tsx` wraps `<RouteView route={route} />` so the nav/footer shell survives a render throw (page-level boundary, the right granularity for a route-switched SPA). TDD: `src/components/ErrorBoundary.test.tsx` — the repo's first component-level unit test (React 19 `act` + `createRoot` in jsdom, zero new deps): renders children when no error; renders the fallback + home link when a child throws (console noise mocked inside the test). Test posture documented as a new row in PAD §7.1.
- **S7-7 (INFO-5 → landed, mechanical).** `BagSummary` moves from `src/pages/BagPage.tsx` to `src/components/BagSummary.tsx` (both components, both pages import it from `components/`) — the page→page import is gone; behavior unchanged (typecheck + full gate verify).

### Phase 2 — verification

- **S7-8.** Full gate on the remediated tree; live dev-server verification of the touched surfaces (holiday play/pause label flip with no aria-pressed; bag page + checkout still render the summary rows; the ghost-?buy 404 path live).

### Phase 3 — evidence, docs, delivery

- **S7-9.** Re-capture the 17-shot screenshot family via `scripts/capture-screenshots.sh` on the remediated dev server.
- **S7-10.** Docs lockstep sweep: counts (unit 102 → 105 (+3: unknown-choice pin + 2 boundary tests), e2e 27 → 28 (+1 ghost pin), plus the component-test posture row) across README/AGENTS/CLAUDE/PAD §7.1/SKILL project_state; PAD → v1.6 revision block; SKILL → v1.6.0; `docs/reference-investigation.md` session-7 re-verification row; worklog Task 119; `.env.example` re-verified unchanged.
- **S7-11.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 7, against the codebase)

- `Tile.tsx:91` read in full: the button's `aria-label` already flips with state; no spec pins `aria-pressed` on the holiday button (grep over `tests/e2e/**` — only `data-playing` is pinned by home.spec.ts:117 + smoke.mjs:100), so removing the attribute is pin-safe; the RED assertion makes the removal itself test-driven.
- `README.md:48` verified stale by direct read + `git show 06a737b` (the sweep commit updated line 24 but missed the Quick-start block).
- `bagLineSummary` unknown-choice behavior read in `cart.ts:43-59` — `describeSelections`'s `find` skips unmatched ids, so the pin lands GREEN (labeled a coverage pin, not a bug fix).
- The `#/product/ghost?buy` route was probed at runtime this cycle (audit's probe + parseHash): `parseHash` yields `not-found`, the App.tsx:62 gate is false → the standard scroll+focus reset runs — the S7-4 e2e pins verified behavior. The ghost-path e2e needs `page.reload()` after `goto` (hash-navigation effect timing, matching the hostile-routes test's pattern at store-flow.spec.ts:84-86).
- `ErrorBoundary` placement read in `App.tsx` (full file): wrapping `RouteView` inside `<main>` keeps `GlobalNav`/`Footer`/skip-link alive and the `<main>` focus contract untouched; the boundary must never wrap the `GlobalNav` (the bag popover's state must survive a route crash). The test file lands under `src/components/` so the main `tsconfig.json` (`include: ["src", ...]`, `jsx: react-jsx`) and `vitest.config.ts` (`src/**/*.test.{ts,tsx}`) both cover it without config changes; `React.act` + `IS_REACT_ACT_ENVIRONMENT` is the React-19-documented harness; react-dom/client is an existing dependency (`react-dom` 19.2.6 — no new packages).
- `BagSummary` move: `BagPage.tsx` (full read) + `CheckoutPage.tsx`'s import line verified; both exports are components so no react-refresh warning change (the 3 accepted warnings live in ProductArt/ProductCard/BagContext — checked, unaffected).
- Count moves: unit 102 → 105 (+3), e2e 27 → 28 (+1) — the lockstep sweep (S7-10) covers README/AGENTS/CLAUDE/PAD/SKILL in the same commits.

### Execution addendum (session 7, as-run corrections)

- S7-4 as executed: the ghost-path pin first drove a fresh-load `goto` + `reload` and failed RED for the right reason — the shell's effect only runs its scroll/focus reset on **in-app navigation** (`isNavigation` guard; fresh loads never move focus by design). The landed test drives an in-app hash navigation (`window.location.hash = "#/product/ghost?buy"` from home) and pins not-found + `<main>` focus — the pin now matches the documented behavior instead of an assumed one. The plan's original "needs page.reload() after goto()" note was wrong; this addendum records the correction.
- S7-5 as executed: the first `goBack()` assertion (`#/` URL) failed RED because the browser collapses the hash to the bare entry URL on history navigation — the landed tail asserts the home content is visible (robust to URL shape), then `goForward()` back onto the `?buy` route with `#configure-heading` focused.
- Counts as landed: unit 102 → **105** (+1 unknown-choice pin, +2 `ErrorBoundary` spec), e2e 27 → **28** (+1 ghost pin); build 310.4 kB / 93.7 kB gzip; CSS 33,654 bytes / 518 rules.

---

# Session 8 (2026-11-28 — the a11y-tier + crash-recovery cycle)

Inputs: the operator's standing review prompt on a fresh pull (HEAD `1a3b13d` = the session-7 tree + the `docs/session_7.md` log paste; `git pull` brought in the log only). Baseline re-observed exactly as documented (lint 0 errors + 3 accepted warnings · typecheck ×2 clean · **10 files / 105 unit** · build 310.43 kB / 93.68 kB gzip · e2e **28/28** · smoke 45/45, zero console errors · sitemap **156 routes** · PostgreSQL 17.12 accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db` — the data dir + server survived the sandbox recycle). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the session-7 diffs + a full-tree hygiene sweep; the live-parity pass re-measured the clone's mobile navigation, re-extracted **all eleven reference flyout models from the live DOM and re-diffed them programmatically against `flyoutSections()`** (the session-6 Vite ssrLoadModule harness, re-run), and swept the reference's hero/promo/gallery/store surfaces.

## Session-8 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 1 | `ErrorBoundary` latches `failed` forever: `App.tsx` renders it unkeyed and the class has no reset, so after one route-render crash every in-app navigation (including the fallback's own home link) keeps showing the fallback until a full reload — the recovery affordance half-broken |
| LOW | 5 | PAD §1.2 stale `clsx`/`tailwind-merge` row (deps removed session 3); PAD §1.2 stale "Testing Library present in devDeps" row (removed session 2); PAD §11 + SKILL §5 line-count drift (cart.ts 103, BagLineRow 31, GlobalNav 253); `docs/DEPLOYMENT.md` §1 route counts stale (123/103 vs live 156/131); PAD §5.3 dead `.button-neutral` mention + §3 component inventory misses BagLineRow/BagSummary/ErrorBoundary |
| INFO | 4 | a11y debt inventory (the **home page renders no `<h1>`** — the reference ships a sr-only `visuallyhidden` h1 "Apple"; axe-core tier absent — the session-7 deferred debt); `parseHash` lenience (`#/search/xyz`, `#/entertainment/x`, `#/support/x` parse as valid routes while sibling heads 404 — unreachable from app-built hrefs); ADR-era figures (ADR-001 ~306 kB, ADR-007 "128 URLs") read stale |

## Verified evidence (this cycle)

- **Baseline:** every documented gate re-run and green at HEAD — the docs' claims hold.
- **Audit:** 0 CRITICAL/HIGH · **1 MEDIUM** + 5 LOW + 4 INFO; 8 project traps all PASS; count lockstep exact across the six docs (test/route/build counts) — the residuals are the five stale-doc spots above. The session-7 seams re-audited clean (aria one-channel pin, ghost-`?buy` focus pin, popstate tail, BagSummary move all verified against the live tree).
- **Live parity (agent-browser, both sites):** clone mobile navigation CONFIRMED WORKING at 390×844 (bar byte-equal to the pins: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, all 48px; menu opens top=48/h=796, rgba(22,22,23,.98); 11 rows / 11 expand buttons; Mac expansion renders the 3-section / 26-link content, sub-links 39px; "Compare Mac" navigates + closes; zero console errors) — **no Tailwind v4 display-toggling defect**. All eleven live reference flyout models re-extracted fresh (the Home item's flyout lives in the reference's legacy `globalnav-item-tv` container — the `tv-home` naming documented since session 6) and diffed against the seam: **ALL ELEVEN MATCH**. Reference resting bar pins re-measured byte-equal (logo x=0 w=49, Search x=246, Bag x=294, Menu x=342; the back-chevron `visibility:hidden` at rest). Hero ("Gifts they'll love." / iPhone Duo / iPhone 18 Pro), 6-promo sequence (HomeView · iPad · Watch S12 · MacBook Pro ×2 · AirPods Pro 3) and the **TV+ gallery rail (9/9 titles — it lazy-loaded into this session's headless render, closing session-7's environment-limited gap)** all match; the /sg/store chip row (Mac · iPhone · iPad · Apple Watch · Apple Vision Pro · Home · AirPods · AirTag · Accessories, full forms, iPhone before iPad) and the `/sg/shop/buy-watch` h1 ("Shop Apple Watch") match. **Zero reference drift this cycle.**
- **Test/SEO surface:** `vitest.config.ts` + `playwright.config.ts` present and passing (the standing config-file instruction); sitemap 156 routes regenerated from the seam; robots.txt/OG/JSON-LD/`.env.example` re-verified unchanged.

## Remediation ToDo list (session 8 — S8-*)

### Phase 1 — TDD fixes

- **S8-1 (M-1, RED first).** `ErrorBoundary` gains a `resetKey?: string` prop; `componentDidUpdate(prevProps)` resets `failed` to false when `resetKey` changes (the react-error-boundary `resetKeys` pattern — the boundary re-arms on route change; a crash on the *new* route re-latches correctly). `App.tsx` wires `<ErrorBoundary resetKey={path}>`. TDD: `ErrorBoundary.test.tsx` RED case first — render with `resetKey="a"` + `<Boom/>` (fallback pinned), re-render with `resetKey="b"` + healthy child → the child renders again (RED today: no reset path exists).
- **S8-2 (INFO-1, the session-7 "suggested next").** The axe-core e2e tier: `@axe-core/playwright` as an explicit devDependency (nothing ships in the single-file artifact), new `tests/e2e/a11y.spec.ts` under the desktop project — WCAG2 A+AA scans of home / store / store-watch / product / bag / checkout / entertainment / support / search / an info page, plus mobile-state scans via `setViewportSize(390×844)` of the bar resting state and the menu-**open** state (the overlay is conditionally mounted — scan it while mounted). Exploratory scan first to triage findings; real fixes land (S8-3); the spec then pins zero violations (any parity-bound exclusion is documented inline, never silent).
- **S8-3 (parity + axe `page-has-heading-one`).** `HomePage` gains a sr-only `<h1>` ("Apple (Singapore)" — the clone's own site name, the same string the tab title uses) mirroring the reference's own sr-only `visuallyhidden` h1 ("Apple"). Visually zero-change: `sr-only` clipping.
- **S8-4 (INFO-3, RED first).** `parseHash` grammar strictness: `search` / `entertainment` / `support` now guard `arg === undefined` like their siblings (hostile `#/search/xyz` degrades to the typed 404 instead of a silently-truncated valid route). `router.test.ts` RED first for the three shapes.

### Phase 2 — verification

- **S8-5.** Full gate on the remediated tree; live dev-server verification of the touched surfaces (the sr-only h1 present-but-clipped on home; axe scans green on the built artifact; recovery spec green).

### Phase 3 — evidence, docs, delivery

- **S8-6.** Re-capture the 17-shot screenshot family via `scripts/capture-screenshots.sh` on the remediated dev server.
- **S8-7.** Docs lockstep sweep: counts (unit 105 → +N, e2e 28 → +N axe scans, CSS/build if moved) across README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT; the five stale-doc LOWs (PAD §1.2 rows, PAD §11 + SKILL §5 line counts, DEPLOYMENT §1 route counts, PAD §5.3 `.button-neutral` + §3 component inventory); PAD → v1.7 revision block; SKILL → v1.7.0 (project_state + the axe-tier lesson); `docs/reference-investigation.md` session-8 row; worklog Task 120; `.env.example` re-verified unchanged.
- **S8-8.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 8, against the codebase)

- `ErrorBoundary.tsx` (51 lines) and `App.tsx` (99 lines) read in full: the boundary is the only class component, `path` is already computed at `App.tsx:53`, and the `resetKey` prop is additive (optional, default-undefined → no reset for the spec's keyless usages; `componentDidUpdate` fires only on prop/state change — the existing two spec cases render once each and stay green). The recovery semantics match React's documented boundary model: a `resetKey` change re-arms the boundary in place without unmounting (the alternative — keying the boundary from `App.tsx` — works too but is consumer discipline no test can force; owning it in the class is the seam-first repo rule).
- The recovery unit case reproduces M-1 exactly: same instance, prop change, `state.failed === true` → today the fallback persists (RED), with the reset the healthy child renders (GREEN).
- `a11y.spec.ts` runs under the desktop project only (mobile's `testMatch` restricts it to `mobile-navigation.spec.ts`); mobile-state scans happen inside the spec via `setViewportSize` — zero `playwright.config.ts` changes, zero interference with the 28 pinned tests. `@axe-core/playwright` imports `AxeBuilder` and injects axe-core into the page — devDependency tier only; the single-file artifact is untouched (verified by build-size compare in S8-5).
- `HomePage.tsx` renders the hero/promo tiles (h2/h3 tile headlines, verified this cycle); adding one `<h1 className="sr-only">` before the ribbon matches the reference's own sr-only-h1 pattern and resolves axe's `page-has-heading-one` (impact: moderate) — the one axe finding expected on home.
- `router.ts` `case "search"` (line 68) ignores `arg`; `entertainment`/`support` (70-73) likewise — the strictness fix is uniform with `bag`/`checkout`/`home` (`arg === undefined ? … : NOT_FOUND`). Blast radius: no app-built href produces `#/search/x`, `#/entertainment/x`, `#/support/x` (verified: hrefs come from `routeHref.*` factories which build exactly the argless shapes); the smoke battery and e2e specs pin argless routes — unaffected.
- Counts will move: unit 105 → ~110 (+3 router pins, +1-2 recovery cases), e2e 28 → 28 + the axe scan count (measured at execution) — the lockstep sweep (S8-7) covers README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT in the same commits.

### Execution addendum (session 8, as-run corrections and notes)

- S8-1 as executed: the recovery fix landed as the boundary-owned `resetKey` prop (RED observed on both new spec cases — the fallback persisted after the prop change pre-fix; GREEN 4/4 after). The plan's alternative (`<ErrorBoundary key={path}>` consumer discipline) was rejected precisely because no test can force it — owning the reset in the class pins it in the seam.
- S8-2 as executed: the exploratory axe triage (a scratch Vite-preview harness, not committed) surfaced two findings classes beyond the expected h1: (a) the ribbon's animated blue→charcoal state — axe scanning mid-animation measures the blue #0071e3 background (4.31:1/1.55:1 artifacts), so the spec settles 2.6 s before scanning; (b) inactive gallery cards at `opacity: .4` (axe measures dimmed text despite `aria-hidden`) — excluded per the measured-reference rationale. The LIVE REFERENCE was then measured directly: its ribbon link is exactly #2997ff, no underline, on #1d1d1f, and its TV+ rail dims inactive cards — the clone's flagged surfaces are byte-equal reference design, recorded as the two documented exclusions in the spec header. Fixes the tier DID drive: the sr-only h1 (S8-3) and the gallery track's `ul/li` → `div` conversion (a `li[role=tabpanel]` breaks axe's `list` rule via the role override; no e2e/smoke locator pinned the track markup — verified by grep before the change).
- S8-4 as executed: the strictness fix covers `search`/`entertainment`/`support` uniformly; the router pin asserts all three hostile shapes RED→GREEN.
- Counts as landed: unit 105 → **108** (+2 boundary re-arm/re-latch, +1 router strictness), e2e 28 → **40** (+12 axe scans); build 310.71 kB / 93.74 kB gzip; CSS 33,720 bytes / 519 rules; devDeps + `@axe-core/playwright@^4.14.1` (dev tier only — the artifact is unchanged in kind, verified by build-size delta ≈ 0.3 kB for the h1/track markup).

---

# Session 9 (2026-11-28 — the store editorial-rails parity cycle)

Inputs: the operator's standing review prompt on a fresh pull (HEAD `af88a0d` = the session-8 tree + the `docs/session_8.md` log paste; `git pull` brought in the log only). Baseline re-observed exactly as documented (lint 0 errors + 3 accepted warnings · typecheck ×2 clean · **10 files / 108 unit** · build **310.71 kB / 93.74 kB gzip** · e2e **40/40** · smoke **45/45**, zero console errors · sitemap **156 routes** · PostgreSQL 17.12 accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db` — the data dir + server survived the sandbox recycle again). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the session-8 diffs + a full-tree hygiene sweep; the live-parity pass re-measured the clone's mobile navigation, re-extracted **all eleven reference flyout models from the live DOM and re-diffed them programmatically against `flyoutSections()`** (a rebuilt Vite ssrLoadModule harness), and swept the reference's home/store surfaces — with the reference's store page measured in full for this cycle's feature work.

## Session-9 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 0 | — |
| LOW | 1 | PAD §11 line-count drift on `ErrorBoundary.tsx` (says 51; the file is 67 lines since S8-1 grew it — the session-8 docs sweep refreshed the other stale rows but missed the row the session itself invalidated) |
| INFO | 5 | `resetKey={path}` is path-only (a same-path query-only change does not re-arm — mirrors the shell's own `isNavigation` semantics, consistent design); a11y spec header documents the exclusion selector in descendant form while the code excludes the element itself (cosmetic comment/code notation); secondary size figures carry measurement-method noise (CSS 33,722 vs 33,720 B; gzip tool-dependent); trailing-slash aliasing survives the strictness fix (`#/search/` parses valid — benign, no truncation); `ely-beauty_SKILL.md` (333 KB tracked at root) is a known vendored doc, properly `@source`-excluded |
| PARITY GAP | 1 | **The store index page's editorial rails** — the documented next-cycle surface from session 8: the reference's `/sg/store` body is seven measured editorial rails ("The latest." / "Personalisation." / "Holiday picks." / "Colourful finds." / "Home essentials." / "Only at Apple." / "Savings and offers."), while the clone's store index shows only the superset product grid; the reference also carries a "Quick Links" strip (Shop Gifts · Find a Store · AirPods · Apple Intelligence · Apple Trade In) under the h1 that the clone lacks |

## Verified evidence (this cycle)

- **Baseline:** every documented gate re-run and green at HEAD — the docs' claims hold exactly (counts above, byte-measured 310,714 B artifact).
- **Audit:** 0 CRITICAL/HIGH/MEDIUM · 1 LOW + 5 INFO; 8 standing traps all PASS; count lockstep exact across the six docs (test/route/build/CSS/rule counts) — the residual is the single stale PAD row. The session-8 seams re-audited clean: `resetKey` re-arm/re-latch semantics verified (both directions), router strictness uniform across all 11 heads, sr-only h1 exactly one per route (no double-h1 elsewhere), gallery `div[role=tabpanel]` conversion regression-free, axe-tier exclusions legitimate and documented inline. XSS surface clean; no dead code; no stray files.
- **Live parity (agent-browser, both sites):** clone mobile navigation CONFIRMED WORKING at 390×844 (bar byte-equal to the pins: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, all 48px; menu opens top=48/h=796, rgba(22,22,23,.98); 11 rows; Mac expansion mounts 26 links, sub-links 39px; "Compare Mac" navigates + closes; zero console errors) — **no Tailwind v4 display-toggling defect**. All eleven reference flyout models re-extracted fresh from the live DOM (Home at `globalnav-submenu-link-tv-home`) and re-diffed programmatically against `flyoutSections()` — **ALL ELEVEN MATCH**. Reference home h1 (sr-only "Apple"), hero ("Gifts they'll love." / iPhone Duo / iPhone 18 Pro) and promo sequence (iPad / HomeView / MacBook Pro ×2 / AirPods Pro 3 visible) re-measured matching; the TV+ gallery rail did not lazy-load into this session's headless render (parity rests on the session-4/5/6/8 extractions + the clone's e2e gallery pins — environment-limited, same class as session 7). Reference `/sg/store` measured in full for the feature: h1 "Store" (y=134) → "Quick Links" strip (y=148, 980×160: Shop Gifts · Find a Store · AirPods · Apple Intelligence · Apple Trade In) → the chip row (y=292, byte-equal to the clone's pins) → **seven editorial rails at a 677px rhythm**: rail header = h2 28px/600 `rgb(129, 8, 49)` + secondary header 28px/600 `rgb(110, 110, 115)`; cards 400×500 (`.rf-ccard`, white bg, text overlaid at top: eyebrow 12px/600 #424245, name 28px/600 link, desc 17px, chevron 36×36 at bottom-right), 20px gaps, horizontal scroller with paddles; accessory recommendation cards 313×500 (`.rf-recommcard`, name 17px/600, price desc); card sets: The latest. 12 product cards (NEW eyebrows), Personalisation. 3 editorial + 7 recomm, Holiday picks. 2 editorial + 10 recomm, Colourful finds. 1 editorial + 9 recomm, Home essentials. 4 editorial + 8 recomm, Only at Apple. 9 editorial, Savings and offers. 3 editorial. Reference category page (`/sg/shop/buy-watch`) h1 "Shop Apple Watch" re-verified. **Zero drift on every previously-pinned surface.**
- **Test/SEO surface:** `vitest.config.ts` + `playwright.config.ts` present and passing (the standing config-file instruction); sitemap 156 routes regenerated from the seam; robots.txt/OG/JSON-LD/`.env.example` re-verified unchanged.

## Remediation ToDo list (session 9 — S9-*)

### Phase 1 — the store editorial rails (the parity feature, TDD)

- **S9-1 (the seam, RED first).** New pure content seam `src/lib/store-rails.ts`: `STORE_RAILS` (7 rails × the measured headers/subheads/cards) + `railCardHref` (catalog-name match → `routeHref.product(id)`, else `routeHref.info(slugify(label))` — the established `familyLink` pattern) + `productPriceLabel(product)` (`From S$X` when the product carries options, `S$X` when not — the reference's own grammar, values from THIS clone's catalog, deviation D10-documented). Unit spec `store-rails.test.ts` RED first: 7 rails with exact headers/subheads; "The latest." carries 12 cards, 7 catalog-matched (iPhone 18 Pro, Apple Watch Series 12, MacBook Pro, Apple HomeView, iPhone Duo, MacBook Pro PROLED XDR Display, Apple TV 4K — labels byte-equal to the live capture) routing to product pages with clone prices; non-catalog cards carry the reference's measured price/desc text routing to info pages; "Only at Apple." carries 9 cards, "Savings and offers." 3; every card href matches `#/product/<id>` or `#/info/<slug>` shape.
- **S9-2 (the Quick Links strip, same seam).** `STORE_QUICK_LINKS` (5 measured labels: Shop Gifts, Find a Store, AirPods, Apple Intelligence, Apple Trade In → info routes; AirPods label byte-equal to the flyout's `infoLink` slug so the seam and the INFO_TITLES derivation stay one source). Rendered between the h1 and the chip row (the reference's measured order).
- **S9-3 (the component).** New `src/components/StoreRails.tsx`: per rail `<section>` with the measured h2 (burgundy `#810831` 28px/600) + secondary header (muted `#6e6e73` 28px/600) + a horizontally-scrollable `<ul>` (role="list", `overflow-x-auto` + snap, 20px gaps, 119px rail rhythm). Card anatomy per measurement: white 400×500 cards, text overlay at top (eyebrow 12px/600, name 28px/600 product cards / 17px/600 accessory cards, desc 17px, chevron bottom-right); product cards render `ProductArt` (catalog match) or a generated gradient panel (editorial/accessory cards — the D5 pattern); the whole card is one `routeHref` link. `prefers-reduced-motion` untouched (no new animation). Renders ONLY on the store index (`category === undefined`) — category pages keep their pinned structure; the superset product grid + sort control move BELOW the rails ("All products" section), preserving the reference's top-of-page order (h1 → Quick Links → chips → rails) with the working store below.
- **S9-4 (e2e pins, RED first).** `tests/e2e/store-flow.spec.ts` gains two pins: (a) "the store index renders the seven measured editorial rails in order" (h2 texts byte-equal, subheads present, "The latest." carries 12 links, the iPhone 18 Pro rail card navigates to `#/product/iphone-18-pro`); (b) "the Quick Links strip renders between the h1 and the chip row" (5 labels, byte-equal). The smoke battery's store assertions stay green (the grid is still on the page, now below the rails).

### Phase 2 — hygiene fixes

- **S9-5 (LOW-1).** PAD §11: `ErrorBoundary.tsx` line count 51 → the measured current value (plus the two new files' rows: `store-rails.ts`, `StoreRails.tsx` — line counts measured at docs-sweep time).
- **S9-6 (INFO-2, one-line).** `tests/e2e/a11y.spec.ts` header comment: the exclusion selector notation aligned with the code's actual `.exclude('[data-active="false"]')` form.

### Phase 3 — verification, evidence, docs, delivery

- **S9-7.** Full gate on the remediated tree; live dev-server + built-artifact verification of the store index (rails render + navigate; the axe tier re-scans the store route — new rail markup must stay violation-free); mobile verification of the rails at 390×844 (horizontal scroller, no horizontal page overflow — the existing no-overflow pin covers it).
- **S9-8.** Re-capture the 17-shot screenshot family via `scripts/capture-screenshots.sh` on the remediated dev server (the store-index shots now show the rails).
- **S9-9.** Docs lockstep sweep: `docs/reference-investigation.md` (the store-rails measurement row + deviation D10/D11 notes); README's "What is in it" (the store page's rails + Quick Links strip) + counts across README/AGENTS/CLAUDE/PAD/SKILL in the same commit; PAD → v1.8 revision block + §11 rows + the new seam in §3.2/§4; SKILL → v1.8.0 (project_state + a rail lesson); worklog Task 121; `.env.example` re-verified unchanged.
- **S9-10.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 9, against the codebase)

- The reference's rail card content was extracted live this cycle (all 7 rails, all 66 cards: eyebrow/label/desc/href per card); the first-party `.rf-ccard` set (12+3+2+1+4+9+3 = 34 cards) is modeled in the seam with the established routing pattern (`familyLink`'s exact catalog-name-match rule — 7 of "The latest."'s 12 cards match the clone catalog byte-equal); the 32 third-party accessory `.rf-recommcard` items are modeled as accessory cards with measured labels/prices routing to info pages — no invented content, no dead destinations.
- StorePage.tsx read in full (81 lines): the rails section slots in after the chip row block; the grid + sort control become a following "All products" section (the `<h2>` the rails introduce sits ABOVE the product grid's implicit section — heading order stays valid: h1 → rail h2s → "All products" h2). The e2e store-flow pins (search → configurator → bag → checkout) navigate via URL/direct interactions, not positional assumptions about the grid — verified by reading the spec; the smoke battery's store assertions match on content, not position (verified by reading `smoke.mjs`).
- `ProductArt` read in full: 13 `ArtId`s cover all 7 catalog-matched rail cards (iphone-duo, iphone-18-pro, watch, macbook-m6/macbook-proled, homeview, tv) — no new art needed; editorial/accessory cards use generated gradient panels (the TV+ gallery's `backgroundImage` pattern — no images shipped, D1 intact).
- New component + seam stay in the existing layers: `src/lib/store-rails.ts` (pure, no React imports) + `src/components/StoreRails.tsx` (presentational) — the vitest include pattern (`src/**/*.test.{ts,tsx}`) and both tsconfigs cover them with zero config changes; `tsconfig.json`'s `include: ["src", ...]` picks up the new files.
- The a11y tier scans the store route (`tests/e2e/a11y.spec.ts`): the new rail markup (list + links + overlay text) must pass WCAG 2 A+AA — the card links get descriptive aria-labels (name + price) since the visual text is one overlay; contrast: white cards, ink text — passes by construction; the burgundy h2 `#810831` on white = 10.4:1 (passes).
- Counts will move: unit +N (store-rails spec), e2e +2 (the two new pins) — the lockstep sweep (S9-9) covers README/AGENTS/CLAUDE/PAD/SKILL in the same commits. The build size will grow (the rail content + component + CSS); docs carry the measured values post-build.
- Blast radius: StorePage.tsx (restructured), index.css (a `@layer components` rail block — utilities must keep winning the cascade), zero router changes (the rails route via existing `routeHref` factories), zero catalog changes, zero context changes. The PAD §3.2 inventory gains the two files.

### Execution addendum (session 9, as-run corrections and notes)

- S9-1 as executed: the seam spec was written first and failed RED against the missing module, then the seam landed GREEN (11/11). The `slug.ts` extraction happened during implementation when the site-content cycle became apparent (slugify is a function declaration so the cycle would have survived ONE import order, but the reverse order would hit the STORE_RAILS TDZ — extracted rather than gamble on import order).
- S9-2 as executed: the first draft info-routed the "AirPods" quick link — the site-content orphan-route spec (`INFO_TITLES` must not gain keys that store-routed labels own) caught it before any commit: the clone HAS the AirPods destination (the reference's own quick link goes to /sg/airpods/), so it routes to `#/store/airpods` instead. The spec did its job as a standing guard.
- S9-3 as executed: the rail cards render `ProductArt` for catalog matches and a light neutral gradient for the rest (deviation D1 posture — no reference imagery); the editorial cards carry the reference's measured bg/fg pairs (byte-converted to hex); the eyebrow's #424245 (measured on the reference's white product cards) is applied only to non-editorial cards — the axe tier flagged the dark-editorial contrast fail (serious) on the first artifact build, and the fix (editorial eyebrows inherit the theme fg) landed before the docs sweep.
- S9-4 as executed: both pins green on the first post-feature run (they pin shipped behavior — the seam spec was the RED-first layer for the data). Store-flow 9 → 11.
- Counts as landed: unit 108 → **119** (+11 store-rails specs; 11 files), e2e 40 → **42** (+2 store-index pins), sitemap 156 → **204** (+48 rail info routes; 179 info pages), build 310.71 kB / 93.74 kB gzip → **322.34 kB / 97.42 kB gzip**, CSS 33,720 B / 519 rules → **35,782 B / 553 rules**; screenshots 17 → 18; the a11y tier drove one real fix (the editorial-eyebrow contrast inheritance).
# Session 10 (2026-11-28 — the category-page parity cycle)

Inputs: the operator's standing review prompt on a fresh clone (HEAD `e5bbdc2` = the session-9 tree + the `docs/session_9.md` log paste). Baseline re-observed exactly as documented (lint 0 errors + 3 accepted warnings · typecheck ×2 clean · **11 files / 119 unit** · build **322.34 kB / 97.42 kB gzip** (byte-equal 322,344 B) · e2e **42/42** · smoke **45/45**, zero console errors · sitemap **204 routes** · PostgreSQL **17.12** installed fresh per `docs/setup_pg_z.sh` — the sandbox had recycled the data dir — accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db`). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the session-9 diffs + a full-tree hygiene sweep; the live-parity pass re-measured the clone's mobile navigation, re-extracted **all eleven reference flyout models from the live DOM and re-diffed them programmatically against `flyoutSections()`** (a rebuilt Vite ssrLoadModule harness at `scripts/flyout-diff.mjs`), and measured **the reference's six device category pages in full** (`/sg/shop/buy-{mac,ipad,iphone,watch,vision,home}`) for this cycle's feature work — the surface the session-9 log named.

## Session-10 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 1 | **H-1: nine session-9 rail cards link to info slugs the router 404s** — `slugify(label)` runs 61–70 chars on 9 of the 68 rail cards, and `parseHash`'s `SLUG = /^[a-z0-9-]{1,60}$/` cap rejects them (longest: `beats-360-over-ear-headphones-pink-with-pink-performance-knit-cushions` at 70). Clicking any of the 9 lands on the 404 page. The full green gate (119 unit · 42 e2e · axe · smoke) cannot see it: the specs assert href SHAPE (regex without a length bound), not routeability |
| MEDIUM | 1 | **M-1: no `parseHash` round-trip guard** — the seam↔sitemap derivation is circular-tested (same derivation both sides); nothing round-trips a generated href through the router, which is the hole that let H-1 ship |
| LOW | 3 | L-1: PAD §11 stale line counts (`site-content.ts` says 441, is 438; `index.css` says 387, is 421); L-2: SKILL Appendix B title says "session 8" while carrying session-9 figures; L-3: the rail chevron keeps `color: var(--color-ink)` on dark editorial themes (`#1d1d1f` on `#1d1d1f` — invisible; the eyebrow got `color: inherit` in session 9, the chevron did not) |
| INFO | 8 | The `rail-card` class on both `<li>` and `<a>` is redundant-but-benign; a11y.spec has NO rail exclusions (and needs none); zero duplicate keys in the rail data; `PRODUCT_ALIASES` all valid; eyebrow-inherits-theme fix + all theme pairs AA-clean (measured ratios 5.07:1–21:1); count lockstep exact everywhere except L-1/L-2; the sitemap's deliberate omissions (checkout/confirmation/search) consistent with ADR-007; `smoke.mjs`'s "npm i --no-save playwright" comment is stale (playwright is a lockfile-pinned transitive) |
| PARITY GAP | 1 | **The six device category pages' shelf models** — the documented next-cycle surface: the reference's `/sg/shop/buy-*` pages are shelf sequences (h1 "Shop Mac" 80px/600 burgundy → "All models." product shelf → "{X} picks." → service rails), while the clone's category pages show only h1 + chips + the flat superset grid. Measured in full this cycle: **6 pages × 5–8 shelves, 233 cards** (30 reference product cards, 203 editorial/accessory cards). The reference's AirPods (`/sg/shop/goto/airpods/accessories`) and Accessories (`/sg/shop/accessories/all`) pages are DIFFERENT page families (a marketing page and a filtered grid) — out of this cycle's scope, documented as the next surface |

## Verified evidence (this cycle)

- **Baseline:** every documented gate re-run green at HEAD on a fresh clone + fresh PG 17.12 — the docs' claims hold exactly.
- **Audit (read-only subagent, `skills/` excluded):** 1 HIGH + 1 MEDIUM + 3 LOW + 8 INFO; 8 standing traps all PASS (no postcss config; 127.0.0.1 preview bind; `@source not` exclusions; React-state menu mounting; `@layer components`; hash-only routing; `optimizeDeps.entries`; no tailwind.config); count lockstep exact except L-1/L-2; session-9 seams re-audited (alias map valid, keys unique, themes AA-clean, module graph acyclic, single-file build intact).
- **Live parity (agent-browser, both sites):** clone mobile navigation CONFIRMED WORKING at 390×844 (bar byte-equal: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, nav 48px; menu opens top=48/h=796 rgba(22,22,23,.98); 11 rows / 11 expand buttons; Mac expansion 3 sections / 26 links, sub-links 39px; "Compare Mac" navigates + closes + title updates; zero console errors) — **no Tailwind v4 display-toggling defect**. All eleven reference flyout models re-extracted fresh and re-diffed via the rebuilt harness: **ALL ELEVEN MATCH** (the Home item's flyout in its legacy `globalnav-item-tv` container — the documented tv-home naming). **The category surface measured in full**: mac 7 shelves/49 cards · ipad 7/48 · iphone 6/47 · watch 8/52 · vision 7/21 · home 5/16; shelf header = h2 28px/600 `rgb(129,8,49)` + secondary header; "All models." product cards 400×500 (name h3 28px/600 at top-left pad 28px, art mid, price 14px bottom-left, Buy pill 56×36 `#0071e3` radius 980px bottom-right, GST note; the "Take a closer look" 169×43 dark video pill is the reference's video feature — not reproduced, D1); editorial cards 400×500 / 480×500 / 313×240 / 480×240 (eyebrow h3 12px/600, headline 28px/600 link); accessory recomm cards 313×500 (badge 12px/600, label 17px/600, price 14px); themed cards carry measured bg/fg pairs (`rf-card-bgblack` = #1d1d1f/#f5f5f7, the store-rails colour family).
- **Test/SEO surface:** `vitest.config.ts` + `playwright.config.ts` present and passing (the standing config-file instruction); sitemap 204 routes regenerated from the seam (idempotent — the tree stays clean); robots.txt/OG/JSON-LD/`.env.example` re-verified.

## Remediation ToDo list (session 10 — S10-*)

### Phase 1 — TDD fixes (the audit's production defect)

- **S10-1 (H-1 + M-1, RED first).** `src/lib/router.test.ts` gains the boundary pin: a 61–80-char info slug parses to `info` (RED against the current 60 cap), a >80-char slug still 404s, and a known 70-char slug round-trips. Then `src/lib/router.ts`'s `SLUG` cap rises 60 → 80 (the longest measured label slugifies to 70; headroom to 80, no existing test pins 60 — verified). The round-trip guard: `store-rails.test.ts` and the new category-rails spec both assert `parseHash(href).name !== "not-found"` for EVERY generated href — the drift-class hole M-1 names. The 9 broken cards heal with zero content changes; `public/sitemap.xml` regenerates identical (the 9 slugs were already emitted).
- **S10-2 (L-3).** `src/index.css`: `.rail-card-editorial .rail-card-chevron { color: inherit; }` — the chevron joins the eyebrow in inheriting the card theme (the dark-theme invisibility fix).

### Phase 2 — the category-page shelf model (the parity feature, TDD)

- **S10-3 (the seam, RED first).** New pure content seam `src/lib/category-rails.ts`: `CATEGORY_RAILS: Record<CategoryId, readonly CategoryRail[]>` — the six device pages' measured shelf models (mac 7 shelves · ipad 7 · iphone 6 · watch 8 · vision 7 · home 5; headers/subheads byte-equal to the capture). The FIRST shelf per page ("All models." / "Apple Vision Pro." / "Apple Home.") derives its product cards from THIS clone's catalog at module scope (`productsByCategory(category)` → measured anatomy, clone-honest prices via `productPriceLabel`, **deviation D12**: the reference's 30 model cards compress to the clone's 9 real products — a card that looks like a product must BE a product the clone sells, the session-9 D10 lesson applied to the shelf) + the measured trailing editorial cards ("COMPARE ALL MODELS / Which Mac is right for you?" etc.). Every content card routes via the established `railCardHref` rule (catalog-name match → product page; else info page). `CATEGORY_RAIL_INFO_LABELS` joins the `INFO_TITLES` derivation (sitemap lockstep, no drift). The airpods + accessories categories carry an EMPTY rail list this cycle (their reference pages are different families — documented D13; their clone pages keep the pinned h1 + chips + grid structure).
- **S10-4 (the component).** `src/components/StoreRails.tsx` extends to the category card family: the product card (400×500: name + eyebrow tag at top, `ProductArt` mid, `productPriceLabel` bottom-left, a Buy pill bottom-right → `#/product/<id>?buy` — the configurator deep link, the superset play: the reference's Buy is a marketing link, the clone's opens the working configurator), `product-wide` (646×500, the Vision Pro hero), `editorial-wide` (480×500), `editorial-short` (313×240) and `editorial-short-wide` (480×240) — the measured variants. Editorial/accessory cards reuse the store-rails anatomy unchanged. The shelf section: measured h2 + subhead + the horizontal scroller (20px gaps, snap, the rail rhythm).
- **S10-5 (the page restructure).** `src/pages/StorePage.tsx`: a category page renders h1 → chips → the category's measured shelves → the superset "All products." grid + sort control below (the session-9 store-index pattern generalized: measured parity surface on top, the working store below). The store index keeps its session-9 structure unchanged.

### Phase 3 — verification

- **S10-6 (e2e pins, RED first).** `tests/e2e/store-flow.spec.ts` gains two pins: (a) the Mac category page renders its seven measured shelves in order, the "All models." shelf's MacBook Pro card carries a Buy pill linking `#/product/macbook-pro-m6?buy` and the superset grid follows below; (b) a long-label rail card (the class H-1 fixes) navigates to its info page — not the 404. The axe tier re-scans `#/store/mac` (added to the route list): the new card family must stay WCAG 2 A+AA clean.
- **S10-7.** Full gate on the remediated tree (lint → typecheck ×2 → unit → build → e2e → smoke); live dev-server + built-artifact verification of all six category pages (shelves render + navigate; the Buy pill opens the configurator focused); mobile verification at 390×844 (the no-horizontal-overflow pin covers the new scrollers).

### Phase 4 — evidence, docs, delivery

- **S10-8.** Screenshots: re-capture the family via `scripts/capture-screenshots.sh` + a `19-desktop-category-mac.png` close-up (the new surface).
- **S10-9.** Docs lockstep sweep: `docs/reference-investigation.md` (the category-shelf measurement row + deviations D12/D13); README "What is in it" (the category shelves) + counts; PAD → v1.9 (revision block, §3.2 inventory, §4 seam row, §7.1 distribution, §8.1 figures, §11 line counts incl. the L-1 fixes); SKILL → v1.9.0 (project_state + the L-2 title fix + a lesson); AGENTS/CLAUDE count rows; DEPLOYMENT route counts; worklog Task 122; `.env.example` re-verified unchanged (the app still reads zero env vars).
- **S10-10.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 10, against the codebase)

- All 233 measured cards were extracted live this cycle with a structured extractor (eyebrow/headline/desc/price/badge/theme per card — `struct-*.json` captures); the reference product cards (30) are NOT copied — the first shelf derives from the clone's catalog (mac 2 · ipad 1 · iphone 2 · watch 1 · vision 1 · home 2 products) with clone-honest prices; the 203 editorial/accessory cards carry measured text routed by the established rule. No invented content; no dead destinations (S10-1 guarantees routeability).
- `StorePage.tsx` read in full (111 lines): the shelves slot in after the chip row; the existing e2e store-flow pins navigate by URL/label, not grid position (spec read — safe); the smoke battery's category assertions match content, not position (`smoke.mjs` read).
- The routing blast radius is ONE regex char-count change (60→80) — `router.test.ts` has no 60-boundary pin (verified by read); `ORDER_NO`, categories and all other heads untouched. The sitemap regenerates from the seam: the 204 existing routes stay, the new info labels join via `INFO_TITLES` (deduped by construction — the derivation is keyed by slug).
- `ProductArt` covers the 9 catalog products' art (ArtIds verified); the Vision Pro hero card reuses its art at the wider measured size; editorial/accessory cards keep generated gradient/neutral panels (D1 — no reference imagery, no shipped images).
- New files stay in the existing layers (`src/lib/category-rails.ts` pure, no React; the component extends `StoreRails.tsx`); vitest/tsconfig/playwright config changes: NONE (the include patterns already cover them). The CSS additions land inside `@layer components` (the cascade contract).
- Counts will move: unit +~15 (the category-rails spec + router boundary pins), e2e +2 pins +1 axe route, sitemap grows by the new info labels (the seam derivation computes it; docs carry the measured post-regen count), build size grows (measured at gate time). The lockstep sweep (S10-9) covers all six docs in the same commits.
- Blast radius: `router.ts` (1 line), `router.test.ts` (+pins), `store-rails.test.ts` (+round-trip), `index.css` (+chevron fix, +category card family), `StoreRails.tsx` (extension), `StorePage.tsx` (restructure), `site-content.ts` (the INFO_TITLES join), `sitemap.ts` (no change — the derivation flows through), new `category-rails.ts` + `category-rails.test.ts`, `store-flow.spec.ts` (+2 pins), `a11y.spec.ts` (+1 route). Zero catalog/context/hooks changes.

### Decisions on the open questions (operator-delegated)

- **D12 (the "All models." honesty rule).** The shelf carries the clone's REAL catalog products only (9 cards across the 6 pages), not the reference's 30 model cards — a card with a price and a Buy pill must be a product the clone can actually configure and sell (session-9's encoded lesson, generalized to the shelf). The reference's non-catalog models stay reachable through the flyout family links (D6 as revised).
- **D13 (AirPods + Accessories).** Their reference pages are different families (a marketing page and a filtered accessories grid — measured as such); this cycle models the six device shelf pages and leaves those two at the current pinned structure, documented as the next surface. The alternative (modeling all 8 in one cycle) would have doubled the feature's content surface past a single cycle's verification budget.
- **The "Take a closer look" video pill** on the reference's product cards is not reproduced (D1: no reference video) — the card keeps name/art/price/Buy only.


### Execution addendum (session 10, as-run corrections and notes)

- S10-1 as executed: the boundary pin was first written at 80 chars, then re-measured — the category labels' longest slug is 126 (the APPLECARE+ card), so the pin and the cap moved to 130 before landing (the boundary specs are this session's own; no shipped pins were touched). The 9 broken session-9 cards healed with zero content changes; `public/sitemap.xml` regenerated identical for them (the slugs were already emitted).
- S10-3 as executed: the seam data was generated from the live-captured JSON (a converter under the session scratch area) and hand-verified shelf-by-shelf against the raw captures; the ZEISS Optical Inserts product card on the vision hero shelf drops per D12 (a Buy pill on a product the clone cannot sell). The vision hero renders at the measured 646×500 (`product-wide`).
- S10-4 as executed: the Buy pill is a second anchor above the card's main link (the Tile pattern — nested anchors are invalid HTML); its accessible name is "Buy <product>". The live pass caught a React key collision on the reference's duplicated CONTINUITY card (the iPhone experience shelf ships it twice on the live reference — re-verified with a fresh single-pass extraction); the shelf keys now carry the index (safe for a frozen content list).
- The e2e pin's first run failed on its own locator (the "MacBook Pro" text filter matched the PROLED card first) — fixed by filtering on the unique "NEW 14" WITH M6" eyebrow before any commit.
- Counts as landed: unit 119 → **130** (+9 category-rails, +1 router boundary, +1 store-rails round-trip; 12 files), e2e 42 → **45** (+2 pins, +1 axe route), sitemap 204 → **337 routes / 312 info pages** (+133 category info labels), build 322.34 kB / 97.42 kB gzip → **349.26 kB / 102.71 kB gzip**, CSS 35,782 B / 553 rules → **37,986 B / 579 rules**; screenshots 18 → 20; the axe tier scans the new `#/store/mac` route green (the new card family is WCAG 2 A+AA clean on its own merits).

# Session 11 (2026-11-28 — the AirPods marketing page + Accessories grid cycle)

Inputs: the operator's standing review prompt on a fresh clone (HEAD `ca944e3` = the session-10 tree + the session-10 log paste). Baseline re-observed exactly as documented (lint 0 errors + 3 accepted warnings · typecheck ×2 clean · **12 files / 130 unit** · build **349.26 kB / 102.71 kB gzip** (byte-equal 349,262 B) · e2e **45/45** · smoke **45/45**, zero console errors · sitemap **337 routes** idempotent · PostgreSQL **17.12** re-initialized fresh — the sandbox had recycled the data dir into a partial state (`pg_notify` missing), wiped and re-run per `docs/setup_pg_z.sh`, accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db`). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the session-10 surface + a full-tree hygiene sweep; the live-parity pass re-measured the clone's mobile navigation working at 390×844 (bar byte-equal: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, nav 48px; menu opens top=48/h=796 rgba(22,22,23,.98); 11 rows / 11 expand buttons; Mac expansion 3 sections / 26 links, sub-links 39px; "Compare Mac" navigates + closes + title updates; zero console errors — **no Tailwind v4 display-toggling defect**), then measured **the reference's two remaining store-family pages in full** — `/sg/airpods/` (the marketing page) and `/sg/shop/accessories/all` (the filtered grid) — the surfaces the session-10 log named (D13).

## Session-11 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 2 | **M-1: dead key in `PRODUCT_EYEBROWS`** — `category-rails.ts` maps `watch: "NEW"` but every other key is a catalog product id; the Apple Watch "All models." card never receives its measured "NEW" eyebrow (the lookup key is the product's ArtId, not its catalog id — caught by neither the unit spec nor e2e). **M-2: `apple-storefront-clone_SKILL.md` carries session-9 counts in §2/§7/§11** (11/119 unit, 42 e2e, 204 routes, ~322 kB at six spots) while its own Appendix B states the session-10 figures — the doc contradicts itself; an agent running §11's checklist would flag a healthy gate as regressed |
| LOW | 1 | **L-1: the Home category page quotes two prices for one product** — the "Shopping guides." editorial card carries the reference's measured "S$399.00" for "Apple HomeView" while the same page's D12 product card derives "From S$449.00"; the card exact-matches a catalog name so it routes to the product page whose configurator contradicts the card (strains D10's internal-consistency rule) |
| INFO | 4 | The round-trip guards live on both rail seams but the site-content seam is guarded by the `INFO_TITLES`-resolution test instead (negligible — longest footer/flyout label ~35 chars vs the 130 cap); the CONTINUITY duplicate is correctly index-keyed (verified: exactly one duplicate per rail/shelf, the intended one); `docker-compose.yml` ships the documented loopback-only dev credential (not a leak); the hygiene sweep is clean (no console.log/TODO/any/@ts-ignore/dangerouslySetInnerHTML in `src/`; zero app env reads; npm audit 0 vulnerabilities) |
| PARITY GAP | 2 | **The AirPods marketing page** (`/sg/airpods/` — the nav's AirPods destination): chapternav (6 links, 132px) → a11y-only pagetitle h1 "AirPods" (34px/600, the 1px pattern) → 3 hero sections (AirPods 5 80px h2 dark theme "Discover the magic of Active Noise Cancellation."/"Starting at S$199"; AirPods Pro 3 80px light "The world's best in-ear Active Noise Cancellation."/"S$349"; AirPods Max 2 25.5px light chapter-hero "Listening. Remastered."/"S$749"; each Learn more + Buy) → compare module (h2 64px "Compare AirPods models", 4 columns 210px: New AirPods 5 S$199 / AirPods 5 Wireless Charging Case S$219 / AirPods Pro 3 S$349 / AirPods Max 2 S$749, name 24px, Buy/Learn more/View-in-AR) → consider rail (h2 64px "Get to know AirPods.", 5 feature cards 372×680: Active Noise Cancellation / Live Translation / Heart Rate Sensing / Hearing Health / Personalised Spatial Audio, h3 + body) → Apple Music promo. **The Accessories filtered-grid page** (`/sg/shop/accessories/all`): h1 "Accessories" 80px/600 → chapter nav (9 chips "X - Accessories": iPhone/iPad/Mac/Apple Watch/Apple Vision Pro/AirPods/Home/AirTag/Beats, routing to per-category accessory grids) → media gallery (h2 56px "Say hello to what's new.", 8 media cards 1260×680 r28 in a dotnav scroller, dark/light/narrow themes, headline+body+CTA each) → curated tabbed grid (h2 56px "Our top picks. Their next favourites.", 5 pill tabs — Holiday Picks/Colourful Finds/Travel Ready/Home Essentials/Power Picks — 53 cards 300×460 r28: badge [New/Only at Apple/Online only/Free engraving] + name + price + colour-swatches; the swatches are product photography, not reproduced per D1) → value props (h2 56px "Why Apple is the best place to buy accessories.", 4 items) → index nav (3 groups: Shop by Product 9 links / Shop by Category 11 / Explore More Accessories 4) |

## Verified evidence (this cycle)

- **Baseline:** every documented gate re-run green at HEAD on a fresh clone + fresh PG 17.12 — the docs' claims hold exactly (including the byte-equal 349,262 B build and the idempotent 337-route sitemap).
- **Audit (read-only subagent, `skills/` excluded):** 0 CRITICAL + 0 HIGH + 2 MEDIUM + 1 LOW + 4 INFO; **all 8 standing traps PASS** (no postcss config; 127.0.0.1 preview bind; `@source not` exclusions; React-state menu mounting; `@layer components`; hash-only routing; `optimizeDeps.entries`; no tailwind.config); count lockstep exact everywhere except the SKILL §2/§7/§11 staleness (M-2); **280/280 rail-card hrefs + buyHrefs round-trip `parseHash` with 0 failures** (runtime-verified); the sitemap derivation cannot drift (312 info pages / 337 total, exactly as documented); `npm audit --omit=dev` 0 vulnerabilities.
- **Live parity (agent-browser, both sites):** clone mobile navigation CONFIRMED WORKING at 390×844 — the standing mobile-menu + Tailwind v4 check the operator's prompt names; both remaining store-family reference pages measured in full (the parity-gap row above; structured captures under the session scratch area: 6+3+4+5+1 = 19 AirPods content items, 9+8+53+4+24 = 98 Accessories content items).
- **Test/SEO surface:** `vitest.config.ts` + `playwright.config.ts` present and passing (the standing config-file instruction); sitemap 337 routes regenerated idempotent; robots.txt/OG/JSON-LD/`.env.example` re-verified (zero app env reads — the app contract holds).

## Remediation ToDo list (session 11 — S11-*)

### Phase 1 — TDD fixes (the audit's findings)

- **S11-1 (M-1, RED first).** `category-rails.test.ts` gains the dead-key guard: every `PRODUCT_EYEBROWS` key must be a catalog product id (RED against the current `watch` key). Fix: the key becomes `apple-watch-series-12` — the Watch "All models." card gains its measured "NEW" eyebrow. GREEN.
- **S11-2 (L-1, RED first).** `category-rails.test.ts` gains the D10 internal-consistency pin: no category-rail card whose label exact-matches (or aliases) a catalog product name may carry a measured `desc` price — catalog-matched cards derive. RED against the HomeView "S$399.00" editorial card. Fix: the card becomes a productId card (the established `railCardHref` derivation; its price renders "From S$449.00" from the catalog). GREEN.

### Phase 2 — the AirPods marketing page (the parity feature, TDD)

- **S11-3 (the seam, RED first).** New pure content seam `src/lib/airpods-page.ts`: `AIRPODS_CHAPTERNAV` (6 measured links), `AIRPODS_HEROES` (3 heroes — h2/tagline/price/CTAs/theme), `AIRPODS_COMPARE` (h2 + 4 columns), `AIRPODS_CONSIDER` (h2 + 5 feature cards), `AIRPODS_MUSIC` (the promo block). Routing: the AirPods Pro 3 hero and its compare column carry `productId` (Buy → `#/product/airpods-pro-3?buy`, the D12 superset play); AirPods 5 / AirPods 5 Wireless Charging Case / AirPods Max 2 route Learn more + Buy to generated info pages (D6/D11); Compare → `#/info/compare-airpods` (already in INFO_TITLES via the flyout); Accessories → `#/store/accessories`; Apple Music → `#/info/apple-music` (the flyout's routing). The "View in AR" links drop (D1: the reference's AR feature is not reproduced). `AIRPODS_INFO_LABELS` joins the `INFO_TITLES` derivation (sitemap lockstep, no drift). Spec: content pins + every generated href round-trips `parseHash`.
- **S11-4 (the component).** New `src/components/AirPodsSections.tsx`: the chapternav strip (the measured 6-link bar), the hero family (80px/25.5px h2s, tagline 21px, price 17px, the `button` CTA pair — Learn more + Buy), the compare module (4 columns, name 24px, price, Buy/Learn more), the consider rail (5 cards, the established horizontal scroller), the music promo. CSS inside `@layer components`.
- **S11-5 (the page restructure).** `src/pages/StorePage.tsx`: the airpods category renders the marketing model — `<h1 className="sr-only">AirPods</h1>` (the reference's 1px pagetitle pattern; the clone's home page already uses the sr-only h1 family) → chapternav → heroes → compare → consider → music → then the superset block (chips + "All products." grid + sort, the working-store contract). `routeTitle`: store+airpods → "AirPods - Apple (Singapore)" (the reference's document title; h1-agreement holds).

### Phase 3 — the Accessories grid page (the parity feature, TDD)

- **S11-6 (the seam, RED first).** New pure content seam `src/lib/accessories-page.ts`: `ACCESSORIES_CHAPTERNAV` (9 chips), `ACCESSORIES_GALLERY` (h2 + 8 media cards with themes + CTAs), `ACCESSORIES_CURATED` (h2 + 5 tabs × the 53 measured cards — badge/label/price), `ACCESSORIES_VALUE_PROPS` (h2 + 4 items), `ACCESSORIES_INDEX_NAV` (3 groups / 24 links). Routing: the established `railCardHref` rule — catalog-named cards (AirTag 4 pack, MagSafe Charger (1m), AirPods Pro 3, Apple TV 4K, HomePod mini 2→NOT in catalog…) derive prices and route to product pages (D10/D12); every other card carries its measured label + price routed to a generated info page (D11, the recomm-card rule); the gallery's HomePod mini 2 / Apple TV 4K "Buy" CTAs route to the clone's product pages (both ARE catalog products); the chapternav's device chips route to the clone's category pages (`#/store/iphone` … — the pages that carry their measured accessory shelves; the clone has no per-category accessory routes), AirTag + Beats chips route to info pages; the index-nav links route to info pages (the flyout pattern). The colour-swatch strips drop (D1: product photography). `ACCESSORIES_INFO_LABELS` joins `INFO_TITLES`. Spec: content pins + full href round-trip + tab/card-count pins (11/11/11/11/9).
- **S11-7 (the component).** New `src/components/AccessoriesSections.tsx`: the chapter-nav chip row, the media gallery (the established scroller + dotnav family, 28px-radius themed cards), the curated tabbed grid (pill tabs with proper `role=tab`/`aria-selected` semantics, panels of 300×460 cards), the value-props row (4 items), the index-nav directory (3 groups). CSS inside `@layer components`.
- **S11-8 (the page restructure).** `StorePage.tsx`: the accessories category renders h1 "Accessories" (80px — the reference's exact h1; the "Shop Accessories" derivation retires) → chapternav → gallery → curated tabs → value props → index nav → the superset block below. `routeTitle`: store+accessories → "Accessories - Apple (Singapore)". The six device pages + the store index keep their pinned structure unchanged.

### Phase 4 — verification

- **S11-9 (e2e pins, RED first).** `store-flow.spec.ts` gains three pins: (a) the AirPods page renders its chapternav + three heroes + the compare module, and the AirPods Pro 3 hero's Buy links `#/product/airpods-pro-3?buy`; (b) the Accessories page renders its five curated tabs and the first panel's cards, and a catalog-matched card (AirTag 4 pack) routes to the product page; (c) the accessories curated tabs switch panels on click (the tab semantics). The axe tier re-scans `#/store/airpods` + `#/store/accessories` (added to the route list): both new page families must stay WCAG 2 A+AA clean.
- **S11-10.** Full gate on the remediated tree (lint → typecheck ×2 → unit → build → e2e → smoke); live dev-server + built-artifact verification of both pages (sections render + navigate; the Buy pills open the configurator focused; the tabs switch); mobile verification at 390×844 (the no-horizontal-overflow pin covers the new scrollers + tab row).

### Phase 5 — evidence, docs, delivery

- **S11-11.** Screenshots: re-capture the family via `scripts/capture-screenshots.sh` + close-ups of the two new surfaces (21/22: the AirPods marketing page, the Accessories grid).
- **S11-12.** Docs lockstep sweep: `docs/reference-investigation.md` (the two page-family measurement rows + deviations D14/D15 + the L-1 D10 note); README "What is in it" (both pages) + counts; PAD → v2.0 (revision block, §3.2 inventory, §4 seam rows, §7.1 distribution, §8.1 figures, §11 line counts); SKILL → v2.0.0 (project_state + the M-2 §2/§7/§11 fixes + a lesson); AGENTS/CLAUDE count rows; DEPLOYMENT route counts; worklog Task 123; `.env.example` re-verified unchanged (the app still reads zero env vars).
- **S11-13.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 11, against the codebase)

- All 117 measured content items (19 + 98) were extracted live this cycle with structured extractors (captures under the session scratch area, hand-verified against the raw DOM); the reference's product photography (hero backdrops, colour swatches, the "View in AR" feature) is NOT copied — D1; the curated grid's catalog-named cards (AirTag 4 pack, MagSafe Charger (1m), AirPods Pro 3) derive prices from THIS clone's catalog (D10/D12), all others carry measured labels + prices routed to generated info pages (D11).
- `StorePage.tsx` read in full (123 lines): the two new page families slot in as category branches (airpods/accessories); the six device pages' shelf branch and the store index branch stay untouched; the existing e2e pins navigate by URL/label, not grid position (spec read — safe); the a11y route list gains two routes; the smoke battery's category assertions match content, not position.
- The routing blast radius is ZERO router changes — both pages live on existing `#/store/{category}` routes; the only seam change is `route-title.ts` (two label derivations) + the `INFO_TITLES` joins (the sitemap derivation flows through, deduped by construction). The `route-title.test.ts` pins for airpods/accessories update with the new labels (this session's own boundary pins — no shipped pins weakened).
- New files stay in the existing layers (`src/lib/airpods-page.ts` + `src/lib/accessories-page.ts` pure, no React; two new component files; CSS in `@layer components`); vitest/tsconfig/playwright config changes: NONE (the include patterns already cover them). `category-rails.ts`'s airpods/accessories empty lists retire (their test pin replaced by the new seams' specs — the D13 close-out).
- Counts will move: unit +~20 (two new specs + the S11-1/S11-2 guards), e2e +3 pins +2 axe routes, sitemap grows by the new info labels (the seam derivation computes it; docs carry the measured post-regen count), build size grows (measured at gate time). The lockstep sweep (S11-12) covers all six docs in the same commits.
- Blast radius: `category-rails.ts` (the S11-1 key + the S11-2 card), `route-title.ts` (2 labels), `site-content.ts` (2 INFO_TITLES joins), `StorePage.tsx` (2 category branches), 2 new seam files + 2 specs, 2 new component files, `index.css` (+the two page families' CSS), `store-flow.spec.ts` (+3 pins), `a11y.spec.ts` (+2 routes). Zero catalog/context/hooks/router changes.

### Decisions on the open questions (operator-delegated)

- **D14 (the AirPods page family).** `#/store/airpods` — the nav's AirPods destination — renders the reference's marketing-page model (chapternav → sr-only h1 → heroes → compare → consider → music) with the clone's superset store block below (the session-9/10 established pattern: measured parity surface on top, the working store below). The route stays `#/store/airpods` (no router change); the document title becomes "AirPods - Apple (Singapore)" (the reference's title; h1-agreement holds). The reference's AR links and photography drop (D1).
- **D15 (the Accessories page family).** `#/store/accessories` renders the reference's filtered-grid model (h1 "Accessories" → chapternav → gallery → curated tabs → value props → index nav) + the superset block below. The chapternav's device chips route to the clone's category pages (the closest clone-honest destinations — those pages carry the measured accessory shelves; per-category accessory routes are a future surface); AirTag/Beats chips + all index-nav links route to generated info pages (the flyout pattern). The h1/title retire the "Shop Accessories" derivation (the reference's page is not a "Shop X" page).
- **The curated grid's colour swatches drop** (D1: each swatch is product photography). The cards carry badge + name + price — the measured text content, the same anatomy the store-rails recomm cards already ship.

### Execution addendum (session 11, as-run corrections and notes)

- S11-1 as executed: the guard needed the map exported (`PRODUCT_EYEBROWS` was private with unpinned keys — the M-1 root cause; it is now exported with the dead-key contract documented on it). RED was verified before the key fix (the import failure and the dead-key assertion both fired).
- S11-2 as executed: the "product cards are the only ones with buy deep links" geometry guard was re-expressed precisely rather than weakened — the old `productId ⇒ buyHref` assertion became `buyHref ⇒ productId` + "every first-shelf product card carries one", because the fix legitimately introduces a content card that carries productId WITHOUT a Buy pill (a product-linked editorial card deriving its price). The D12 guarantee (a Buy pill only ever appears on a sellable product) is preserved verbatim.
- S11-6 as executed: the curated-grid data was generated from the live-captured JSON by a converter under the session scratch area and hand-verified against the raw DOM extraction; the captured labels carry the reference's own non-breaking spaces (U+00A0 inside "iPhone\u00a018 Pro\u00a0Max" — Apple's line-break guard, kept verbatim; `slugify` collapses them like any other non-alphanumeric run). The Smart Folio card (the reference's one priceless card) is a card, not a promo; the reference repeats the Belkin BoostCharge power bank across two tabs and the HomePod mini 2 name across the gallery + grid (kept verbatim — the info-labels export carries the repeats; INFO_TITLES dedupes by slug, and the spec's uniqueness pin is set-equality with the page's info-routed destinations, the category-rails pattern).
- The accessories spec's D10 guard needed the `PRODUCT_ALIASES` addition ("MagSafe Charger (1m)" → the catalog id) — without the alias the guard itself failed (the label names a catalog product but the href rule couldn't see it), which is the guard working as designed.
- The axe tier's two catches on the new markup (both from the new `#/store/airpods` scan): the dark hero's CTAs failed color-contrast (light-theme #0066cc on #0b0b0d — hero-scoped link-dark pair added) and the consider rail failed `scrollable-region-focusable` (a text-only scroller has no keyboard path — `tabIndex={0}` added; the store rails pass only because their cards carry links). The e2e AirTag price pin first ran as "S$135.00" — the money seam's whole-price grammar drops the cents ("S$135", the reference's own grammar) — fixed before any commit.
- Counts as landed: unit 12/130 → **14/147** (+6 airpods-page, +8 accessories-page, +2 category-rails guards, +1 route-title family test; 14 files), e2e 45 → **50** (+3 pins, +2 axe routes: `#/store/airpods` + `#/store/accessories` — both scan WCAG 2 A+AA clean), sitemap 337 → **389 routes / 364 info pages** (+52: the airpods page's 7 + the accessories grid's 45 info labels), build 349.26 kB / 102.71 kB gzip → **382.22 kB / 109.12 kB gzip**, CSS 37,986 B / 579 rules → **45,806 B / 675 rules**; screenshots 20 → 24 (21/22 the AirPods marketing page + compare close-up; 23/24 the Accessories grid + curated close-up).

# Session 12 (2026-11-28 — the per-category accessories grid cycle)

Inputs: the operator's standing review prompt on a fresh clone (HEAD `9bdebe8` = the session-11 tree + the session-11 log paste). Baseline re-observed exactly as documented (lint 0 errors + 3 accepted warnings · typecheck ×2 clean · **14 files / 147 unit** · build **382.22 kB / 109.12 kB gzip** (byte-equal 382,220 B) · e2e **50/50** · smoke **45/45**, zero console errors · sitemap **389 routes** idempotent · rootless PostgreSQL **17.12** re-initialized fresh — the sandbox had recycled the data dir into the same partial state as session 11 (`pg_notify` missing); wiped and re-run per `docs/setup_pg_z.sh`, accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db`). A read-only subagent audit (web-application methodology, `skills/` excluded) ran over the session-11 surface + a full-tree hygiene sweep; the live-parity pass re-verified the clone's mobile navigation working at 390×844, re-extracted the reference's full eleven-flyout link map (hrefs included), and measured **the reference's seven per-category accessories grid pages in full** (`/sg/shop/{mac,ipad,iphone,watch,vision,airpods,home}/accessories`) — the D15-named future surface ("per-category accessory routes") and the concrete instance of the session-11 log's "the reference's `/sg/shop/goto/*` marketing destinations behind the flyout links" candidate (the flyouts' "X Accessories" links and the all-accessories chapternav's device chips all route there; the other goto destinations — the buy pages — were already modeled in session 10).

## Session-12 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 1 | **M-1: the airpods seam lacks the INFO_LABELS lockstep guard** — `airpods-page.test.ts`'s "sitemap lockstep" spec only checks the exported `AIRPODS_INFO_LABELS` array's internal consistency, never set-equality with the info hrefs the page actually renders (the accessories seam has the strong spec; the airpods seam does not). No live dead route today (all 7 labels verified covered), but the S10-1 dead-route bug class is unguarded on this seam |
| LOW | 3 | **L-1: D10 asymmetry on the AirPods Pro 3 hero** — the hero renders its measured `"S$349"` string verbatim while its own compare column derives via `productPriceLabel` (they agree today; nothing pins the hero string to the catalog, so a catalog price change would silently contradict the configurator on the same page). **L-2: `StorePage.tsx:122` says "The four device category pages' measured shelf model" — there are six** (the sibling comment at :87 says six; session-11's commit introduced the mismatch). **L-3: a no-op ternary in `accessories-page.test.ts:168`** (`c.kind === "promo" ? [c.href] : [c.href]` — dead branching from a draft) |
| INFO | 3 | The curated tabs implement ArrowLeft/Right + roving tabindex but not Home/End (APG-optional; axe clean). `console.log` in `tests/e2e/smoke.mjs` + `scripts/*.mjs` is the CLI runner surface, not app code (the hygiene contract is `src/`, which is clean). The accessories chapternav comment's "the category pages that carry their measured accessory shelves" rationale does not hold for the AirPods chip (it routes to the marketing family, which carries no shelves — honest content, imprecise comment) |
| PARITY GAP | 1 | **The seven per-category accessories grid pages** — the D15 deferral. The reference's `/sg/shop/{cat}/accessories` pages are the same family as the modeled all-accessories grid (h1 80px → per-category chapternav chips → media gallery → curated tabbed grid → value props → index nav), each with per-category content: mac (h1 "Mac Accessories", 9 chips, gallery "Just in for Mac." 2 cards, 4 tabs "Gear Up/Power Picks/Mac Must-Haves/The Perfect Match" 12+12+12+3 cards, 3 value props, index nav Shop by Product 9 / Shop by Mac Category 10 / Explore More 2) · ipad ("iPad Accessories", 7 chips, "Just in for iPad." 3 cards, 4 tabs 12+12+14+8, 4 vp, 9/7/2) · iphone ("iPhone Accessories", 7 chips, "In the spotlight." 4 cards, 5 tabs "Mix & Match/Power Picks/Travel Ready/Personal Audio/For Creators" 11+12+14+11+8, 4 vp, 9/8/3) · watch ("Apple Watch Accessories", 4 chips, 1 card, 3 tabs "Sport Mode/Classic Style/Power Picks" 13+8+9, 3 vp, 9/4/2) · vision ("Apple Vision Pro Accessories", 5 chips, 2 cards, 2 tabs "Essential Picks/Work & Play" 7+9, 3 vp, 9/5/1) · airpods ("AirPods & Accessories", 3 chips, 1 card, 2 tabs "AirPods & Essentials/Stay Charged" 11+12, 4 vp, 9/3/1) · home ("Home Accessories", 6 chips, 3 cards, 3 tabs "Home Essentials/Security/Lighting" 12+2+2, 4 vp, 10/7/2). **429 measured content items total** (226 curated cards incl. 26 promos · 16 gallery cards · 41 chips · 25 value props · 63 index-nav links · 7 h1/title pairs). The clone currently routes the flyouts' "X Accessories" links, the accessories flyout's device links and the all-page chapternav's device chips to compromise destinations (`#/store/{cat}` or `#/store/accessories`) |

## Verified evidence (this cycle)

- **Baseline:** every documented gate re-run green at HEAD on a fresh clone + fresh PG 17.12 — the docs' claims hold exactly (including the byte-equal 382,220 B build and the idempotent 389-route sitemap); `npm audit --omit=dev` 0 vulnerabilities.
- **Audit (read-only subagent, `skills/` excluded):** 0 CRITICAL + 0 HIGH + 1 MEDIUM + 3 LOW + 3 INFO; **all 8 standing traps PASS**; count lockstep exact everywhere (14/147 unit · 50 e2e = 35 pins + 15 axe · 45 smoke · 389 routes · 382.22 kB — all verified against the artifacts); the session-11 surface re-audited clean (all 7+45 info labels covered; the D10 guard holds — no catalog-named card carries a measured price; ARIA tabs pattern correct; slug round-trips safe, longest slug 107 < 130).
- **Live parity (agent-browser, both sites):** clone mobile navigation CONFIRMED WORKING at 390×844 (bar byte-equal: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, nav 48px; menu opens top=48/h=796 rgba(22,22,23,.98); 11 rows / 11 expand buttons; Mac expansion 26 links, sub-links 39px; "Compare Mac" navigates + closes + title updates; zero console errors) — **no Tailwind v4 display-toggling defect**. The reference's full flyout link map re-extracted with hrefs: nav main links → the marketing pages (`/sg/mac/` …), flyout "Shop X" → `goto/buy_*` (modeled, session 10), flyout "X Accessories" + the all-page chapternav chips → `goto/{x}/accessories` = **`/sg/shop/{cat}/accessories`** (this cycle's surface), the store flyout's AirPods chip → the airpods accessories page. All seven per-category pages captured with a structured extractor (chips with aria-labels, gallery cards with themes/CTAs, every curated tab clicked and extracted with badges/labels/prices, value props, index nav groups) — captures under `.scratch/s12/capture-*.json`, hand-verified against independent live re-extractions (tab labels, card counts, badge/label/price spot checks, the promo structure). Nine captured items name clone catalog products (AirPods Pro 3 ×5 cards, MagSafe Charger (1m) ×2, Apple TV 4K card + gallery card) — the D10 rule applies (the reference quotes S$399 for the Apple TV 4K card while the clone's catalog says From S$229); the longest measured label is 115 chars (slugifies well under the 130 cap); 36 labels repeat across tabs/pages (the reference's own repeats — kept verbatim, deduped by slug in the sitemap derivation).
- **Test/SEO surface:** `vitest.config.ts` + `playwright.config.ts` present and passing; sitemap 389 routes regenerated idempotent; robots.txt/OG/JSON-LD/`.env.example` re-verified (zero app env reads — the app contract holds).

## Remediation ToDo list (session 12 — S12-*)

### Phase 1 — TDD fixes (the audit's findings)

- **S12-1 (M-1, RED first).** `airpods-page.ts`: `AIRPODS_INFO_LABELS` becomes structurally derived from the content models (the `AIRPODS_CHAPTERNAV`/`HEROES`/`COMPARE`/`MUSIC` info hrefs — labels primary, hrefs derived, the accessories pattern), making drift impossible; `airpods-page.test.ts` gains the set-equality pin (the exported set == every `#/info/` href the page renders) plus the existing internal-consistency checks. RED against the hand-listed array (a deliberately dropped label) → GREEN with the structural derivation.
- **S12-2 (L-1, RED first).** `airpods-page.test.ts` gains the hero-price pin: for every hero with `productId`, the rendered price must equal `productPriceLabel(getProduct(productId))`. RED (the hero quotes the measured string with no derivation). Fix: `AirPodsSections.tsx`'s Hero derives via `productPriceLabel` when `productId` is set (mirroring the compare column). GREEN.
- **S12-3 (L-2 + L-3 + INFO-3).** `StorePage.tsx:122` "four" → "six"; `accessories-page.test.ts:168` collapses to `.map((c) => c.href)`; the accessories chapternav comment's rationale gains the AirPods-chip precision (it routes to the marketing family — D14 — which carries no shelves).

### Phase 2 — the route + the titles (TDD)

- **S12-4 (RED first).** `router.ts`: the store route gains the accessories view — `{ name: "store"; category?: CategoryId; view?: "accessories" }`; `parseHash` accepts `#/store/{cat}/accessories` for the seven device categories and 404s everything else (`#/store/accessories/accessories` — the accessories category has no accessories page; `#/store/mac/ipad`; `#/store/mac/accessories/x`); `routeHref.storeAccessories(category)`. `router.test.ts` gains the boundary pins (7 valid parses, the 404 shapes, the `?buy`-style query tolerance on the new route). The mobile-navigation and site-content specs' `ROUTE_RE` extends to the new shape.
- **S12-5 (RED first).** `route-title.ts`: the accessories view carries the reference's measured per-page titles — mac "Shop Mac Accessories", ipad "Shop iPad accessories" (the reference's own lowercase 'a'), iphone "Shop iPhone Accessories", watch "Apple Watch Accessories", vision "Apple Vision Pro Accessories", airpods "Shop AirPods & Accessories", home "Home Accessories" (each + " - Apple (Singapore)", the clone's established suffix for the reference's "(SG)"). `route-title.test.ts` pins all seven.

### Phase 3 — the per-category seam (the parity feature, TDD)

- **S12-6 (the seam, RED first).** New pure content seam `src/lib/accessories-category-pages.ts`: `ACCESSORIES_CATEGORY_PAGES: Record<DeviceCategoryId, AccessoriesCategoryPage>` where a page = { h1, title, chapternav chips (label + " - {h1}" ariaLabel), gallery (headline + themed cards), curated (headline + tabs × the measured cards), value props, index nav } — generated from `.scratch/s12/capture-*.json` by a converter (the session-10/11 approach; no hand transcription), reusing the session-11 types where they fit (`AccessoriesGalleryCard`, `AccessoriesCuratedItem`, `AccessoriesValueProp`, `AccessoriesIndexGroup`). Routing rules: the 9 catalog-matched cards (AirPods Pro 3 ×5, MagSafe Charger (1m) ×2, Apple TV 4K ×2 incl. its gallery CTA) become `productId` items deriving prices at render (D10 — the reference's S$399/S$59 strings are NOT quoted where they contradict the catalog); every other curated card/promo routes via `railCardHref` (D11); the chapternav chips, the gallery's non-catalog CTAs, the value props and the index-nav links route to info pages via `info(label)` — EXCEPT the index-nav "Shop by Product" group's seven device links (→ `storeAccessories(cat)`) and its "All Accessories" link (→ `#/store/accessories`); `ACCESSORIES_CATEGORY_INFO_LABELS` derives structurally from the models and joins `INFO_TITLES`. The spec pins: per-page h1/title/chips/gallery/tab-labels/card-counts (12+12+12+3 · 12+12+14+8 · 11+12+14+11+8 · 13+8+9 · 7+9 · 11+12 · 12+2+2), badge totals (New 47 / Only at Apple 25 / Free engraving 14 / Online only 6), the D10 guard (no catalog-named card carries a measured price), the INFO_LABELS set-equality, and every generated href round-trips `parseHash`.

### Phase 4 — components + wiring

- **S12-7 (the components).** `AccessoriesSections.tsx` parameterizes its five section components by an optional model prop (the all-page constants as defaults — zero behavior change for the pinned `#/store/accessories` page): `AccessoriesChapterNav({ chips })`, `AccessoriesGallery({ gallery })`, `AccessoriesCurated({ curated })`, `AccessoriesValueProps({ valueProps })`, `AccessoriesIndexNav({ indexNav })`; plus `AccessoriesCategoryPageSections({ page })` composing the per-category model. The curated tabs keep the WAI-ARIA pattern and the `accessories-*` class names (the e2e selectors are route-scoped, no conflicts).
- **S12-8 (the wiring).** `StorePage.tsx`: the accessories view renders `PageTitle` with the measured h1 + `AccessoriesCategoryPageSections` + the superset block below (the store chip row + sort + the accessories-category product grid — the clone's real accessory products, the same superset play as `#/store/accessories`); `App.tsx` passes the view. `site-content.ts`: the six device flyouts' "X Accessories" links, the airpods flyout's "AirPods Accessories", the Home flyout's "Shop Home Accessories" and the accessories flyout's seven device links route to `storeAccessories(cat)`. `accessories-page.ts`: the all-page chapternav's seven device chips route to `storeAccessories(cat)` (AirTag/Beats stay info). `sitemap.ts`: `siteRoutes()` gains the seven `/store/{cat}/accessories` paths (priority 0.7, weekly). The specs update in lockstep: `site-content.test.ts` (the href pins for the re-routed links + ROUTE_RE), `accessories-page.test.ts` (the chapternav pins), `sitemap.test.ts` (the new routes + count).

### Phase 5 — verification

- **S12-9 (e2e, RED first).** `store-flow.spec.ts` gains two pins: (a) the Mac accessories page renders its measured model (h1 "Mac Accessories", 9 chips, 4 tabs, the "Gear Up" panel's 11 curated cards + 1 promo, the value props, the index nav) and its "Shop by Product" Mac chip navigates to itself + the iPhone chip to `#/store/iphone/accessories`; (b) the Home accessories page's Apple TV 4K curated card derives "From S$229" from the catalog (the D10 pin) and routes to the product page. `a11y.spec.ts` scans `#/store/mac/accessories` (the family's classes already pass on the all-page; the per-category render must stay WCAG 2 A+AA clean). `mobile-navigation.spec.ts`'s no-overflow route list gains `#/store/mac/accessories` + `#/store/iphone/accessories`.
- **S12-10.** Full gate on the remediated tree (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency check; live dev-server + built-artifact verification (all seven pages render their measured sections; the chips and index-nav links navigate; the catalog-matched cards derive; the tabs switch by click and ArrowLeft); mobile verification at 390×844 (no horizontal overflow; the chapternavs scroll).

### Phase 6 — evidence, docs, delivery

- **S12-11.** Screenshots: re-capture the family via `scripts/capture-screenshots.sh` + `25-desktop-mac-accessories.png` and `26-desktop-iphone-accessories.png` (the new surface's shots).
- **S12-12.** Docs lockstep sweep: `docs/reference-investigation.md` (D16 + the measurement row); README "What is in it" (the per-category grids) + counts; PAD → v2.1 (revision block, §3.2 inventory, §4 seam row, §7.1 distribution, §8.1 figures, §11 line counts); SKILL → v2.1.0 (project_state + a lesson); AGENTS/CLAUDE count rows; DEPLOYMENT route counts; worklog Task 124; `docs/session_12.md`; `.env.example` re-verified unchanged (the app still reads zero env vars).
- **S12-13.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 12, against the codebase)

- All 429 measured items were extracted live this cycle with a structured extractor (captures under `.scratch/s12/`), hand-verified against independent live re-extractions (the iphone page's first tab re-extracted card-by-card and matched; the promo structures dumped raw and modeled on the evidence — eyebrow = first visible span when ≥2, headline = last, "Learn more" CTA, the video-fallback `<p>` drops per D1, footnote markers drop per D11); the reference's product photography (gallery backdrops, colour swatches, the one video promo) is NOT copied — D1; the nine catalog-matched items derive prices from THIS clone's catalog (D10/D12), everything else carries measured text routed by the established rules (D11).
- The routing blast radius is ONE new route shape — `parseHash` gains a second-segment branch for the store head (`accessories` after a device category id); `rest.length > 0 → NOT_FOUND` becomes a scoped check. No existing route changes shape; `routeHref.storeAccessories` is additive. The seven new sitemap paths derive from `CATEGORIES` minus `accessories` — the enumeration stays derived, never hand-listed.
- `AccessoriesSections.tsx` read in full (219 lines): the five sections read module constants directly; parameterizing by an optional prop with the constants as defaults keeps the pinned all-page rendering byte-identical (the props are the same data the constants provide). The `accessories-*` CSS classes are shared by the per-category render — ZERO new CSS expected (the h1 uses the established `PageTitle` token, as on the all page).
- `StorePage.tsx` read in full (149 lines): the accessories view slots in as a branch beside the airpods/accessories family branches; the superset block (chips + sort + grid) is the existing markup keyed to the accessories-category products. `App.tsx`'s store case passes the new view prop. The e2e pins navigate by URL/label (spec read — safe); the smoke battery has no accessories-chapternav pins (read — safe).
- The flyout re-routes change nine labels' hrefs across `site-content.ts` (six "X Accessories" + "AirPods Accessories" + "Shop Home Accessories" + the accessories flyout's seven device links) and seven chapternav chips in `accessories-page.ts` — all currently route to `#/store/{cat}` or `#/store/accessories`; the mobile accordion renders the same model so it flows through automatically. The `site-content.test.ts` ROUTE_RE and the affected href pins update in lockstep (this session's own boundary; no shipped pins weakened — the href-shape grammar extends, never narrows).
- New files stay in the existing layers (`src/lib/accessories-category-pages.ts` pure, no React; the components extend `AccessoriesSections.tsx`); vitest/tsconfig/playwright config changes: NONE (the include patterns already cover them). The seam joins `INFO_TITLES` (the sitemap derivation flows through, deduped by construction — the 36 repeated labels collapse by slug).
- Counts will move: unit +~25 (the new spec + the S12-1/S12-2 guards + the router/route-title pins), e2e +2 pins +1 axe route, sitemap grows by 7 store routes + the new info labels (the seam derivation computes it; docs carry the measured post-regen count — estimate +~200 given ~150 unique new info labels), build size grows (measured at gate time). The lockstep sweep (S12-12) covers all seven docs in the same commits.
- Blast radius: `router.ts` (+view), `router.test.ts` (+pins), `route-title.ts` (+7 titles), `route-title.test.ts` (+pins), `site-content.ts` (9 link re-routes + the INFO_TITLES join), `site-content.test.ts` (ROUTE_RE + href pins), `sitemap.ts` (+7 routes), `sitemap.test.ts` (+pin), `accessories-page.ts` (7 chip re-routes + shared-type exports), `accessories-page.test.ts` (chip pins + S12-3), `airpods-page.ts` (S12-1 structural derivation), `airpods-page.test.ts` (S12-1/S12-2 pins), `AirPodsSections.tsx` (S12-2 hero derivation), `AccessoriesSections.tsx` (parameterization + the per-category composition), `StorePage.tsx` (the view branch + S12-3), `App.tsx` (the view prop), new `accessories-category-pages.ts` + spec, `store-flow.spec.ts` (+2), `a11y.spec.ts` (+1), `mobile-navigation.spec.ts` (+2 routes). Zero catalog/context/hooks changes.

### Decisions on the open questions (operator-delegated)

- **D16 (the per-category accessories family).** The seven pages land as `#/store/{cat}/accessories` (mirroring the reference's `/sg/shop/{cat}/accessories` shape) rendering the measured grid family (h1 → chapternav → gallery → curated tabs → value props → index nav) with the clone's superset block below (the store chip row + sort + the accessories-category product grid — the same superset play as the all-accessories page; the clone's accessory catalog is the honest product set for an accessories page). The flyouts' "X Accessories" links, the accessories flyout's device links and the all-page chapternav's device chips re-route to the new pages (closing the D15 compromise); the reference's per-category filter chips (Cases & Protection etc.), the AirTag/Beats index links and the overlay destinations (Apple Music overlays, pencil comparisons) route to generated info pages (the established D11 pattern — the clone has no per-category filter routes); the "Apple Watch Straps" flyout link stays info-routed (the bands page is a distinct future surface). The per-page document titles carry the reference's exact strings (including iPad's lowercase "accessories"); the clone's established "Apple (Singapore)" suffix maps the reference's "(SG)".
- **The video promo** (the iphone page's AirPods Max 2 card) is modeled as a text promo (eyebrow + caption headline + Learn more) — the reference's video feature drops per D1, the same posture as the session-11 Beats 360 gallery card. The footnote promos (Apple Music / Apple Fitness+ / "More sound. More possibilities.") carry their measured headlines with the markers trimmed (D11).

### Execution addendum (session 12, as-run corrections and notes)

- S12-1 as executed: the set-equality guard was proven the honest way — a label was deliberately dropped from `AIRPODS_INFO_LABELS` and the pin failed (RED), then restored (GREEN); the list itself gained the per-section source-of-truth comments (the accessories pattern) rather than a structural rewrite (the airpods models build hrefs inline from labels, so the labels are not recoverable from the models without a larger refactor the set-equality pin renders unnecessary).
- S12-6 as executed: the converter needed three real corrections after its first run, each caught by a check rather than by eye: (a) the gallery CTAs and index-nav chip matches leaked RAW reference hrefs (`/sg/shop/...`) into the seam — the chipByHref map returned the raw capture chip instead of the converted one; (b) the index-nav chip branch emitted `info(chip.label)` (the short name) instead of `info(chip.ariaLabel)`, producing same-slug collisions across the reference's own spacing variants ("Cases &Protection" vs "Cases & Protection"); (c) the converter's inline slugify NFKD-normalized, producing `dualsensetm` where slug.ts produces `dualsense` for the ™-carrying label — the spec's set-equality pin failed until the converter mirrored slug.ts exactly. The vision page's two priceless cards ("ZEISS Optical Inserts", "Apple Vision Pro Light Seal") are the reference's own priceless cards — the D11 branch allows them (the all-page Smart Folio pattern); the value-prop `linkName` is the visible "Learn more" (the accessible "Learn more - {headline}" suffix trims); footnote tails ("Footnote ◊/∆/1/2") trim from bodies per D11.
- S12-8 as executed: the live verification caught one real defect no gate saw — on `#/store/airpods/accessories` the airpods MARKETING branch rendered alongside the grid (the sr-only "AirPods" h1, the heroes) because the branch keyed on category alone; the fix gates it on `view !== "accessories"`. Lesson: a same-route view flag must gate every family branch keyed on the category.
- The per-category pages' superset block shows the ACCESSORIES-category product grid (the clone's 2 real accessory products) — the same superset play as `#/store/accessories`, documented in D16.
- Counts as landed: unit 14/147 → **15/163** (+11 accessories-category-pages, +2 router view pins +1 boundary 404s fold-in, +1 route-title D16 test, +1 sitemap D16 test; the S12-1/S12-2 guards landed inside existing airpods tests), e2e 50 → **53** (+2 pins, +1 axe route `#/store/mac/accessories` — the family's classes scan WCAG 2 A+AA clean on the per-category render), sitemap 389 → **559 routes / 527 info pages** (+7 store routes +163 net new info labels — the 223-label export dedupes 60 against existing INFO_TITLES entries by slug), build 382.22 kB / 109.12 kB gzip → **447.68 kB / 120.48 kB gzip** (CSS 45,806 B/675 rules → 45,842 B/676 — the per-category render reuses the family's classes), screenshots 24 → 26 (+25 the Mac grid, +26 the iPhone curated close-up).

---

# Remediation Plan — session 13: the nav-main marketing pages cycle (2026-11-28)

**Mode C audit → remediation.** The prior cycle (session 12, HEAD `5ea2703`) closed the
per-category accessories family. This cycle re-ran the standing ritual on a fresh clone
(baseline green exactly as documented: lint 0 · typechecks ×2 · 15/163 unit · build
447.68 kB / 120.48 kB gzip byte-equal · 53/53 e2e · 45/45 smoke · 559-route sitemap
idempotent · npm audit 0 · rootless PG 17.12 re-initialized clean on first run), then a
read-only audit + a live-parity pass. `skills/` stays out of scope.

## Session-13 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 1 | **M-1: count lockstep broken** — 11 stale current-claim counts across 4 of the 6 named docs (AGENTS:17 build "~382 kB"; AGENTS:77 + CLAUDE:134 a11y "ten routes" vs the live fourteen routes + 2 mobile states; README:47 build size; SKILL:219 build size + SKILL:515 "a11y 15: thirteen routes" vs its own line 52; DEPLOYMENT:9/135-137 the whole verification-gate block still session-5-era, DEPLOYMENT:16-18 route enumeration missing the 7 accessories views and listing 3 phantom routes) |
| LOW | 4 | **L-1:** PAD:30 + SKILL:580 claim "63 index-nav links" — the seam carries 121 links (58 distinct hrefs). **L-2:** `site-content.test.ts` never round-trips hrefs through `parseHash` (the one seam without the T8 guard; `INFO_TITLES` has no slug-length guard either — a future >130-char label would 404 AND pollute the sitemap). **L-3:** `routeHref.storeAccessories()` accepts the illegal `accessories` category (`#/store/accessories/accessories` 404s by design; the type permits building it). **L-4:** the new seam re-defines `AccessoriesChapterChip` (identical interface in accessories-page.ts) and its spec mirrors `findProduct` instead of importing a shared matcher |
| INFO | 6 | D12 boundary cases on airpods/accessories marketing CTAs (documented deviation); StoreRails asymmetry on the accessories views (intentional superset); info-page titles carry the reference's spacing quirks (pinned); the per-category PageTitle sub reuses the device blurb (un-measured); tabs lack Home/End keys (APG-optional, axe clean); `\u` escape style in two seams |
| PARITY GAP | 1 | **The six nav-main marketing pages** — the session-12 log's named next surface. The reference's nav main links (Mac/iPad/iPhone/Watch/Vision/Home) route to marketing pages (`/sg/mac/`, `/sg/ipad/`, `/sg/iphone/`, `/sg/watch/`, `/sg/apple-vision-pro/`, `/sg/home/`); the clone routes them to the store category pages. Measured this cycle: each page = chapternav chips + visible 80px h1 + "Explore the line-up." (product tiles; mac carries a 4-tab filter gallery) + "Why Apple is the best place to shop X." value props + 2-3 content sections (banner cards / accordion continuity features / essentials) + a closing links directory. The vision page is hero-led (statement sections, no line-up). **358 measured content items** captured with a structured extractor (both page generations: React MarcomSection + legacy chapternav), hand-verified against live re-extraction |

## Verified evidence (this cycle)

- **Baseline:** every documented gate re-ran green at HEAD on a fresh clone + fresh PG 17.12 (the data dir was clean this cycle — no re-init needed); Playwright Chromium re-synced to the lockfile (headless-shell 1255); `npm audit` 0 vulnerabilities.
- **Audit (read-only subagent, web-application methodology, `skills/` excluded):** 0 CRITICAL + 0 HIGH + 1 MEDIUM + 4 LOW + 6 INFO; 7/8 standing traps PASS (T7 count lockstep FAIL — the M-1); the session-12 surface re-audited clean (D10 mechanically enforced and holding; S12-1/S12-2 fixes correctly landed; sitemap idempotent at exactly 559; `.env.example` accurate — zero app env reads).
- **Live parity (agent-browser, both sites):** clone mobile navigation CONFIRMED WORKING at 390×844 (bar byte-equal to the reference: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, 48px bar; menu opens top=48 h=796 rgba(22,22,23,.98); 11 rows / 11 expand buttons; Mac expansion 26 links, sub-links 39px; "Compare Mac" navigates + closes + title updates; zero console errors) — **no Tailwind v4 display-toggling defect** (the audit's T4 pass agrees: zero `classList`/`style.display` in `src/`; the homenest trap-log rule holds). The reference's nav-main link map extracted with hrefs: Store → goto/store, **Mac → `/sg/mac/` · iPad → `/sg/ipad/` · iPhone → `/sg/iphone/` · Watch → `/sg/watch/` · Vision → `/sg/apple-vision-pro/` · Home → `/sg/home/`** (AirPods → `/sg/airpods/` — already modeled, session 11; Entertainment → `/sg/services/` — the clone keeps its own entertainment family; Accessories → modeled, session 11; Support → external, the clone's own superset page). All six marketing pages measured in full (358 items; the h1s are VISIBLE 80px titles below the chapternav — the PageTitle token family, unlike the airpods page's sr-only h1); captures under `.scratch/s13/capture-*.json`, hand-verified (mac line-up 9 tiles incl. the two MacBook Pro variants distinguished by ″ U+2033 vs ” U+201D; the home line-up's 4 products; the iPhone Duo hero's 2 product tiles; watch chapternav 11 chips).
- **D10 cross-check:** line-up cards naming clone catalog products — mac "MacBook Pro 14″…" (M6) + "MacBook Pro 14”…" (PROLED) via aliases; ipad "iPad"; iphone "iPhone Duo" + "iPhone 18 Pro"; watch "Apple Watch Series 12"; home "Apple HomeView" + "Apple TV 4K" (the reference quotes S$399 for both; this catalog says S$449 / From S$229 — real D10 cases). All other tiles/cards keep measured text (D11 routing).

## Remediation ToDo list (session 13 — S13-*)

### Phase 1 — the audit fixes (TDD where assertable)

- **S13-1 (M-1, doc sweep).** The count lockstep sweep: AGENTS:17 + README:47 + SKILL:219 → the live build size (447.68 kB / 120.48 kB gzip); AGENTS:77 + CLAUDE:134 → "fourteen routes + mobile resting/menu-open" (16 axe scans); SKILL:515 → the a11y row corrected (a11y 16: fourteen routes); DEPLOYMENT:9/135-137 → the live gate figures (15/163 · 53 = 37+16 · 447.68 kB / 120.48 gzip · CSS 45,842 B / 676 rules); DEPLOYMENT:16-18 → the route enumeration gains the 7 `/store/{cat}/accessories` views and drops the 3 phantom routes; PAD:30 + SKILL:580 → "121 index-nav links (58 distinct destinations)".
- **S13-2 (L-2, RED first).** `site-content.test.ts` gains the global INFO_TITLES round-trip guard: every `INFO_TITLES` slug (and every `NAV_LINKS`/flyout href) round-trips `parseHash` to a non-not-found route. RED proven by injecting a >130-char label into the derivation (or a temporary bad slug) → GREEN with the guard.
- **S13-3 (L-3).** `router.ts`: `storeAccessories(category: DeviceCategoryId)` where `export type DeviceCategoryId = Exclude<CategoryId, "accessories">` (exported from catalog.ts, reused by the new seam); all call sites typecheck unchanged.
- **S13-4 (L-4).** `accessories-category-pages.ts` imports `AccessoriesChapterChip` from `accessories-page.ts` (the duplicate interface drops); `store-rails.ts` exports `findProductId(label)` and `accessories-category-pages.test.ts` imports it (the mirrored matcher drops).

### Phase 2 — the marketing routes (TDD)

- **S13-5 (RED first).** `router.ts`: six new top-level single-segment routes — `#/mac`, `#/ipad`, `#/iphone`, `#/watch`, `#/vision`, `#/home` → `{ name: "marketing"; category: DeviceCategoryId }` (mirroring the reference's `/sg/{x}/` shape); `routeHref.marketing(category)`; boundary pins: the six valid parses, `#/mac/x` 404s, `#/store`-family unchanged, the `?buy`-style query tolerance, and the collision checks (`#/store/mac` still the store; `#/product/*` unchanged). `MARKETING_ROUTE_CATEGORIES` constant drives both parse and href (never hand-listed twice).
- **S13-6 (RED first).** `route-title.ts`: the six measured titles — "Mac", "iPad", "iPhone", "Apple Watch", "Apple Vision Pro", "Home" (each + " - Apple (Singapore)", the established suffix for the reference's "(SG)"). `route-title.test.ts` pins all six + h1 agreement.

### Phase 3 — the marketing seam (the parity feature, TDD)

- **S13-7 (the seam, RED first).** New pure content seam `src/lib/marketing-pages.ts`: `MARKETING_PAGES: Record<MarketingCategoryId, MarketingPage>` where a page = { title, h1, chapternav (chips: label + optional "New" badge), sections[] } and a section is one of: `lineup` (headline + tabs × product tiles {name, badge, tagline, measured price?, productId?, learnHref, buyHref}), `valueprops` (headline + rows + headCtas), `cards` (headline + tiles {eyebrow?, headline, copy, price?, ctas}), `accordion` (headline + items), `directory` (heading + links), `statement` (heading + paragraphs + ctas — the vision hero family). Generated from `.scratch/s13/capture-*.json` by a converter (the session-10/11/12 approach; no hand transcription). Routing rules: line-up tiles whose (alias-matched) name resolves to a catalog product carry `productId` and DROP their measured price (rendered via `productPriceLabel` — D10) with Buy → `productBuy(id)` (D12); every other CTA routes via the established rules — chapternav "Accessories" → `storeAccessories(cat)`, "Shop X" → `routeHref.store(cat)`, family labels via `familyLink`, everything else `info(label)` (D11); the first chapternav-duplicating section and non-text CTA artifacts (image links) drop; `MARKETING_INFO_LABELS` derives structurally and joins `INFO_TITLES`. The spec pins: per-page title/h1/chip counts/section-kind sequence, the line-up tile counts (mac 4 tabs 9+4+3+2, ipad 4, iphone 6, watch 3, home 4), the D10 guard (no productId tile carries a measured price), the D12 guard (every buyHref is a `#/product/{id}?buy` of a real catalog product), the INFO_LABELS set-equality, and every generated href round-trips `parseHash`.

### Phase 4 — components + wiring

- **S13-8 (the components).** New `src/components/MarketingSections.tsx`: `MarketingChapterNav` (the chip strip — the established chapternav pattern), `LineupGallery` (tabs via the WAI-ARIA tabs pattern when >1 tab, else the plain grid; product tiles with derived-or-measured price), `ValueProps` (the icon-row family), `MarketingCards`, `MarketingAccordion` (the footer-accordion conventions), `MarketingDirectory` (the index-nav pattern), `StatementSection` (the vision hero family: 56-80px headline + copy + CTAs). New CSS lives in `@layer components` in `src/index.css` (the `marketing-*` class family); zero JS-toggled display utilities (the v4 trap contract).
- **S13-9 (the wiring).** New `src/pages/MarketingPage.tsx` (PageTitle h1 + sections + the superset block: a "Shop {X}" CTA band routing to the store category page — the store family stays one click away); `App.tsx` gains the `marketing` route case (per-view key); `site-content.ts`: `NAV_LINKS`' six device categories re-route to `routeHref.marketing(cat)` (the reference's behavior; the store pages stay reachable via the flyouts' "Shop X" links, the marketing chapternav chips and the store chip row); `sitemap.ts` gains the six `/mac`-style paths (priority 0.9, weekly). The specs update in lockstep: `site-content.test.ts` (the nav href pins + ROUTE_RE), `sitemap.test.ts` (+6 routes).

### Phase 5 — verification

- **S13-10 (e2e, RED first).** `store-flow.spec.ts` (or a new `marketing.spec.ts`) gains three pins: (a) the Mac marketing page renders its measured model (chapternav 11 chips, the line-up 4 tabs / 9 "All products" tiles, the value props, the closing directory) and its "Shop Mac" chapternav chip navigates to `#/store/mac`; (b) the Home page's Apple TV 4K line-up tile derives "From S$229" from the catalog (the D10 pin) and its Buy deep-links the configurator; (c) the Vision page renders its hero statement + a statement section. `a11y.spec.ts` scans `#/mac` + `#/vision` (the new classes must stay WCAG 2 A+AA clean). `mobile-navigation.spec.ts`'s no-overflow route list gains `#/mac` + `#/iphone`.
- **S13-11.** Full gate on the remediated tree (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency; live dev-server + built-artifact verification (all six pages render their measured sections; the chapternav chips navigate; the line-up tabs switch; the catalog-matched tiles derive; mobile 390×844 no horizontal overflow).

### Phase 6 — evidence, docs, delivery

- **S13-12.** Screenshots: the six marketing pages (desktop 1440×900) + one mobile shot → `docs/screenshots/27-32` via the capture script.
- **S13-13.** Docs lockstep sweep: `docs/reference-investigation.md` (D17 + the measurement row); README "What is in it" (the marketing family) + counts; PAD → v2.2 (revision block, §3.2 inventory, §4 seam row, §7.1 distribution, §8.1 figures, §11 line counts); SKILL → v2.2.0 (project_state + lesson 20); AGENTS/CLAUDE count rows; DEPLOYMENT route counts; worklog Task 125; `docs/session_13.md`; `.env.example` re-verified unchanged.
- **S13-14.** Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 13, against the codebase)

- All 358 measured items were extracted live this cycle (captures under `.scratch/s13/`), hand-verified against the live DOM (mac's 9-tile line-up re-checked tile-by-tile; the home line-up's 4 products; the iPhone Duo hero's 2 tiles; the watch chapternav). The reference's two MacBook Pro line-up cards are distinguished by their prime characters (″ U+2033 on the M6 card vs ” U+201D on the PROLED card) — the alias keys carry the captured strings byte-exactly (word joiners U+2060 included, the D11 verbatim rule).
- The routing blast radius is ONE new route shape — six single-segment heads on the switch (`mac|ipad|iphone|watch|vision|home`), all existing heads untouched (verified against the switch in `router.ts:79-103` — no collisions: the current heads are store/product/bag/checkout/confirmation/search/entertainment/support/info). `routeHref.marketing` is additive. The six sitemap paths derive from the same constant.
- The nav re-route changes exactly six hrefs in `NAV_LINKS` (site-content.ts:20-31 — the map derives from CATEGORIES, so the change is one `href:` expression); the mobile accordion renders the same model so it flows through automatically; `site-content.test.ts`'s nav href pins update in lockstep.
- The store family is untouched: `#/store/{cat}` keeps the shelf models (session-10), the accessories views keep their grids (session-12) — the marketing pages are a NEW family beside them, and every "Shop X" surface (flyouts, chapternav chips, store chip row, marketing CTA band) still routes there.
- New files stay in the existing layers (`src/lib/marketing-pages.ts` pure; `src/components/MarketingSections.tsx`; `src/pages/MarketingPage.tsx`); vitest/tsconfig/playwright config changes: NONE (the include patterns already cover them). The seam joins `INFO_TITLES` (the sitemap derivation flows through, deduped by construction).
- Counts will move: unit +~12-16 (the marketing-pages spec + the router/route-title/site-content/sitemap pins), e2e +3 pins +2 axe routes, sitemap +6 store routes + the new info labels (measured at gate time), build size grows (measured at gate time). The lockstep sweep (S13-13) covers all seven docs in the same commits.
- Blast radius: `router.ts` (+6 routes + DeviceCategoryId export), `router.test.ts` (+pins), `route-title.ts` (+6 titles), `route-title.test.ts` (+pins), `site-content.ts` (NAV_LINKS re-route + the INFO_TITLES join + storeAccessories type), `site-content.test.ts` (href pins + the S13-2 guard), `catalog.ts` (DeviceCategoryId export), `sitemap.ts` (+6 routes), `sitemap.test.ts` (+pin), `store-rails.ts` (findProductId export), `accessories-page.ts` (AccessoriesChapterChip re-export), `accessories-category-pages.ts` (S13-4 dedup), `accessories-category-pages.test.ts` (S13-4 import), new `marketing-pages.ts` + spec, new `MarketingSections.tsx` + `MarketingPage.tsx`, `App.tsx` (route case), `index.css` (the marketing-* class family), `store-flow.spec.ts`/new spec (+3), `a11y.spec.ts` (+2), `mobile-navigation.spec.ts` (+2 routes). Zero context/hooks changes.

### Decisions on the open questions (operator-delegated)

- **D17 (the nav-main marketing family).** The six pages land as top-level hash routes `#/{mac,ipad,iphone,watch,vision,home}` (mirroring the reference's `/sg/{x}/` shape) rendering the measured marketing family (chapternav → visible 80px h1 → line-up → value props → content sections → closing directory), each closing with a superset "Shop {X}" CTA band routing to the store category page. The nav main links re-route to them (the reference's behavior). The line-up tiles naming clone catalog products derive prices from THIS clone's catalog (D10) and Buy deep-links the working configurator (D12); non-catalog tiles keep their measured text with CTAs info-routed (D11, the airpods-heroes precedent — a non-catalog "Buy" is acceptable ONLY outside the store-card family, where it is a documented deviation). The vision page's image-led sections model as statement sections (heading + copy + CTAs) — the reference's imagery is not reproduced (D1). The Entertainment nav link keeps the clone's own entertainment page (a different, smaller family — named as the remaining known gap); Support stays the clone's superset page.
- **The chapternav chips** reuse the established chip anatomy: product-family labels route via `familyLink` (catalog matches → product pages), "Accessories" → the per-category accessories grid (session-12), "Shop X" → the store page, OS/service labels → info pages.
- **The iPhone Duo hero section** (the reference's two-tile product hero below the chapternav) renders as a `cards` section with the two product tiles (both catalog-matched — iPhone Duo + iPhone 18 Pro — deriving prices per D10).


# Remediation Plan — session 14: the seam text-fidelity cycle (2026-11-29)

Inputs: the operator's standing review prompt on a fresh clone (HEAD `0291133` = the session-13 tree + the session-13 log paste; the sandbox had recycled — the PG data dir re-initialized per the documented recovery, Playwright's Chromium re-synced to 1.65.1/1255, node_modules reinstalled clean after a partial-install kill). Baseline re-observed exactly as documented: lint 0 errors + 3 accepted warnings · typecheck ×2 clean · unit **16 files / 181** · build **505.05 kB / 132.22 kB gzip byte-equal** · e2e **60/60** · smoke **45/45** zero console errors · sitemap **596 routes** idempotent · npm audit 0 · rootless PostgreSQL 17 ready (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`). The live-parity pass re-verified the mobile navigation at 390×844 (bar byte-equal — logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, 48px bar; menu top=48 h=796 rgba(22,22,23,.98), 11 rows / 11 expand buttons; navigate → `#/mac` + title update + unmount; zero console errors — no Tailwind v4 display-toggling defect, the mount/unmount pattern holds) and re-measured the six nav-main marketing pages on the live reference for this cycle's fidelity work.

## Session-14 findings (counts by severity)

| Severity | Count | Key items |
|---|---|---|
| CRITICAL | 0 | — |
| HIGH | 1 | **F1 — converter truncation artifacts baked into the seam**: 3 CTA labels cut at exactly 34 chars ("Learn more about Apple Intelligenc", "Stream Wolfs on Apple TV with a su", "Learn more about developing for vi") + 17 copy strings cut at exactly 240/260 chars mid-word (the continuity accordion items run 267–512 chars on the reference; verified live). The corrupted CTA labels also seed junk info-page titles via MARKETING_INFO_LABELS (→ INFO_TITLES → sitemap), and `marketing.spec.ts:33` pins the corrupted heading "bestplace" |
| MEDIUM | 4 | **F2** — `MarketingSections.tsx` renders constant ids (`marketing-cards-heading` ×3 on #/mac, `marketing-statement-heading` ×8 on #/vision…), mislabelling 11 sections' `aria-labelledby` (invisible to axe — `duplicate-id` is not in the wcag2a/aa tag set). **F3** — 11 br-join artifacts in measured text ("bestplace", "towatch", "sportsand", "soundin", "loveto hear and see.In"…): the reference's own `textContent` joins `<br>`-split words ("…the best<br>place…" — verified live: `innerHTML` = `<span>Why Apple is the best<br>place to shop Mac.</span>`), so the captured bytes are textContent-faithful but wrong as running text. **F4** — routing deviations: "Shop Apple Watch"→info while the reference routes to the store (verified: `/sg/shop/goto/buy_watch`); "Shop Apple Home"→info; 5 directory "X Accessories" links→info while the same labels route to the session-12 grids from the flyouts; the AirTag card's Buy→info (catalog name is "AirTag (4 Pack)"). **F5** — the vision page's sections are structurally broken: the reference's `section-routers` (TWO routers: accessories + developer) was flattened into THREE overlapping sections (one merged, one stub, one duplicate); sub-headings and CTA labels leaked into `paragraphs`; the `section-foundation` (3 intro statements) is missing entirely; `section-experiences`' FIVE subsections (Entertainment / Productivity / Photos and Videos / Connection / Apps) are modeled as a 2-card fragment |
| LOW | 5 | **F6** — test holes: the vision hero Buy deep-link pinned nowhere; MarketingAccordion interaction unpinned; the Mac directory pin substring-matches ~8 headings (near-vacuous); no text-fidelity guard (nothing would have caught F1/F3). **F7** — the mac "Displays" tab tiles carry `badge: "Studio Display"` / `"Studio Display XDR"` duplicating the tile names (the "All products" tab carries `badge: null` for the same tiles). **F8** — DEPLOYMENT.md:9 ships CSS "49,565 bytes" (actual 49,567; trap T7's own sweep missed this one instance). **F9** — `LineupGallery`'s single-tab branch reads `section.tabs[0].tiles` unguarded (types permit `tabs: []`). **F10** — 12 INFO_TITLES slugs carry case-variant labels (last-wins ordering; cosmetic title instability) |
| INFO | 5 | **F11** — MarketingChapterNav/LineupGallery modestly duplicate the Accessories family's markup (accepted pattern). **F12** — `#/vision` + `#/home` render an empty chapternav `<nav>` landmark. **F13** — the same br-join class in the session-12 accessories seam: "Cases &Protection", "Chargers &Adapters", "OfficeAccessories", "Apple WatchStraps", "Apple Vision ProEssentials", "AirPodsEssentials", "Smart HomeAccessories", "ContentCreation", "Controllers,Keyboards &Trackpads", "Apple TVEssentials", "HomeView Mountsand Cables" (the ipad chips' "Cases & Protection" at :197 proves the correct form). **F14** — the seam's provenance comment cites `.scratch/s13/convert.mjs` (gitignored, absent) and claims hand-verification the truncations contradict. **F16** — the footer's "Home" still routes to `#/store/home` after the D17 nav re-route (the reference's footer Home → `/sg/home/`) |

## Remediation ToDo list (session 14 — S14-*)

Order is the execution order; TDD applies wherever a behavior is assertable. The seam data fixes (Phase 2) are measured patches: every patched string re-verified against the live reference DOM (the session-13 converter is gone — .scratch is gitignored — so the seam is hand-maintained measured data; the provenance comment is corrected accordingly, F14).

### Phase 1 — component + guard fixes (RED first)

| # | Item | TDD / regression evidence |
|---|---|---|
| S14-1 (F2) | `MarketingSections.tsx`: derive the three heading ids from the section index (`marketing-valueprops-heading-${i}` etc.) so same-kind sections stop colliding | RED: a new unit pin in `marketing-pages.test.ts` (or the component spec) asserting unique ids across every page's rendered sections is not assertable in jsdom-without-render — instead an e2e pin in `marketing.spec.ts` asserting `document.querySelectorAll('[id^="marketing-"]').length === new Set(...).size` on `#/mac` + `#/vision`; GREEN when the ids derive |
| S14-2 (F9) | `LineupGallery`: guard the single-tab branch (`section.tabs[0]?.tiles ?? []`) + pin `tabs.length >= 1` for every lineup section in the seam spec | the seam spec pin (RED against the current types' permitted `[]`, GREEN with the pin + guard) |
| S14-3 (F6) | The text-fidelity guard: a seam-wide spec that flags (a) any string literal ending mid-word at the known cap lengths {34, 240, 260} and (b) the br-join pattern list — so the F1/F3 class can never re-land | RED: the guard fails on the current seam (the 3 CTA labels + 17 copy strings + joins are exactly what it catches); GREEN only after Phase 2 |

### Phase 2 — the seam text-fidelity sweep (measured patches, each verified against the live reference)

| # | Item | TDD / regression evidence |
|---|---|---|
| S14-4 (F3) | The br-join fixes in `marketing-pages.ts` (11 spots: "bestplace"×4 → "best place", "towatch" → "to watch", "sportsand" → "sports and", "soundin" → "sound in", "loveto hear and see.In exceptional quality." → "love to hear and see. In exceptional quality.", the sentence-boundary joins "Siri AI.More personal.More powerful." → spaced, "at every step.Siri AI" → spaced, "Simple control.Peace of mind." → spaced) | the S14-3 guard + the updated `marketing.spec.ts:33` pin ("best place") + live-reference h2 verification |
| S14-5 (F1) | The truncation fixes: the 3 CTA labels get their full measured text ("Learn more about Apple Intelligence", "Stream Wolfs on Apple TV with a subscription", "Learn more about developing for visionOS" — full strings verified on the live reference; the hrefs re-slug accordingly) and the 17 capped copy strings get their full measured text (the continuity accordion items run 267–512 chars; every continuation re-read from the live DOM, word-joiner bytes preserved per D11) | the S14-3 guard goes GREEN; the info-route count shifts only where a re-slugged label changes the slug set (measured at gate time); the sitemap re-pins |
| S14-6 (F7) | The mac "Displays" tab's two `badge` fields → `null` (matching the "All products" tab's shape for the same tiles; the reference shows the name once per tile) | seam spec pin: no lineup tile carries a badge equal to its own name |
| S14-7 (F4) | The routing fixes: "Shop Apple Watch" → `#/store/watch` and "Shop Apple Home" → `#/store/home` (headCtas + directories); the 5 directory "X Accessories" links → the session-12 grids (`#/store/{cat}/accessories`); the AirTag card's Buy → `#/product/airtag-4-pack?buy` (D12 — a catalog product's Buy deep-links the configurator) | the seam spec's href round-trips + new destination pins; every changed href asserts its target route exists (parseHash + the store/product route sets) |
| S14-8 (F5) | The vision page rebuild against the measured reference structure: add `section-foundation` (3 intro statements); fix "Take a closer look." (drop the leaked video-caption paragraphs into a measured footnote pair — they ARE in the reference's DOM as the design video's caption; fix the CTA set); rebuild `section-experiences` as its FIVE measured subsections (Entertainment / Productivity / Photos and Videos / Connection / Apps — each: h2 + subhead + copy + CTAs, full text); clean `visionOS`/`Technology`/`Values` (sub-heads and CTA labels out of `paragraphs`; full copy); collapse the routers into TWO sections (accessories: heading + Shop; developer: heading + copy + link) | the seam spec's vision section-sequence pin rewritten to the measured sequence; the e2e vision pin re-checked; live side-by-side verification |
| S14-9 (F13) | The accessories seam's br-join fixes (11 label/ariaLabel pairs; the hrefs re-slug where the corrected label changes the slug — "officeaccessories…" → "office-accessories…" etc.); the ipad chips' correct forms prove the target text | the seam spec's round-trip + set-equality pins; the INFO_TITLES join re-derived; sitemap regenerated + idempotency re-pinned |
| S14-10 (F14, F16) | The provenance comment corrected (the seam is hand-maintained measured data since the scratch converter expired; the s13 captures are gone — the patch provenance is the live re-measurement); the footer's "Home" re-routes to `#/home` (the reference's footer Home → `/sg/home/`) | the site-content href pins update |

### Phase 3 — the test-hole pins (F6)

| # | Item | TDD / regression evidence |
|---|---|---|
| S14-11 | New e2e pins: (a) the vision hero's Buy deep-links `#/product/apple-vision-pro?buy` (the D12 pin the audit found missing); (b) the MarketingAccordion interaction (expand toggles `aria-expanded` and reveals the panel — the footer-accordion conventions); (c) a real Mac directory pin (exact link count + a specific href, replacing the substring-matching near-vacuous pin); (d) the S14-1 unique-id pin | all RED against the current tree where the behavior is absent, GREEN after |

### Phase 4 — verification

- S14-12. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency; live dev-server + built-artifact verification of all six marketing pages (the fixed text renders; the vision page renders foundation → hero → design → experiences×5 → visionOS → technology → values → routers; the re-routed links land on the store/grids/configurator); mobile 390×844 no-overflow re-check on the marketing routes.

### Phase 5 — evidence, docs, delivery

- S14-13. Screenshots: re-capture the affected marketing shots (mac/watch/vision/home minimum) → `docs/screenshots/` via the capture script; verify content this time (the session-13 lesson: PNG validity is not content).
- S14-14. Docs lockstep sweep: the unit/e2e/sitemap/info-page/build figures across README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT; the F8 CSS figure (49,565 → 49,567 in DEPLOYMENT.md); PAD → v2.3 (revision block; the vision-page structure note; the seam-fidelity lesson); SKILL → v2.3.0 (lesson 21: a textContent capture is not running text — br-joins and caps must be normalized at capture time, and a seam needs a no-artifact guard); `docs/reference-investigation.md` (the D17 measurement row corrected: 358 items were captured but the caps cut 20 of them; the corrected figures); worklog Task 126; `.env.example` re-verified unchanged.
- S14-15. Atomic Conventional Commits on `main` → SSH-wrapper push (`docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git`).

## Plan validation notes (session 14, against the codebase)

- Every defect was re-verified live before planning: the "bestplace" h2 on the reference is `<span>Why Apple is the best<br>place to shop Mac.</span>` (textContent-join, not a reference typo); the truncated CTA labels' full forms exist on the live pages ("Stream Wolfs on Apple TV with a subscription" is the Entertainment subsection's link text; "Learn more about Apple Intelligence" is the Productivity subsection's link); the continuity accordion items run 267–512 chars (the seam cut them at 260); the reference's "Shop Watch" link → `/sg/shop/goto/buy_watch` (the store family — the clone's `#/store/watch` is the modeled equivalent); the vision page's section set is hero / foundation / design / experiences(×5 h2) / visionos / technology / values / routers(2) — measured this cycle with a fresh structured probe.
- The seam's href slug churn is bounded: the S14-5 re-slugged CTA hrefs (3 labels → their full-slug forms) and the S14-9 accessories chip slugs (the labels whose corrected form changes the slugified result — "OfficeAccessories"→"Office Accessories" etc.; "Cases &Protection"→"Cases & Protection" does NOT change the slug, both slugify to "cases-protection"). Every changed href is inside the seam specs' round-trip + set-equality pins, so the gates catch any drift; the sitemap regenerates from the same seams (count expected to move slightly — measured at gate time, swept in lockstep S14-14).
- The vision rebuild stays inside the existing `statement` / `cards` section kinds (the StatementSection component already renders heading + paragraphs + ctas; the five experiences subsections each map to one statement section with their h2 as heading — no new component kinds, no new CSS needed beyond what exists).
- Blast radius: `src/lib/marketing-pages.ts` (data + the corrected provenance comment), `src/lib/accessories-category-pages.ts` (label/ariaLabel/href triples), `src/components/MarketingSections.tsx` (id derivation + the tabs guard), `src/lib/site-content.ts` (the footer Home href + the INFO_TITLES join re-derivation), the specs (`marketing-pages.test.ts`, `accessories-category-pages.test.ts`, `site-content.test.ts`, `sitemap.test.ts`), the e2e specs (`marketing.spec.ts`, `a11y.spec.ts` unchanged route set), `docs/DEPLOYMENT.md` (one figure). Zero router/route-shape changes; zero context/hooks changes; zero config changes.
- The audit's F10 (case-variant INFO_TITLES slugs) and F11/F12 (family duplication, empty chapternav nav) are accepted as documented INFO debt — not this cycle.
- Count lockstep will move: unit +~3-6 (the guard + the pins), e2e +~4 (the new pins), sitemap ±small (the re-slugged info routes), build size grows with the full-text strings (measured at gate time). The S14-14 sweep covers all six docs in the same commits.

### Decisions on the open questions (operator-delegated)

- **D18 (this cycle's feature scope).** The seam text-fidelity close-out IS the cycle's parity work (the shipped marketing pages carry broken text — the highest-priority parity debt). The goto marketing pages (Trade In `/sg/shop/trade-in`, Financing `/sg/shop/browse/financing`, Personal Setup `/sg/shop/personal-setup` — all measured this cycle: Trade In = hero + value props + a 28-heading FAQ accordion; Financing = compact hero + partner banks + info list; Personal Setup = hero + session-topics grid + perks) are named the next-cycle candidate alongside the /sg/services/ Entertainment family and the Certified Refurbished grid. The footer's Trade In/Financing/Personal Setup links keep their info-page routing this cycle (the placeholder family remains honest for them).
- **The seam's generator status.** The session-13 converter (.scratch/s13/convert.mjs) is gitignored and expired with the sandbox; the seam becomes hand-maintained measured data with its provenance comment corrected (F14). Every Phase-2 patch is verified against the live reference DOM at patch time — the measurement method is documented in the seam header.
- **The design section's video captions.** The "Stream Wolfs…" + "PlayStation VR2…" paragraphs ARE in the reference's design section DOM (the video promo's caption), so they stay as measured paragraphs; the design section's CTA set is corrected to the reference's actual links (the truncated caption-link removed from the design section — it belongs to the Entertainment subsection).

---

# Remediation Plan — session 15 (the goto marketing family, S15-*)

**Mode C audit → remediation (cycle 15).** Baseline: fresh clone @ `b4e6724` — every
documented gate re-ran green byte-matching (lint 0 + 3 accepted · typechecks ×2 · 16/187
unit · 512.55 kB / 135.12 kB gzip · 64/64 e2e · 45/45 smoke · 590-route sitemap idempotent ·
PG 17 first-attempt ready · Playwright Chromium 1255 re-synced). Audit (read-only subagent,
web-application methodology, `skills/` excluded): **0 CRITICAL / 0 HIGH / 1 MEDIUM / 2 LOW /
3 INFO** — the session-14 changes verified clean end-to-end; the MEDIUM is a pre-existing
br-join class the S14-9 guard regex cannot see. Mobile navigation re-confirmed working at
390×844 (bar byte-equal: logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, 48px bar;
menu top=48 h=796 rgba(22,22,23,.98); 11 rows; accordion expansion + sub-link navigate →
`#/mac` + title update + unmount; zero console errors — the mount/unmount pattern holds,
no Tailwind v4 display-toggling defect).

## Audit findings (session 15)

| # | Severity | Finding |
|---|---|---|
| M-1 | MEDIUM | 6 chapternav labels in `accessories-category-pages.ts` are missing the space BEFORE "&" ("Headphones& Speakers", "Chargers& Adapters", "Health& Fitness" across iphone/watch/airpods/home) — 6 label+ariaLabel pairs + their 6 INFO_LABELS mirrors (12 strings, user-visible on 4 of 7 per-category grids + the derived info-page titles). The S14-9 guard regex `/&[A-Z]/` only catches the missing space AFTER "&"; the inverse class `[a-z]&` is unguarded. Verified by intra-file inconsistency (the same labels render correctly on sibling pages) |
| L-1 | LOW | `MarketingSections.tsx`: `StatementSection` sets `aria-labelledby={marketing-statement-heading-${id}}` unconditionally but renders the `<h2 id>` only when `section.heading` is non-null — the vision foundation section (`heading: null`) ships a dangling idref; `LineupGallery`/`MarketingAccordion` buttons carry `aria-controls` for panels that are not mounted when inactive. axe-core stays green (the wcag2a/aa tags do not flag dangling idrefs) |
| L-2 | LOW | The S14-1 per-section-index id scheme was not applied to LineupGallery/MarketingAccordion/MarketingDirectory (constant ids, safe today only because each page carries at most one of each kind) |
| INFO-1/2/3 | INFO | `\u2019` escapes in accessories-page.ts (stylistic; raw UTF-8 in sibling seams) · NBSP/U+2060 artifacts verified intentional measured fidelity (slug-safe) · the duplicated CONTINUITY card verified documented-intentional |

## The cycle's parity feature (D18 executed) — the goto marketing family

The named next-cycle surface from session 14, measured in full this cycle from the live
reference (captures under `.scratch/s15/`, agent-browser + structured DOM probes):

| Page (reference) | Clone route | Measured structure |
|---|---|---|
| `/sg/shop/trade-in` ("Apple Trade In") | `#/trade-in` | logo-h1 hero + copy + footnote ◊ · "Select your device:" 5 external-partner chips · "Get credit via bank transfer." 3 steps (STEP 1-3) · "Quick answers about trading in online." 6 lazy gallery cards + "See all FAQs" CTA · "All the reasons to trade in with Apple. Including one very big 🌍ne." 5 value cards (3 h3 props + 2 environment cards with CTAs) · "More questions? More answers." 7 filter chips + 6 category groups × 13 FAQ accordion items (full answers captured by clicking every row) |
| `/sg/shop/browse/financing` | `#/financing` | h1 "Get 0% instalments for up to 24 months." + call/chat/store intro · "Partner Banks" 6 bank cards (DBS/POSB, UOB, OCBC, HSBC, Standard Chartered = "0% interest for 12 or 24 months. Minimum spend: $500"; Trust Bank = "6, 9 or 12 months.^") · "Important Information" 4 bullets · "Ready. Set. Shop" 3 links · "Get help buying" CTA · * and ^ T&C footnotes (full text captured) |
| `/sg/shop/personal-setup` | `#/personal-setup` | hero h2 + copy + "Explore session topics:" 2 chips · Setup Focus grid: intro + 7 topic cards (Specialists, Data Transfer, Switching, Unboxing, Pairing, Apple HomeView, Connected Home) · Feature Focus grid (tabbed): intro + 7 topic cards (Specialists, Hardware, Customisations, Gestures [Tap/Swipe/Scroll/Zoom], Photography, Productivity, Workshops) + closing copy · "Already purchased?" CTAs · "The perks of buying from Apple." + 6 Shop links · "Need technical support?" CTA |
| `/sg/shop/help` | `#/shopping-help` | h1 "How can we help?" + copy · "Help yourself." + copy + "Go to your order" CTA · 11-category directory (Shipping & Pickup, Your Account, Payment & Security, Returns & Refunds, Viewing & Changing Orders, iPhone, Online Store Exclusives, Shopping Experience, Gifting, Questions & Answers, Policies) |
| `/sg/shop/refurbished` | `#/refurbished` | hero "Designed for an encore." + copy (one-year warranty, testing, up to 15% savings) · "Shop Refurbished" 6 chips (Mac, iPad, Watch, HomePod, Apple TV, Accessories) · "Featured Products" grid (3 measured cards; the superset: clone-catalog-derived refurbished cards with clone prices + Buy deep-links, D10/D12) · "Why Refurbished" ("Tested, certified, guaranteed. Tick, tick and tick." + AppleCare+ + Savings cards) · "Holiday returns" copy · "Apple Trade In" cross-sell |

Scope decision (D19): the /sg/services/ Entertainment family stays the next-cycle
candidate (the clone's `#/entertainment` page already covers the family honestly today).

## Remediation ToDo list (session 15 — S15-*)

### Phase 1 — RED (tests before the code)

| # | Item | TDD / regression evidence |
|---|---|---|
| S15-1 | Router seam: `GOTO_PAGE_IDS` + `{ name: "goto"; page }` route + `parseHash` cases (`#/trade-in`, `#/financing`, `#/personal-setup`, `#/shopping-help`, `#/refurbished` — single-segment, arg 404s like the marketing family) + `routeHref.goto` | `router.test.ts` additions RED (parse + href round-trip + hostile `#/trade-in/x` → 404) |
| S15-2 | `route-title.ts`: the five measured titles ("Apple Trade In", "0% Interest Instalments for Apple Products", "Personal Setup - Online Personal Sessions", "Help", "Certified Refurbished Products") | `route-title.test.ts` additions RED |
| S15-3 | The `src/lib/goto-pages.ts` seam: typed per-page content models + the spec | `goto-pages.test.ts` RED: structure pins (section sequences, card counts, the 13 FAQ pairs, the 6 banks, the 2×7 topics, the 11 categories, the 6 chips), href round-trips via parseHash, the text-fidelity guard tier (no br-joins, no cap-length cuts, no `[a-z]&`/`&[A-Z]` artifacts), the INFO-labels derivation pin |
| S15-4 (M-1) | The 12 "&"-join fixes in `accessories-category-pages.ts` + the guard class extension (`[a-z]&` added to the S14-9 regex) | the guard test RED on the shipped artifacts first, GREEN only after the fixes |

### Phase 2 — the implementation

| # | Item |
|---|---|
| S15-5 | The router/route-title changes (parseHash, routeHref, titles) |
| S15-6 | The `goto-pages.ts` seam (the five measured content models; every standalone CTA routes by the established families: clone store/product/goto routes where they exist, info routes otherwise (D11); FAQ answer copy is running text (link labels inline — D19's minor deviation); the refurbished featured grid derives from THIS clone's catalog with 15% savings + `?buy` deep-links (D10/D12)) |
| S15-7 | The renderer: `src/pages/GotoPage.tsx` + the section family in `src/components/GotoSections.tsx` (hero, partner-chip row, steps, quick-answer gallery, value cards, FAQ accordion with filter chips, bank grid, info list, tabbed topic grids, directory, featured grid) + `goto-*` CSS in `@layer components` |
| S15-8 | The re-routing in `site-content.ts`: the footer/flyout labels (Apple Trade In, Financing, Personal Setup, Certified Refurbished, Shopping Help) route to `routeHref.goto` — the five labels leave INFO_TITLES; `App.tsx` renders `GotoPage`; the sitemap seam enumerates the five goto routes |
| S15-9 (L-1) | `MarketingSections.tsx`: `aria-labelledby` only when the heading exists; `aria-controls` only while the target panel is mounted (the GlobalNav convention) |
| S15-10 (L-2) | The per-section-index id derivation extended to LineupGallery/MarketingAccordion/MarketingDirectory |
| S15-11 | New e2e `goto.spec.ts`: the five routes render their measured h1s/section sequences; the FAQ accordion state machine (expand/aria-expanded/panel mount); the topic tabs switch; the refurbished featured cards deep-link the configurator; the footer links land on the five routes; mobile 390×844 no-overflow on the five routes |
| S15-12 | `a11y.spec.ts`: the five goto routes join the axe-core scan set |

### Phase 3 — verification + delivery

- S15-13. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency; live dev-server + built-artifact verification (the five routes render, the footer links land, the FAQ accordion + tabs work); mobile 390×844 verification.
- S15-14. Screenshots: the five goto pages (desktop + mobile menu shots where affected) → `docs/screenshots/` via the capture script; verify content by DOM geometry where scrolled.
- S15-15. Docs lockstep sweep: README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT counts; `docs/reference-investigation.md` (the D18 measurement row: the goto family; D19's FAQ-running-text note); worklog Task 127; `.env.example` re-verified.
- S15-16. Atomic Conventional Commits on `main` → SSH-wrapper push.

## Plan validation notes (session 15, against the codebase)

- The five goto routes are single-segment hashes — the same parseHash shape as the marketing family (case labels + a set check), so the router grammar stays bounded (one head, no trailing arg). Every routeHref consumer follows the existing factory pattern; the sitemap seam adds one family (priority aligned with the marketing routes).
- The five re-routed labels leave INFO_TITLES through the existing derivation (it seeds only from info-routed links) — no manual set surgery; the goto seam contributes its own info-routed labels via a `GOTO_INFO_LABELS` export following the marketing seam's pattern, so the sitemap's info set and the pages' links cannot drift apart.
- The FAQ accordion mounts/unmounts panels via React state (the pinned mobile-nav contract) — never a JS-toggled display utility (the Tailwind v4 trap). The topic grids follow the LineupGallery tabs convention (`aria-expanded` on chips is NOT used; tablist semantics where the reference uses them).
- Blast radius: `src/lib/router.ts`, `src/lib/route-title.ts`, `src/lib/goto-pages.ts` (new), `src/lib/site-content.ts`, `src/lib/sitemap.ts`, `src/pages/GotoPage.tsx` (new), `src/components/GotoSections.tsx` (new), `src/components/MarketingSections.tsx` (L-1/L-2), `src/lib/accessories-category-pages.ts` (M-1), `src/index.css` (goto-* component classes), `src/App.tsx` (one case), the specs (router, route-title, goto-pages, accessories-category-pages, site-content, sitemap, marketing-pages untouched) + the two new e2e specs. Zero config changes; zero dependency changes.
- Count lockstep will move: unit +~20 (the goto seam spec + the router/title additions + the guard), e2e +~14 (the goto pins + the a11y additions), sitemap +5 goto routes −5 info routes + the goto seam's info labels (measured at gate time), build grows with the seam payload (measured at gate time). The S15-15 sweep covers all six docs in the same commits.

# Remediation Plan — session 16 (the services Entertainment family, S16-*)

**Mode C audit → remediation (cycle 16).** Baseline: pulled tree @ `c6a9ca4` (the session-15 tree
+ the session-15 logs) — every documented gate re-ran green byte-matching (lint 0 + 3 accepted ·
typechecks ×2 · 17/205 unit · 548.88 kB / 143.92 kB gzip build · 78/78 e2e · 47/47 smoke, zero
console errors · 616-route sitemap idempotent · PG 17 already running and accepting connections).
Audit (read-only subagent, web-application methodology, `skills/` excluded): **0 CRITICAL / 1 HIGH
(2 instances) / 3 MEDIUM / 5 LOW / 5 INFO** — the goto family itself verified clean end-to-end
(FAQ complete, round-trips, aria, 15% arithmetic, CSS, every current-claim figure reproduced), but
the footer/flyout re-routing introduced two user-facing 404s and left the D11 migration
half-done. Mobile navigation re-confirmed working at 390×844 (bar byte-equal: logo x=0 w=48,
Search x=246, Bag x=294, Menu x=342, 48px bar; menu top=48 h=796 rgba(22,22,23,.98); 11 rows;
accordion expansion + sub-link navigate → `#/mac` + title update + unmount; zero console errors —
the mount/unmount pattern holds, no Tailwind v4 display-toggling defect).

## Audit findings (session 16)

| # | Severity | Finding |
|---|---|---|
| H-1 | HIGH | Two dead links (404s) introduced by the session-15 INFO_TITLES change: the site-wide footer's "a retailer" link (`Footer.tsx:76` → `#/info/shopping-help`) and the Support page's "Shopping Help" topic card (`StaticPages.tsx:39` → same slug). The slug left `INFO_TITLES` when the footer label re-routed to `routeHref.goto("shopping-help")`, but these two component-local hrefs still build the info form. `parseHash` still parses it (shape-valid) so `InfoPage` degrades to the 404 page. Proven by the old-vs-new sitemap slug diff; the literal exists in the built bundle. No test follows either link — both regressed through a fully-green gate |
| M-1 | MEDIUM | The D11 re-routing was applied to the footer/flyouts only: the six marketing pages' closing directories (`marketing-pages.ts`, 11 raw `#/info/apple-trade-in\|financing\|personal-setup` hrefs), the store index quick link "Apple Trade In" (`store-rails.ts:263`), the accessories page's value props (`accessories-page.ts` `info("Financing")`/`info("Personal Setup")`), the seven per-category accessories value props (`accessories-category-pages.ts` ×8) and the Support topics (`StaticPages.tsx`) still route the exact labels the clone now ships real pages for to placeholder info pages — and their seeds keep the `apple-trade-in`/`financing`/`personal-setup` slugs alive in the sitemap as shadow duplicates |
| M-2 | MEDIUM | `sitemap.test.ts` gained no goto-route enumeration case (sessions 12/13 added one per new family) — deleting `GOTO_PAGE_IDS` from `siteRoutes()` would pass the whole unit suite |
| M-3 | MEDIUM | Four current-claim passages (worklog Task 127, PAD revision block, SKILL sitemap note) state "five labels left the info set"; the sitemap slug diff proves only two did (shopping-help, certified-refurbished) — the other three stayed via the un-migrated M-1 seams |
| L-1 | LOW | `AGENTS.md`/`CLAUDE.md` still describe the axe tier as "sixteen routes" while shipping 21 routes + 2 mobile states (both files also state 23 elsewhere — internally contradictory; trap T7's sweep list names only README/PAD/SKILL) |
| L-2 | LOW | `MarketingCards` keeps the unconditional `aria-labelledby` the S15-9 fix removed from `StatementSection` — harmless today (no cards section carries `heading: null`) but a latent dangling idref |
| L-3 | LOW | The goto tablists (Personal Setup topic tabs, FAQ filter chips) implement `role="tab"` + `aria-selected` only — no tab ids, no `aria-controls`, no tabpanel wiring, no arrow-key navigation (the marketing LineupGallery family implements the full pattern); the FAQ chips are a filter, not tabs |
| L-4 | LOW | The FAQ accordion state and React keys are keyed on question text; the panel id derives from question length + per-group `indexOf` — a duplicate question across groups would collide (latent; today's 13 questions are unique) |
| L-5 | LOW | Goto CSS: a dead `background: #fff` selector list at `index.css:637` (the base rule at :636 already sets it) and `.goto-pill-cta` duplicating `.marketing-buy-pill` declaration-for-declaration |
| I-1..I-5 | INFO | flyout/footer "Order Status" still info-routed while the clone ships the working `#/support` lookup (D11's superset choice) · the refurbish derivation multiplies in float then rounds via Intl (exact for the three integer base prices; integer-cent math is exact for any future entry) · the featured-price unit assertion mirrors the implementation's expression · majors deliberately behind (tailwind 4.1.17→4.3.5, TS 5.9.3→7, jsdom 29→31 — 0 vulnerabilities) · the S14-9 separator guard is one-sided for case (`[a-z]&` misses "TV& Bar"; no such string exists in the tree) |

## The cycle's parity feature (D20) — the /sg/services/ Entertainment family

The named next-cycle candidate from sessions 14/15, measured in full this cycle from the live
reference (`/sg/services/` — the nav's Entertainment destination; `/sg/entertainment/` redirects
there; captures under `.scratch/s16/`, agent-browser + structured DOM probes):

| Region | Measured structure |
|---|---|
| Route/title | `#/entertainment` (unchanged route) — document title "Entertainment - Services - Apple (SG)" → the clone's measured-title convention "Entertainment - Services - Apple (Singapore)" |
| Chapternav | 7 chips: iCloud+, Apple TV, Apple Music, Apple Arcade, Apple Fitness+, Apple Podcasts, Apple Books (all info-routed per D11 — six labels already seed INFO_TITLES via the flyout/footer; "iCloud+" is the one new slug) |
| Hero (black, 492px) | h1 "Meet the A-list of entertainment." (96px, centered) + copy (24px, centered, max-w 861): "Award‑winning movies. Binge‑worthy programmes. Your favourite music mastered in Spatial Audio. And the most epic collection of mobile games. The best entertainment and experiences live here — only on Apple." (U+2011 measured verbatim) |
| Apple One banner (rgb(22,22,23), 148px) | 6 service brand marks + "Get Apple TV and Apple Arcade with an iCloud+ subscription.*" + "Learn more" → /sg/icloud/ (info route iCloud+) |
| Apple TV section (dark, 855px) | brand mark + h2 "Apple&nbsp;TV" (17px) + h3 "Stream award-winning Apple Originals on every screen." (40px) + CTAs "Get started" (external) + "Learn more" (info Apple TV) + marquee rail: 20 cards (title + genre) |
| Apple Music section (dark, 855px) | h2 "Apple Music" + h3 "All music. Highest audio quality.¹ Zero ads." + "Try it free²" (external) + "Learn more" (info) + 7 playlist cards (playlist + curator/genre) |
| Apple Arcade section (dark, 855px) | h2 "Apple Arcade" + h3 "The best collection of mobile games, now in the Apple Games app." + "Get the app" (external) + "Learn more" (info) + 30 game cards (title + genre) |
| Apple Fitness+ section (dark, 855px) | h2 "Apple Fitness+" + h3 "From Strength to Meditation, there's something for everyone." + "Try it free³" (external) + "Learn more" (info) + 27 workout cards (workout + music \| duration; two distinct "Meditation with Christian — 10 minutes" workouts share a name — 26 unique title+sub pairs, 27 cards) |
| Apple Podcasts section (dark, 487px) | h2 "Apple Podcasts" + h3 "Millions of programmes, from the biggest names to the best independents." + "Open the app" (external) + "Learn more" (info) + 26 show cards (show + network; four Chinese-language shows measured verbatim) |
| Apple One section (light #f5f5f7, 538px) | brand mark + the 6-service marks row + h2 "All the storage you need. Now with Apple TV and Apple Arcade included.*" (40px, left — the reference's own <br>-split "and  Apple" normalized per the S14-3 rule) + "Learn more" → /sg/icloud/ |
| Footnotes | 4 measured footnotes (* subscription/iCloud+ terms, ¹ lossless, ² new subscribers S$11.98, ³ Fitness+ requirements S$9.98) rendered as the legal footnotes list |
| Marquee anatomy | each rail = the card list duplicated once (the reference's seamless loop: ul 2× cards) auto-scrolling horizontally; per-section play/pause button (34×34, aria "pause X video and gallery"); TV/Arcade/Fitness cards 419×284, Music/Podcasts 234×282 (desktop); card = art block (measured per-card base colour — the reference's own artwork-derived inline palette) + hover/focus CTA ("Stream now"/"Listen now"/"Play now"/"Watch now") + title + subtitle below. Mobile (390px): hero 405px/h1 44px, sections 690px, cards 241×172 |

Clone adaptations (the established honesty rules): D1 — Apple's artwork is not copied; each
card's art block carries the reference's own measured inline base colour plus the card title
typography. The marquee is a CSS keyframe track (duplicated list, `animation-play-state` paused
by the button AND on hover/focus-within — a superset affordance: the reference's cards carry
`tabindex="-1"`, unreachable by keyboard) honoring `prefers-reduced-motion` (paused by default,
the home gallery's established pattern). The service brand marks and the Apple One mark render
as original typographic marks. The page keeps its route and the axe-tier a11y scan.

## S16-* task list (TDD order)

- S16-1 (H-1, RED first): the e2e regression pin — every rendered `#/info/` href on the
  footer-bearing routes (home, support, a marketing page) navigates to a real info page, never
  the 404 page. Then the fix: `Footer.tsx` "a retailer" → `routeHref.goto("shopping-help")`;
  `SUPPORT_TOPICS` re-routed (Shopping Help → goto, Apple Trade In → goto, Financing → goto;
  Genius Bar / Contact Apple / Order Status per S16-2's decision).
- S16-2 (M-1): the D11 completion sweep — marketing closing directories (11 raw hrefs),
  store-rails "Apple Trade In" quick link, accessories-page value props (Financing + Personal
  Setup), accessories-category-pages value props (×8) all → `routeHref.goto(...)`; the flyout and
  footer "Order Status" → `routeHref.support()` (the working lookup — I-1's superset call, the
  reference's own destination /sg/shop/go/order/status is a live-order page the clone answers
  with its lookup). The three slugs leave INFO_TITLES through the derivation (no manual surgery);
  the affected seam specs' routing assertions updated in the same step.
- S16-3 (M-2): `sitemap.test.ts` gains the goto enumeration case (five paths, priority 0.6,
  changefreq monthly), mirroring the marketing case.
- S16-4 (M-3 + L-1): the docs sweep — the four "five labels left" passages corrected to the
  truth (two left in session-15; the sweep completed it in session-16), AGENTS/CLAUDE's axe-tier
  figure fixed, AGENTS/CLAUDE added to trap T7's sweep list.
- S16-5 (L-2): `MarketingCards` aria-labelledby conditional like StatementSection + the
  marketing spec asserts no cards section carries `heading: null`.
- S16-6 (L-3): the Personal Setup topic tabs upgraded to the LineupGallery tabs wiring (ids,
  `aria-controls` while mounted, `aria-labelledby` panel, roving tabindex, Arrow keys); the FAQ
  filter chips re-role from `tab` to `aria-pressed` toggle buttons (a filter, not tabs — what
  the reference's own chips are).
- S16-7 (L-4): the FAQ accordion keyed on `${category}/${question}`; panel ids derived from the
  same composite (no length/indexOf derivations).
- S16-8 (L-5): the dead `#fff` selector dropped; `.goto-pill-cta` reuses `.marketing-buy-pill`.
- S16-9 (I-2 + I-3): the refurbish derivation in integer cents (`Math.round(basePrice * 85) / 100`)
  + the unit expectation pinned to literal strings (not the implementation's expression).
- S16-10 (I-5): the separator guard extended to case-insensitive-left (`[A-Za-z]&` in both
  seams' guard tiers), RED-proven by injection.
- S16-11 (D20, RED first): `src/lib/entertainment-page.ts` — the measured content model (hero,
  banner, the five service sections with CTAs + cards + measured base colours, the Apple One
  section, the 4 footnotes, `ENTERTAINMENT_INFO_LABELS` for the INFO_TITLES derivation) + its
  spec (the measured models, the card counts 20/7/30/27/26, the href round-trips incl. every
  info/external href, the INFO_LABELS set-equality in slug space, the text-fidelity guard tier,
  the track-duplication invariant, the duplicate-named fitness pair).
- S16-12 (D20): the renderer — `src/components/EntertainmentSections.tsx` (chapternav, hero,
  banner, the marquee section family with the play/pause state machine, the Apple One section,
  footnotes; `entertainment-*` CSS in `@layer components`) + `src/pages/EntertainmentPage.tsx`
  (moved out of StaticPages.tsx; App.tsx's import updated); the route-title seam's entertainment
  case → "Entertainment - Services".
- S16-13 (D20): the e2e `entertainment.spec.ts` (the measured model pin, the chapternav, the five
  rails' card counts + first-card anatomy, the play/pause aria + animation-play-state state
  machine, the footnote superscripts, the 390px no-overflow is already covered by the standing
  loop) + the axe tier keeps the route; the smoke battery's entertainment assertions extended
  (the measured h1 + the five section h2s + a card count + the marquee pause).
- S16-14. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration +
  idempotency; live dev-server + built-artifact verification (the route renders the measured
  model with zero console errors; the marquee animates and pauses; mobile 390×844 re-verified).
- S16-15. Screenshots: the services family shots (desktop hero, one marquee close-up, the Apple
  One section, mobile hero) appended to the capture script → `docs/screenshots/`; content
  verified (not just PNG validity).
- S16-16. Docs lockstep sweep: README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT counts (unit/e2e/smoke/
  sitemap/build/CSS + the new "What is in it" paragraph + the architecture tree);
  `docs/reference-investigation.md` (the D20 measurement row + the gate ledger); worklog Task
  128; `.env.example` re-verified.
- S16-17. Atomic Conventional Commits on `main` → SSH-wrapper push.

## Plan validation notes (session 16, against the codebase)

- The entertainment route and its sitemap entry already exist (`router.ts` single-segment shape,
  `sitemap.ts` literal) — no grammar change; the only route-surface change is the measured
  document title in `route-title.ts`.
- The chapternav labels: six of seven already seed INFO_TITLES (the flyout's "Explore
  Entertainment" section + the footer's Entertainment group carry Apple TV/Music/Arcade/
  Fitness+/Podcasts/Books as info links — verified by reading `site-content.ts:233` and `:425`);
  "iCloud+" slugifies to the new slug `icloud` (the footer's "iCloud.com" slugs differently).
  The set-equality guard in the new seam spec pins the derivation.
- The S16-2 sweep's slug exits: `apple-trade-in`, `financing`, `personal-setup` (marketing/accessories/store-rails/StaticPages seeds all leave; no other surface seeds them — the goto seam's own labels route via `routeHref.goto` factories, never info) and `order-status` (flyout + footer both re-routed; verified the label appears at exactly those two seams). `shopping-help`/`certified-refurbished` already left in session-15. Net sitemap delta: −4 info slugs +1 (icloud) +0 goto routes (already there) — measured at gate time.
- The H-1 guard is behavioral (navigate every rendered info href, assert no 404 headline) so it
  covers the whole class, not the two known instances — component-local hrefs outside the INFO_TITLES
  derivation can never silently 404 again.
- The marquee: CSS keyframes over a duplicated track (the reference's own DOM duplicates the
  list — measured 2× on every rail); `animation-play-state` toggled by a React state button AND
  paused on hover/focus-within; `prefers-reduced-motion` starts paused (the home gallery's
  pattern via `usePrefersReducedMotion`). No JS-toggled Tailwind display utilities anywhere in
  the family (the pinned v4 contract).
- Blast radius: `src/lib/entertainment-page.ts` (new) + spec, `src/lib/marketing-pages.ts` (data
  hrefs), `src/lib/store-rails.ts` (one href), `src/lib/accessories-page.ts` (two hrefs),
  `src/lib/accessories-category-pages.ts` (eight hrefs), `src/lib/goto-pages.ts` (S16-9 math),
  `src/lib/site-content.ts` (Order Status ×2), `src/lib/route-title.ts` (entertainment case),
  `src/components/Footer.tsx`, `src/pages/StaticPages.tsx` (loses EntertainmentPage, gains the
  topic re-routes), `src/pages/EntertainmentPage.tsx` (new), `src/components/EntertainmentSections.tsx`
  (new), `src/components/GotoSections.tsx` (S16-6/S16-7), `src/components/MarketingSections.tsx`
  (S16-5), `src/App.tsx` (import), `src/index.css` (entertainment-* + the goto CSS cleanup), the
  specs (entertainment new; sitemap, route-title, site-content, marketing-pages, accessories-page,
  accessories-category-pages, store-rails, goto-pages updated), `tests/e2e/entertainment.spec.ts`
  (new), `tests/e2e/home.spec.ts` (the H-1 pin), `tests/e2e/smoke.mjs` (entertainment
  assertions). Zero config changes; zero dependency changes.
- Count lockstep will move: unit +~20 (the entertainment seam spec + the sitemap case + the guard
  extension + the re-route assertions), e2e +~7 (the entertainment pins + the H-1 pin), smoke +~4,
  sitemap 616 → −4 info +1 info −0 goto = 613 (measured at gate time), build grows with the seam
  payload (measured at gate time). The S16-16 sweep covers all six docs in the same commits.

---

# Remediation Plan — session 17 (the per-service pages: Apple TV + Apple Books, S17-*)

HEAD at start: `d3f860a` (the session-16 tree + the two operator log commits —
session_20.md is the session-16 chat-log paste).

## Audit findings (session 17, read-only subagent, web-application methodology, `skills/` excluded)

**0 CRITICAL / 0 HIGH / 1 MEDIUM / 2 LOW / 6 INFO.** The audit re-ran the fast gates on the
pulled tree (18/217 unit, 85-e2e static census = 62 pins + 23 axe, 52 smoke, 612 routes,
578.723 kB dist) — all byte-matching the docs. The real findings:

- **M-1 (MEDIUM):** the session-16 entertainment CSS block (`index.css:674-767`) was appended
  AFTER `@layer components`'s closing brace (line 673) — the block ships unlayered, violating
  AGENTS.md trap 5 ("an unlayered rule would silently win the cascade"). Latent only (no
  current utility conflicts — every gate green), but exactly the documented trap class.
  Fold-in while reorganizing: I-4 (`.entertainment-learn-light` split across two rules;
  `.accessories-chip-dark` lives in the entertainment block though it is the entertainment
  chapternav chip's class — rename `.entertainment-chip-dark`).
- **L-1:** the H-1 regression pin (home.spec) walks three routes while its comment claims the
  whole class; it sits outside the describe block. Extend the walked list to the
  footer-bearing surfaces that carry component-local info links (the six marketing routes,
  `#/entertainment`, `#/store/accessories`) + move it inside the describe.
- **L-2:** the S16-6 `aria-pressed` FAQ-chip semantics are implemented but pinned nowhere.
- **I-1:** the entertainment seam's comment claims "'iCloud+' is this seam's one new slug" —
  the seam added ZERO new slugs (`icloud` was already seeded by MARKETING_INFO_LABELS).
  Comment-only fix. **I-2:** capture-screenshots.sh's shot-42-46 comment doesn't match the
  shipped shots (45 is the Apple One close-up; 46 is the mobile hero). **I-3:** the D11
  re-route mixed `routeHref.goto(...)` factories with 12 raw `#/...` literals
  (marketing-pages ×5, accessories-category-pages ×6, store-rails ×1) — unify on the factory.
  **I-5:** under `prefers-reduced-motion: reduce` the marquee Play button is a silent no-op
  (motion stays killed) — document in the component; behavior is correct (reduced motion must
  win). **I-6:** count-dependent e2e pins accepted as this repo's measured-static-model
  posture (deliberate, unchanged).

## The cycle's parity feature (D21) — the per-service pages: Apple TV + Apple Books

The reference's `/sg/services/` chapternav chips link to seven per-service marketing pages
(`/sg/icloud/`, `/sg/apple-tv/`, `/sg/apple-music/`, `/sg/apple-arcade/`,
`/sg/apple-fitness-plus/`, `/sg/apple-podcasts/`, `/sg/apple-books/`); the clone routes all
seven to info placeholders. Measured weights: iCloud+ 15.3k px/10 sections, Fitness+ 11k/8,
Music ~9k/7 (incl. a 4.5k gallery), Podcasts 9k/5, Arcade 8.2k/7 (74 artworks), TV 7.3k/8,
Books 4.4k/5. **This cycle lands the two lightest, renderer-richest pair** — Apple TV
(reuses the entertainment marquee family) + Apple Books (text-forward, reuses the marketing
grammar) — and leaves the other five on info pages as documented next-cycle candidates
(mid-migration state, like D18 before it). Full structured captures under `.scratch/s17/`
(tv.json, books.json, tv-detail.json, books-detail.json).

- **Apple TV** (`/sg/apple-tv/`, 8 sections): the iCloud+ promo strip ("Subscribe to iCloud+
  and get Apple TV and Apple Arcade included.*" + Learn more → `#/icloud`... the clone's
  goto-family equivalent) + the 34px typographic h1 mark + h2 "All Apple Originals.
  Streaming only on Apple TV." + the white pills Stream now / Try it free → tv.apple.com;
  the 5-statement band ("Hundreds of exclusive shows and movies, with new releases weekly."
  …); **s2 is the reference's own empty spacer section** (measured 0px, whitespace-only
  innerHTML) — the clone omits it; the black rails section — 7 featured cards (Way of the
  Warrior Kid / Stick / Nocturne / 12 12 12 / Ted Lasso / Slow Horses / Silo with badges,
  genre · tagline, Stream-now links) + 2 marquee rails × 10 cards (the reference's own
  duplicated tracks; hrefs to tv.apple.com with the tracking suffix stripped per the
  entertainment seam's convention); the white device grid — h2 "Watch Apple TV anywhere on
  the Apple TV app." + 16 devices (Apple TV 4K … TCL) + the tv.apple.com / Google Play /
  Microsoft Store / Set-up links; the 11-row FAQ accordion; the cross-sell pair (Apple TV 4K
  Buy pill + Learn more → `#/info/apple-tv-4k`-class info routes, AirPlay Learn more); the
  closing iCloud+ band (h2 "All the storage you need. Now with Apple TV and Apple Arcade
  included.*" + Learn more pill). Title: "Apple TV - Apple (SG)".
- **Apple Books** (`/sg/apple-books/`, 5 sections): hero h2 "Read and discover. All in one
  app." + the measured intro copy + CTA "Open the app" (the reference uses an `ibooks://`
  scheme link; the clone ships the visible label on an info route — scheme links are not
  web-navigable in the SPA); "A novel reading experience." (2 h3 features: "Reach your
  page-turning potential.", "Pick up where you left off."); "Read on your favourite
  devices." — 6 devices (iPhone, iPad, Mac, Apple Watch, CarPlay, Apple Vision Pro); the
  3-row FAQ; "Working with Apple Books." — Apple Books for Authors (authors.apple.com) +
  Apple Performance Partners Pro (`#/info/working-with-apple-services`-class route).
  Title: "Apple Books - Apple (SG)".
- **D1 holds:** no Apple artwork — the TV cards ship the reference's own measured inline
  artwork base colours (same convention as the entertainment seam's 110 cards); the Books
  device grid ships original typographic/SVG marks.

## S17-* task list (TDD order)

- S17-1 (M-1, RED-able by geometry): move the entertainment CSS block inside `@layer
  components` (before the closing brace), merge the split `.entertainment-learn-light`
  rules, rename `.accessories-chip-dark` → `.entertainment-chip-dark` (component + CSS; no
  test pins it). Verified by: the built CSS's entertainment rules sit inside
  `@layer components{...}` (byte-check the compiled output), full gate unchanged.
- S17-2 (L-1): extend the H-1 pin's walked hash list (+6 marketing, `#/entertainment`,
  `#/store/accessories`) and move it inside the home describe block.
- S17-3 (L-2): pin `aria-pressed` true/false on the goto FAQ chips (one expanded assertion
  set in goto.spec).
- S17-4..7 (I-1/I-2/I-3/I-5): the comment fixes (entertainment seam provenance, the capture
  script's shot map, the reduced-motion no-op note) + the 12 raw goto literals unified on
  `routeHref.goto()` (marketing-pages, accessories-category-pages, store-rails — the
  literal→factory swap is value-identical; the seam specs' set-equality guards prove it).
- S17-8 (D21, RED first): `src/lib/service-pages.ts` — `ServicePageId` ("apple-tv" |
  "apple-books"), the two measured models (the anatomy above) + `SERVICE_INFO_LABELS`
  (empty derivation change: NO new info labels) + the spec — the measured-model pin, the
  card counts (7 featured; 2×10 marquee), the href round-trips (internal `#/` routes +
  full https:// card links), the text-fidelity guard tier, the track-duplication invariant
  (reuse the entertainment spec's patterns), the 16-device grid, the 11/3 FAQ counts.
- S17-9 (D21): the router seam — `SERVICE_PAGE_IDS` + `SERVICE_ROUTE_SET`, the
  single-segment "service" route shape (arg === undefined), `routeHref.service(id)`
  factory; App.tsx case + the route-title seam's service case ("Apple TV"/"Apple Books"
  per the clone's title convention).
- S17-10 (D21): the renderer — `src/components/ServiceSections.tsx` (the promo strip, the
  typographic hero mark + statement, the statement band, the featured-card family, the
  marquee rails reusing the entertainment track/pause pattern, the device grid, the FAQ
  accordion reusing the goto pattern, the cross-sell cards, the closing band) +
  `src/pages/ServicePage.tsx`; the `service-*` CSS inside `@layer components` (S17-1's
  lesson).
- S17-11 (D21): the routing sweep — the seeds that keep `apple-tv`/`apple-books` in the info
  set, ALL of which link to the per-service pages on the reference: the services chapternav's
  Apple TV + Apple Books chips (`ENTERTAINMENT_INFO_LABELS` drops both), the flyout's
  "Explore Entertainment" rows (site-content.ts:233), the footer Entertainment group
  (:425), the Home marketing page's chapternav + directory rows (marketing-pages.ts:1245,
  :1276), and the goto shopping-help page's "Apple TV" shopChip href + `GOTO_INFO_LABELS`
  entry (goto-pages.ts:553, :605) → all to `routeHref.service(...)`; the two info slugs leave
  INFO_TITLES through the derivation (no other surface seeds them — grep-verified, the
  corrected sweep list). The entertainment e2e pins keep passing (7 chips, label order
  unchanged); extend them to pin the two chips' new hrefs. The set-equality guards
  (site-content, marketing-pages, goto-pages specs) flag their expectation updates.
- S17-12 (D21): the sitemap — +2 service routes (0.6/weekly, the entertainment family's
  own convention) −2 info routes (the de-listed slugs) = 612 stays 612; the sitemap spec
  gains the service enumeration case (mutation-checkable).
- S17-13 (D21): `tests/e2e/service-pages.spec.ts` — per page: the title, the h1/h2 hero
  model, the chapternav... (the service pages carry no chapternav of their own — the
  reference's service pages have no chapternav; verified) — the statement band, the rails'
  card counts + first-card anatomy, the play/pause state machine on the TV marquee, the
  device-grid counts, the FAQ accordion expansion, the cross-sell/closing-band CTAs, the
  390px no-overflow standing loop coverage; the axe tier keeps both routes; the smoke
  battery gains the two routes' h1 + key section headings.
- S17-14. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration
  + idempotency; live dev-server + built-artifact verification (both routes render the
  measured models with zero console errors; mobile 390×844 no-overflow; the TV marquee
  animates and pauses).
- S17-15. Screenshots: the two new pages (desktop hero, one marquee close-up, mobile hero)
  appended to the capture script → `docs/screenshots/`; content verified.
- S17-16. Docs lockstep sweep: README (the services paragraph grows the two per-service
  pages + all counts), AGENTS/CLAUDE (counts), DEPLOYMENT, PAD (v2.6 revision block, the
  tree, §7.1/§8.1), SKILL (v2.6.0, project_state = session-17), reference-investigation
  (the D21 deviation row + the gate ledger), worklog Task 129, `.env.example` re-verified.
- S17-17. Atomic Conventional Commits on `main` → SSH-wrapper push.

## Plan validation notes (session 17, against the codebase)

- The route grammar accepts the new family without grammar change: single-segment routes
  resolve via typed ID sets (router.ts:105-116 — the marketing/goto pattern); `apple-tv`
  and `apple-books` are 2-word slugs (slugify-safe, ≤130 chars).
- The entertainment chapternav's href re-route touches `ENTERTAINMENT_INFO_LABELS`' consumers
  by derivation only — the e2e chip pins (count 7, first "iCloud+", last "Apple Books")
  survive unchanged; the sitemap's info set shrinks by exactly the two de-listed slugs
  (no other seeds — grep-verified: flyout `infoLink("Apple TV")`/`infoLink("Apple Books")`
  at site-content.ts:231-240 + footer at :425-440 re-route in S17-11; the goto seam never
  seeded them).
- The marquee reuse: `EntertainmentSections.tsx`'s track/pause state machine is
  component-local; extracting the rail renderer for shared use must NOT break the
  entertainment e2e pins (the pause button, `animation-play-state`) — the shared component
  keeps the same DOM contracts (`data-paused`, the toggle aria-labels).
- The FAQ reuse: the goto FAQ accordion's composite keys + aria wiring are the pattern; the
  service pages' FAQ rows key on `question` (unique per page — verified in the captures).
- Blast radius: `src/lib/service-pages.ts` (new) + spec, `src/lib/router.ts` (+the ID set,
  +the route shape), `src/lib/route-title.ts` (+case), `src/lib/site-content.ts` (the
  flyout/footer re-routes), `src/lib/entertainment-page.ts` (the chapternav chip hrefs —
  model-only change), `src/App.tsx` (+case), `src/components/ServiceSections.tsx` (new),
  `src/pages/ServicePage.tsx` (new), `src/index.css` (the S17-1 move + the service-* block
  INSIDE the layer), the specs (sitemap +route case, goto +aria-pressed, home +walked list,
  entertainment +2 chip hrefs), `tests/e2e/service-pages.spec.ts` (new), `tests/e2e/smoke.mjs`
  (+routes). Zero config changes; zero dependency changes.
- Count lockstep will move: unit +~15-20 (the service seam spec + the sitemap case), e2e
  +~10 (the service-pages pins), smoke +~6, sitemap 612 (unchanged — +2 service −2 info),
  build grows with the seam payload (measured at gate time). The S17-16 sweep covers all
  six docs in the same commits.

---

# Session 18 (the operator's standing cycle — input logs docs/session_21.md + session_22.md, pulled HEAD 9ab7361 = the session-17 tree + the session-17 log paste)

## Audit findings (session 18, read-only subagent, web-application methodology, `skills/` excluded; range d3f860a..3d1e89d + the baseline)

**0 Critical / 0 High / 0 Medium / 4 Low / 8 Info.** The increment itself is clean: the de-seed sweep provably complete (rg `#/info/apple-tv|#/info/apple-books` over src/ returns only negative test assertions; the re-seed class is machine-guarded by sitemap.test.ts:58-59), both CSS blocks brace-verified inside `@layer components` (opens line 34, closes line 880 = EOF; the smoke guards byte-probe the compiled dist), the router seam edge-pinned, no security surface (zero `target=`/`dangerouslySetInnerHTML`/rel usages; static typed hrefs).

- **L-1 (doc figures, stale in the prose tails):** AGENTS.md:79 says smoke "52 assertions" (line 19 of the same file says 65 — self-contradiction); AGENTS.md:77 + CLAUDE.md:134 say a11y "twenty-one routes" (23 now); SKILL.md:242 says "52 assertions" and :243 says "re-check the count (616)" (612 everywhere else — a §11 checklist runner would false-alarm). The primary tables are all correct — the rot is in the tails.
- **L-2 (route-title seam spec gap):** the increment added `SERVICE_PAGE_TITLES` + the service case (route-title.ts:67-73, 88-89) but no unit `it()` — every comparable family (marketing/goto/entertainment) has a dedicated title pin. Titles are pinned only at e2e/smoke.
- **L-3 (marquee duplication):** ServiceSections.tsx:118-143 (`ServicePageRail`) duplicates EntertainmentSections.tsx:42-64 (`ServiceRail`) verbatim (same state machine, `data-paused`, `[...cards, ...cards]` track, `animationDuration: ${cards.length * 4}s`), and the aria-labels diverge (contextual vs positional). Two copies of a state machine that must evolve together.
- **L-4 (no machine pin on the sitemap total):** the 612 claim exists only in docs — and the docs DID rot (L-1's "616"). The last-cycle 613-vs-612 catch was a human comparison.
- **I-1 (switch exhaustiveness not compile-enforced):** ServiceSections.tsx:371-402 + App.tsx:25-56 have no `default` with a `never`-assertion — a 12th section kind compiles silently and renders nothing.
- **I-2 (degenerate featured-without-rails):** rails render only via the featured wrapper (`case "rail": return null`) — a rail without a preceding featured section silently drops; and `rails[0]?.cta.href ?? "#"` can emit a href-less anchor.
- **I-3 (duplicated id/title sources):** ServicePageId re-declared at service-pages.ts:211 (identical to router.ts:36); route-title.ts:71-72 hardcodes titles that exist as `SERVICE_PAGES[…].title`; entertainment-page.ts:43-49 hardcodes a third copy of the id set (with a dead `?? "apple-tv"` fallback). Session-18 touches 4+ places per new id — fix the sources now.
- **I-4 (mobile 390px coverage is no-overflow-only for the service routes):** service-pages.spec runs desktop-only (project filter 1440×900); the standing mobile loop covers overflow but no content pin exists at 390px.
- **I-5 (round-trip guard skips the footer):** site-content.test.ts:411-431 claims "every href this module renders" but walks only NAV_LINKS/STORE_CHIPS/flyouts — FOOTER_GROUPS/LEGAL_LINKS (which now carry the inline service re-routes) are never parseHash-round-tripped.
- **I-6 (sitemap test hardcodes the id list):** sitemap.test.ts:50 iterates literals — at least one of the three specs (sitemap/service-pages/router) should loop `SERVICE_PAGE_IDS`.
- **I-7 (stale unknown-page pin):** router.test.ts:137 pins `#/apple-fitness-plus` → not-found, but the real seeded slug is `apple-fitness` (slugify drops the "+") — the pin works but represents nothing; add a never-real slug pin.
- **I-8 (layering guard samples 4 selectors):** smoke.mjs:167 probes entertainment-hero/chapternav/service-hero/service-promo; any future selector appended after the layer's close (now EOF) would pass. Enumerate the full family list + assert the layer's closing brace is the file tail.

## The cycle's parity feature (D22) — the per-service pages: Apple Arcade + Apple Podcasts

The five remaining services measured (captures under `.scratch/s18/`: icloud/music/arcade/fitness-plus/podcasts.json — 16.5k/11.7k/9k/12.2k/9.8k px). **D22 scope: Arcade + Podcasts** — the two lightest de-seed sweeps (4 sites each per the audit pre-map vs icloud 13 / music 15 / fitness 11), both built on the established renderer grammar. The other three documented as next-cycle candidates: Music (a 4.5k gallery + plan-table grammar, 15 seed sites), Fitness+ (a 113-cta metrics grid, 11 sites), iCloud+ (10 sections/16.5k px + a 19-row plan-comparison table, 13 sites).

Measured anatomy (Apple Arcade — /sg/apple-arcade/, title "Apple Arcade - Apple (SG)", 7 sections):
- **s0 promo+hero:** the ribbon is rgb(51,51,54) (NOT the TV ribbon's black) — copy "Subscribe to iCloud+ and get Apple Arcade and Apple Arcade included."* — actually measured "get Apple Arcade and Apple TV included.*" + "Learn more" #2997ff. Hero: the reference's mark is a wordmark IMAGE (h1 a11y "Apple Arcade is open", 34px/600 #f5f5f7, the span visuallyhidden) — D1: the clone renders the typographic mark + statement. "Get started" pill rgb(255,77,69) bg, #fff text, 17px/600, pad 18px 31px, radius 980 (the Games brand red — a new pill variant).
- **s1 value-props (1043px, light bg):** 6 stacked full-width statements, each `<strong>` 51px/600 rgb(255,77,69) + `<br>` + the continuation at 51px/400 #1d1d1f: "Fun for all. All on iPhone. / Enjoy hundreds of games.", "Play online or offline / across your Apple devices.", "No ads. / No ads. No in-app purchases. No interruptions.", "Share your membership / with up to five people.", "Apple Arcade is only available / with an iCloud+ subscription.*", "Look for the Apple Arcade icon in the App Store and the Apple Games app." — a NEW section kind (the TV statements band was 48px/700 white-on-black centered; this is red-on-light stacked).
- **s2 the games river (2158px, LIGHT bg rgb(245,245,247)):** h2 "Action. Adventure. Puzzles. Let the gaming begin." 90px/600 + intro 17-21px + 1 featured wide card (1080×334: art + "Adventure" genre 24px/600 #fff + "Sneaky Sasquatch" h3 + "Get started" white pill 17px/600 pad 11px 21px → apps.apple.com) + 3 marquee rails × 10 cards (each rail duplicated as 2 cloned ul tracks — the marquee loop; card 377×220: art tile + category badge ("Sports"/"Family"/"Casual"/"Adventure"/"Word"…) + game title, anchor text carries "Get started", link color #0066cc → apps.apple.com with the itscg campaign strings stripped per the established rule).
- **s3 the Games app (1613px, black bg):** h2 "Your new destination for Apple Arcade." 90px/600 + intro p 24px #fff ("The Apple Games app puts all your games…") + three feature bullets 17px #86868b ("Game your way." / "Play with friends." / "Explore endless titles." each h3-head + copy) + "Learn more" pill 980px → games.apple.com (external, measured).
- **s4 devices (534px):** "Play across your devices." + 5 devices (iPhone, iPad, Mac, Apple TV 4K, Apple Vision Pro) — the devices grammar.
- **s5 FAQ (851px):** 9 rows (the accordion grammar; full answers captured in arcade-gap.json).
- **s6 closing (538px):** "All the storage you need. Now with Apple TV and Apple Arcade included.*" + "Learn more" → #/info/icloud (the closing grammar).
- Footnotes: 4 (* iCloud requirements, 1 Game Center/OS, 2 availability, 3 controllers).

Measured anatomy (Apple Podcasts — /sg/apple-podcasts/, title "Apple Podcasts - Apple (SG)", 5 sections):
- **s0 hero (black bg, the Books family shape):** mark h1 "Apple Podcasts" 17px/600 + statement h2 "Listen, watch or read. Now we're talking." 72px/600 #fff + intro 21px #fff with THREE inline footnote markers (video,1 … Enhance Dialogue,2 … on the go.3) + "Open the app" pill: bg rgb(251,251,253), text rgb(169,69,227) (the Podcasts brand purple), 17px, pad 18px 31px, radius 980 — a new pill variant; reference href is a `podcasts://` scheme link (the Books `ibooks://` D21 precedent — route to the services hub, documented deviation).
- **s1 rails (1068px, black bg):** h2 "Hand-picked. For every passion." 72px/600 + intro + 2 marquee rails × 12 cards (dedup: 4 uls = 2 unique × 2 cloned tracks; card 195×244 portrait: art + "Listen now" affordance + show title + artist — e.g. "Global News Podcast / BBC World Service" → podcasts.apple.com campaign strings stripped). NO featured cards — standalone rails (the I-2 fix becomes load-bearing).
- **s2 the feature band (4691px, black bg):** 7 unique blocks (the capture shows "Personalised discovery." twice — a desktop/mobile DOM duplicate, and the h2 text joins without the space: an inline icon artifact — normalized per the S14-3 lesson), each h2 51px/600 #fff + 21px copy with inline footnote markers (1,2,4,5,6): "Hello, video.", "Transcripts put it all in writing.", "Precise audio control. You heard that right.", "Catch up on your commute.", "Subscribe for even more of what you love.", "Personalised discovery.", "Share your voice. Find your audience." — a NEW section kind (the band). The reference's device mocks (video player, transcript, CarPlay…) are images — D1: text-only blocks, the Books experience precedent.
- **s3 devices (1118px, light bg):** "Stories that go everywhere." 72px/600 #1d1d1f + 8 devices (iPhone, CarPlay, HomePod, Mac, iPad, Apple Watch, Apple TV 4K, Apple Vision Pro) 24px/600 + "More places to listen." 32px/700 + podcasts.apple.com link (external).
- **s4 FAQ (1240px):** 11 rows + footnote 7.
- Footnotes: 7 (video requirements, Enhance Dialogue, account/data, transcripts, CarPlay, subscriptions, +1).

Routing decisions (D22, both documented as deviations in the model comments): the Arcade hero's "Get started" reference href is the in-page anchor `#section-tryitfree` (a modal-notify target — not web-navigable in the SPA hash router) → routes to `#/info/icloud` (the page's own subscription model: Arcade requires iCloud+ — the FAQ's own answer); the Podcasts hero's "Open the app" `podcasts://` scheme link → the services hub (the Books ibooks:// precedent); external card/CTA links keep the measured destinations with campaign strings stripped; the Games-app "Learn more" → games.apple.com (external, the established external pattern).

## S18-* task list (TDD order)

- S18-1 (fix commit, the audit hardening — each RED-able where applicable):
  L-3 the shared MarqueeRail extraction (src/components/MarqueeRail.tsx; both renderers keep their exact aria-labels via a prop — the entertainment e2e pins must pass unchanged); L-2 the route-title service-case unit pin; L-4 the sitemap total pin `toHaveLength(612)`; I-1 the `never`-assertions in both switches; I-2 rails render standalone (a rail section with its own heading/intro/theme renders without a featured wrapper — the degenerate `?? "#"` anchor goes conditional); I-5 the site-content round-trip walks FOOTER_GROUPS + LEGAL_LINKS; I-6 the sitemap spec loops `SERVICE_PAGE_IDS`; I-7 a never-real unknown-slug pin; I-8 the layering guard enumerates the full family list + asserts the layer's closing brace is the compiled CSS tail; L-1 the five stale doc figures.
- S18-2 (D22 seam, RED first): service-pages.ts — the id/title source unification (I-3: import ServicePageId from router; ServicePages as a Record; SERVICE_PAGE_TITLES derived from SERVICE_PAGES), the hero intro → parts array (the Books model migrates mechanically), the hero `pill` field ("white"|"blue"|"red"|"purple"), the featured gains heading/intro/theme/wide/ctaLabel (tagline optional), the rail gains heading/intro/theme + cta nullable, the rail card gains badge/subtitle/cta, the NEW `valueprops` kind (red 51px heads + dark tails), the NEW `band` kind (51px h2 + parts-array copy), the features gains intro/cta — then APPLE_ARCADE_PAGE + APPLE_PODCASTS_PAGE (the full measured models) + the spec: the model pins, card counts (1 featured + 3×10 rails; 2×12), href round-trips, the text-fidelity tier, the FAQ counts (9/11), the device counts (5/8), the footnote counts (4/7), the track-duplication invariant, the NBSP/normalization guard.
- S18-3 (router seam): SERVICE_PAGE_IDS + case labels + routeHref.service round-trips (router.spec); route-title derives from the model (the S18-2 unification) — the service case pins assert "Apple Arcade - Apple (Singapore)" / "Apple Podcasts - Apple (Singapore)"; App.tsx case (none needed if the existing ServicePage case dispatches on the route id — verify).
- S18-4 (renderer): ServiceSections.tsx — the valueprops + band renderers, the featured wide variant (1080×334 banner, genre 24px, the white Get-started pill), the standalone rails, the rail card badge/subtitle/cta, the new `.service-pill-red` (#ff4d45, #fff text) + `.service-pill-purple` (#fbfbfd bg, #a945e3 text), `.service-rails-light` (#f5f5f7 bg, dark text), the valueprops CSS (51px red/dark two-line statements), the band CSS (51px/600 h2 + 21px parts) — ALL inside `@layer components` (the S17-1 lesson, guarded by the extended smoke probe).
- S18-5 (the de-seed sweep, arcade + podcasts): entertainment-page.ts:117/:186 (chapters + Arcade learnCta), :119/:263 (Podcasts learnCta), site-content.ts:234 (flyout) + :431 (footer) → `routeHref.service(...)`; the ENTERTAINMENT_INFO_LABELS filter auto-drops both slugs (no MARKETING/airpods/accessories seeds — grep-verified by the audit pre-map: 4 sites each); the set-equality guards flag their expectation updates; the entertainment e2e extends the chip href pins (+2).
- S18-6 (sitemap): +2 service −2 info = 612; the service-enumeration case loops SERVICE_PAGE_IDS (I-6); the total pin (L-4).
- S18-7 (e2e + smoke): service-pages.spec gains both routes' pins (titles, hero models + pill variants, valueprops, the rails' card counts + badge anatomy, the band blocks, the devices, the FAQ, the closing, the 390px content pin — I-4); a11y.spec ROUTES +2; the mobile no-overflow loop +2; smoke gains the routes' h1 + key sections + the extended layering guard list.
- S18-8. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency; live dev-server verification (both routes render the measured models, the marquee animates and pauses, zero console errors, mobile 390×844 no-overflow).
- S18-9. Screenshots: the two new pages (desktop hero, one rails close-up, one band close-up, mobile hero) appended to the capture script → docs/screenshots/; content verified.
- S18-10. Docs lockstep: README (the per-service paragraph grows to four; the counts), AGENTS/CLAUDE (counts + the L-1 tails), DEPLOYMENT, PAD (v2.7 revision block, the tree, §7.1/§8.1), SKILL (v2.7.0, project_state = session-18), reference-investigation (the D22 deviation row + the gate ledger), worklog Task 130, `.env.example` re-verified (still zero env vars at runtime).
- S18-11. Atomic Conventional Commits on `main` → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 18, against the codebase)

- The slug check: slugify("Apple Arcade") = "apple-arcade", slugify("Apple Podcasts") = "apple-podcasts" (2-word slugs, slugify-safe, ≤130 chars — the S17-9 grammar note).
- The seam grammar accepts both ids without router-grammar change (typed ID sets — router.ts:105-116); the single-segment "service" shape already exists; ONLY the ID set + case labels + the derivation consumers grow.
- The de-seed sweep is the lightest yet: 4 sites per slug (entertainment chapternav + learnCta, flyout, footer), all auto-filtered by ENTERTAINMENT_INFO_LABELS' isInfoRouted filter once re-routed — the set-equality guards in entertainment-page.test + site-content.test flag the updates; NO marketing/airpods/accessories surfaces seed these two slugs (audit pre-map, grep-verified).
- The marquee extraction (L-3) must keep the entertainment e2e pins passing: the shared component's DOM contract (`data-paused`, `entertainment-marquee-toggle`, the aria-label pattern) is unchanged — only the file location + the aria-label prop move. The service rails' positional labels ("Play gallery 1") stay as-is (documented divergence, not worth a pin churn).
- The Books intro migration (pre/footnote/post → parts array) is behavior-neutral: the rendered DOM is identical (string + <sup> sequence); the Books e2e/smoke pins assert visible text, not the model shape.
- Blast radius: src/lib/service-pages.ts (+the models, ~700 lines), src/lib/service-pages.test.ts (+~200), src/components/MarqueeRail.tsx (new, extracted), src/components/EntertainmentSections.tsx + ServiceSections.tsx (the extraction + the new renderers), src/lib/router.ts + router.test.ts (the ID set), src/lib/route-title.ts + route-title.test.ts (derived + pinned), src/lib/entertainment-page.ts + .test.ts, src/lib/site-content.ts + .test.ts (the 4-site sweep), src/lib/sitemap.test.ts (the loop + the total), src/App.tsx (verify-only), tests/e2e/service-pages.spec.ts (+2 routes), a11y.spec.ts (+2), entertainment.spec.ts (+2 href pins), mobile-navigation.spec.ts (+2), tests/e2e/smoke.mjs (+routes + the extended layer guard), scripts/capture-screenshots.sh (+shots), src/index.css (+~120 inside the layer). Zero config changes; zero dependency changes.
- Count lockstep will move: unit 19 files/239 → 19/≈265 (the seam + route-title + sitemap + site-content pins), e2e 93 → ≈105 (a11y +2, service +2 pages' pins, entertainment +2), smoke 65 → ≈72, sitemap 612 (unchanged — +2 service −2 info; info 567 → 565), build grows with the seam payload (measured at gate time). The S18-10 sweep covers all six docs in the same commits.

# Session 19 (the operator's standing cycle — input logs docs/session_23.md + session_24.md, pulled HEAD 3f31241 = the session-18 tree + the session-18 log paste)

## Audit findings (session 19, read-only subagent, web-application methodology, `skills/` excluded; range 9ab7361..948c8e9 + the baseline)

**0 Critical / 0 High / 4 Medium / 6 Low / 8 Info.** The baseline gates byte-matched the docs (lint 0+3, typecheck ×2, unit 19/253, build 645.67 kB/166.42 kB, e2e 101/101, smoke 88/88, sitemap 612 md5-stable). Mobile nav re-verified byte-equal at 390×844 (bar 48px; Search 246 / Bag 294 / Menu 342; panel top=48 h=796 rgba(22,22,23,.98); 11 rows + 11 expanders, independent toggles; sub-link navigates + unmounts; zero overflow on home + services + all four per-service routes; zero console errors; no Tailwind v4 defect). Unlike session-17's guardrail-only ledger, **the D22 increment shipped four real fidelity defects** — all verified against fresh live captures this cycle:

- **M-1 (Arcade FAQ dropped paragraphs):** rows "What games are included?" and "What if I'm already subscribed…" each measure THREE paragraphs live (re-captured this cycle; the shipped model carries only the first). Footnotes "2"/"3" dangle — defined, referenced nowhere. Row "Can I play with a controller?" concatenates the cta's label into the answer ("…require one. Learn how to connect a wireless controller" — no terminal punctuation, the label renders twice).
- **M-2 (Podcasts rail cards corrupted):** rail 2's cards render "The Joe Rogan ExperienceExplicit" / "凹凸电波Explicit" with the artist subtitles lost (the generator flattened the badge into the title and the badge text into the subtitle slot — the S14-3/S18 join class, this time inside the card anatomy).
- **M-3 (Podcasts hero wrong anatomy):** the model ships `theme: "dark"` (the TV family: 34px mark / ≤64px statement) but both s18 probes measure h1 17px/600 + h2 72px/600 (the Books light family shape, dark ink on the light canvas) — the docs describe the measured shape, the code contradicts them.
- **M-4 (the rails grouping walk drops/doubles rails on two unshipped shapes):** `[hero, rail, rail, featured, rail, faq]` silently DROPS the leading standalone run (the featured branch resets `pendingStandalone` without flushing); `[featured, rail, featured, rail, faq]` renders rail 3 TWICE (the global `railsAfterFeatured` set is never bounded at the second featured). No shipped model triggers either, but the next three pages (iCloud+ 10 sections, Music, Fitness+) are exactly the multi-featured shapes.
- **L-1:** "Fruit Ninja.1" — an inline footnote digit flattened into the features copy (the capture models `{footnote:"1"}`; `ServiceFeature.copy` is a plain string, violating the seam's own never-inline-digits rule).
- **L-2:** the Arcade promo renders `#000` (`.service-promo`), not the measured rgb(51,51,54).
- **L-3:** the Podcasts rail cards render the TV-family 378×212 landscape tiles, not the measured 195×244 portrait.
- **L-4:** dead class `.service-valueprop-gap` (rendered span, zero CSS rules).
- **L-5:** five stale in-file comment blocks (service-pages.ts:4-10 + :806-812, router.ts:176-177, sitemap.ts:36-38, ServicePage.tsx:5-7, SKILL.md:51).
- **L-6:** DEPLOYMENT.md:19-20 still enumerates "the 2 per-service pages" (4 shipped; 5 after D23 — fixed once in the docs commit with the final count).
- **I-1..I-8:** recorded for the plan; I-4 (the fidelity guard cannot catch the M-2/L-1 classes — `/Explicit$/` titles, `[a-z]\.\d$/` copy) and I-7 (the unreachable `SERVICE_CHIPS ?? "apple-tv"` fallback) are fixed this cycle; I-1/I-2/I-3/I-5/I-6/I-8 stay documented decisions (the audit verified them as no-real-gap).

## The cycle's parity feature (D23) — the per-service page: Apple Fitness+

The three remaining services re-measured in full this cycle (structured captures under `.scratch/s19/`: icloud 10 sections/15.3k px, music 7/10.3k, fitness-plus 8/11.3k). **D23 scope: Apple Fitness+** — the lightest de-seed sweep (11 live seed sites vs music 13 / icloud 14), and the page sits on the established grammar (dark hero lockup, rails, FAQ accordion, closing band) with only one genuinely new section kind (the pricing tiles). Landing ONE page is deliberate: the audit's four Mediums are this cycle's other payload, and the session-18 lesson (two pages landed with four fidelity defects shipped) sets the pace. Music (the 59-card gallery + the plan-table kind shared with iCloud+) and iCloud+ (the 19-row comparison-table kind, 14 seeds) are recorded as next-cycle candidates with their captures in place.

Measured anatomy (/sg/apple-fitness-plus/, title "Apple Fitness+ - Apple (SG)", 8 sections, light page on the white body):
- **The ribbon:** plain text "Find it in the Fitness app." 14px #1d1d1f on #f5f5f7 (52px strip) — the only promo in the family with NO cta and NO footnote.
- **s0 hero:** the dark #1d1d1f lockup band (NOT TV's #000): the reference's mark is a wordmark IMAGE (h1 "Apple Fitness+" a11y-hidden) — D1: the typographic mark + statement, the Arcade precedent. Statement "Gets you moving. Keeps you going." 64px/700 #fff. Pill "Try it free*" — the Fitness brand green rgb(170,255,0) bg, #1d1d1f text, 17px/600, pad 17px 30px, radius 980 → fitness.apple.com/sg/subscribe (campaign-stripped). Below the lockup (white canvas): the phone mockup (D1: image, skipped) + three 28px/600 #86868b intro statements (strong heads + tails, footnote 1 on the third) + the pricing tiles pair (21px/600 #1d1d1f heads "Three months free"/"One month free", 17px #6e6e73 copy with footnote 2 / *, mini green pills 14px pad 8px 16px radius 28: "Shop now" → /sg/shop/goto/store → the clone's store route; "Try it free" → fitness.apple.com).
- **s1 (white):** "Find a routine that works for you. And with you." 56px/700 + two 1100×512 tiles (video headers — D1 skipped): "Custom Plans that just get you." + 19px copy (footnote 3) / "Get personalised recommendations in For You." + 19px copy. Maps to the `features` kind (theme light) with the L-1 parts extension made load-bearing.
- **s2 (white):** "Metrics that keep you on track." 56px/700 + three 19px #86868b intro paragraphs (strong heads, footnote 1) + the progress mockup (D1 skipped) + THREE trainer marquee rails: 28 + 14 + 14 unique cards (340×220, trainer name captions 14px #1d1d1f, hrefs fitness.apple.com/sg/trainer/…). Art: the reference ships photo key art over a uniform rgb(221,221,221) placeholder — no per-card inline palette hints exist, so the cards carry an ORIGINAL curated Fitness-family palette (the documented D1 deviation, deterministic per card).
- **s3 (white):** "More ways to make your move." 56px/700 + intro + TWO activity rails × 6 (Cycling, HIIT, Kickboxing, Yoga, Rowing, Pilates / Meditation, Strength, Treadmill Run, Dance, Core, Mindful Cooldown — 200×230 white icon tiles, NON-linked cards).
- **s4 (white):** "Join Fitness+ on Instagram for even more inspiration." 56px/700 (an h3 on the reference; modeled as the band head) + copy 19px #86868b + "Follow @applefitnessplus" mini green pill → instagram.com/applefitnessplus/ + ONE marquee rail × 14 art tiles (190×190, all → instagram.com/applefitnessplus/, igsh stripped).
- **s5 (white):** the pricing tiles pair again + "Find Apple Fitness+ on your favourite devices." 56px/700 + 4 devices (iPhone, iPad, Apple TV 4K, Apple Watch).
- **s6 (white):** FAQ 13 rows (one with 2 paragraphs — joined per the TV Q5 convention; row 3 carries footnote 1; row 5's "here" → support.apple.com external, campaign-stripped; row 6's "apple.com/sg/family-sharing" → the info page, the Arcade iCloud+ precedent).
- **s7 closing (light #f5f5f7 band):** the Apple Music wordmark (image on the reference — D1: the typographic mark) + "Access over 100 million songs. Save and download Fitness+ playlists." 32px/600 #1d1d1f + the dark pill "Try Apple Music free" (marker 4) → music.apple.com/sg/subscribe (stripped) + "Learn more" → #/info/apple-music (the Arcade-closing convention; flips when Music lands).
- **Footnotes:** 5 (marker *, 1, 2, 3, 4 — full texts captured).

Routing decisions (D23, documented): the hero pill and both "Try it free" pills keep the measured fitness.apple.com destinations stripped; "Shop now" routes to the clone's store route (routeHref.store() — the /sg/shop/goto/store destination); the s4 follow + ig cards keep instagram.com with the igsh tracking string stripped; the FAQ row 6 internal link routes to the info page (family-sharing is not a clone route — the Arcade iCloud+ precedent); the s7 "Learn more" routes to the Apple Music info page (no new info slugs — the label is already seeded at 13 sites, the no-new-slugs guard holds).

## S19-* task list (TDD order)

- S19-1 (fix commit — the D22 fidelity debt, each RED-able where assertable):
  M-4 the grouping walk: `railsForFeatured: Map<number, number[]>` bounded per featured + flush `pendingStandalone` when entering the featured branch; hostile-sequence unit tests rendered through ServiceSections (both shapes above). M-1: Arcade FAQ rows 1/6/7 restored to the live-captured three-paragraph texts (joined per the TV Q5 convention), footnote fields set ("2", "*", "3"), the controller row's cta label out of the answer string; pins on the full restored text. M-2: the two Podcasts cards re-modeled (title/badge/subtitle correctly split). M-3: the Podcasts hero `theme: "light"` (the measured 17px/72px Books shape, dark ink on the light canvas); the e2e pin extended to the hero scale. L-1: `ServiceFeature.copy` → `readonly ServiceTextPart[]` (the Books/Arcade models migrate mechanically; the Podcasts band's features unaffected); the "Fruit Ninja." + `{footnote:"1"}` split restored. L-2: the promo `theme` field ("ink" → rgb(51,51,54)) for the Arcade strip. L-3: the rail `artSize` field ("portrait" for the Podcasts band — 195×244). L-4: the dead `.service-valueprop-gap` span deleted. L-5: the six stale comment blocks re-worded. I-4: the fidelity guard extended (`/Explicit$/` on titles, `/[a-z]\.\d$/` on copy). I-7: the unreachable SERVICE_CHIPS fallback deleted. I-5: the four "#/entertainment" literals → routeHref.entertainment.
- S19-2 (D23 seam, RED first): service-pages.ts — the grammar grows additively: promo `theme` + nullable footnote/cta (the Fitness ribbon has neither); hero `theme: "ink"` (#1d1d1f) + `pill: "green"` (#aaff00); features copy → parts (S19-1); rail card `href: string | null` (non-linked activity cards) + title nullable-with-aria (the art-only ig cards); rail `artSize`; the standalone-rails cta renders with the head block (the measured position); the closing kind gains `mark` + `link`; the NEW `pricing` kind (statements: parts arrays + tiles: head/copyParts/cta with the mini-pill). Then APPLE_FITNESS_PAGE — the full measured model above, generated from the captures (the parts extractor keeps footnote markers separate; hrefs campaign-stripped) + the spec: section-sequence pin, the hero/pricing/rails/FAQ/footnote pins, the 28+14+14 trainer card counts + name pins, the 12-activity pin, the href round-trips, the never-inline-digit tier, the track-duplication invariant.
- S19-3 (router seam): SERVICE_PAGE_IDS + "apple-fitness"; route-title derivation (the pin asserts "Apple Fitness+ - Apple (Singapore)"); App.tsx case (dispatches on the ServicePage route id — verify no change needed); routeHref.service("apple-fitness") round-trip pin; the stale never-real `#/apple-fitness-plus` pin flips to a positive `#/apple-fitness` pin.
- S19-4 (renderer): ServiceSections.tsx — the pricing renderer, the promo/hero/features/rail/closing extensions, the nullable-href card wrapper (div vs a), the standalone-cta position; ALL new CSS inside `@layer components` (the S17-1 lesson, byte-verified by the extended smoke guard): `.service-promo-ink`, `.service-hero-ink`, `.service-pill-green`, `.service-pricing-*`, `.service-rail-portrait`, `.service-closing-light` + the light closing band tokens.
- S19-5 (the de-seed sweep, 11 sites): entertainment-page.ts:123 (chapternav chip) + :231 (learnCta), site-content.ts:237/:377/:382 (flyout rows) + :438 (footer), marketing-pages.ts:788/:908 (Watch chapternav + directory) + :1274 (MARKETING_INFO_LABELS entry removed), accessories-category-pages.ts:488/:1005 (promo band + INFO_LABELS entry removed) → all `routeHref.service("apple-fitness")`; the set-equality guards flag their expectation updates exactly as planned; sitemap +1 service −1 info = 612 idempotent (info 565 → 564).
- S19-6 (e2e + smoke + a11y + mobile): service-pages.spec gains the Fitness pins (title, hero model + the ink canvas + green pill, the pricing band, the rails' card counts + trainer names, the activity rails, the FAQ, the closing cross-sell, the 390px content pin); a11y.spec ROUTES +1; the mobile no-overflow loop +1; smoke +the route's h1 + key sections + the layering guard's selector list extended with the new classes; entertainment.spec's chip href pin +1.
- S19-7. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency; live dev-server verification (the page renders the measured model at 1440×900 + 390×844, the marquees animate + pause, zero console errors, zero horizontal overflow).
- S19-8. Screenshots: the Fitness page (desktop hero, the trainer rails close-up, the pricing band, the mobile hero) appended to the capture script → docs/screenshots/; content verified.
- S19-9. Docs lockstep: README (the per-service paragraph grows to five; the counts), AGENTS/CLAUDE (counts + the L-5/L-6 tails), DEPLOYMENT (all figures + the route enumeration fixed once with the final count), PAD → v2.8 (the revision block, the tree, §7.1/§8.1), SKILL → v2.8.0 (§2 figures, Appendix B project_state = session-19), reference-investigation (the D23 deviation row + the audit/parity/gate ledger rows — live-tense rows only), worklog Task 131, `.env.example` re-verified (still zero env vars at runtime).
- S19-10. Atomic Conventional Commits on `main` → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 19, against the codebase)

- The slug: slugify("Apple Fitness+") = "apple-fitness" (the + drops — the same S17-9 grammar note the audit's I-7 flagged; the router's unknown-page pin must flip from apple-fitness-plus to the real apple-fitness positive pin).
- The router seam accepts the id without grammar change (typed ID sets — SERVICE_PAGE_IDS + the union consumer compile-forces the model, route-title, sitemap, entertainment SERVICE_CHIPS to stay in sync).
- The de-seed map (11 sites) was independently re-verified by the audit subagent AND this cycle's own grep — no apple-fitness seed outside the 11; the marketing Home directory does not seed it (unlike icloud/music).
- The standalone-rails cta position change (below → with the head) affects no shipped model (the Podcasts standalone band carries cta: null on both rails) — grep-verified; the e2e pin for the Podcasts band's structure stays green.
- The closing kind extension (mark + link) is additive; TV/Books/Arcade/Podcasts models keep their shape (no mark/link fields).
- Blast radius: src/lib/service-pages.ts (+~420 lines), src/lib/service-pages.test.ts (+~180), src/components/ServiceSections.tsx (+~130 modified), src/lib/router.ts + router.test.ts, src/lib/route-title.ts + route-title.test.ts, src/lib/entertainment-page.ts + .test.ts, src/lib/site-content.ts + .test.ts, src/lib/marketing-pages.ts + .test.ts, src/lib/accessories-category-pages.ts + .test.ts, src/lib/sitemap.test.ts, src/App.tsx (verify-only), tests/e2e/service-pages.spec.ts, a11y.spec.ts, entertainment.spec.ts, mobile-navigation.spec.ts, tests/e2e/smoke.mjs, scripts/capture-screenshots.sh, src/index.css (+~140 inside the layer). Zero config changes; zero dependency changes.
- Count lockstep will move: unit 19/253 → 19/≈290 (the D23 model pins + the hostile grouping tests + the fidelity-guard extension + the de-seed expectation updates), e2e 101 → ≈110, smoke 88 → ≈95, sitemap 612 (unchanged: +1 service −1 info, info 565 → 564), build grows with the seam payload (measured at gate time). The S19-9 sweep covers all six docs in the same commits.

## Audit findings (session 20, read-only subagent, web-application methodology, `skills/` excluded; range 3f31241..74e5a69 — the session-19 fix + D23 increment)

0 CRITICAL / 0 HIGH / 4 MEDIUM / 8 LOW / 4 INFO. Every Medium was re-verified LIVE this cycle before planning the fix (fresh playwright DOM/geometry captures against https://www.apple.com/sg/apple-fitness-plus/ with the locale cookie `as_loc=SG` suppressing the region overlay — the s19 captures carried the overlay, which is why the top-of-page anatomy went unmeasured; captures under `.scratch/s20/`).

- M-1 (VERIFIED live): the Fitness+ promo ribbon renders color-inverted — the family default `.service-promo` (#000 strip, #f5f5f7 text) where the reference's `ribbon ribbon-fitness-plus` band is a 52px LIGHT `rgb(245,245,247)` strip with 14px/400 dark text and a 34×34 figure icon (the green Fitness ring glyph) + P centered at the container. The model carries no `theme`, and no light promo theme exists.
- M-2 (VERIFIED live): the reference's `ac-localnav` brand row (between the globalnav and the ribbon) is not modeled at all — 52px at 1440 (48px at 390), `position: sticky`, wordmark link "Apple Fitness+" 21px/600 black at the container's left edge (x=230) + an `ac-ln-button` pill "Try it free*" 12px/400 black-on-green rgb(170,255,0), pad 3px 10px, radius 980px, at the container's right edge (x=1128), href fitness.apple.com/sg/subscribe?itsct=fit-nav. When stuck it paints the standard near-white rgb(251,251,253) scrim (`ac-ln-sticking`). The shipped page jumps straight from the black promo into the ink hero.
- M-3 (VERIFIED live): the closing footnote "4" renders as a sup ON THE HEADING; the reference carries it INSIDE the pill anchor — innerHTML `Try Apple&nbsp;Music free<sup class="footnote footnote-number">4</sup>`, pill 17px, bg rgb(29,29,31), pad 11px 21px, radius 980px, h=44. TV/Arcade's reference closings carry their "*" ON THE HEADING (a 40px anchor link at x=653) — the position is per-page in the reference, so the fix must be a per-model field, not a global move.
- M-4 (VERIFIED live): the closing head ships the family `700 clamp(32px, 3.6vw, 48px)` (48px at 1440) where the reference measures 32px/600 at 1440 and 24px/600 at 390 — the D23 row of reference-investigation already documents "32px/600", so this is documented-but-unshipped debt.
- F-1 (NEW, measured during the M-4 verification — the same family, pre-existing D21/D22 debt): the TV + Arcade reference closings measure head 40px/700 at 1440 (28px at 390 — a clamp(28px, 2.78vw, 40px) family) where the shipped default renders 48px; their "Learn more" pills measure pad 8px 16px (TV, h=36, 17px/500) and pad 11px 21px (Arcade, h=44, 17px/500) where the shipped `.service-closing-pill` is 18px 31px/600. Fixing the closing head/pill scale family-wide while the closing grammar is being extended for M-3/M-4 — the measured data is in `.scratch/s20/` (tv-1440/tv-390/arcade/final captures).
- L-1 (verified): marketing-pages.ts:908 — the Education directory entry indented at 14 spaces (the de-seed edit's residue) vs its siblings' 8.
- L-2/L-3 (verified): the stale "four measured pages" comment above ServicePages and the stale test title "models the four page ids" — both list/cover five.
- L-4 (verified): the e2e D23 describe block's bodies indented 2 spaces inside `test(...)` (file convention 4).
- L-5 (verified): the D23 CSS block indented 2 spaces inside `@layer components` vs the siblings' 0.
- L-6 (verified, latent): the rail React key `rail.cards[0]?.href ?? rail-${i}` collides when two rails in one group share a first-card href — always suffix `-${i}`.
- L-7 (verified, latent): the standalone-rails group cta renders inside the `head.heading ?` block — a group whose first rail has no heading silently drops its cta. Hoist the cta render out (no shipped shape changes: every standalone group's first rail carries a heading).
- L-8 (VERIFIED live): the closing "Learn more" ships as a 17px underlined text link; the reference is an outlined capsule — 1px border rgb(29,29,31), pad 11px 21px, radius 980px, 17px/400, no underline. The `link` field is Fitness-only (added D23), so the fix is ripple-free.
- I-1 (verified): the unreachable `?? -1` in the standaloneRails walk entry (guarded by `length > 0`).
- I-2 (verified): the featured band's aria-label fallback "Apple Originals" is a TV-specific string as the family default — make it an optional `aria` field on the featured section (the TV model pins its own label), fallback "Gallery" (the standalone convention). No e2e pin on the label (grep-verified).
- I-3 (verified, pre-existing): scripts/capture-screenshots.sh hover selectors `nav aref*="entertainment"]` / `nav aref="#/home"]` (missing `[h`) — shots 11/12/14/15 hover nothing. Fix the four selectors.
- I-4 (verified): the Fitness FAQ row 7 answer joins its captured paragraphs with three spaces ("popular activities.   You can") — HTML collapses it, but the model string carries it; collapse to one space.

## The cycle's parity feature (D24) — the per-service page: Apple Music

The D24 decision: **Music** (10.3k px, 13 seed sites, the plan-table grammar shared with iCloud+ and the 59-element album gallery) over iCloud+ (15.3k px, 14 sites, the all-light CSS family + the biggest image-tile mosaics — the heaviest page, left as the final chip). The localnav + ribbon + closing grammar this cycle's fixes land is exactly what Music's page also carries (its own localnav + ribbon + closing cross-sell), so the fix tree and the feature share the seams; iCloud+ remains the last candidate with its all-light family. The s19 captures (`.scratch/s19/music-detail.json`: 7 sections — 702/677/4526/1479/1117/1249/527 px, hero, ribbon, footnotes, noteBlocks) are the starting point; the D24 measurement phase completes them (the localnav, the plan-table family, the album gallery, the hero, the closing).

The de-seed map (16 sites, grep-verified this cycle — the plan-validation pass caught the three infoLink sites the initial grep missed): the re-routes — site-content.ts:222 (the TV "More from" flyout list entry) + :235 (the Entertainment flyout row) + :388 (the AirPods "More from" flyout list entry) + :436 (the footer Entertainment group), entertainment-page.ts:122 (the SERVICE_CHIPS entry) + :175 (the Learn CTA), marketing-pages.ts:1248 (the Home directory link), accessories-category-pages.ts:397/:493/:677 (the three promos), airpods-page.ts:74 (the chapternav) + :183 (the promo card), service-pages.ts:1108 (the Fitness closing's "Learn more" — the documented "flips to the service route when Music lands" promise); the label-list removals — marketing-pages.ts:1274 (MARKETING_INFO_LABELS), accessories-category-pages.ts:987 (INFO_LABELS), airpods-page.ts:199 (INFO_LABELS). Sitemap: +1 service −1 info = 612 idempotent again (info 564 → 563).

F-2 (NEW, measured during the de-seed validation — pre-existing, DEFERRED to a next-cycle candidate): the store + category rails' service-editorial cards ("APPLE MUSIC" / "APPLE TV" / "APPLE ARCADE", ~12 cards across the store index + the six category pages) route to their own sentence-slug info pages (the editorialCard derivation) where the reference routes them to the service marketing pages — /sg/apple-music/ and /sg/apple-tv/ confirmed live this cycle; the Arcade card routes to an apps.apple.com Sneaky-Sasquatch link. NOT a Music de-seed site (different info slugs) — recorded in the ledger as the "service-card routing sweep" next-cycle candidate.

## S20-* task list (TDD order)

- S20-1 (fix commit — the D23 fidelity debt + the newly measured closing family, each RED-able where assertable):
  M-1: the promo `theme: "light"` variant (`.service-promo-light`: bg #f5f5f7, 14px #1d1d1f text) + the optional `icon: "fitness"` field rendering the 34×34 ORIGINAL green-rings SVG beside the copy (the Icons.tsx convention, D1: the reference's own icon art is not copied); the Fitness ribbon models both. M-2: the `localnav` page field (wordmark + cta + pill color) + the renderer (52px/48px mobile, sticky below the clone's globalnav at `top: var(--nav-h)` with the near-white rgba(251,251,253,0.92) + blur scrim — matches both the at-rest-over-white and the stuck states) + the Fitness model's wordmark/21px-600/pill-12px-400-black-on-green data + the pins. M-3: the closing `footnoteOn?: "heading" | "cta"` field (default "heading" — TV/Arcade byte-stable; Fitness "cta" renders the sup inside the pill). M-4 + F-1: the closing scale family — the default head corrected to the measured clamp(28px, 2.78vw, 40px)/700 + the pill to the measured pad/fw (a `pillSize?: "small"` for TV's 8px 16px/500; the default 11px 21px/500; the compact variant's head clamp(24px, 2.22vw, 32px)/600 with the pill fw 400) + the `.service-closing-compact` class on Fitness. L-8: `.service-closing-link` → the outlined capsule (1px border, pad 11px 21px, radius 980px). L-1..L-5, I-1, I-4: the cleanups (indentation, stale comments/titles, the triple-space collapse). L-6: the rail key always suffixed `-${i}`. L-7: the standalone cta hoisted above the heading conditional. I-2: the featured `aria` field (the TV model pins "Apple Originals", the fallback "Gallery"). I-3: the four screenshot-script selectors fixed.
- S20-2 (D24 measurement): complete the Music captures — the localnav (wordmark/pill/its own itsct), the ribbon, the hero, the plan-table family (the "Choose the plan" kind), the album gallery's full card list, the closing band, the footnotes — `.scratch/s20/music-*.json`.
- S20-3 (D24 seam, RED first): the grammar grows additively (the plan-table kind + whatever the measurement pins — the gallery, the localnav pill color); APPLE_MUSIC_PAGE generated from the captures (the parts extractor + the mergeParts boundary rule + the campaign-strip classes); the spec: section-sequence pin, the hero/plan-table/gallery/FAQ/footnote pins, the href round-trips, the never-inline-digit tier.
- S20-4 (router seam): SERVICE_PAGE_IDS + "apple-music" (slugify("Apple Music") = "apple-music", no grammar change); the route-title pin; App.tsx verify-only; the ROUTE_RE guard update.
- S20-5 (renderer + CSS): the plan-table renderer + the Music CSS families inside `@layer components` (byte-verified by the smoke layer guard); the localnav reuse.
- S20-6 (the de-seed sweep, 16 sites — the map above); sitemap +1 service −1 info = 612 idempotent (info 564 → 563).
- S20-7 (e2e + smoke + a11y + mobile): service-pages.spec gains the Music pins (title, localnav, ribbon, hero, the plan table, the gallery card count, the FAQ, the closing, the 390px content pin); a11y.spec ROUTES +1; the mobile no-overflow loop +1; smoke + the route's h1 + key sections + the layering guard's selector list; entertainment.spec's chip href pin +1.
- S20-8. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency; live dev-server verification at 1440×900 + 390×844 (the Fitness fixes: the light ribbon + icon, the localnav + its sticky scrim, the closing marker/scale/capsule; the Music page against its captures; zero console errors, zero horizontal overflow).
- S20-9. Screenshots: the Fitness fixes (the localnav + light ribbon band, the corrected closing) + the Music page (hero, the plan table, the gallery, mobile hero) appended to the capture script → docs/screenshots/; the four broken hover selectors fixed (I-3).
- S20-10. Docs lockstep: README (the per-service paragraph grows to six + the counts), AGENTS/CLAUDE (counts), DEPLOYMENT (all figures + the route enumeration), PAD → v2.9, SKILL → v2.9.0, reference-investigation (the D24 row + the M-1..M-4/F-1 remediation notes + the audit/parity/gate ledger rows), worklog Task 132, `.env.example` re-verified (still zero env vars at runtime).
- S20-11. Atomic Conventional Commits on `main` (fix → feat → docs → docs log) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 20, against the codebase)

- The localnav seam: ServicePageData gains the optional `localnav` field rendered by ServiceSections BEFORE the sections map (the reference's ac-localnav is page-level chrome outside main — the renderer's fragment top is the correct clone analogue). The clone's globalnav is sticky at top:0 z-50, so the localnav sticks at `top: var(--nav-h)` with the scrim — matching both reference states without scroll-state JS.
- The closing family blast radius: TV (470) + Arcade (703) + Fitness (1103) are the only `kind: "closing"` sections (grep-verified). TV/Arcade keep their marker position (default "heading"); their head/pill scale corrections are pure CSS (no model change) with the pill variant field only on TV ("small"). No e2e pin currently asserts the closing head size or pill pad (grep-verified) — the new pins land with the fix.
- The promo light theme is additive (theme: "ink" | "light"; the default stays #000) — TV/Books/Arcade/Podcasts promos byte-stable. The `icon` field is Fitness-only; the ring glyph is original SVG (the D1 rule).
- The Music de-seed map (16 sites) was grep-verified across BOTH info helpers — `info("Apple Music")` (5 callers) AND `infoLink("Apple Music")` (3 callers, the flyout lists — the sites the initial 13-count missed) — plus the `#/info/apple-music` literals (6) + the SERVICE_CHIPS entry + the three label-list removals. The marketing Home directory + the accessories/airpods INFO_LABELS entries follow the D23 label-removal convention. The Fitness closing link flip (service-pages.ts:1108) is the documented D23 promise.
- Blast radius: src/lib/service-pages.ts (+ the localnav field + the closing/promo/featured grammar extensions + APPLE_MUSIC_PAGE), src/lib/service-pages.test.ts, src/components/ServiceSections.tsx (+ the localnav renderer + the plan-table kind + the closing/promo/rail refinements) + ServiceSections.test.tsx, src/lib/router.ts + router.test.ts, route-title (derived), src/lib/entertainment-page.ts + .test.ts, site-content.ts + .test.ts, marketing-pages.ts + .test.ts, accessories-category-pages.ts + .test.ts, airpods-page.ts + .test.ts (the first AirPods de-seed since D12 — its set-equality guard will flag ROUTE_RE exactly as planned), src/lib/sitemap.ts + .test.ts, src/pages/ServicePage.tsx (verify-only), tests/e2e/service-pages.spec.ts + a11y.spec.ts + entertainment.spec.ts + mobile-navigation.spec.ts + smoke.mjs, scripts/capture-screenshots.sh, src/index.css (inside the layer). Zero config changes; zero dependency changes.
- Count lockstep will move: unit 20/276 → ≈20/300+ (the localnav + closing-family pins + the D24 model pins + the guard updates), e2e 106 → ≈112+, smoke 98 → ≈104+, sitemap 612 (unchanged: +1 service −1 info, info 564 → 563), build grows with the Music payload (measured at gate time).

## Audit findings (session 21, read-only subagent, web-application methodology, `skills/` excluded; range 74e5a69..feac9c1 — the session-20 fix + D24 increment)

0 CRITICAL / 0 HIGH / 11 MEDIUM / 9 LOW / 4 INFO — the heaviest data-integrity load in the cycle history (the D24 model was written with uncaptured/approximated data on 8 of 13 footnotes and four bands). Every Medium was re-verified LIVE this cycle before planning (fresh as_loc=SG captures under `.scratch/s21/` — seven Music passes + the D25 iCloud+ measurement set; the s20 footnote captures had truncated markers 3/4/10 at 320 chars, re-captured in full).

- M-1 (VERIFIED): the Shazam "Get the app" href ships `id255` where every s19/s20 capture measures `https://apps.apple.com/sg/app/shazam-find-music-concerts/id284993459`; the unit + e2e specs pin the wrong id.
- M-2 (VERIFIED live, full texts now captured): 8 of 13 Music footnotes (markers 2, 3, 4, 5, 9, 10, 11, 12) ship uncaptured variants where the live page + the captures measure other texts (e.g. marker 2 "…Requires Family Sharing. See apple.com/sg/family-sharing for more information."; marker 9 "…and Apple TV 4K (3rd generation)."; marker 12 "Users in Cameroon, China mainland, …"; marker 5 "latest software" not "latest version"; marker 10 the six-language list + the Pronunciation scripts sentence).
- M-3 (VERIFIED live): the working-with intro is a paraphrase + renders grey — the measured intro is the full three-sentence text ("…across a global stage. Celebrate big moments… MusicKit, RSS feeds, widgets, brand guidelines, badge art and more.") at 17px/400 rgb(245,245,247), not #a1a1a6.
- M-4 (VERIFIED live): the devices band ships 6 names where the reference carries 10 (Apple TV 4K, CarPlay, Android, PC missing) — CarPlay/Android/PC each carry one of the three store links as a 17px sub-link under the 24px/600 name; the fourth link ("Set up your device") sits alone under the 32px/600 "Even more places to get Apple Music." head.
- M-5 (VERIFIED live): FAQ rows 1/6/7 drop their measured second/third paragraphs (the iTunes-library line; the "subscribers using the latest version…" line; the lossless turn-on instructions + the HT212183 line) and all four measured answer links are missing (music.apple.com/sg, "Type to Siri" → /sg/accessibility/hearing/, support.apple.com/en-sg/HT212182|HT212183). NEW during the live pass: the dark-theme answer text renders #a1a1a6 where the reference measures rgb(245,245,247).
- M-6 (VERIFIED live): the six-block band flattens the measured per-block alternation — "Music Discovery", "Apple Music Sing" and "Shared Listening" measure rgb(29,29,31) eyebrow+statement (LIGHT panels) with copy rgb(110,110,115) at 21px/600; the dark panels measure rgb(245,245,247) with copy rgb(134,134,139) at 21px/600. Shipped: uniform #6e6e73 eyebrow, #f5f5f7 statement, 21px/400 #a1a1a6 copy.
- M-7 (VERIFIED live): the trial tiles' CTA ships the Fitness brand-green mini-pill; the measured Music pills are near-white capsules (bg rgb(245,245,247), #000 text, 17px/400, pad 11px 21px, radius 980px). NEW during the live pass: the tile heads measure 17px/600 (shipped 21px), the tile copy carries a bright 28px/600 lead line ("One month free") + 28px/600 rgb(134,134,139) copy (shipped 17px/400), and the reference's "Compare plans" link (21px/600 #2997ff, href #plans, sibling of the band head) is missing entirely.
- M-8 (VERIFIED live): the Music localnav ships the Fitness light band on the dark page — the measured anatomy is `ac-localnav-dark`: the transparent band over the black canvas (rgb(17,17,17) stuck scrim), the white 21px/600 wordmark, the near-white pill bg rgb(245,245,247) with black 12px/600 text (L-8's first half).
- M-9 (VERIFIED live): the devices head measures 70px/600 and the FAQ head 70px/600 (40px/32px at 390 — measured); the shipped dark variants render 40px/48px.
- M-10 (VERIFIED): the rings ribbon figure renders 20×20 where the plan/CSS/e2e comments all claim 34×34 (no size pin exists).
- M-11 (VERIFIED): the S20-1 I-3 fix (the capture script's four broken `nav aref…` hover selectors — shots 11/12/14/15 hover nothing) never shipped despite the 9b01f5f commit message + the plan claiming it (git show lists no capture-screenshots.sh change).
- L-1: AGENTS.md says "98 assertions" (×2 spots) and CLAUDE.md "65-assertion" where the battery runs 109; L-2: AGENTS/CLAUDE say "twenty-eight routes" where a11y.spec routes 27 (+2 mobile = the 29 scans); L-3: README's entertainment paragraph still says "five measured services… (D21 + D22 + D23)"; L-4: service-pages.ts stale comments ("The five measured pages", the header's "other three services (iCloud+, Music, Fitness+)", the stranded docblock above APPLE_MUSIC_PAGE / the SERVICE_PAGES export that lost its comment); L-5: entertainment-page.ts SERVICE_CHIPS comment ("the four measured per-service pages… iCloud+, Music, Fitness+ stay"); L-6: sitemap.test.ts stale title ("enumerates the two per-service pages") + the missing /info/apple-music de-list pin; L-7: the e2e spec header's "the 16/6-device grids, the 11/3-row FAQ accordions" + the D23 describe indent; L-8: the plan-table price 28px/400 #a1a1a6 where measured 28px/600 rgb(134,134,139) + the lead #a1a1a6 where measured rgb(110,110,115); the localnav pill 400 where the Music pill measures 600; L-9: ServiceSections.test.tsx mocks the Fitness closing link with the dead `#/info/apple-music` route + the promised 390px xl-statement pin never landed.
- I-1: router.ts parseHash comment omits D24; I-2: a11y.spec's "carries five auto-scrolling marquees" comment trails (six pages); I-3: ServiceSections.tsx file header scopes the family to session-17 D21 only; I-4: the S20-7 "gallery/closing" pin notes — recorded as N/A in substance (no action).

## The cycle's parity feature (D25) — the per-service page: iCloud+ (the seventh and final chip)

The D25 decision: **iCloud+** (the last candidate — finishing the services chapternav's seven-chip family). Measured in full this cycle (11 passes, `.scratch/s21/icloud-*.json`): the LIGHT localnav (the dark-text band + the blue 12px/400 "Get started" pill, bg #0071e3) with NO ribbon; the light hero (the 28px/600 "iCloud+" eyebrow h1 + the 72px/700 statement + the 28px/600 subhead with its * marker + the blue 17px/400 Get-started pill); the NEW `plans` band ("Find your fit." 56px/700 + the 24px/600 intro with marker 1 + five 28px/600 plan chips — 50GB S$1.48 / 200GB S$3.98 / 2TB S$13.98 / 6TB S$42.98 / 12TB S$84.98, each with its 17px/400 copy + the blue Get-started pill); the "New" promo panel (the 17px/400 eyebrow + the 19px/600 bold-lead copy on #f5f5f7); four mosaic bands (the 80px/700 heads + the bold-lead 19px/600 tiles: 5/6/3/3 tiles — iCloud Photos, Shared Albums + Shared Photo Library, iCloud Drive, iCloud Backup, Restore / Notes, Calendar, Safari, Passwords and Keychain, Contacts, Collaboration / Private Relay + the PDF link, Hide My Email + the generated-email art, HomeKit Secure Video + the cameras link / Apple Invites + the Learn-more link, iCloud Mail, Messages + the 46px text-bubble art); the 56px/700 plan-table ("Choose the plan…" + the 28px/600 lead + six columns — iCloud 5GB Free, 50GB, 200GB, 2TB, 6TB, 12TB — in a horizontal scroll gallery like the reference, with footnote-marked bullets and the five Get-started pills); the 72px/700 FAQ (6 rows, two with second paragraphs + three answer links); the closing two-tile band (Family Sharing / Privacy — 40px/700 white heads + 19px/600 copy + 19px/600 links on original-art coloured tiles, D1); 7 footnotes (markers *, 1–6 — not 22: the s19 capture had counted small-print items). Mobile ladder measured: eyebrow 24px, statement 40px, subhead 21px, plan name/price 24px, mosaic tile 19px, plantable head 28px, FAQ head 32px, band heads 32px, localnav 48px.

The de-seed map (grep-verified both helpers + literals + label lists): the re-routes — site-content.ts:340/:353/:366 (the Mac/iPad/iPhone flyout "iCloud+" entries, the D24 inline-conditional convention), entertainment-page.ts:121 (the SERVICE_CHIPS entry) + :134 (the iCloud+ section's Learn cta) + :304 (the Apple One cta — verified live: the reference routes it to /sg/icloud/), service-pages.ts:428/:566/:663/:674/:799 (the five model cta sites), marketing-pages.ts:399/:557/:767 (the three directory literal hrefs); the label-list removals — service-pages.ts:1462 + marketing-pages.ts:1313. Sitemap: +1 service −1 info = 612 idempotent again (info 563 → 562).

F-2 (the store/category rails' service-editorial cards — the reference routes ~14 of them to the service pages) stays deferred as its own focused next-cycle sweep (its sitemap delta + guards warrant a dedicated pass); F-3 (the per-service localnav sweep for TV/Books/Arcade/Podcasts) likewise (each needs its own top-anatomy measurement).

## S21-* task list (TDD order)

- S21-1 (fix commit — the D24 fidelity debt, each RED-able where assertable): M-1 the id284993459 restoration (model + both pins). M-2 the eight footnote texts (the fresh full captures). M-3 the working-with intro + `.service-partners-dark .service-partners-intro` color → #f5f5f7. M-4 the 10-name devices + the three store-link notes (the `ServiceDevice.link` field) + the single "Set up your device" link + the 32px/600 linksHead. M-5 the three FAQ paragraphs + the four ctas + the dark answer color #f5f5f7. M-6 the per-item `theme?: "light"` on blocks + the corrected copy family (600 weight, per-theme colors). M-7 the dark trial-tile family (17px/600 head, the new `lead` field, 28px/600 two-tone copy, the light capsule pills, the `compare` link with its scroll-to-plans behaviour). M-8 the `theme: "dark"` localnav (`.service-localnav-dark`: the transparent-over-dark band + the 12px/600 near-white pill). M-9 the dark devices/FAQ heads (clamp(32px, 4.86vw, 70px), 40px/32px at 390). M-10 the 34px rings figure + the size pin. M-11 the four screenshot-script selectors (`nav [href…`). L-1..L-9 (the doc counts 109/27, README's six-service paragraph, the stale comments + stranded docblock, the sitemap de-list pin, the e2e header + indent, the plan-price 600/rgb(134,134,139) + the lead rgb(110,110,115), the dead mock href → #/apple-music, the 390px statement pin). I-1..I-3 the comment sweeps.
- S21-2 (D25 measurement): DONE this cycle (`.scratch/s21/icloud-*.json` — the eleven passes above + the reference link-target verification).
- S21-3 (D25 seam, RED first): the grammar grows additively — the hero `markScale: "large"` + `subhead` fields; the NEW `plans` kind (head + intro parts + the five chips); the promo `eyebrow`/`lead`/panel variant; the NEW `mosaic` kind (head + tiles with lead/copy/links/wide/art/head/link); the plantable `cta` goes nullable + the bullets become parts arrays + the scroll-gallery layout; the localnav `pill: "blue"`; APPLE_ICLOUD_PAGE generated from the captures (the parts extractor + the campaign-strip conventions; the icq.icloud.com context hrefs kept verbatim — functional, not tracking).
- S21-4 (router seam): SERVICE_PAGE_IDS + "icloud" (slugify("iCloud+") drops the + — the ROUTE_RE guard updates exactly as the s19 D23 precedent); the route-title pin; App.tsx verify-only.
- S21-5 (renderer + CSS): the plans/mosaic renderers + the plantable scroll row (focusable per the D14 axe lesson) + the hero subhead/markScale + the promo eyebrow/lead + the blue pill variants — all inside `@layer components` (the smoke layer guard's selector list grows).
- S21-6 (the de-seed sweep, 16 sites — the map above); sitemap +1 service −1 info = 612 idempotent (info 563 → 562).
- S21-7 (e2e + smoke + a11y + mobile): the iCloud pins (title, localnav, hero ladder, the plans band, the four mosaic bands, the scroll row, the FAQ, the closing, the 390px ladder); a11y.spec ROUTES +1; the mobile no-overflow loop +1; smoke + the route's h1 + key sections + the layering guard's selector list; entertainment.spec's chip href pin updates.
- S21-8. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency; live dev-server verification at 1440×900 + 390×844 (the S21-1 fixes on the Music page + the iCloud page against its captures; zero console errors, zero horizontal overflow).
- S21-9. Screenshots: the Music fixes (the localnav + trial tiles + blocks alternation + the FAQ links) + the iCloud page (hero, the plans band, a mosaic band, the scroll row, mobile hero) appended to the capture script → docs/screenshots/.
- S21-10. Docs lockstep: README (the per-service paragraph grows to seven + the counts), AGENTS/CLAUDE (the counts), DEPLOYMENT (all figures + the route enumeration), PAD → v2.10, SKILL → v2.10.0, reference-investigation (the D25 row + the S21-1 remediation notes + the audit/parity/gate ledger rows), worklog Task 133, `.env.example` re-verified (still zero env vars at runtime).
- S21-11. Atomic Conventional Commits on `main` (fix → feat → docs → docs log) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 21, against the codebase)

- The blocks theming blast radius: `kind: "blocks"` ships only on the Music page (grep-verified) — the per-item theme field + base-family color correction is Music-only, zero ripple.
- The devices `link` field is additive (nullable); the TV/Arcade/Books/Podcasts/Fitness devices models are string-`note` users and stay byte-stable; the Music links array shrinks 4→1 by the measured anatomy.
- The pricing `lead`/`compare` fields are additive; the Fitness light pricing band is untouched (the green mini-pill keeps its measured light-band anatomy); the dark trial-tile family rides `.service-pricing-dark` overrides only.
- The localnav `theme: "dark"` is additive; the Fitness light localnav stays byte-stable. The pill weight stays 400 on the light family (Fitness's measured green pill) and rides 600 in the dark family only.
- The plantable bullets migration: `bullets: readonly (readonly ServiceTextPart[])[]` — the Music model's ten bullets wrap mechanically; the sitemap seam and the e2e plantable pins update in the same commit (the blast radius is model + renderer + spec only).
- The scroll row (D14 lesson): the plan table's horizontal scroller gets `tabindex="0"` + `role="region"` + `aria-label` — the axe-tier rule that a text-only scroller must be focusable.
- The de-seed map was grep-verified across BOTH info helpers + the `#/info/icloud` literals + the label lists (16 code sites + the test-side pins listed in S21-6); the marketing/accessories INFO_LABELS entries were checked — the accessories/airpods seams carry no iCloud+ entries (grep-verified).
- Blast radius: src/lib/service-pages.ts (the grammar + both models + the INFO_LABELS removal), service-pages.test.ts, src/components/ServiceSections.tsx + ServiceSections.test.tsx, src/lib/router.ts + router.test.ts, route-title (derived), src/lib/entertainment-page.ts + .test.ts, site-content.ts + .test.ts, marketing-pages.ts + .test.ts, src/lib/sitemap.ts + .test.ts, src/pages/ServicePage.tsx (verify-only), tests/e2e/service-pages.spec.ts + a11y.spec.ts + entertainment.spec.ts + mobile-navigation.spec.ts + smoke.mjs, scripts/capture-screenshots.sh, src/index.css (inside the layer), + the doc set (L-1..L-3). Zero config changes; zero dependency changes.
- Count lockstep will move: unit 20/296 → ≈20/310+ (the fix-tree pins + the D25 model pins + the guards), e2e 110 → ≈116+ (the fix pins + the iCloud describe), smoke 109 → ≈115+, sitemap 612 (unchanged: +1 service −1 info, info 563 → 562), build grows with the iCloud payload (measured at gate time).

# Session 22 (the operator's standing cycle — input logs docs/session_29.md + session_30.md, pulled HEAD debffa9 = the session-21 tree + the operator's session-21 chat-log paste)

## Audit findings (session 22, read-only subagent, web-application methodology, `skills/` excluded; range feac9c1..7905d32 — the session-21 fix + D25 increment + the docs sweep)

0 CRITICAL / 0 HIGH / 5 MEDIUM / 4 LOW / 4 INFO — the audit's HIGH was DISMISSED during live verification: **the M-11/I-3 "broken hover selector" lineage (s20 through s22) is a phantom — a tool-display artifact**. The bash tool's result display strips the two-character sequence `[h`, so `a[href` renders as `aref` in every rg/sed/cat/print readout; byte-level verification (python byte counts + od byte lists, display-safe) proves the capture script has carried the CORRECT `nav a[href…` selectors in every commit — 2 correct selectors at `e16a436`, 4 correct since `beb2e20`, zero `aref` occurrences anywhere in history. The control experiment (a temp file printed through cat and python) reproduces the artifact deterministically. What IS real: `f85a70e`'s message claims an M-11 fix that commit does not carry (no scripts/ change) — but the "fix" was for a bug that never existed; three cycles of audits (and one recorded "stale rg" explanation) trusted rendered output over bytes. The encoded lesson: byte-verify selector claims — never trust the rendered form of bracket-bearing strings. All five Mediums re-verified LIVE before planning (fresh as_loc=SG captures under `.scratch/s22/` — the iCloud+ page in three passes plus the four F-3 pages measured in full; the four prior-cycle localnavs re-probed for the pill-gradient anatomy).

- H-1 (VERIFIED, git + rg at HEAD): `scripts/capture-screenshots.sh:45/54/146/155` still ship the broken `nav aref…` hover selectors (the intended `nav a[href…]` lost its bracket — invalid CSS, hovers nothing). `f85a70e` touched twelve files, none in `scripts/` — yet its commit message, PAD v2.10's revision block, `docs/session_29.md` and worklog Task 133 all state the fix landed, and the operator's `session_30.md` paste records a false verification ("already fixed — earlier rg output was stale"). Shots 11/12/14/15 therefore capture the resting nav, not the flyouts. The s22 fix lands the four selectors, re-captures the four shots, and adds a standing guard (the smoke battery greps the capture script for the malformed-selector class) so a fourth recurrence is gate-caught.
- M-1 (VERIFIED live): the HomeKit Secure Video tile bakes the footnote-5 marker into the copy string AND appends a trailing `{ footnote: "5" }` part — the reference measures exactly one mid-text sup, directly after "from anywhere." (`.scratch/s22/final-probe.json` homekitFull + the innerHTML capture: `<strong>HomeKit Secure Video.</strong> Any activity detected … from anywhere.<sup>5</sup> Footage is end-to-end encrypted …`).
- M-2 (VERIFIED live): the iCloud+ plan-table head renders 600 where the reference measures 56px/700 at 1440 and 28px/700 at 390 (`.scratch/s22/verify-audit-f3.json` partA + partA_mobile) — and the Music page's own head IS 56px/600 (`music-reverify3.json`), so the family needs a per-page weight knob, not a family flip; no e2e pin covers the iCloud plantable head today.
- M-3 (VERIFIED live): the Apple Invites tile drops the measured footnote-6 marker — the reference carries it INSIDE the strong lead (`<strong>Apple&nbsp;Invites.<sup>6</sup></strong> Create unique…`) — AND truncates the measured copy: the reference continues "…Then send it to all your guests and track their RSVPs. It's everything you need to get the party started, and it's included in your iCloud+ subscription." (`.scratch/s22/final-probe.json` invitesFull; the s21 pass4 capture had truncated at 160 chars).
- M-4 (VERIFIED live, surfaced by the s22 census — a NEW finding beyond the subagent audit): the b2 band's measured section intro is missing entirely — the reference renders `<div class="intro-copy"><p><strong>iCloud.com.</strong> Easily view, manage, edit and share what you have stored in iCloud from any browser, on any device. And with the iCloud for Windows app, you can access photos and files you’ve saved to iCloud directly from your&nbsp;PC.</p><a href="https://www.icloud.com">Visit iCloud.com</a></div>` above the six tiles (`.scratch/s22/b2-tile.json`; the s21 pass3 capture carried it as b2.intro + b2.links but the D25 generation dropped it).
- M-5 (VERIFIED live, same census): the Arcade FAQ answer drops its measured three-step list — the reference's tray (`accordion-item-q-4-tray`) renders the two paragraphs the model ships PLUS `<ul>` with "On your iPhone or iPad: Open the App Store or Apple Games app and go to the Arcade tab at the bottom of the screen." / "On your Mac: Open the App Store or Games app and go to the Arcade tab." / "On your Apple TV 4K: Open the Arcade app, or open the App Store and go to the Arcade tab at the top of the screen." (the live tray dump). The s21 pass11 FAQ capture had paragraph-normalized whitespace (NBSPs stripped), which is also why L-1 needed the fresh s22 census.
- L-1: the measured NBSPs are flattened to spaces in ~25 iCloud+ model strings (executed with ONE measured exception: the b3 "More privacy. More protection. More peace of mind." heading KEEPS its regular spaces — the reference's own NBSPs there ride explicit <br> line breaks; restoring them into the clone's single-string heading created a 578px unbreakable run and a 145px horizontal overflow at 390px, caught by the s22 live verification — the br-join exception class documented in the fidelity guard) (the s22 main-area census in final-probe.json: the hero statement, the subhead, the promo lead+copy, the four mosaic heads, twelve tile copies, the plantable head+subhead, four FAQ questions + the Arcade FAQ answer, the closing heads/links, the "Learn more" links, the chat-bubble colons) — the model keeps them only in the two pinned mosaic leads.
- L-2: `sitemap.test.ts` lacks the `/info/icloud` de-list pin (the six prior sweeps each got one) and its title still reads "(session-17 D21 + D22 + D23 + D24)".
- L-3: four unit-test names say "six page ids" while their arrays assert seven (service-pages.test.ts:25/382/715/966).
- L-4: `ServiceSections.test.tsx:269` mocks a closing link with the dead `#/info/icloud` route (the cycle re-pointed the apple-music twin at :243 but missed this one).
- I-1: the s21 "every Medium re-verified LIVE" claim was overstated for its M-1 (the Shazam id evidence lives in the s18/s19/s20 captures, not s21) — historical prose; corrected here, not in the frozen logs.
- I-2: `460999e`'s message says "82 pins + 31 axe" where the tree measures 83 + 30 — historical prose only.
- I-3: `.service-pill-compact` carries a redundant `!important` pair (the sibling pill rules all sit at equal specificity).
- I-5 (NEW, surfaced during the F-3 verification): the localnav wordmark ink is a family-wide near-miss — the reference measures pure rgb(0,0,0) on light bands and rgb(255,255,255) on dark bands (Books + Fitness re-measured live this cycle; TV's capture in the F-3 set), while the clone ships the family #1d1d1f / #f5f5f7 (since S20-1). Invisible to the eye (both >17:1 on their bands); the e2e pins pin the clone's family values with the measurement recorded here. A next-cycle candidate if exactness is wanted (the family CSS + the three wordmark pins).
- I-4 — two halves, one WRONG: the "reference mobile localnav is 48px, the clone's is 52px at all widths" half is false (the clone already ships the 48px mobile rule at ≤734px — `src/index.css:1170`, verified); the "15.3k px page height" half is stale prose (the fresh capture measures 16,458px).

## The cycle's parity feature (F-3) — the per-service localnav sweep: TV / Books / Arcade / Podcasts (completing the seven-page family's measured top anatomy)

Measured in full this cycle (`.scratch/s22/verify-audit-f3.json` partB + `probe-tv-invites.json` + `final-probe.json` f3, as_loc=SG at 1440×900 + 390×844):

- **Apple TV** (`/sg/apple-tv/`): the `ac-localnav-dark` band, rgb(17,17,17) scrim at rest and stuck, 52px desktop / 48px mobile; the wordmark "Apple&nbsp;TV" 21px/600 white (19px/600 mobile); the pill "Stream now" 12px/400, pad 3px 10px, radius 980px — the white-gradient capsule: `background-image: linear-gradient(rgb(255,255,255), rgb(229,229,229))`, color rgb(29,29,31), 1px solid rgb(250,250,252) border — href `https://tv.apple.com/sg/channel/tvs.sbd.4000?itscg=10000&itsct=atv-tv_op-nav_wch-ctr-210111`.
- **Apple Books** (`/sg/apple-books/`): the LIGHT band (transparent at rest over the light hero), 52px / 48px mobile; the wordmark "Apple&nbsp;Books" 21px/600 black; the pill "Open the app" 12px/400, pad 3px 10px, radius 980px — bg rgb(245,99,0) with white text — href `ibooks://?itscg=80049&itsct=AB_dotcomcta&campaign_id=AB_dotcom_BOOK_dotcta`.
- **Apple Arcade** (`/sg/apple-arcade/`): the `ac-localnav-dark` band, rgb(17,17,17), 52px / 48px mobile; the wordmark "Apple&nbsp;Arcade" 21px/600 white; the pill "Get started" 12px/400, pad 3px 10px, radius 980px — bg rgb(255,77,69) with white text — the reference's own href is the in-page anchor `#section-tryitfree` (its try-it-free hero section; the clone adapts it per the Music Compare-plans precedent — a valid clone route + an intercepted scroll to the hero).
- **Apple Podcasts** (`/sg/apple-podcasts/`): the `ac-localnav-dark` band (transparent over the dark canvas), 52px / 48px mobile; the wordmark "Apple&nbsp;Podcasts" 21px/600 white; the pill "Open the app" 12px/400, pad 3px 10px, radius 980px — bg rgb(251,251,253) with rgb(169,69,227) text — href `podcasts://?itscg=10000&itsct=pod-ovp-nav-apl-ref-24_0411`.

Grammar impact: the `ServiceLocalNav.pill` union grows `"white" | "orange" | "red" | "purple"` (additive — the three shipped pill variants stay byte-stable); TV/Books/Arcade/Podcasts models gain their `localnav` data with the measured NBSP wordmarks; the Arcade cta rides a new optional `scrollTarget` field (the compare-link pattern: a valid route href + an intercepted `scrollIntoView` on the hero, which gains `id="service-hero"`). Fidelity note (a11y): the three coloured pills measure below 4.5:1 at 12px/400 on the live reference (Books 3.13:1, Arcade 3.28:1, Podcasts 4.37:1 — computed) — they join the a11y spec's documented measured-reference exclusion family (the reference's own anatomy, re-measured this cycle); the TV white-gradient pill passes at 13.4:1. Sitemap delta: none (three external hrefs + one in-page scroll; the info/service route sets are untouched — 612/562 idempotent).

F-2 (the store/category rails' service-editorial card routing sweep — ~14 sites + its sitemap delta + guards) stays the measured next-cycle candidate with its s21 captures in place.

## S22-* task list (TDD order)

- S22-1 (fix commit — the three D25 fidelity Mediums + the two census Mediums + the Lows, each RED-able where assertable): ~~H-1 the four capture-script selectors~~ → H-1 DISMISSED as a display-artifact phantom (no tree change; the standing smoke guard lands anyway — the battery BYTE-verifies the capture script's hover selectors exist in the `a[href` attribute form, immune to the rendered-output artifact). M-1 the HomeKit tile's copy parts split at the measured marker position (`["Any activity detected … from anywhere.", { footnote: "5" }, " Footage is end-to-end encrypted … access it."]`) + the unit pin. M-2 the `headWeight?: 700` field on the plantable grammar + the `.service-plantable-head-700` modifier + the iCloud model + the e2e font-weight pin (Music stays 600 byte-stable). M-3 the `leadFootnote?: string` field on `ServiceMosaicTile` + the renderer renders the sup INSIDE the strong lead + the Apple Invites tile's full measured copy + the NBSP lead + the unit pins (the parts sequence + the full text). L-1 the NBSP mechanical pass over the ~25 measured iCloud+ strings per the s22 census + the fidelity-guard check (the guard must keep passing — the captures carry the NBSPs) + two new NBSP pins (hero statement, plantable head). L-2 the `/info/icloud` de-list pin + the D25 title. L-3 the four "six page ids" test names → "seven". L-4 the dead mock href → `#/icloud`. M-4 the `intro?: { lead; copy; link? }` field on the mosaic grammar + the renderer (the intro-copy paragraph + the Visit link above the tiles) + the b2 model data + the unit pin. M-5 the `steps?: readonly string[]` field on the FAQ row grammar + the renderer (the three-step list under the answer) + the Arcade row's measured steps + the unit pin. I-3 the `!important` pair dropped. (I-1/I-2/I-4 are historical-prose corrections recorded in this plan and the cycle logs, not tree edits.)
- S22-2 (F-3 measurement): DONE this cycle (`.scratch/s22/verify-audit-f3.json` + `probe-tv-invites.json` + `final-probe.json` — the three passes above, including the pill-gradient re-probe and the wordmark/href full-text pass).
- S22-3 (F-3 seam, RED first): the grammar grows additively — the pill union + the `scrollTarget` field + `ServiceMosaicTile.leadFootnote` (from S22-1); the four models' `localnav` data generated from the captures (the measured NBSP wordmarks verbatim; the TV pill's gradient + border; the Arcade scrollTarget `service-hero` + the hero renderer's `id="service-hero"`).
- S22-4 (renderer + CSS): the four `.service-ln-pill-*` classes (white-gradient + border / orange / red / purple) + the localnav cta's intercepted scroll for `scrollTarget` + the plantable head-700 modifier — all inside `@layer components` (the smoke layer guard's selector list grows by the four pill classes + the head modifier).
- S22-5 (unit pins): the four localnav models (wordmark incl. NBSP, cta label/href, pill variant, theme; the Arcade scrollTarget) — the service-pages spec.
- S22-6 (e2e + smoke + component + a11y): service-pages.spec gains the four localnav pins (the wordmark text, the pill text, the dark/light band class, the Arcade scroll behaviour — click → no hash change + the page scrolls); ServiceSections.test.tsx gains the four pill-variant renders + the scroll-interception case (mock scrollIntoView, preventDefault); a11y.spec documents the three measured pill exclusions in the header (Books 3.13:1, Arcade 3.28:1, Podcasts 4.37:1 at 12px/400 — computed from the measured tokens, re-measured live this cycle); smoke gains the four routes' localnav probes + the capture-script selector guard + the layering-guard selector list grows.
- S22-7 (screenshots): the four localnav shots (TV/Books/Arcade/Podcasts desktop) appended to the capture script → `docs/screenshots/`. (Shots 11/12/14/15 need NO re-capture — the selectors were always correct, so the flyout shots always hovered the flyouts; the H-1 dismissal removes that item.)
- S22-8. Full gate (lint → typecheck ×2 → unit → build → e2e → smoke); sitemap regeneration + idempotency (612/562 unchanged); live dev-server verification at 1440×900 + 390×844 (the four localnavs against their captures + the three fixed iCloud+ Mediums; zero console errors, zero horizontal overflow).
- S22-9. Docs lockstep: README (the per-service family now carries its measured localnavs), AGENTS/CLAUDE (the counts), DEPLOYMENT (all figures + the F-3 completion), PAD → v2.11 (the revision block records the H-1 recurrence + the fix), SKILL → v2.11.0, reference-investigation (the F-3 completion row + the session-22 audit/parity/gate ledger rows incl. the I-4 correction), worklog Task 134, `.env.example` re-verified (still zero env vars at runtime).
- S22-10. Atomic Conventional Commits on `main` (fix → feat → docs → docs log) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 22, against the codebase)

- The pill-variant blast radius: the three shipped variants (`green`/`neutral`/`blue`) render through conditional class strings in `ServiceLocalNav` (ServiceSections.tsx:872) — the four new variants extend the same conditional; the Fitness/Music/iCloud localnavs stay byte-stable (grep-verified: `localnav:` appears exactly three times in service-pages.ts — 1054/1338/1571).
- The `scrollTarget` design follows the measured Music compare precedent exactly (service-pages.ts:1369 `compare: { label: "Compare plans", href: "#/apple-music" }` + the renderer's preventDefault + scrollIntoView at :366-370): the Arcade cta carries a valid clone route (`#/apple-arcade`) + `scrollTarget: "service-hero"`, and the hero render gains `id="service-hero"` — the hash router owns the hash either way (AGENTS trap 6 respected: no bare `#section-tryitfree` href can ship; it would 404 the router).
- The `leadFootnote` design: the mosaic renderer renders `<strong>{tile.lead} </strong>` (ServiceSections.tsx:514) — the extension renders the `Footnote` sup between the lead and the trailing space, inside the strong, matching the measured innerHTML `<strong>Apple&nbsp;Invites.<sup>6</sup></strong> Create…`; every other mosaic tile (lead without marker) stays byte-stable.
- The HomeKit copy split rides the existing `ServiceTextPart` machinery (the `TextParts` renderer already interleaves strings and `{ footnote }` sups — grep-verified in use across all six shipped per-service models); no renderer change needed for M-1.
- The `headWeight` blast radius: `kind: "plantable"` ships exactly twice (Music :1352-band, iCloud) — grep-verified; the modifier class approach keeps the Music default byte-stable and the e2e Music plantable pins untouched.
- The a11y exclusions: the a11y spec already scans all four pages (a11y.spec.ts:42-45) — the three sub-4.5:1 pills will surface as `color-contrast` violations on their routes without the documented exclusion; the two shipped exclusions (the ribbon, the dimmed gallery cards) show the documented-deviation pattern to follow. The TV pill passes (13.4:1, computed).
- The NBSP pass vs the fidelity guard: the session-17..21 text-fidelity guard tiers compare model strings against the captures (the s21 log records "the nbsp-preserving leads" as deliberate) — restoring the measured NBSPs moves the model TOWARD the captures; any guard that space-normalizes stays green, and the two pinned leads keep their pins. The e2e toContainText assertions on affected strings must be checked for NBSP-sensitive strings during execution (the plan's execution loop greps the spec for each changed string).
- The smoke battery's layering guard grows by the new selectors (`.service-ln-pill-white{`, `.service-ln-pill-orange{`, `.service-ln-pill-red{`, `.service-ln-pill-purple{`, `.service-plantable-head-700{`) — the list currently ends at `.service-ln-pill-blue{` (smoke.mjs:199), append-only.
- Blast radius: `scripts/capture-screenshots.sh` (H-1 + S22-7), `tests/e2e/smoke.mjs` (+ the selector guard + the layering list + the four localnav probes), `src/lib/service-pages.ts` (the grammar + the four localnavs + the three D25 fixes + the NBSP pass), `src/lib/service-pages.test.ts` (+ the pins + the renames), `src/lib/sitemap.test.ts` (L-2), `src/components/ServiceSections.tsx` (the leadFootnote render + the pill variants + the scrollTarget + the hero id) + `ServiceSections.test.tsx`, `src/index.css` (the four pill classes + the head-700 modifier + the !important drop), `tests/e2e/service-pages.spec.ts`, `tests/e2e/a11y.spec.ts` (the exclusion header), `public/sitemap.xml` (regenerated, identical). Zero config changes; zero dependency changes; zero route changes.
- Count lockstep will move: unit 20/313 → ≈20/328 (the M-1/M-3/headWeight/leadFootnote pins + the four localnav pins + the de-list pin + the two NBSP pins + the four renames rename-only), e2e 113 → ≈118 (the four localnav pins + the Arcade scroll pin), smoke 120 → ≈126 (the four localnav probes + the capture-script guard + the layering list growth counts as its own probes), sitemap 612 unchanged (562 info; idempotent), build grows with the pill CSS (measured at gate time).

# Remediation Plan — session 23 (the F-2 service-card routing sweep + the s22 Lows, 2026-11-29)

## Audit findings (session 23, read-only subagent, web-application methodology, `skills/` excluded; range debffa9..f61c8b3 — the session-22 fix + F-3 increment)

**0 CRITICAL / 0 HIGH / 0 MEDIUM / 4 LOW / 6 INFO** — the cleanest increment in the cycle history (the session-22 fidelity pass + the F-3 localnav family landed without a single Medium). Every Low verified directly in the code this cycle (no live re-verification tier needed — none of the findings claims a content defect):

- L-1 (verified): docs/DEPLOYMENT.md:141 — the verification checklist still says "113 Playwright tests (83 pins + 30 axe)" where the suite runs 117 (87 pins + 30 axe) — the s22 docs sweep updated the neighboring lines but missed this one.
- L-2 (verified): apple-storefront-clone_SKILL.md:51/:636/:644 — stale sub-counts behind correct header totals: the "2 render-level component specs, 8 cases" row (actual 19: ErrorBoundary 4 + ServiceSections 15), Appendix B "ServiceSections.test.tsx with 9 cases" (actual 15), and Appendix B's e2e breakdown "service-pages 21" (actual 25 — the breakdown sums to 113 under the 117 header).
- L-3 (verified): src/components/ServiceSections.tsx:900-905 — the `scrollTarget` interception degrades to a silent dead link if the target id goes missing (`document.getElementById(localnav.scrollTarget as string)?.scrollIntoView`), and the `as string` cast bypasses narrowing. No model-level guard walks the pages asserting each scrollTarget pairs with the hero the renderer mounts.
- L-4 (verified): src/lib/service-pages.test.ts:298-304 — the tracking-strip guard filters `startsWith("https://")` so the scheme hrefs (`ibooks://`, `podcasts://`) escape the regex tier (only their exact-value pins protect them).
- I-1: PAD's "the layering guard's selector list grew by 11" conflates the guard-list growth (+7) with the CSS selector count (11). I-2: the two parallel 7-branch pill-class ternary chains (hero + localnav) could flatten into one `Record<Pill, string>`. I-3: the Arcade scroll pin's `toContain("#/apple-arcade")` half is tautological (same-route href). I-4: the four new localnav pills carry no `:hover` state (family-consistent; the reference's own hover behavior unmeasured). I-5: `.service-pill-compact`'s order-dependence vs the later `font:`-shorthand red/purple/green pills (latent, zero effect on current pairings). I-6: the M-3 strong-lead space placement (inside the strong vs after it) — visually identical, convention-consistent.

## The live-parity pass (session 23, the standing mobile-nav focus + the F-2 measurement)

**Mobile navigation (390×844 touch, dev server, the clone's own contract selectors): ALL PASS** — the 48px hamburger target flush right, the logo flush left, Search before Bag before Menu, the menu mounts with all 11 reference rows + 11 independent expanders, the Mac row expands (Shop Mac visible), sub-link navigation works (Explore All Mac → #/store/mac, the menu unmounts), zero horizontal overflow on all nine routes (/, #/store, #/store/mac, #/store/ipad, #/store/iphone, #/store/watch, #/apple-tv, #/apple-music, #/icloud), zero console errors/warnings. **No Tailwind v4 display-toggling defect** (the menu/accordion mount/unmount via React state per the pinned contract).

**The reference restructure discovered this cycle (D27-class observation): the store category URL family moved.** `https://www.apple.com/sg/store/{mac,ipad,iphone,watch,home}` now returns **HTTP 404** (verified: curl -I + the blank-page probe; the h1/main never render). The family lives at `/sg/shop/buy-{mac,ipad,iphone,watch,home}` (the store index's own chapternav links there: "Mac → /sg/shop/buy-mac" etc., captured live). The clone's `#/store/{cat}` routes are hash-internal and unaffected (the clone's URL contract is its own; the reference's URL restructure is recorded, not mirrored — the clone already models the family at its own routes with the reference's measured content).

**The F-2 measurement (fresh as_loc=SG captures under `.scratch/s23/`, 1440×900, lazy-scroll passes):** the store index + the five buy-pages' service-editorial card destinations, measured per sentence:

| Card (sentence label) | Sites | Measured destination | Decision |
|---|---|---|---|
| "Get 3 months of Apple Music free." | store(Home essentials.) + mac + ipad + iphone + watch(editorial) | `https://music.apple.com/sg/playlist/carols-covered/pl.bf978d2a2be54842a241d8dc5b0332fe` | pin the measured external href (no tracking params) |
| "Get 3 months of Apple TV free when you buy an eligible Apple device." | store + mac + ipad + iphone | `https://tv.apple.com/sg/movie/a-charlie-brown-christmas/umc.cmc.mbxalimrwrtq72wj4h601pyf` | pin the measured external href |
| "Get 3 months of Apple Arcade free." | store + mac + ipad + iphone | `https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019` | pin the measured external href |
| "All the storage you need. Now with Apple TV and Apple Arcade included." (ICLOUD+) | mac + ipad + iphone | `https://www.apple.com/sg/icloud` | route to the clone's `#/icloud` (the de-seed convention — the destination page exists) |
| "Get 3 months free when you buy a Mac." (APPLE CREATOR STUDIO) | mac | `https://www.apple.com/sg/apple-creator-studio/` (itscg/itsct/ct/pt/srid stripped) | pin the stripped external href (the clone has no page; verified 200 live) |
| "Get 3 months free when you buy an iPad." (APPLE CREATOR STUDIO) | ipad | same (ipad campaign strings stripped) | pin the stripped external href |
| "Bundle multiple Apple services. And enjoy more for less." (APPLE ONE) | ipad | `https://www.apple.com/sg/apple-one` | pin the measured external href (the clone has no Apple One page — the entertainment hub's Apple One cta is a different, already-de-seeded site) |
| "Get 3 months of Apple Music free." (watch editorialWide, "with your Apple Watch") | watch | `/sg/shop/browse/overlay/watch/music` → the overlay body is the Apple Music offer text + "Learn more" → `https://offers.applemusic.apple/new-device-offer` | route to `#/apple-music` (the clone's Apple Music page — the overlay's content is the service's offer detail; internal overlay → internal page) |
| "Get three months of Apple Fitness+ free when you buy an Apple Watch." (APPLE FITNESS+) | watch | `https://www.apple.com/sg/apple-fitness-plus` | route to the clone's `#/apple-fitness` (the destination page exists) |
| "Watch new Apple Originals every month." (APPLE TV) | home | `https://tv.apple.com/sg/show/ted-lasso/umc.cmc.vtoh0mn0xn7t3c643xqonfzy?itscg=10000&itsct=tvwebstore_appleexp_tryfree` | pin the stripped external href (`?itscg…` stripped per the convention) |
| "Upgrade to iCloud+ today." (ICLOUD+) | home | `https://www.apple.com/sg/icloud` | route to the clone's `#/icloud` |

21 sites total (3 store + 5 mac + 6 ipad + 4 iphone + 3 watch + 2 home — the mac/ipad sentence sets share the store's). The deep-content links (playlist/movie/game/show) are the reference's own seasonal destinations — the models pin what was measured (the standing snapshot convention). The s21-era F-2 note ("the reference routes them to /sg/apple-music/ and /sg/apple-tv/") reflected the pre-restructure store family; the current reference routes the MUSIC/TV/ARCADE trio to deep content and only the ICLOUD+/FITNESS+/CREATOR/ONE cards to marketing pages — the fresh measurement wins.

## S23-* task list (TDD order)

- S23-1 (fix commit — the audit's four Lows, each RED-able where assertable): L-1 the DEPLOYMENT.md e2e count 113→117 (83→87 pins). L-2 the SKILL.md sub-count trio (the 8→19 component cases, the 9→15 Appendix B count, the 21→25 service-pages e2e breakdown row + the breakdown sum). L-3 the scrollTarget pairing guard — a unit pin walking every SERVICE_PAGE with `localnav.scrollTarget` asserting the page renders a hero section (the renderer's pairing contract; plus the `as string` cast replaced by the narrowed local). L-4 the tracking-strip guard generalized — the filter drops the `https://` prefix requirement and walks every string that matches `/^[a-z][a-z0-9+.-]*:\/\//i` (the ibooks/podcasts scheme hrefs join the tier) + a RED pin first (a synthetic failing case via the guard's own shape).
- S23-2 (feat commit — **F-2, the service-card routing sweep**, RED first): the grammar grows additively — the `editorialCard`/`editorialVariantCard` families gain an optional trailing `href?: string` (the measured destination; `undefined` keeps the sentence-slug derivation). The 21 model edits per the table above. The guards: category-rails.test.ts's `routeable(card.href)` walk splits internal (`#/` → parseHash round-trip) from external (`https://` → the tracking-strip regex + a domain allowlist derived from the measured set); store-rails.test.ts gains the same split for its cards; the RAIL_INFO_LABELS / CATEGORY_RAIL_INFO_LABELS derivations drop the 11 re-routed sentence slugs automatically (the href-prefix filter); sitemap 612 → 601 (−11 info slugs, pending the INFO_TITLES collision check at execution); the sitemap.test.ts count pin + the de-list pins for the re-routed slugs.
- S23-3 (e2e + smoke + component): store-flow.spec.ts gains the store "Home essentials." service-card href pins (the three deep-content links) + the category rail pins (the icloud/fitness re-routes on a category page); smoke.mjs gains the store/category service-card probes; the layering guard selector list unchanged (no new CSS).
- S23-4 (full gate): lint → typecheck ×2 → unit → build → e2e → smoke; sitemap regeneration + idempotency (the new count sweeps the docs); the live dev-server verification at 1440×900 + 390×844 (the store + category pages' service cards render + route correctly; zero overflow; zero console errors).
- S23-5 (screenshots): the service-card destinations verified live; re-capture only the shots whose content the sweep changes (the store "Home essentials." rail + a category rail close-up if one exists) + the standing 74 stay; append as needed.
- S23-6 (docs lockstep): README (the F-2 paragraph + the counts), AGENTS/CLAUDE (the counts), DEPLOYMENT (all figures + the D27 reference-restructure note), PAD → v2.12 (the revision block + the F-2 row + the URL-family observation), SKILL → v2.12.0 (§2 figures + the trap log's reference-drift entry), reference-investigation (the D27 row + the session-23 ledger rows), worklog Task 135, `.env.example` re-verified (still zero env vars at runtime).
- S23-7. Atomic Conventional Commits on `main` (fix → feat → docs → docs log) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 23, against the codebase)

- The editorialCard signatures: store-rails.ts:115 `editorialCard(eyebrow, label, desc, theme)` → `href: routeHref.info(slugify(label))`; category-rails.ts:99 `editorialVariantCard(variant, eyebrow, label, desc, theme)` → `href: railCardHref(label)`. The optional trailing `href` parameter is additive — every existing call site (both files, ~40 sites) stays byte-stable.
- The INFO_TITLES derivation: RAIL_INFO_LABELS (store-rails.ts:268) and CATEGORY_RAIL_INFO_LABELS (category-rails.ts:368) filter on `card.href.startsWith(routeHref.info(""))` — the re-routed cards drop out automatically. The 11 sentence-slugs: get-3-months-of-apple-music-free (4 seams), get-3-months-of-apple-tv-free-when-you-buy-an-eligible-apple-device, get-3-months-of-apple-arcade-free, all-the-storage-you-need-now-with-apple-tv-and-apple-arcade-included, bundle-multiple-apple-services-and-enjoy-more-for-less, get-three-months-of-apple-fitness-free-when-you-buy-an-apple-watch, get-3-months-of-apple-music-free-with-your-apple-watch, watch-new-apple-originals-every-month, upgrade-to-icloud-today, get-3-months-free-when-you-buy-a-mac, get-3-months-free-when-you-buy-an-ipad. Cross-seam collision check at execution (the marketing/accessories/goto seams may seed the same slugs — the sitemap delta is measured after the change, not assumed).
- The routeable guard split: parseHash returns `not-found` for external URLs (verified live: `parseHash('https://music.apple.com/...')` → not-found) — the guard must allow-list the external form BEFORE the parseHash walk (the service-pages spec's own two-tier convention: `#/` → routeable, `https://` → tracking-strip).
- The e2e blast radius: store-flow.spec.ts:108-118 pins the seven rails' headers/order (unchanged — no card moves rails); no existing pin asserts the service cards' hrefs (grep-verified: the store-flow rail pins check headers + counts; the unit pins check eyebrow arrays + card counts). The smoke battery pins no re-routed slug (grep-verified: the store probes pin the rails' headers + the service pages' hrefs, not the rail cards').
- The watch overlay decision: the overlay body ("Apple Music. Listen to over 100 million songs… Learn more") is the service's offer detail — the clone's `#/apple-music` page (the trial-offer tiles + the statement hero) is the internal analogue; routing the overlay card externally would break the internal-overlay convention.
- Count lockstep will move: unit 20/330 → ≈20/336 (the L-3 pairing pin + the L-4 RED pin + the F-2 href pins + the de-list pins), e2e 117 → ≈119 (the store + category service-card pins), smoke 136 → ≈138 (the service-card probes), sitemap 612 → 601 (−11 info slugs, the docs sweep), build byte-stable ± the href strings (measured at gate time).

# Remediation Plan — session 24 (the F-4 seasonal rail re-measurement + the s23 audit Lows, 2026-11-30)

Inputs: `docs/session_33.md` (the session-23 cycle log) + `docs/session_34.md` (the operator's session-23 chat-log paste); HEAD `0678f8d` = the pushed session-23 tree + the paste. The audit range: `ec718ea..b202094` (the session-23 fix + F-2 increment + docs sweep).

## Audit findings (session 24, read-only subagent, web-application methodology, `skills/` excluded; range ec718ea..b202094 + the baseline)

**0 CRITICAL / 0 HIGH / 0 MEDIUM / 4 LOW / 4 INFO** — the second clean increment in a row (the F-2 landing carried no Medium). All four Lows verified directly in code this cycle:

- L-1 (verified): `src/lib/service-pages.test.ts:310–324` — the L-3 pairing guard asserts the page renders *a* hero section, but the renderer hard-codes `id="service-hero"` (`ServiceSections.tsx:120`); the guard never pins the id value, so a future data edit setting `scrollTarget: "section-tryitfree"` passes the guard while the click silently no-ops (the exact dead-link class the guard was written to prevent).
- L-2 (verified): `src/lib/accessories-page.test.ts:104` — the curated-grid routing walk `continue`s on `kind === "promo"`, so the s23 TV-promo re-route (`accessories-page.ts:235` → `routeHref.service("apple-tv")`) is the one F-2 site with no direct model-level pin (its sibling seam `accessories-category-pages.test.ts:108–110` does walk promos).
- L-3 (verified): `src/lib/category-rails.ts:91–100` — the F-2 constants block sits 4-space indented against a flush-left file with a whitespace-only trailing line; single-quoted hrefs vs the files' double-quote convention; `accessories-page.ts:350` hand-writes `"#/info/"` where every sibling filter uses `routeHref.info("")`.
- L-4 (verified): the deep-content offer URLs are duplicated at four sites (`store-rails.ts:217` inline, `category-rails.ts:96-99` constants, and both seams' specs) — a URL change needs four coordinated edits (the seam already has the exported-constant precedent: `PRODUCT_ALIASES`/`RAIL_HEADER_COLOR`/`railCardHref`).

Info (deferred, no action this cycle): I-1 the external-link seasonal freshness (inherent to the measured-content convention); I-2 the "23 sites" commit-message arithmetic (25 data-edit sites); I-3 no external-count sentinel in store-rails.test.ts; I-4 the trailing-slash inconsistency on the two marketing hrefs (measured as-is). The s22 Infos (pill-ternary flattening, localnav pill hover states) stay deferred on the ledger — both are behavior-neutral refactors with no measured-reference driver.

## The live-parity pass (session 24, the standing mobile-nav focus + the F-4 measurement)

**Mobile navigation (390×844 touch, dev server): ALL PASS** — the bar geometry (logo x=0; Search x=246 → Bag x=294 → Menu x=342 flush right, all 48×48 targets), the 11 rows + 11 independent expanders, the Mac row expanding to its three-section content, sub-link navigation (Explore All Mac → `#/store/mac`) with menu unmount, zero horizontal overflow on the nine standing routes, zero console errors. **No Tailwind v4 display-toggling defect** (the menu mounts/unmounts via React state — `#mobile-menu` count 0/1).

**The F-4 measurement (fresh as_loc=SG capture under `.scratch/s24/`, 1440×900, DOM order verified monotonic against bounding boxes):** the reference's store rails re-measured against the clone's s9-era model — the seven rail headers/subheads and the RAIL_HEADER_COLOR (rgb(129, 8, 49)) are byte-stable, but the seasonal card placement drifted in four rails:

| Rail | Reference capture (this cycle) | Clone (s9 model) | Drift |
|---|---|---|---|
| The latest. | 12 product cards, same order | same | none |
| Personalisation. | engraving(1) → AirPods Pro 3(2) → iPad(3) → AirTag(4) → Style Watch(5) → Magenta(6) → Belkin BC(7) → Customise Mac(8) → MacBook Neo(9) → Belkin UC(10) | engraving(1) → Style Watch(2) → Customise Mac(3) → AirPods Pro 3(4) … | card ORDER: the editorial pair now interleaves |
| Holiday picks. | HOLIDAY(1) → iPhone 18 Pro(2) … Rains(11) → ALL ACCESSORIES(12) | HOLIDAY(1) → ALL ACCESSORIES(2) → iPhone 18 Pro(3) … | card ORDER: ALL ACCESSORIES moved to the END |
| Colourful finds. | 10 cards, same order | same | none |
| Home essentials. | HOME APP(1) → HomeView(2) → HomePod mini(3) → HomePod(4) → APPLE MUSIC(5) → AirPods 5(6) → AirPods Pro 3(7) → AirPods Max 2(8) → APPLE TV(9) → Apple TV 4K(10) → APPLE ARCADE(11) → Backbone(12) | HOME APP(1) → MUSIC(2) → TV(3) → ARCADE(4) → HomeView(5) → … | card ORDER: the four service-editorial cards now interleave |
| Only at Apple. | 7 cards: STORE APP(1) → Trade in(2) → Free extended returns(3) → TODAY AT APPLE(4) → Get gifts in time(5) → APPLE SPECIALIST(6) → Genius Bar(7) | 9 cards (those 7 + "Pay in full or pay over time. Your choice." + "Set up your new device with help from a Specialist.") | card SET: the reference dropped the two cards this season |
| Savings and offers. | 3 cards, same set | same | none |

The F-2 service-card hrefs re-measured byte-stable (the MUSIC/TV/ARCADE trio still routes to the Carols-Covered playlist / the Charlie-Brown movie / the Sneaky-Sasquatch game; the quick-links strip and h1 unchanged).

## S24-* task list (TDD order)

- S24-1 (fix commit — the audit's four Lows, each RED-able): L-1 tighten the pairing guard — RED pin asserting `page.localnav.scrollTarget` equals `"service-hero"` inside the existing guard walk (the renderer's hard-coded id; the hero-kind assertion stays). L-2 drop the promo `continue` in the accessories-page curated routing walk — RED: the walk itself now pins the TV promo's `routeHref.service("apple-tv")` round-trip. L-3 normalize the F-2 cosmetics (the constants block flush-left + double quotes; `accessories-page.ts` filter on `routeHref.info("")`). L-4 export the three deep-content offer constants from `store-rails.ts` (canonical seam — already the RAIL_HEADER_COLOR precedent) and import them in `category-rails.ts` + both specs; the inline store-rails href uses the constant.
- S24-2 (feat commit — **F-4, the seasonal rail re-measurement**, RED first): RED order pins for the three drifted rails (the label sequences above) + the Only at Apple 7-card set pin; GREEN the model edits (reorder the three arrays; drop the two cards). The guards: the count pin 9→7; the sitemap de-list pins gain the two dropped slugs (pay-in-full-or-pay-over-time-your-choice, set-up-your-new-device-with-help-from-a-specialist); the sitemap sentinel 601→599 (collision-checked: the two slugs are rails-only — grep-verified against every seam + the current sitemap.xml).
- S24-3 (e2e + smoke): store-flow.spec.ts gains the Only at Apple DOM count pin (7) + a Personalisation DOM order pin (the render-path guard for the reorder); smoke.mjs gains the Only at Apple count probe. The existing e2e/smoke F-2 probes are order-independent within rails (locator-by-text) — no changes.
- S24-4 (full gate): lint → typecheck ×2 → unit → build → e2e → smoke; sitemap regeneration + idempotency (599); the live dev-server verification at 1440×900 + 390×844 (the re-ordered rails render, zero overflow, zero console errors).
- S24-5 (screenshots): re-capture the three shots whose content the re-measurement changes (18-desktop-store-rails, 75-desktop-store-service-cards, 77-mobile-store-service-cards) + the standing set re-verified valid.
- S24-6 (docs lockstep): README (the store-rails paragraph + counts), AGENTS/CLAUDE (the counts), DEPLOYMENT (the figures), PAD → v2.13 (the revision block + the F-4 row), SKILL → v2.13.0 (the figures + the §12 seasonal-drift lesson + Appendix B project_state = session-24), reference-investigation (the D28 row + the session-24 ledger rows), worklog Task 136, `.env.example` re-verified (zero runtime env reads).
- S24-7. Atomic Conventional Commits on `main` (fix → feat → docs) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 24, against the codebase)

- The blast radius of the reorder: the models are ordered arrays (`STORE_RAILS[].cards`) rendered in order by StoreRails.tsx — no sorting, no DOM-order derivation. The unit count pins live at `store-rails.test.ts:142-151` (Only at Apple 9→7; Personalisation's first-card label pin stays — engraving remains position 1); the e2e rail pins at `store-flow.spec.ts:108-140` pin headers + "The latest." 12 + the F-2 hrefs (all order-independent or unchanged). The smoke battery's store probes pin hrefs by text (order-independent).
- The dropped cards are info-routed sentence slugs in RAIL_INFO_LABELS (the sitemap derivation) — the sitemap de-lists them automatically; 601 → 599 (grep: the two slugs appear only in the rails seam + public/sitemap.xml; no marketing/accessories/goto seam seeds them).
- The Only at Apple dropped cards' themes ({ bg: "#420052", fg: "#c4b8eb" } / { bg: "#113679", fg: "#b3ceea" }) remain in use by sibling rails (Holiday picks/Colourful finds editorial families) — no theme constant becomes dead.
- The L-4 constant export is additive: `export const MUSIC_OFFER_HREF/TV_OFFER_HREF/ARCADE_OFFER_HREF` in store-rails.ts, imported by category-rails.ts (its local trio deleted) + both specs; no signature change anywhere.
- Count lockstep will move: unit 20/333 → ≈20/337 (4 new RED-first pins: 3 order pins + the Only at Apple set pin; the de-list pins modify the existing sitemap de-list array), e2e 117 → ≈118 (the Only at Apple count + Personalisation order pin land inside the existing rails test or as one new test), smoke 139 → ≈140 (the count probe), sitemap 601 → 599, build byte-stable ± the dropped strings (measured at gate time).

## Plan validation notes (session 24, post-execution correction)

- The plan's sitemap prediction (601 → 599) was WRONG and was corrected during execution: the two dropped Only-at-Apple sentence slugs are ALSO seeded by the category pages' own "Only at Apple." shelves (`category-rails.ts:176/214/252/285` — the buy-page shelf family carries the same two card labels), so the sitemap holds at **601 routes** (byte-idempotent regeneration verified). The sentinel pin keeps the measured value; the planned de-list pins were reverted with the encoded NOTE. The lesson: the collision check must search the LABEL text the slugify derivation produces, not just the slug form — grep the natural sentence, not only its hyphenated descendant.
- The same capture surfaced the NEXT cycle's candidate: the buy-pages' own shelf drift (their "Only at Apple." shelf now 6 cards vs the clone's 7-8 on mac/ipad/iphone/watch; the iPhone Ways-to-save + the Setup-and-support shelf counts differ) — recorded as the D28 row in `docs/reference-investigation.md`. Fixed in-cycle only after its own fresh per-page measurement (the measured-content convention); the F-4 scope held to the store rails the ledger named.
- The L-4 test-literal "duplication" is by design: the pins must carry the literal URLs (importing the seam's exported constants would make the pins tautological — `expect(href).toBe(THE_CONSTANT)` proves nothing about the value). Only the model-side duplication was deduplicated (the seam export + the category-seam import).

# Remediation Plan — session 25 (the F-5 category-shelf re-measurement + the s24 audit Lows, 2026-11-30)

Inputs: `docs/session_35.md` (the session-24 cycle log) + `docs/session_36.md` (the operator's session-24 chat-log paste); HEAD `d1265c2` = the pushed session-24 tree (`b56dfb3`) + the paste. The audit range: `0678f8d..b56dfb3` (the session-24 fix + F-4 increment + docs sweep). Baseline gates byte-matched the docs before any change (Verified this cycle): lint 0 errors (+3 accepted warnings) · typecheck ×2 · unit 20 files / 335 tests · build 729.44 kB / 185.95 kB gzip · e2e 118/118 · smoke 140/140 (zero FAIL lines) · sitemap 601 routes (idempotent regeneration, tree clean) · PostgreSQL 17.12 re-verified on the contract (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`, the idempotent `docs/setup_pg_z.sh`). The homenest-store-s reference re-pulled (the tech-stack pattern family: Vite/Vitest/Playwright/Tailwind-v4 trap log).

## Audit findings (session 25, read-only subagent, web-application methodology, `skills/` excluded; range 0678f8d..b56dfb3 + the baseline)

**0 CRITICAL / 0 HIGH / 0 MEDIUM / 1 LOW / 2 INFO** — the third clean increment in a row. All six session-24 claims Verified in code (the scrollTarget guard value, the promo routing walk, the F-2 cosmetics, the constants dedup, the F-4 re-measured rails + the 7-card set with the dropped cards absent from store-rails by design, the sitemap sentinel + the NOTE). Regression scans clean (no postcss/tailwind.config, the nine `@source not` exclusions intact, no env reads added, slug cap 130).

- L-1 (Verified): `Project_Architecture_Document.md` §7.1 test-tier table not swept for the increment's own count — the store-flow row says 18 while the increment itself added the 19th test; adjacent pre-existing staleness in the same table (service-pages 21 vs actual 25; smoke 136 vs actual 140; the tree annotation "65-assertion" vs 140; "sitemap.xml ← 612 routes" vs 601 since s23).
- I-1 (Verified): `AGENTS.md:79` says the smoke battery is "(120 assertions)" (correct figure at line 19: 140); the SKILL.md dependency table still reads "110 e2e … (81 pins + 29 axe-core a11y scans)" vs the actual 118 (88 pins + 30 scans).
- I-2: the s22 Infos (pill-ternary flattening, localnav pill hover states) stay deferred on the ledger — behavior-neutral refactors with no measured-reference driver.

## The live-parity pass (session 25, the standing mobile-nav focus + the F-5 measurement)

**Mobile navigation (390×844 touch, dev server): ALL PASS** — the bar geometry (logo x=0, 48×48; Search x=246 → Bag x=294 → Menu x=342, all 48×48 flush right), the 11 rows + 11 independent expanders, the Mac row expanding to its three-section content (Explore Mac / Shop Mac / More from Mac, 26 links), sub-link navigation (Explore All Mac → `#/store/mac`) with menu unmount (`#mobile-menu` count 0/1), zero horizontal overflow on the nine standing routes, zero console errors. **No Tailwind v4 display-toggling defect** (the menu mounts/unmounts via React state — the pinned contract holds).

**The F-5 measurement (fresh as_loc=SG captures under `.scratch/s25/`, 1440×900, the six buy-pages; DOM order verified monotonic against the cards' bounding boxes):** the store index's seven rails re-verified byte-stable vs the s24 F-4 landing (12/10/12/10/12/7/3 cards — no further drift). The buy-pages' shelf families: headers/subheads byte-stable on all six pages; the catalog-derived first shelves ("All models." / "Apple Vision Pro." / "Apple Home.") carry the documented D12 deviation (the clone's catalog line-up, not the reference's); the CONTENT-shelf drift, in full:

| Page / shelf | Reference capture | Clone (s10/s24 model) | Drift |
|---|---|---|---|
| mac Only at Apple. | 6: Get gifts → Trade in → Customise their Mac. → SPECIALIST → APP → Free returns | 8 (those 6 order-matched + Pay in full or pay over time. Your choice. + Set up your new device with help from a Specialist.) | card SET: 2 dropped this season |
| ipad Only at Apple. | 5: Get gifts → Make it theirs → SPECIALIST → APP → Free returns | 7 (+ Trade in your device, get credit towards a new one. + Pay in full or pay over time. Your choice.) | card SET: 2 dropped |
| iphone Only at Apple. | 5: Get gifts → Trade in → SPECIALIST → APP → Free returns | 7 (+ Pay in full… + Set up your new device…) | card SET: 2 dropped |
| watch Only at Apple. | 5: Get gifts → Trade in → SPECIALIST → APP → Free returns | 7 (+ Pay 0% interest for up to 24 months. + Set up your new device…) | card SET: 2 dropped |
| mac The Mac experience. | 10 (no APPLE AT WORK) | 11 (… + APPLE AT WORK / Power your workplace…) | card SET: 1 dropped |
| ipad The iPad experience. | 11 (no APPLE AT WORK) | 12 (… + APPLE AT WORK / Breeze through your workflow.) | card SET: 1 dropped |
| watch Apple Watch picks. | 10 (ends at the Hermès Satiné Grand H card) | 11 (+ Apple Watch Hermès - 42mm Bleu Nuit/Orange Rocabar Club) | card SET: 1 dropped |
| vision Apple Vision Pro. | 3: Apple Vision Pro → ZEISS Optical Inserts (FREE ENGRAVING, From S$149) → Explore all accessories. | 2 (no ZEISS card) | card SET: 1 added |
| iphone Setup and support. / watch Setup-and-support / Ways-to-save families / Savings-and-offers | same counts, byte-stable labels (the reference's footnote markers render as superscripts the clone models separately) | same | none (the D28 sub-warnings resolved: the iPhone Ways-to-save + Setup-and-support counts re-converged) |

## S25-* task list (TDD order)

- S25-1 (fix commit — the audit's docs-count Lows): sweep PAD §7.1 (store-flow 18→19; service-pages 21→25; smoke 136→140; the tree annotation 65-assertion→140; 612 routes→601) + AGENTS.md:79 (120→140 assertions) + the SKILL.md dependency row (110/81+29→118/88+30). Doc-only — no RED pins (documentation, not code).
- S25-2 (feat commit — **F-5, the category-shelf re-measurement**, RED first): RED label-sequence pins per drifted shelf (the eight rows above: count + full label order) incl. the vision ZEISS card shape; GREEN the model edits in `category-rails.ts` (8 Only-at-Apple drops across four pages, 2 APPLE-AT-WORK drops, 1 Hermès-Rocabar drop, 1 ZEISS accessoryCard added between the vision product and its editorial; drop theme constants that become dead). The routing walk + INFO_LABELS derivations update automatically (the ZEISS slug is already seeded by the accessories-category seam — verified).
- S25-3 (sitemap): regenerate + measure the real delta (predicted 601 → 596: five sentence slugs de-list — pay-in-full…, set-up-your-new-device…, power-your-workplace…, breeze-through-your-workflow, the Hermès-Rocabar slug; all five grep-verified rails-only… collision-checked against every seam; the ZEISS slug stays seeded). Update the sitemap sentinel pin to the MEASURED value + the five de-list pins + land the s24 NOTE (the two anticipated slugs de-list NOW). Per the s24 lesson: the sentinel takes the measured post-change value, not the prediction.
- S25-4 (e2e + smoke): store-flow.spec.ts gains the category-page Only-at-Apple 6-card count pin (+ a label-set spot pin); smoke.mjs gains the count probe. Existing pins verified surviving (the e2e locator-by-text service-card pins and the smoke nth(5) probes are order-independent within shelves; no shelf reorder).
- S25-5 (full gate): lint → typecheck ×2 → unit → build → e2e → smoke; sitemap regeneration + idempotency; the live dev-server verification at 1440×900 + 390×844 (the re-measured shelves render, zero overflow, zero console errors).
- S25-6 (screenshots): re-capture the affected shots (19-desktop-category-mac + any shot whose content the F-5 sweep changes) + the standing set re-verified valid.
- S25-7 (docs lockstep): README (the category-shelves paragraph grows the F-5 note + counts), AGENTS/CLAUDE (the counts), DEPLOYMENT (the figures), PAD → v2.14 (the revision block + §7.1/§8.1/checklist figures — absorbing the S25-1 sweep), SKILL → v2.14.0 (the figures + the §12 seasonal-drift lesson + Appendix B project_state = session-25), reference-investigation (the D29 row: the category-shelf re-measurement landed; the D28 row annotated landed), worklog Task 137, `.env.example` re-verified (zero runtime env reads).
- S25-8: atomic Conventional Commits on `main` (fix → feat → docs) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 25, against the codebase)

- The blast radius of the drops: the models are ordered arrays rendered in order by `CategoryShelves` (no sorting); the unit count pins at `category-rails.test.ts:141/148/155/159` (watch picks 11, mac OAA 8, mac experience 11) move to the measured values; the e2e category test pins the 7 mac headers + locator-by-text service-card hrefs (all unchanged — the shelf ORDER and the surviving cards' hrefs are untouched); the smoke nth(5) probe pins the Mac-experience service hrefs (locator-by-text, order-independent). The `CATEGORY_RAIL_INFO_LABELS` derivation drops the de-listed labels automatically; the ZEISS label already exists in `INFO_TITLES` (seeded by the accessories-category seam at `accessories-category-pages.ts:577/586`) — no new route.
- The theme constants: LILAC (mac/iphone Pay-in-full + ipad Trade-in + watch Pay-0%) and NAVY (mac/iphone/watch Set-up-Specialist + ipad Pay-in-full) become dead after the drops (grep-verified: their only uses are the eight dropped cards) — both constants deleted with the cards; PLUM/SAGE/SKY/PINK/GOLD/INK_51 stay in use (mac/iphone/watch Trade-in stays; ipad Make-it-theirs PLUM stays).
- The five de-listed slugs collision-checked by natural-sentence grep across `src/`: "Pay in full or pay over time. Your choice." — category-rails only; "Set up your new device with help from a Specialist." — category-rails + a store-rails.test comment (not a seed); "Power your workplace…" and "Breeze through your workflow." — category-rails only; the Hermès label — category-rails only. "Trade in your device, get credit towards a new one." stays seeded (store-rails + iphone/watch OAA); "Pay 0% interest for up to 24 months." stays seeded (marketing/accessories/category Ways-to-save seams).
- Count lockstep will move: unit 20/335 → ≈20/336+ (the F-5 label-sequence pins land as ~1 new its block), e2e 118 → 119 (the category OAA count test), smoke 140 → 141, sitemap 601 → 596 (measured at gate time; the sentinel takes the measured value), build byte-stable ± the dropped strings.
- The vision ZEISS card routes via `railCardHref("ZEISS Optical Inserts")` → `#/info/zeiss-optical-inserts` (the existing route — verified round-trip via the routing walk pin that already covers all cards).

# Remediation Plan — session 26 (the F-6 mac catalog line-up expansion + the s25 audit Lows, 2026-11-30)

Inputs: `docs/session_37.md` (the session-25 cycle log) + `docs/session_38.md` (the operator's session-25 chat-log paste); HEAD `4dd8404` = the pushed session-25 tree (`7787159`) + the paste. The audit range: `d1265c2..7787159` (the session-25 fix + F-5 increment + docs sweep). Baseline gates byte-matched the docs before any change (Verified this cycle): lint 0 errors (+3 accepted warnings) · typecheck ×2 · unit 20 files / 336 tests · build 728.64 kB / 185.81 kB gzip · e2e 119/119 · smoke 142/142 (zero FAIL lines) · sitemap 596 routes (idempotent regeneration, tree clean) · PostgreSQL 17.12 re-verified on the contract (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`, the idempotent `docs/setup_pg_z.sh`). The homenest-store-s reference re-pulled (up to date). The mobile-nav standing verification re-run live: ALL PASS (the bar geometry byte-equal, 11 rows + 11 expanders, the Mac expansion's three sections + 26 links, sub-link navigation + unmount, zero overflow on nine routes, zero console errors — no Tailwind v4 display-toggling defect).

## Audit findings (session 26, read-only subagent, web-application methodology, `skills/` excluded; range d1265c2..7787159 + the baseline)

**0 CRITICAL / 0 HIGH / 0 MEDIUM / 2 LOW / 1 INFO** — the fourth clean increment in a row. All six session-25 claims Verified in code (the F-5 shelf edits + the dead-constant sweep + the sitemap sentinel/de-list pins + the F-5 e2e/smoke probes + the docs lockstep). Regression scans clean (no postcss/tailwind config, the nine `@source not` exclusions intact, no env reads, the 130-cap holds at 126, zero LILAC/NAVY, the ZEISS slug single-seeded).

- L-1 (Verified): `Project_Architecture_Document.md` §7.1 store-flow row says 19 while `store-flow.spec.ts` now carries 20 `test(` blocks (the F-5 test itself added the 20th; the S25-1 sweep pre-dated it).
- L-2 (Verified): the same table's seam-test row says 316 while the seam spec files carry 317 `it(` (316 + 19 component = 335 contradicts the doc's own "20 files / 336 tests").
- I-1 (Verified): the "546 info pages" figure is doc prose only — the machine sentinel pins the 596 total, not the info split. This cycle's F-6 moves the info count anyway; the new sentinel pins BOTH (closing the gap in the same commit).

## The live-parity pass (session 26, the standing mobile-nav focus + the F-6 measurement)

**Mobile navigation (390×844 touch, dev server): ALL PASS** — the bar geometry (logo x=0, 48×48; Search x=246 → Bag x=294 → Menu x=342, all 48×48 flush right), the 11 rows + 11 independent expanders, the Mac row's three-section expansion (Explore Mac / Shop Mac / More from Mac, 26 links), sub-link navigation with menu unmount, zero horizontal overflow on the nine standing routes, zero console errors. No Tailwind v4 display-toggling defect.

**The F-6 measurement (fresh as_loc=SG captures under `.scratch/s26/`, 1440×900, the six buy-pages, DOM order verified monotonic):** all six reference buy-pages are **byte-stable vs the s25 captures** (shelf headers, counts and card labels identical) — the F-5 content-shelf landing still matches the reference exactly; no new content drift. The gap the D29 ledger names is the mac line-up: the reference's buy-mac "All models." shelf carries **9 product cards + the compare card (10)** — MacBook Neo (S$999), MacBook Air (S$1,899), MacBook Pro NEW 14" WITH M6 (S$2,699), MacBook Pro PROLED XDR Display NEW (S$3,999), iMac NEW (S$2,099), Mac mini NEW (S$1,299), Mac Studio NEW (S$3,499), Studio Display (S$2,199), Studio Display XDR (S$4,499) — while THIS clone's mac catalog carries 2 (the M6 + PROLED); the first shelf renders 3 cards. The other five categories' line-ups stay catalog-derived (the D12 deviation, unchanged this cycle: ipad 1/4, iphone 2/6, watch 1/5, vision 1/1, home 2/4 — the reference's remaining models stay reachable through the flyout family links per D6).

## The F-6 scope decision

The D29 ledger's named candidate is the mac catalog expansion ("they need catalog + configurator work, not just content re-measurement"). This cycle lands it in full: **the clone's mac catalog grows 2 → 9 products**, so the buy-mac first shelf reaches the reference's exact 10-card line-up and every reference model card becomes a working configurator (the production-superset direction the operator's mandate names). The derived surfaces upgrade automatically through the established seams:

- The first shelf derives from `categoryProductCards("mac")` (D12) — the 7 new products land in the reference's measured card order.
- The flyout's `familyLink` and the store rails' `railCardHref` re-route every exact-name match (MacBook Neo/Air/iMac/Mac mini/Mac Studio) from generated info pages to the new product pages — the s25 landing's Personalisation "MacBook Neo" accessory card and the "The latest." iMac product card both become productId cards (price from the catalog at render, the D12 rule).
- The marketing mac page's chapternav chips, 14 line-up tiles (4 tabs) and 5 closing-directory rows convert to productId destinations (D10/D12 — the measured price stops being quoted; the rendered price derives from the catalog and the Buy CTA deep-links `#/product/<id>?buy`).
- The sitemap gains 7 product routes and de-lists the 8 info routes the conversions abandon (predicted 596 → 595 total / 546 → 538 info — measured at gate time; the sentinel takes the measured value per the s24 lesson).

Prices follow the catalog convention (D6: illustrative demo data, GST-inclusive SGD, one step below the reference's measured From prices — the existing two Macs already diverge the same way): Neo 899 · Air 1799 · M6 2299 (existing) · PROLED 3299 (existing) · iMac 1999 · Mac mini 1199 · Mac Studio 3299 · Studio Display 2099 · Studio Display XDR 4299. The measured marketing-tile taglines carry onto the catalog entries; each product gets a real configurator (option sets in the established idiom) and its own `ArtId` + hand-drawn SVG art in `ProductArt.tsx` (the D1 typographic-substitute convention — the reference's photography is not reproduced). The measured eyebrow tags (iMac/Mac mini/Mac Studio "NEW") land in `PRODUCT_EYEBROWS` (the dead-key guard covers the keys).

## S26-* task list (TDD order)

- S26-1 (fix commit — the audit's doc-count Lows): PAD §7.1 store-flow row 19 → 20; the seam-test row 316 → 317. Doc-only — no RED pins.
- S26-2 (feat commit — **F-6, the mac catalog line-up expansion, RED first**): RED pins — (a) `catalog.test.ts`: `productsByCategory("mac")` names equal the reference's measured 9-model order; (b) `category-rails.test.ts`: the mac first shelf's 10 card labels in order + the new `PRODUCT_EYEBROWS` keys (imac/mac-mini/mac-studio → "NEW"); (c) `marketing-pages.test.ts`: the D17 conversion map grows to the 9 mac productId tiles; the mac chapternav/directory hrefs; (d) `site-content.test.ts`: the flyout Explore Mac row routes the 5 new labels to product pages (the MacBook Neo pin moves off `#/info/`); (e) `store-rails.test.ts`: "The latest." product-card list gains iMac; the Personalisation MacBook Neo card becomes a productId card; (f) `sitemap.test.ts`: the sentinel pins the measured post-change total AND the info split (I-1 closed) + the 8 de-list pins + the 7 new product-route pins. GREEN — the model edits: `catalog.ts` (7 products in the measured order, the mac section reordered M6-before-PROLED to match the reference's card order), `ProductArt.tsx` (7 new ArtIds + SVG art + switch cases), `category-rails.ts` (3 new PRODUCT_EYEBROWS keys), `marketing-pages.ts` (7 chapternav hrefs, 14 tile conversions, 5 directory hrefs, the MARKETING_INFO_LABELS sweep of the 8 de-listed labels).
- S26-3 (sitemap): regenerate + measure the real delta; update the sentinel + the de-list pins to the MEASURED value (predicted 596 → 595 / 546 → 538; the prediction is a hypothesis until measured — the s24 lesson).
- S26-4 (e2e + smoke): `store-flow.spec.ts` — the first-shelf count pin 3 → 10 + a new F-6 test (the 10-card line-up renders in order, one new-product Buy pill deep-links the configurator, a new-product configurator walk → bag); `a11y.spec.ts` — the route list gains one new-product route (`#/product/mac-mini`), axe 30 → 31. `smoke.mjs` — an F-6 probe (the buy-mac first shelf's 10 cards + a new product route renders + the flyout mac link routes to the product page).
- S26-5 (full gate): lint → typecheck ×2 → unit → build → e2e → smoke; sitemap regeneration + idempotency; the live dev-server verification at 1440×900 + 390×844 (the buy-mac first shelf renders the 10-card line-up, the flyout + marketing links navigate to the new product pages, zero overflow, zero console errors).
- S26-6 (screenshots): new shots (the buy-mac 10-card line-up, one new-product page, the marketing mac line-up) + the standing set re-verified valid; the capture script re-run over the final tree.
- S26-7 (docs lockstep): README (the catalog line-up paragraph grows the F-6 note + the counts), AGENTS/CLAUDE (the counts), DEPLOYMENT (the figures), PAD → v2.15 (the revision block + the §7.1 figures — absorbing the S26-1 sweep), SKILL → v2.15.0 (the figures + the §12 lesson + Appendix B project_state = session-26), reference-investigation (the D29 row annotated landed + the D30 row), worklog Task 138, `.env.example` re-verified (zero runtime env reads).
- S26-8: atomic Conventional Commits on `main` (fix → feat → docs) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 26, against the codebase)

- The blast radius of the 7 additions: the first shelf + store grid + flyout family links + store-rail cards + search + route titles + bag/checkout all derive from the catalog automatically (grep-verified consumers: `productsByCategory` in category-rails.ts:158 + StorePage.tsx:77; `familyLink` in site-content.ts:40; `railCardHref` in store-rails.ts:103; `searchCatalog`; `routeTitle` case "product"; the bag line items). The marketing page is static model data — the 14 tiles + 7 chapternav + 5 directory rows + the MARKETING_INFO_LABELS sweep are manual edits (the D10/D12 invariant the S10-1 set-equality guard enforces).
- The 8 de-listed info slugs collision-checked by natural-label grep across `src/` (the s24 lesson): "MacBook Neo" (marketing chapternav/tiles/directory + the store-rails accessoryCard — all convert), "MacBook Air" + "MacBook Air 13″ a⁠n⁠d⁠ 1⁠5⁠″" (marketing only), "iMac"/"Mac mini"/"Mac Studio" (marketing + the flyout familyLink + the latest-rail productCard — all convert), "Studio Display"/"Studio Display XDR" (marketing tiles only). No other seam seeds the 8 slugs: the accessories-category "Studio Display XDR - Nano-texture…" label is a different string (no exact match, no alias — stays info); "MacBook Neo Essentials"/"Tech21 EvoShell for MacBook Neo" are different labels (different slugs). "Displays" (the family/chapternav label) stays an info route — no catalog name match.
- The reorder (M6 before PROLED in the catalog's mac section) matches the reference's measured card order; the store Mac grid + first shelf render in the same order; the e2e locator pins on the first shelf are filter-by-text (order-independent), the count pin 3 → 10 is the only moving pin.
- Count lockstep will move: unit 20/336 → ≈20/340+ (the F-6 RED blocks land as new its), e2e 119 → ≈121 (the first-shelf pin edit + the F-6 test + the a11y route), smoke 142 → ≈143 (the F-6 probe), sitemap 596 → 595 / 546 → 538 (measured at gate time), build grows by the 7 products' strings + art (measured at gate time).
- The slug cap: the new product ids are ≤ 18 chars (well under the 130 cap); every href round-trips `parseHash` (the marketing round-trip guard at :198 covers the converted hrefs automatically).

---

# Remediation Plan — session 27 (2026-11-30): the s26 audit Lows + the F-7 ipad catalog line-up expansion

**Mode C audit → remediation (the fifth clean increment in a row).** Pulled tree: HEAD `91f6f06` = the pushed session-26 tree `2bdff27` + the operator's session-26 chat-log paste as `docs/session_40.md`. Baseline gates byte-matched the docs before any change — lint 0(+3 accepted), typecheck ×2, unit 20 files/339 tests, build 741.34 kB / 188.52 kB gzip (CSS 85,718 B / 1,192 rules), e2e 121/121 (90 pins + 31 axe), smoke 144/144 zero FAIL, sitemap 595 routes / 538 info idempotent, tree clean. Rootless PostgreSQL 17.12 re-verified on the contract (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`).

## The session-27 audit verdict (the s26 increment, range 4dd8404..2bdff27)

**0 CRITICAL / 0 HIGH / 0 MEDIUM / 3 LOW / 3 INFO** (all findings Verified):

- **L-1** PAD §8.1's inline build figures stale at HEAD ("728.64 kB / 185.81 kB gzip; CSS 85,714 bytes" — the s25 values; the v2.15 revision block carries the new 741.34/188.52 figures but the §8.1 "this cycle" line was missed).
- **L-2** the "7 chapternav chips" prose miscount (the F-6 conversion changed exactly **5** chapternav hrefs — MacBook Neo/Air/iMac/Mac mini/Mac Studio; Studio Display and XDR carry no chips, Displays stays info-routed) — repeated in the living SKILL §12 s26 lesson and the reference-investigation D30 row (the frozen commit message, REMEDIATION_PLAN S26-2, session_39.md and worklog Task 138 stay as-written per the convention).
- **L-3** SKILL Appendix B per-file unit-test parentheticals stale: category-rails "(13 tests" vs the live 14 (made stale by F-6's own new pin), store-rails 13 vs 15, accessories-category-pages 11 vs 14, service-pages 41 vs 92 (the last three pre-increment staleness).
- **I-1** the e2e F-6 test's comment overstates its coverage ("the configurator walk completes into the bag" — the test deep-links and asserts focus/h1; the bag walk is the separate live verification).
- **I-2** dormant measured-price strings remain at converted call sites (`store-rails.ts` iMac "From S$2,099" / MacBook Neo "From S$999" — the helpers silently drop `desc` when the label matches a catalog product; the strings are dead data that would contradict the catalog price if ever rendered).
- **I-3** the s26 plan-vs-landing drift on the smoke probe description (the plan described one probe with the flyout routing; what landed is two probes without the flyout one — the flyout re-route is pinned at unit+e2e level instead). Frozen text; the correction recorded here.

The regression scans all clean: no postcss/tailwind config, the nine `@source not` exclusions, zero env reads in `src/`, the 130-char slug cap, zero `dangerouslySetInnerHTML`, no weakened assertions anywhere in the increment.

## The F-7 scope decision

The D30 ledger's named candidate is the ipad line-up expansion ("ipad 3 missing models, iphone 4, watch 4, home 2 — each needing its own measured capture + configurator + art"; the encoded s26 lesson: one category per cycle, measured). All six reference buy-pages were re-captured fresh this cycle (`.scratch/s27/`, 1440×900, DOM order verified monotonic) and are **byte-stable vs the s26 captures** — no content drift; the named gap stands alone:

- The reference's buy-ipad "All models." shelf carries **4 product cards + the compare card + the accessories card** (6 cards): iPad Pro (From S$1,799) → iPad Air (From S$1,149) → iPad (From S$649) → iPad mini **NEW** (From S$999) → COMPARE ALL MODELS / "Which iPad is right for you?" → "Explore all iPad accessories."
- The clone's ipad catalog carries 1 product (iPad, basePrice 549 — the existing D6 convention). The first shelf renders 3 cards.

This cycle lands **the ipad catalog grows 1 → 4 products** in the reference's measured card order (iPad Pro → iPad Air → iPad → iPad mini), each with a working configurator, clone-own illustrative pricing (D6: one step below the reference's measured From price — Pro 1,699 · Air 1,049 · mini 899, matching the existing iPad's 549-vs-649 step) and its own hand-drawn SVG art (the D1 typographic-substitute convention). The measured configurator shapes (captured live from the reference's buy pages): iPad Pro — size 11-inch/13-inch, Space Black/Silver, 256GB/512GB/1TB/2TB; iPad Air — size 11-inch/13-inch, Purple/Blue/Starlight/Space Grey, 128GB/256GB/512GB/1TB; iPad mini — Midnight/Starlight, 128GB/256GB/512GB. The measured marketing-tile taglines carry onto the catalog entries ("The ultimate iPad experience with the most advanced technology." / "Serious performance in a thin and light design." / "The full iPad experience in an ultra‑portable design."). The measured NEW eyebrow lands in `PRODUCT_EYEBROWS` for `ipad-mini` (the dead-key guard covers the key).

The derived surfaces upgrade automatically through the established seams (grep-verified this cycle):
- The first shelf derives from `categoryProductCards("ipad")` — the 3 new products land in the reference's measured card order (the shelf reaches the reference's full six-card line-up).
- The flyout's `familyLink` (site-content.ts:49 EXPLORE_FAMILY: "iPad Pro", "iPad Air", "iPad mini") and the store rails' `railCardHref` re-route every exact-name match — the store index's "The latest." iPad mini product card becomes a productId card (its measured-price desc drops, the I-2 class fixed on landing).
- The marketing ipad page's 4 chapternav product chips + 4 line-up tiles (single "All" tab) + 3 closing-directory rows convert to productId destinations (iPad already product-routed; D10/D12 — the measured price stops being quoted, the Buy CTA deep-links `#/product/<id>?buy`).
- **The sitemap delta is a net-zero total: +3 product routes, −3 info routes (595 → 595 total / 538 → 535 info).** The three de-listed slugs (ipad-pro, ipad-air, ipad-mini) are seeded today by exactly three surfaces that all convert in this change — MARKETING_INFO_LABELS (the 3-entry hand sweep, enforced by the S10-1 set-equality guard), the flyout familyLink row (auto re-route) and the store-rail iPad mini card (auto re-route). Collision-checked by natural-label grep: the accessories-category labels ("Smart Folio for iPad Pro 11-inch (M5) - Denim" et al.) are different, longer strings with different slugs; "Apple Pencil"/"Keyboards" stay info-routed (no catalog name match). Prediction to be measured at gate time (the s24 lesson).

## S27-* task list (TDD order)

- S27-1 (fix commit — the audit's Lows): PAD §8.1's build figures → the measured 741.34 kB / 188.52 kB gzip / CSS 85,718 B (Doc-only); the "7 chapternav chips" → "5 chapternav chips" corrections in the living SKILL §12 s26 lesson + the reference-investigation D30 row (frozen logs stay as-written); SKILL Appendix B's four per-file parentheticals → the live counts (14/15/14/92); the e2e comment reword (I-1); the dead-desc drops at the two F-6 store-rails call sites (I-2 — behavior-neutral: the helper drops `desc` when productId matches, pinned by the existing store-rails pins). No RED pins needed — the store-rails desc-drop is pinned by the existing imac-pin idiom (`desc` undefined when productId present).
- S27-2 (feat commit — **F-7, the ipad catalog line-up expansion, RED first**): RED pins — (a) `catalog.test.ts`: `productsByCategory("ipad")` ids equal the reference's measured 4-model order + the measured taglines carry; (b) `category-rails.test.ts`: the ipad first shelf's 6 card labels in the measured order + `PRODUCT_EYEBROWS["ipad-mini"]` → "NEW"; (c) `marketing-pages.test.ts`: the ipad productId tiles `["ipad-pro", "ipad-air", "ipad", "ipad-mini"]` + the 3 chapternav href conversions + the directory conversions; (d) `site-content.test.ts`: the flyout Explore iPad row routes the 3 new labels to product pages; (e) `store-rails.test.ts`: the "The latest." iPad mini card flips to the productId pin (desc undefined, href `#/product/ipad-mini`); (f) `sitemap.test.ts`: the sentinel pins the measured post-change total AND info split + the 3 de-list pins + the 3 new product-route pins. GREEN — the model edits: `catalog.ts` (3 products in the measured order: ipad-pro, ipad-air before the existing ipad entry, ipad-mini after), `ProductArt.tsx` (3 new ArtIds + SVG art + switch cases), `category-rails.ts` (1 new PRODUCT_EYEBROWS key), `marketing-pages.ts` (3 chapternav hrefs, 3 tile conversions, 3 directory hrefs, the 3-entry MARKETING_INFO_LABELS sweep).
- S27-3 (sitemap): regenerate + measure the real delta; update the sentinel + the de-list pins to the MEASURED value (predicted 595 → 595 total / 538 → 535 info; the prediction is a hypothesis until measured — the s24 lesson).
- S27-4 (e2e + smoke): `store-flow.spec.ts` — a new F-7 test (the six-card first shelf renders in the measured order, the iPad mini Buy pill deep-links the working configurator, the flyout family links re-route, the marketing tile conversion); `a11y.spec.ts` — the route list gains `#/product/ipad-mini` (axe 31 → 32). `smoke.mjs` — two F-7 probes (the buy-ipad first shelf's 6 cards with iPad Pro + iPad mini present; the new ipad-mini product route renders).
- S27-5 (full gate): lint → typecheck ×2 → unit → build → e2e → smoke; sitemap regeneration + idempotency; the live dev-server verification at 1440×900 + 390×844 (the buy-ipad first shelf renders the six-card line-up, the flyout + marketing links navigate to the new product pages, the iPad mini configurator → bag walk, zero overflow, zero console errors) + the standing mobile-nav verification (390×844).
- S27-6 (screenshots): new shots 85-87 (the buy-ipad six-card line-up, the iPad mini configurator, the marketing ipad line-up) + the standing set re-verified valid; the capture script re-run over the final tree.
- S27-7 (docs lockstep): README (the catalog line-up paragraph grows the F-7 note + the counts), AGENTS/CLAUDE (the counts), DEPLOYMENT (the figures), PAD → v2.16 (the revision block + the §7.1 figures — absorbing the S27-1 §8.1 fix), SKILL → v2.16.0 (the figures + the §12 s27 lesson + Appendix B project_state = session-27), reference-investigation (the D30 row annotated landed + the D31 row), worklog Task 139, `docs/session_41.md`, `.env.example` re-verified (zero runtime env reads).
- S27-8: atomic Conventional Commits on `main` (fix → feat → docs) → SSH-wrapper push (dry-run first; remote == HEAD verified; key destroyed).

## Plan validation notes (session 27, against the codebase)

- The blast radius of the 3 additions (grep-verified this cycle): the first shelf (`categoryProductCards("ipad")` in category-rails.ts:201), the flyout family row (site-content.ts:49 → familyLink), the store-rail card (store-rails.ts:167 → railCardHref), the marketing page (static — 4 chips + 3 tiles + 3 directory rows manual), the sitemap (+3 product routes derived; −3 info slugs de-list), search (searchCatalog iterates PRODUCTS), routeTitle + bag/checkout (derive from the catalog automatically).
- The 3 de-listed slugs' seeding surfaces all convert in this change (MARKETING_INFO_LABELS hand-sweep + the flyout familyLink auto-reroute + the store-rail card auto-reroute) — the net-zero total. The accessories-category labels are longer different strings (different slugs — no collision).
- The new product ids are ≤ 9 chars (well under the 130 slug cap); every generated href round-trips `parseHash` (the marketing round-trip guard covers the converted hrefs automatically; the routeable() checks in the RED pins cover the rest).
- Count lockstep will move: unit 20/339 → ≈20/345+ (the F-7 RED blocks land as new its), e2e 121 → ≈122 (the F-7 test + the a11y route), smoke 144 → ≈146 (the two F-7 probes), sitemap 595 total / 538 → 535 info (measured at gate time), build grows by the 3 products' strings + art (measured at gate time; PAD §8.1 re-swept with the final figure in S27-7).
- The F-6 dead-desc call sites (iMac, MacBook Neo) drop their dead strings in S27-1 (the audit's I-2); the iPad mini call site drops on landing in S27-2 (same class, fixed forward).

## Session-28 remediation plan (S28-1..S28-8)

**Inputs (all Verified this cycle):** the pulled tree at `6d2a793` (the pushed session-27 tree `d2c263a` + the operator's chat-log paste as `docs/session_42.md`); every baseline gate byte-matched the docs (lint 0+3, typecheck ×2, unit 20/342, build 746.75 kB / 189.57 kB gzip, e2e 123/123, smoke 146/146, sitemap 595/535 idempotent); the session-27 audit verdict 0C/0H/0M/1L/3I; the mobile-nav standing verification ALL PASS; the F-8 measurement (all six reference buy-pages byte-stable vs s27; the reference's buy-iphone "All models." shelf carries 6 product cards — iPhone Duo S$3,099-ref NEW → iPhone 18 Pro S$1,899-ref NEW → iPhone Air S$1,749-ref → iPhone 17 S$1,449-ref → iPhone 17e S$1,099-ref → iPhone 16 S$1,249-ref — + the compare + accessories cards while the clone's iphone catalog carries 2: the first shelf renders 2 product cards).

**The reference configurators measured live this cycle:** iPhone Air — Sky Blue / Cloud White / Space Black / Light Gold + 256GB (S$1,749) / 512GB (S$2,049) / 1TB (S$2,649); iPhone 17 — Lavender / Mist Blue / White / Sage / Black + 256GB (S$1,449) / 512GB (S$1,749); iPhone 17e — Soft Pink / White / Black + 256GB (S$1,099) / 512GB (S$1,399); iPhone 16 — Ultramarine / Teal / White / Pink / Black + 128GB only ("Storage comes with 128GB").

### S28-1 (fix tree — the audit's L-1 + I-2)

- **L-1:** `IpadMiniArt`'s outer body rect (`y=300 h=420`) extends 20 SVG units past the Frame's 0-700 viewBox floor — the shipped iPad mini art renders with a clipped flat bottom. Fix to the family baseline: shift the body rect to `y=280 h=420` (bottom = 700 flush with Pro/Air) and move the bezel/glow/stack/dots/pencil-dot up 20 units with it. Cosmetic geometry only — no logic, no tests pin geometry.
- **I-2:** `ProductArt`'s switch is un-enforced by the type system (a future ArtId without a case would silently render `undefined`). Add the exhaustiveness guard after the switch: `const _exhaustive: never = id; return _exhaustive;` — a missing case becomes a compile error.
- Doc+comment-only plus the two code edits above — no RED pins (behavior-neutral); the tree must stay green through S28-1 (342/342, lint 0).

### S28-2 (feat tree — F-8, the D31 candidate: RED first)

The **iphone catalog line-up expansion** — the clone's iphone catalog grows **2 → 6 products** in the reference's measured card order. RED pins across 6 specs (mirroring the F-7 pattern):

1. `catalog.test.ts`: the iphone 6-model order pin (duo → 18-pro → air → 17 → 17e → 16) + the measured marketing-tile taglines pin on the 4 new entries.
2. `category-rails.test.ts`: the iphone first-shelf six-card pin (the measured card labels in order).
3. `marketing-pages.test.ts`: the 4 converted tiles' productId + learnHref/buyHref pins; the chapternav product-route pins (Air/17/17e/16); the directory product-route pins.
4. `site-content.test.ts` (flyout): the 4 family links re-route to product routes.
5. `store-rails.test.ts`: the "iPhone 17" accessory card flips to the product route.
6. `sitemap.test.ts`: the sentinel 595/531 + the 4 product-route pins + the 4 de-list pins.

### S28-3 (GREEN — the data + the art)

- The catalog edit: 4 new entries (iphone-air, iphone-17, iphone-17e, iphone-16) after iphone-18-pro, each with the measured option shapes (Air: 4 finishes + 3 storage tiers with the reference's measured deltas 0/+300/+900; 17: 5 finishes + 256/512GB; 17e: 3 finishes + 256/512GB; 16: 5 finishes + single 128GB), clone-honest pricing (D6 one step below: Air 1,649 / 17 1,349 / 17e 999 / 16 1,149), the measured tile taglines as catalog taglines, and 3 highlights each.
- The ArtId union gains the 4 ids; 4 new SVG art components (IphoneAirArt — the ultra-thin profile with the feather-light streaks; Iphone17Art — the classic front with the colourful Lavender/Mist/Sage wall; Iphone17eArt — the clean two-tone value frame; Iphone16Art — the classic back with the vertical camera module) — all geometry within the 0-700 viewBox (the L-1 lesson), uid-scoped gradient ids, no external refs.
- No PRODUCT_EYEBROWS additions (the reference shows no NEW eyebrow on the 4 new models).
- The marketing iphone page conversions: 4 chapternav chips, 4 line-up tiles (productId + product hrefs + `?buy`), 4 directory rows, the 4-label MARKETING_INFO_LABELS sweep.
- The store-rails `accessoryCard("iPhone 17", "From S$1,449")` — drop the dead measured-price desc on landing (the s27 lesson: the helper discards desc on product match).

### S28-4 (the e2e + smoke layer)

- `store-flow.spec.ts` gains the F-8 test (the six-card line-up in the measured order, the iPhone 17e Buy deep-link + configurator walk, the flyout re-routes, the marketing tile conversions) — e2e 123 → 125.
- `a11y.spec.ts`'s route list gains `#/product/iphone-17e` — the axe count 32 → 33.
- `smoke.mjs` gains the two F-8 probes (the six-card first shelf, the new product route) — 146 → 148.

### S28-5..S28-6 (live verification + screenshots)

- Live dev-server verification at 1440×900 + 390×844: the buy-iphone first shelf renders the full six-card line-up (measured order + clone-honest prices: Duo S$2,799 / 18 Pro S$1,799 / Air S$1,649 / 17 S$1,349 / 17e S$999 / 16 S$1,149), zero overflow, zero console errors; the iPhone 17e configurator → Add to Bag → bag line item walk; the marketing iphone page's tiles deep-link the configurators; the flyout re-routes (native hover); the search finds the new models.
- Screenshots: extend the capture script with shots 88-90 (the six-card buy-iphone line-up, the iPhone 17e configurator, the converted marketing iphone line-up); the full re-run over the final tree — 87 → 90 valid PNGs.

### S28-7 (docs lockstep sweep)

README/AGENTS/CLAUDE/DEPLOYMENT counts; PAD → v2.17 (the revision block + §6.1 inventory + §7.1 rows + §8.1 build figures); SKILL → v2.17.0 (the figures + the §12 s28 lessons + Appendix B project_state = session-28); reference-investigation (the D31 row annotated landed + the D32 row — the watch line-up the next candidate); worklog Task 140; `docs/session_43.md`; `.env.example` re-verified (zero runtime env reads).

### S28-8 (commit + push)

The atomic split (fix → feat → docs → log), all on `main`; the SSH-wrapper push with the dry-run first; the remote verification via the independent https path; the key shred.

## Plan validation notes (session 28, against the codebase)

- The blast radius of the 4 additions (grep-verified this cycle): the first shelf (`categoryProductCards("iphone")` — category-rails.ts derives from the catalog), the flyout family row (site-content.ts:50 — the exact-name `familyLink` rule auto-reroutes), the store-rail card (store-rails.ts:204 — the exact-name `railCardHref` rule auto-flips; the dead desc drops), the marketing page (static — 4 chips + 4 tiles + 4 directory rows + the 4-label MARKETING_INFO_LABELS sweep, manual), the sitemap (+4 product routes derived; −4 info slugs de-list), search/routeTitle/bag/checkout (derive from the catalog automatically).
- The 4 de-listed slugs' seeding surfaces all convert in this change (the MARKETING_INFO_LABELS hand-sweep + the chapternav/tiles/directory conversions + the flyout familyLink auto-reroute + the store-rail "iPhone 17" card auto-flip — 5 surfaces, grep-verified: no other seam seeds `#/info/iphone-air|iphone-17|iphone-17e|iphone-16`; "iPhone Air MagSafe Battery" and the Tech21 case are different strings → different slugs, stay info).
- **Sitemap prediction: net-zero on the total — 595 → 595 routes / 535 → 531 info** (+4 product, −4 info).
- The new product ids are ≤ 10 chars (well under the 130 slug cap); every generated href round-trips `parseHash` (the marketing round-trip guard covers the converted hrefs; the sitemap pins cover the new routes).
- Count lockstep will move: unit 20/342 → ≈20/348+ (the F-8 RED blocks land as new its), e2e 123 → ≈125 (the F-8 test + the a11y route), smoke 146 → ≈148 (the two F-8 probes), sitemap 595 total / 535 → 531 info (measured at gate time), build grows by the 4 products' strings + art (measured at gate time; PAD §8.1 re-swept with the final figure in S28-7).

# Remediation Plan — session 29 (2026-11-30): the s28 audit Infos + the F-9 watch catalog line-up expansion

**Inputs (all Verified this cycle):** the pulled tree at `851d660` (the pushed session-28 tree `0512dca` + the operator's chat-log paste as `docs/session_44.md`); every baseline gate byte-matched the docs (lint 0+3, typecheck ×2, unit 20/346, build 754.45 kB / 191.23 kB gzip, e2e 125/125, smoke 148/148, sitemap 595/531 idempotent); the session-28 audit verdict **0C / 0H / 0M / 0L / 3I** (the seventh clean increment in a row — all machine-claims Verified); the mobile-nav standing verification ALL PASS (the s28 log's figures re-run); the F-9 measurement (the reference's buy-watch "All models." shelf re-captured fresh under `.scratch/s29/` — the five product cards byte-stable vs the s28 capture: Apple Watch Series 12 From S$599 NEW → Apple Watch Ultra 4 From S$1,199 NEW → Apple Watch SE 3 From S$349 → Apple Watch Hermès Series 12 From S$1,999 NEW → Apple Watch Hermès Ultra 4 From S$2,149 NEW + the compare + accessories cards, while the clone's watch catalog carries 1 — the first shelf renders 1 product card).

**The reference configurators measured live this cycle:** Apple Watch Ultra 4 — Black Titanium / Natural Titanium + 49mm fixed + 4 band styles (Alpine Loop "For outdoor adventure and hiking.", Trail Loop "For all sports and workouts.", Ocean Band "For water sports and recreational diving.", Titanium Milanese Loop "Designed for the ocean, yet elegant for any occasion."); Apple Watch SE 3 — Midnight / Starlight + 40mm (From S$349) / 44mm (From S$389) + GPS / GPS + Cellular + Rubber / Textile / Stainless Steel straps; Apple Watch Hermès Series 12 — Silver / Radiant Gold + 42mm (From S$1,999) / 46mm (From S$2,079) + 6 Hermès band styles (Satin Clou de Selle, Rocabar Club, Kilim Single Tour, Toile H Single Tour, Grand H, Grand H Fin); Apple Watch Hermès Ultra 4 — Gris Titane fixed + 3 Hermès band styles (Grand H Titane, Scub'H Diving, En Mer). The Hermès marketing taglines measured from the collection page sections: Series 12 "Forged from a golden era." / Ultra 4 "Creativity taken to new depths."

## S29-1 (fix tree — the audit's I-1 + I-2, behavior-neutral)

- **I-1:** record the iphone-air 1TB delta divergence in a catalog comment — the +900 ladder mirrors the reference's own measured Air deltas (0/+300/+900) while the duo/18-pro family ships 0/+300/+600; the divergence is reference-faithful, documented at the entry (no data change).
- **I-2:** the F-8 flyout locator `getByRole("link", { name: "iPhone Air" })` gains `exact: true` for family uniformity with the 17/17e/16 locators (the s28 SKILL lesson applied evenly; no collision today — Playwright strict mode would fail loudly).
- I-3 (the capture-script eval `2>&1` convention) stays recorded-only — pre-existing house convention, the battery is non-gating tooling and the e2e/smoke suites pin the same surfaces functionally.
- Doc+comment+one-test-line only — no RED pins; the tree must stay green through S29-1 (346/346, lint 0).

## S29-2 (feat tree — F-9, the D32 candidate: RED first)

The **watch catalog line-up expansion** — the clone's watch catalog grows **1 → 5 products** in the reference's measured card order. RED pins across 6 specs (mirroring the F-8 pattern):

1. `catalog.test.ts`: the watch 5-model order pin (series-12 → ultra-4 → se-3 → hermes-series-12 → hermes-ultra-4) + the measured taglines pin on the 4 new entries.
2. `category-rails.test.ts`: the watch first-shelf seven-card pin (the measured card labels in order + the COMPARE + accessories editorial cards).
3. `marketing-pages.test.ts`: the 2 converted tiles' productId + learnHref/buyHref pins; the chapternav product-route pins (Ultra 4 / SE 3); the directory product-route pins.
4. `site-content.test.ts` (flyout): the 2 family links re-route to product routes (Apple Watch Nike / Apple Watch Hermès stay info).
5. `store-rails.test.ts`: the "Apple Watch Ultra 4" product card carries no dead measured-price desc on landing.
6. `sitemap.test.ts`: the sentinel 597/529 + the 4 product-route pins + the 2 de-list pins.

## S29-3 (GREEN — the data + the art)

- The catalog edit: 4 new entries (apple-watch-ultra-4, apple-watch-se-3, apple-watch-hermes-series-12, apple-watch-hermes-ultra-4) after apple-watch-series-12, each with the measured option shapes — **Ultra 4**: Case colour Black Titanium / Natural Titanium + 49mm single-choice "Case size" + 4-choice "Band style" (all delta 0 — the reference's `rf-bfe-selector-noprice` group); **SE 3**: Finish Midnight / Starlight + Case size 40mm (0) / 44mm (+40, the reference's measured S$349 → S$389) + Strap Rubber / Textile / Stainless Steel; **Hermès Series 12**: Finish Silver / Radiant Gold + Case size 42mm (0) / 46mm (+80, the reference's S$1,999 → S$2,079) + Band style Satin Clou de Selle / Rocabar Club / Kilim Single Tour / Toile H Single Tour / Grand H / Grand H Fin; **Hermès Ultra 4**: Finish Gris Titane single-choice + Band style Grand H Titane / Scub'H Diving / En Mer — clone-honest pricing (D6 one step below the reference's measured From prices: Ultra 4 1,099 / SE 3 249 / Hermès Series 12 1,899 / Hermès Ultra 4 2,049), the measured taglines as catalog taglines, and 3 highlights each.
- The ArtId union gains the 4 ids; 4 new SVG art components (WatchUltra4Art — the rugged titanium case with the dual-loop crown and adventure palette; WatchSe3Art — the clean value watch with the light sport band; WatchHermesSeries12Art — the elegant case with the Hermès orange strap accent; WatchHermesUltra4Art — the big titanium case with the Grand H link strap) — all geometry within the 0-700 viewBox (the s28 L-1 lesson), uid-scoped gradient ids, no external refs.
- PRODUCT_EYEBROWS gains the 3 measured NEW tags (ultra-4, hermes-series-12, hermes-ultra-4; SE 3 ships none).
- The marketing watch page conversions: 2 chapternav chips (Ultra 4, SE 3) → product routes; 2 line-up tiles → productId + product hrefs + `?buy` (the measuredPrice drops — the catalog derives); 2 directory rows → product routes; the 2-label MARKETING_INFO_LABELS sweep (Apple Watch SE 3 / Apple Watch Ultra 4 de-list). Apple Watch Nike / Apple Watch Hermès chapternav + directory rows stay info (family labels — no exact-name catalog products; the reference's own family rows).
- The store-rails `productCard("Apple Watch Ultra 4", "NEW", "From S$1,199")` — drop the dead measured-price arg on landing (the s27/s28 lesson).

## S29-4 (the e2e + smoke layer)

- `store-flow.spec.ts` gains the F-9 test (the seven-card line-up in the measured order, the Apple Watch SE 3 Buy deep-link + configurator walk with the Midnight/Starlight + 40mm/44mm + strap option shapes, the flyout re-routes with `exact: true` on the prefix-family locators — the s28 lesson applied evenly from birth, the marketing tile conversions) — e2e 125 → 127.
- `a11y.spec.ts`'s route list gains `#/product/apple-watch-se-3` — the axe count 33 → 34.
- `smoke.mjs` gains the two F-9 probes (the seven-card first shelf, the new product route) — 148 → 150.

## S29-5..S29-6 (live verification + screenshots)

- Live dev-server verification at 1440×900 + 390×844: the buy-watch first shelf renders the full seven-card line-up (measured order + eyebrows + clone-honest prices: Series 12 S$579 / Ultra 4 S$1,099 / SE 3 S$249 / Hermès Series 12 S$1,899 / Hermès Ultra 4 S$2,049), zero overflow, zero console errors; the Apple Watch SE 3 configurator → Add to Bag → bag line item walk (Midnight · 40mm S$249); the marketing watch page's 2 tiles deep-link the configurators; the flyout re-routes (native hover); the search finds the new models.
- Screenshots: extend the capture script with shots 91-93 (the seven-card buy-watch line-up, the Apple Watch SE 3 configurator, the converted marketing watch line-up); the full re-run over the final tree — 90 → 93 valid PNGs.

## S29-7 (docs lockstep sweep)

README/AGENTS/CLAUDE/DEPLOYMENT counts; PAD → v2.18 (the revision block + §6.1 inventory + §7.1 rows + §8.1 build figures); SKILL → v2.18.0 (the figures + the §12 s29 lessons + Appendix B project_state = session-29); reference-investigation (the D32 row annotated landed + the D33 row — the home line-up the next candidate); worklog Task 141; `docs/session_45.md`; `.env.example` re-verified (zero runtime env reads).

## S29-8 (commit + push)

The atomic split (fix → feat → docs → log), all on `main`; the SSH-wrapper push with the dry-run first; the remote verification via the independent https path; the key shred.

## Plan validation notes (session 29, against the codebase)

- The blast radius of the 4 additions (grep-verified this cycle): the first shelf (`categoryProductCards("watch")` — category-rails.ts derives from the catalog), the flyout family row (site-content.ts:51 — the exact-name `familyLink` rule auto-reroutes Ultra 4 + SE 3; Nike/Hermès stay info), the store-rail card (store-rails.ts:169 — the exact-name `railCardHref` rule auto-flips; the dead desc drops), the marketing page (static — 2 chips + 2 tiles + 2 directory rows + the 2-label MARKETING_INFO_LABELS sweep, manual), the sitemap (+4 product routes derived; −2 info slugs de-list), search/routeTitle/bag/checkout (derive from the catalog automatically).
- The 2 de-listed slugs' seeding surfaces all convert in this change (the marketing chapternav/tiles/directory + the MARKETING_INFO_LABELS sweep + the flyout familyLink auto-reroute + the store-rail card auto-flip — grep-verified: no other seam seeds `#/info/apple-watch-ultra-4|apple-watch-se-3`; the watch accessories-page watch grid labels are different strings).
- **Sitemap prediction: 595 → 597 routes / 531 → 529 info / 26 → 30 product (+4 product, −2 info — NOT net-zero this time: the two Hermès models add product routes without abandoning any info slugs, since their family label "Apple Watch Hermès" stays seeded by four non-converting surfaces).**
- The new product ids are ≤ 22 chars (under the 130 slug cap); every generated href round-trips `parseHash` (the marketing round-trip guard covers the converted hrefs; the sitemap pins cover the new routes).
- Count lockstep will move: unit 20/346 → ≈20/350+ (the F-9 RED blocks land as new its), e2e 125 → ≈127 (the F-9 test + the a11y route), smoke 148 → ≈150 (the two F-9 probes), sitemap 595 → 597 total / 531 → 529 info (measured at gate time), build grows by the 4 products' strings + art (measured at gate time; PAD §8.1 re-swept with the final figure in S29-7).

# Remediation Plan — session 30 (2026-11-30): the s29 audit findings + the F-10 home catalog line-up expansion

**Inputs (all Verified this cycle):** the pulled tree at `8bd59c5` (the pushed session-29 tree); every baseline gate byte-matched the docs (lint 0+3, typecheck ×2, unit 20/352, build 765.02 kB / 193.26 kB gzip, e2e 127/127, smoke 150/150, sitemap 597/529 idempotent); rootless PostgreSQL 17 re-verified on the contract via the idempotent `docs/setup_pg_z.sh` (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`); the homenest reference re-pulled (the Tailwind v4 trap log + the superset methodology re-read).

**The audit (read-only subagent, `skills/` excluded, range 0512dca..8bd59c5): 0C / 0H / 1M / 2L / 2I** — the eighth consecutive increment with no Critical/High findings. All machine-claims Verified by execution (the unit/e2e/smoke/sitemap counts re-ran byte-identical; the sitemap regeneration idempotent; no weakened assertions; the regression scans all clean — no postcss/tailwind config, the nine `@source not` exclusions, zero env reads, no JS-toggled display utilities, no console.log, no eval/innerHTML). The findings:

- **M-1** — WatchUltra4Art + WatchHermesUltra4Art bottom straps terminate at on-curve anchors y=716 — 16 SVG units past the Frame's 0-700 viewBox floor (path-trace arithmetic, Verified). The shipped art clips flat at the canvas edge on every render surface (product page, first shelf, marketing tile, rail cards) — while the code comment, the worklog and the D33 ledger row all claim "all geometry inside the 0-700 viewBox." Fix the geometry AND the three claims.
- **L-1** — the "MacBook Pro PROLED XDR Display" rail card (store-rails.ts:173) passes a dead third argument (`"From S$3,999"`) — the `productCard` exact-name rule resolves the productId and drops desc; the arg is silently ignored (the card renders the catalog-derived "From S$3,299"). Pre-existing; the F-9 increment dropped its sibling dead arg but left this one.
- **L-2** — the pre-existing WatchArt (Series 12) bottom strap reaches y=708 — 8 units over the floor. Same defect class as M-1, in the baseline art.
- **I-1** — SVG art geometry has no test coverage; two consecutive increments shipped floor violations the gates cannot see. A bounds test (walk all ArtIds, parse the d/rect attrs, assert 0≤y≤700 / 0≤x≤1000) pins the invariant the docs keep claiming.
- **I-2** — the "Apple Watch Hermès" family label stays info-routed while the catalog sells two Hermès models — the documented exact-name convention (recorded so the next auditor doesn't flag it).

**The mobile-nav standing verification (390×844, dev server, agent-browser): ALL PASS** — the bar geometry byte-equal (logo x=0 48×48; Search x=246 → Bag x=294 → Menu x=342, all 48×48 flush right); 11 rows + 11 independent expanders; the Mac expansion's three sections (Explore Mac / Shop Mac / More from Mac) with 26 links; the sub-link navigation (`#/store/mac`) with the menu unmount; the menu re-opens after close (the Tailwind v4 display-toggle trap is NOT present — React-state mounting, `#mobile-menu` 0/1); zero horizontal overflow on the nine standing routes; zero console errors on fresh load.

**The F-10 measurement (fresh as_loc=SG captures under `.scratch/s30/`, 1440×900, DOM order monotonic):** the reference's buy-home "Apple Home." shelf carries **4 product cards** — Apple HomeView From S$399 NEW → Apple TV 4K From S$399 NEW → HomePod mini 2 From S$199 NEW → HomePod From S$499 — closed by the "Explore all smart home accessories." editorial card (NO compare card on the home shelf), while the clone's home catalog carried 2 — the first shelf rendered 2 product cards. The two new models' reference configurators measured live: **HomePod mini 2** — Colour White / Pink / Blue / Green / Midnight (5 finishes, no deltas), S$199; **HomePod** — Colour White / Midnight (2 finishes, no deltas), S$499. The reference's home marketing page links the three products to their marketing destinations.

## S30-1 (fix tree — the audit's M-1 + L-1 + L-2 + the I-1 bounds test, TDD)

- **RED first (the I-1 bounds test):** a new `ProductArt` geometry spec — walk the `ArtId` union through the switch, parse every `d`-path's numeric coordinates (the anchor/command stream) and every rect/circle/text node's geometry, assert **0 ≤ x ≤ 1000 and 0 ≤ y ≤ 700** per component. The three violating components (WatchUltra4Art, WatchHermesUltra4Art y=716; WatchArt y=708) fail the pin — RED confirmed before any fix.
- **M-1 fix:** shorten the two bottom straps' on-curve geometry to end at ≤700 (the straps keep their natural curve — the terminal curve anchors move from y=716 to y=698/700; the strap bodies shift with them).
- **L-2 fix:** the WatchArt strap's terminal curve anchor moves from y=708 to ≤700.
- **L-1 fix:** drop the dead `"From S$3,999"` third argument on the PROLED rail card (store-rails.ts:173).
- The three in-bounds claims corrected: the ProductArt.tsx comment + this plan's companion doc sweeps (worklog/session log/D34 row carry the true statement).
- The tree must stay green through S30-1 (352 unit + the new geometry spec, lint 0).

## S30-2 (feat tree — F-10, the D33-recorded candidate: RED first)

The **home catalog line-up expansion** — the clone's home catalog grows **2 → 4 products** in the reference's measured card order. RED pins across 7 specs (mirroring the F-9 pattern):

1. `catalog.test.ts`: the home 4-model order pin (homeview → tv-4k → homepod-mini-2 → homepod) + the measured taglines pin on the 2 new entries + the measured option-shapes pin (mini 2's 5 colour finishes; HomePod's 2).
2. `category-rails.test.ts`: the home first-shelf five-card pin (the 4 measured product cards + the "Explore all smart home accessories." editorial card; NO compare card — the reference's home shelf carries none).
3. `marketing-pages.test.ts`: the 2 converted tiles' productId + learnHref/buyHref pins (the measuredPrice drops — the catalog derives); the home directory's 2 product-route rows.
4. `site-content.test.ts` (flyout): the 2 family links re-route to product routes (Explore Home's "HomePod" and "HomePod mini 2").
5. `store-rails.test.ts`: the "HomePod mini 2" product card carries no dead measured-price desc on landing + routes to the product page.
6. `accessories-page.test.ts` + `accessories-category-pages.test.ts`: the two promo CTA conversions (the accessories landing gallery's "HomePod mini 2" Buy CTA routes to `#/product/homepod-mini-2?buy`; the home accessories grid's gallery card the same way — the sibling Apple TV 4K pattern) + the two INFO_LABELS drops.
7. `sitemap.test.ts`: the sentinel 599/528 + the 2 product-route pins + the 1 de-list pin (`/info/homepod-mini-2` de-lists; `/info/homepod` stays seeded by the goto surfaces).

## S30-3 (GREEN — the data + the art)

- The catalog edit: 2 new entries (homepod-mini-2, homepod) after apple-tv-4k, each with the measured option shapes — **HomePod mini 2**: Colour White / Pink / Blue / Green / Midnight (all delta 0, hex swatches); **HomePod**: Colour White / Midnight (delta 0) — clone-honest pricing (D6, the F-9 convention of exactly S$100 below the reference's measured From prices: mini 2 S$99, HomePod S$399), the measured taglines as catalog taglines, 3 highlights each.
- The ArtId union gains 2 ids (`homepod-mini-2`, `homepod`); 2 new SVG art components (HomePodMini2Art — the compact sphere with the woven mesh sphere and the light-touch top plate; HomePodArt — the tall mesh cylinder with the backlit touch top) — **all geometry inside the 0-700 viewBox (the M-1 lesson, now pinned by the S30-1 bounds test)**, uid-scoped gradient ids, no external refs.
- PRODUCT_EYEBROWS gains the 1 measured NEW tag (homepod-mini-2; HomePod ships none — the reference's shelf card carries no tag).
- The marketing home page conversions: 2 line-up tiles → productId + product hrefs + `?buy` (the measuredPrice drops); 2 directory rows → product routes; the 2-label MARKETING_INFO_LABELS sweep (HomePod / HomePod mini 2 de-list).
- The accessories landing promo CTA (accessories-page.ts:129-131) converts to `routeHref.productBuy("homepod-mini-2")` + productId (the sibling Apple TV 4K pattern); the "HomePod mini 2" label drops from INFO_LABELS (the href/label lockstep rule).
- The home accessories grid's gallery promo CTA (accessories-category-pages.ts:754) converts to the product `?buy` route + productId (the sibling Apple TV 4K gallery pattern); the "HomePod mini 2" label drops from that seam's INFO_LABELS.
- The store-rails `productCard("HomePod mini 2", "NEW", "S$199")` — drop the dead measured-price arg on landing (the s27/s28/s29 lesson).

## S30-4 (the e2e + smoke layer)

- `store-flow.spec.ts` gains the F-10 test (the five-card line-up in the measured order, the HomePod mini 2 Buy deep-link + configurator walk with the 5-colour option group, the flyout re-route, the marketing tile conversions) — e2e 127 → 129.
- `a11y.spec.ts`'s route list gains `#/product/homepod-mini-2` — the axe count 34 → 35.
- `smoke.mjs` gains the two F-10 probes (the five-card first shelf, the new product route) — 150 → 152.

## S30-5..S30-6 (live verification + screenshots)

- Live dev-server verification at 1440×900 + 390×844: the buy-home first shelf renders the full five-card line-up (4 products + accessories card; measured order + eyebrows + clone-honest prices: HomeView S$449 / TV 4K S$229 / mini 2 S$99 / HomePod S$399), zero overflow, zero console errors; the HomePod mini 2 configurator → Add to Bag → bag line item walk (White S$99); the marketing home page's 2 tiles deep-link the configurators; the flyout re-routes the 2 family links; the search finds the new models.
- Screenshots: extend the capture script with shots 94-96 (the five-card buy-home line-up, the HomePod mini 2 configurator, the converted marketing home line-up); the full re-run over the final tree — 93 → 96 valid PNGs.

## S30-7 (docs lockstep sweep)

README/AGENTS/CLAUDE/DEPLOYMENT counts; PAD → v2.19 (the revision block + §6.1 inventory + §7.1 rows + §8.1 build figures); SKILL → v2.19.0 (the figures + the §12 s30 lessons — the M-1 geometry-bounds-test lesson + Appendix B project_state = session-30); reference-investigation (the D33 row annotated landed + the D34 row — the airpods line-up the next candidate); worklog Task 142; `docs/session_47.md`; `.env.example` re-verified (zero runtime env reads, VITE_SITE_URL sitemap-generator-only).

## S30-8 (commit + push)

The atomic split (fix → feat → docs → log), all on `main`; the SSH-wrapper push with the dry-run first; the remote verification via the independent https path; the key shred.

## Plan validation notes (session 30, against the codebase)

- The blast radius of the 2 additions (grep-verified this cycle): the first shelf (`categoryProductCards("home")` — category-rails.ts derives from the catalog), the flyout family row (site-content.ts:204 — the exact-name `familyLink` rule auto-re-routes "HomePod" + "HomePod mini 2"), the store-rail card (store-rails.ts:176 — the exact-name `railCardHref` rule auto-flips; the dead desc drops), the accessories landing rail card (accessories-page.ts:243 — auto-flips the same way), the accessories landing promo CTA + the home accessories grid gallery CTA + the marketing home page (static, manual — the sibling Apple TV 4K patterns), the sitemap (+2 product routes derived; −1 info slug de-lists), search/routeTitle/bag/checkout (derive from the catalog automatically).
- The 1 de-listed slug's seeding surfaces all convert in this change (the accessories landing promo CTA + INFO_LABELS drop, the home accessories gallery CTA + its label-list drop, the marketing tile + directory row + the MARKETING_INFO_LABELS sweep, the flyout familyLink auto-re-route, the store-rail + accessories-rail auto-flips — grep-verified: no other seam seeds `#/info/homepod-mini-2`; "HomePod mini 2 - Pink" and "HomePod - Midnight" are different strings → different slugs, stay info).
- **Sitemap prediction: 597 → 599 routes / 529 → 528 info / 30 → 32 product (+2 product, −1 info — NOT net-zero on info: `/info/homepod` stays seeded by the two goto surfaces — the refurbished shop chip `routeHref.info(slugify("HomePod"))` + the GOTO_INFO_LABELS static entry — the F-9 "family label stays seeded" pattern repeating).**
- The new product ids are ≤ 13 chars (under the 130 slug cap); every generated href round-trips `parseHash` (the marketing round-trip guard covers the converted hrefs; the sitemap pins cover the new routes).
- Count lockstep will move: unit 20/352 → ≈21/360+ (the geometry spec + the F-10 RED blocks land as new its), e2e 127 → ≈129 (the F-10 test + the a11y route), smoke 150 → ≈152 (the two F-10 probes), sitemap 597 → 599 total / 529 → 528 info (measured at gate time), build grows by the 2 products' strings + art (measured at gate time; PAD §8.1 re-swept with the final figure in S30-7).

---

# Remediation Plan — session 31 (2026-11-30): the s30 audit findings + the F-11 airpods catalog line-up expansion

## The session-31 audit verdict (the s30 increment, range 8bd59c5..1b81d49)

**0C / 0H / 1M / 1L / 4I** (the read-only subagent, `skills/` excluded; every machine
claim re-verified by execution — unit 21/390, e2e 129/129, smoke 152, sitemap 598/528
byte-identical, the regression scans clean):

- **M-1** — the new ProductArt bounds spec ignores the element's OWN `transform`
  attribute (`applyAncestorTransforms` walks from `el.parentElement`): an element
  carrying `rotate()` itself is bounds-checked in its unrotated position. No current
  false pass (the 10 own-rotate elements hand-verified in-bounds), but a future edit
  moving such an element out of bounds stays green — in the spec whose sole job is this
  contract. **Fix: start the walk at `el` (apply the own transform), and pin the
  supported transform grammar (rotate-with-pivot only) so any unsupported transform
  function fails the test instead of being silently ignored.**
- **L-1** — the nested-rotate application order is reversed (`[...rotates].reverse()`
  applies the outermost first; SVG composition applies innermost first). Latent only
  (no art nests two rotates). **Fix: drop `.reverse()` — iterate in collection order.**
- **I-1** — the spec's sampling approximations (arc endpoints only, text anchors only,
  circles at 4 cardinal points) — documented in the spec header this cycle.
- **I-2** — the s30 claim imprecision: site-content.ts had no diff in the range (the
  flyout re-routed automatically via the familyLink rule; the "nine surfaces" enumeration
  counted a no-diff file). Recorded so the D35 row counts precisely.
- **I-3** — zero-margin straps (WatchUltra4/Hermes straps terminate at exactly y=700 —
  legal, zero headroom). Recorded.
- **I-4** — "Colour" vs the 17-strong "Finish" convention on the two F-10 products —
  the reference's measured configurator label, deliberate, pinned by e2e. Recorded.
- **The standing dead-arg sweep (the s30 L-1's pattern class)**: the store-rails
  accessories rail still passes dead price args at the three aliased call sites
  ("AirPods Pro 3 - Free engraving", "Apple TV 4K - New", "Apple HomeView - New" — the
  helper's productId branch drops `desc`, so the args are silently ignored). Completed
  this cycle (L-class, behavior-neutral).

The mobile-nav standing verification (390×844, agent-browser live): ALL PASS — bar
geometry byte-equal (logo x=0 48×48; Search x=246 → Bag x=294 → Menu x=342, flush right),
11 rows + 11 expanders, the Mac 3-section/26-link expansion, sub-link navigation with
the menu unmount, the re-open check clean (React-state mounting — no Tailwind v4
display-toggle defect), zero horizontal overflow on the 23 standing routes, zero
console errors/warnings on fresh load.

## The F-11 scope decision

The D34-recorded candidate: the airpods line-up — the LAST remaining category gap.
Fresh measurement (`.scratch/s31/f-11-measurement.md`): the reference's `/sg/airpods/`
family sells **4 models** (AirPods 5 S$199 · AirPods 5 with Wireless Charging Case
S$219 · AirPods Pro 3 S$349 · AirPods Max 2 S$749 — the compare module's measured
columns and prices); the clone carries only the Pro 3 → **3 additions**:

1. `airpods-5` — "AirPods 5" — tagline "Discover the magic of Active Noise
   Cancellation." (the reference's measured hero text) — basePrice S$99 (D6: the
   reference's S$199 − S$100, the F-10 convention) — `options: []` (the reference's
   buy page ships no colour/model radios for the base model; the engraving/AppleCare
   steps are the D6/D12 no-backend deviation) — art: the new `airpods-5` ArtId.
2. `airpods-5-with-wireless-charging-case` — "AirPods 5 with Wireless Charging Case"
   (the reference's buy-flow radio name; the existing accessories-grid cards carry this
   exact label at :387/:672) — basePrice S$119 (S$219 − S$100) — `options: []` — art:
   the new `airpods-5-wcc` ArtId.
3. `airpods-max-2` — "AirPods Max 2" — tagline "Listening. Remastered." (the measured
   hero) — basePrice S$649 (S$749 − S$100) — one option group `Colour` (the reference's
   measured five finishes, flat-priced): Purple / Blue / Midnight / Starlight / Orange
   — art: the new `airpods-max-2` ArtId.

Catalog order (the reference's compare order, the superset grid's render order):
airpods-5 → airpods-5-with-wireless-charging-case → airpods-pro-3 (existing, keeps its
position) → airpods-max-2. New taglines/summaries carry the reference's measured hero
text; no PRODUCT_EYEBROWS entries (the airpods category renders no "All models" shelf —
the category page is the marketing family + the superset grid).

## S31-* task list (TDD order)

### S31-1 (fix tree — the audit's M-1 + L-1 + the dead-arg sweep, TDD where applicable)

- Strengthen `ProductArt.test.tsx`: (a) `applyAncestorTransforms` starts the walk at
  `el` itself (the own `transform` attribute applies before the ancestors'); (b) drop
  `.reverse()` (innermost-first application — the correct SVG composition); (c) a
  grammar guard: every `transform` attribute in the rendered art must fully match the
  supported `rotate(a px py)` grammar — anything else fails the test; (d) the sampling
  approximations documented in the spec header (I-1).
- Run the strengthened spec over the current tree — expected GREEN (the audit
  hand-verified the 10 own-rotate elements in-bounds); any RED is a real violation to
  fix before the feat tree.
- The dead-arg sweep: drop the three dead price args at the aliased accessoryCard
  call sites in store-rails.ts (AirPods Pro 3 / Apple TV 4K / Apple HomeView) — and the
  matching store-rails.test.ts pin updates if the pins quote the desc.
- Gate: lint/typecheck ×2/unit/build green.

### S31-2 (feat tree — F-11, the D34-recorded candidate: RED first)

Write the failing pins BEFORE any GREEN edit (confirmed RED by running the suite):
- `catalog.test.ts`: the four-model airpods line-up in the measured order; the
  measured option shapes (Max 2's five flat-priced colour finishes); the D6 prices;
  the new taglines.
- `airpods-page.test.ts`: the converted heroes (productId set, product/productBuy
  hrefs, no measured price string), the compare columns (3 productId conversions),
  the chapternav chips ("AirPods" → product(airpods-5), "AirPods Max" →
  product(airpods-max-2)), the INFO_LABELS derivation loss (5 labels leave, "Compare
  AirPods" stays).
- `accessories-category-pages.test.ts`: the 6 exact-name cards + 2 WCC cards convert
  (productId + no price string); the 4 promo CTAs route to the product page; the
  label-list derivation drops the converted labels.
- `accessories-page.test.ts`: the landing promo CTA conversion.
- `site-content.test.ts`: the flyout family-row auto-conversions (AirPods 5/Max 2
  re-route via the exact-name rule) + the two shop-link conversions.
- `store-rails.test.ts`: the accessories rail "AirPods 5 - New" alias + the dead
  price arg drop; the railCardHref exact-name pin for the three new names.
- `sitemap.test.ts`: the sentinel re-lock + the product-route additions + the 7
  de-listed info slugs.

### S31-3 (GREEN — the data + the art)

- catalog.ts: the 3 entries (measured order); ArtId union + 3 new ids.
- ProductArt.tsx: 3 new art components (the AirPods 5 earbuds, the WCC variant with
  its case, the over-ear Max 2) — hand-drawn, uid-scoped gradients, all geometry
  inside the 0-700 viewBox (pinned by the bounds spec — now with own-transform
  handling).
- airpods-page.ts: the hero/compare/chapternav conversions + the header comment update.
- site-content.ts: the two shop-link conversions (the airpods flyout branch).
- store-rails.ts: the PRODUCT_ALIASES entry + the dead-arg drop.
- accessories-category-pages.ts + accessories-page.ts: the card/promo conversions +
  the label-list drops.
- Regenerate the sitemap; verify the sentinel against the measured truth.

### S31-4 (the e2e + smoke layer)

- store-flow.spec.ts: the F-11 test (the airpods marketing page's hero Buy → the
  configurator → Max 2 colour → Add to Bag → the bag line walk).
- a11y.spec.ts: the route list gains the 3 new product routes (35 → 38 axe scans... the
  measured count at gate time).
- smoke.mjs: the F-11 probes (the airpods page's converted hero/compare routing + the
  new product pages' presence in the built artifact).

### S31-5..S31-6 (live verification + screenshots)

- Live dev-server verification at 1440×900 + 390×844: the airpods marketing page's
  converted heroes/compare (clone-honest derived prices), the flyout re-routes, the
  search finds the new models, the configurator walks (AirPods 5 → bag; Max 2 →
  Purple → bag), zero overflow, zero console errors.
- Screenshots: extend the capture script with shots 97-99 (the converted airpods
  marketing page, the Max 2 configurator, the airpods superset grid); the full re-run
  over the final tree — 96 → 99 valid PNGs.

### S31-7 (docs lockstep sweep)

README/AGENTS/CLAUDE/DEPLOYMENT counts; PAD → v2.20 (the revision block + §6.1
inventory + §7.1 rows + §8.1 build figures); SKILL → v2.20.0 (the figures + the §12 s31
lessons — the own-transform bounds-gap lesson + Appendix B project_state = session-31);
reference-investigation (the D34 row annotated landed + the D35 row — the airpods
line-up landed, the LAST category closed); worklog Task 143; `docs/session_49.md`;
`.env.example` re-verified (zero runtime env reads, VITE_SITE_URL sitemap-only).

### S31-8 (commit + push)

The atomic split (fix → feat → docs → log), all on `main`; the SSH-wrapper push with
the dry-run first; the remote verification via the independent https path; the key
shred.

## Plan validation notes (session 31, against the codebase)

- The blast radius of the 3 additions (grep-verified this cycle): the flyout family
  row (site-content.ts:52 EXPLORE_FAMILY — the exact-name `familyLink` rule auto-re-routes
  "AirPods 5" + "AirPods Max 2"), the flyout shop links (:317/:319 — manual
  conversions), the store-rail accessories card (the "AirPods 5 - New" alias — the
  Apple HomeView - New pattern), the accessories landing promo (accessories-page.ts:158)
  + the four accessories-grid promos + the eight cards (accessories-category-pages.ts) +
  the label-list drops, the airpods marketing page's heroes/compare/chapternav (manual
  conversions), the sitemap (+3 product routes derived; the 7 de-listed info slugs
  enumerated), search/routeTitle/bag/checkout (derive from the catalog automatically).
- The 7 de-listed slugs' seeding surfaces ALL convert in this change (grep-verified:
  the 20 slug sites enumerated in `.scratch/s31/f-11-measurement.md`; the
  colour-suffixed variants "AirPods Max 2 - Midnight/-Starlight/-Blue/-Orange" are
  different strings → different slugs, stay info; "Which AirPods 5 are right for
  you?" and the Tech21/ear-cushion accessories stay).
- **Sitemap prediction: 598 → 594 routes / 528 → 521 info (the executed sentinel
  governs).**
- The new product ids (27 chars max) are under the 130 slug cap; every generated href
  round-trips parseHash (the router's 60-char family cap does not apply — the
  product-route family regex covers these ids).
- Count lockstep will move: unit 21/390 → ≈21/395+ (the F-11 RED blocks land as new
  its), e2e 129 → ≈131+ (the F-11 test + the a11y route additions), smoke 152 → ≈154+
  (the F-11 probes), sitemap 598 → 594/528 → 521 (measured at gate time), build grows
  by the 3 products' strings + art (measured at gate time; PAD §8.1 re-swept with the
  final figure in S31-7).

## Session 32 (S32) — the drift-sweep cycle: zero reference drift + the s31 audit findings paid

The cycle's context (live parity measurement, F-12): D35 records "No recorded
next-cycle candidate remains" — every category line-up and the services family
are landed. The standing cycle pivots to the reference drift re-measurement:
the live reference's home page (seasonal hero + tiles + footer), the airpods
family (heroes/compare/buy pages — the freshest, s31-landed surface), the five
buy shelves (mac/ipad/iphone/watch/home card orders + From prices), the store
index chip row, and ALL ELEVEN flyouts re-extracted from the live DOM and
diffed programmatically against `flyoutSections()`.

**Measured result: ZERO reference drift on every surface.** The buy shelves
byte-match D30–D34's recorded line-ups (mac 9-card / ipad 4 / iphone 6 /
watch 5 / home 4 with identical From prices); the flyouts match 10/10
categories + the store mega-menu (17 = 17); the store chip row matches 11/11.
The reference's seasonal state ("Gifts they'll love.") matches the clone's
already-landed state. No feature tree this cycle — the remediation is the
s31 audit's findings.

### S32-1 (the fix tree — TDD, the s31 audit findings)

- **L-1 (the bounds spec's stroke-extent blind spot):** the spec samples
  anchors/corners/cardinals but never inflates by `stroke-width/2`; the new
  airpods art carries strokes up to 34 units. Fix: walk the element's
  ancestor chain for the effective `stroke-width` (SVG inheritance — nearest
  ancestor that sets it), pad every sampled point by ±sw/2 on both axes in
  `artViolations`, and document the sampling approximation honestly.
  RED-first: a synthetic stroked path whose ANCHOR is in-bounds but whose
  stroke extent crosses the floor must be flagged (currently a false pass);
  the 36 existing bounds tests must stay green (the audit's hand math: worst
  current cases stay in-bounds — smart-case shell 669, canopy top ≈215.5).
- **I-2 (the category-rails `accessoryCard` helper's missing productId
  branch):** mirror the store-rails rule — when the label resolves to a
  catalog product, drop the measured price `desc` and route `productId`.
  Export the helper as `categoryAccessoryCard` (the s13-4 shared-seam
  precedent) with pins: a product-named label drops the price; an
  info-routed label keeps it.
- **I-4 (the NBSP/WJ cross-seam tripwire):** the s31 lesson ("reference
  typography hides in the bytes") is guarded only at the store-rails alias
  map. New guard spec walking EVERY label-bearing seam (site-content
  flyouts, store rails, category rails, accessories landing + category
  pages, marketing pages, airpods page, service pages, home tiles):
  any label that names a catalog product modulo whitespace but carries
  NBSP/U+2060 MUST resolve through `findProductId` (aliased) — else the
  label would silently info-route. Fixture-proven detector (a synthetic
  `iPhone\u00A0Duo` spelling fires it).

### S32-2..S32-6 (gate, screenshots, docs, commit, push)

- The full gate on the final tree (lint/typecheck ×2/unit/build/e2e/smoke/
  sitemap — the sitemap stays 594/521: this cycle adds NO routes).
- Screenshots: the standing capture script re-run over the final tree
  (99 shots, all valid PNGs).
- Docs lockstep: README/AGENTS/CLAUDE test-count updates; PAD → v2.21
  (the revision block + §7.1 rows + the s32 entry); SKILL → v2.21.0 (the
  §12 s32 lesson — "audit the auditor's own approximations; a spec's
  documented-approximation ledger must be complete or it is false");
  reference-investigation D36 (the zero-drift parity sweep record);
  worklog Task 144; `docs/session_51.md`; `.env.example` re-verified.
- Atomic commits (fix tree → docs), all on `main`; the SSH-wrapper push with
  the dry-run first; the key shred.

## Session 33 (S33) — the guard-hardening cycle: the tripwire's own blind spots closed + the F-13 zero-drift re-measurement

The cycle's context: D36 records "zero reference drift on every standing
surface" and "no recorded next-cycle candidate" (all category line-ups F-6..F-11
and the services family D21..D25 landed). The cycle runs the standing
methodology on the s32 increment and pays THIS cycle's audit findings.

The audit (read-only subagent, range ca9680f..28ba1c1, code delta = de8ac66's
5 files): **0 CRITICAL / 0 HIGH / 0 MEDIUM / 2 LOW / 4 INFO** — the increment
ships clean; all four machine-claims (A–D) Verified, Q1–Q4 answered clean, all
three mutation-checks pass by reading the math. The F-13 drift re-measurement
(live reference vs every recorded baseline): the five buy shelves byte-stable
(mac 9-card + From prices / ipad 4 + prices / iphone 6 + prices / watch 5 /
home 4 + prices), the airpods family byte-stable (S$199/S$219/S$349/S$749),
the seasonal home page matches, and ALL ELEVEN flyouts re-verified DOM-side
against the live reference (Store/Mac/iPad/iPhone/Watch/Vision/AirPods/Home/
Entertainment/Accessories/Support — every section byte-identical). **ZERO
reference drift — the second consecutive zero-drift cycle.** No feature tree;
the remediation is the audit's two LOW findings (the tripwire's own coverage
gaps — the s32 guard itself now gets the "audit the auditor" treatment) plus
one INFO spec-faithfulness micro-fix.

### S33-1 (the fix tree — TDD, RED first)

- **L-2 (the detector's U+2011 blind spot — fix first, the L-1 walk depends
  on the detector):** the s32 tripwire normalizes only U+00A0/U+2060, but the
  reference's own typography uses U+2011 (non-breaking hyphen) throughout the
  very labels it guards ("Magic Mouse (USB‑C)", "11‑inch" — byte-verified in
  the seam sources). A label whose hyphen-variant spelling names a product
  (modulo the variant) while the raw compare fails would silently info-route
  WITHOUT tripping the guard — one codepoint family over the s31 lesson. Fix:
  extend the pattern to `/[\u00A0\u2060\u2011]/` and normalize U+2011 → "-"
  (a hyphen, NOT a space). RED pins (two): a synthetic
  `"AirPods 5 \u2011 New"` spelling must fire (currently invisible); and
  `"AirTag 4 pack \u2011 Free engraving"` must fire — its U+2011-normalized
  form equals the alias key `AirTag 4 pack - Free engraving` (regular hyphen),
  pinning the hyphen-direction of the normalization (a wrong " " direction
  makes the pin fail: the normalized form then matches no canonical name).
- **L-1 (the walk's coverage gaps + the collector's field blindness + the
  comment's overclaim):** the walk imports 8 label-seam modules and makes 19
  collectLabels calls, but the in-file comment claims "walks EVERY
  label-bearing seam" while the audit lists the gaps: entertainment-page.ts
  and goto-pages.ts unwalked entirely; site-content's FOOTER_GROUPS /
  STORE_CATEGORY_LABELS / LEGAL_LINKS / INFO_TITLES unwalked;
  accessories-page's ACCESSORIES_VALUE_PROPS / ACCESSORIES_INDEX_NAV /
  ACCESSORIES_INFO_LABELS unwalked; airpods-page's AIRPODS_CONSIDER /
  AIRPODS_INFO_LABELS unwalked; home-content's TV_GALLERY unwalked; and the
  collector only reads `label` fields, so the marketing line-up cards' `name:`
  fields (carrying real WJ product spellings like
  `"MacBook Pro 14″ a⁠n⁠d⁠ 1⁠6″"`) are invisible to the guard. Fix:
  (a) the collector also collects `name`, `title` and `headline` string
  fields (the routing/display fields; prose stays out); (b) the walk adds the
  missing calls — ENTERTAINMENT_PAGE, ENTERTAINMENT_INFO_LABELS, GOTO_PAGES,
  GOTO_INFO_LABELS (string[] — pushed directly), FOOTER_GROUPS, LEGAL_LINKS,
  Object.values(STORE_CATEGORY_LABELS), INFO_TITLES.values() (Map — iterated
  explicitly, a Map's values are invisible to the object walk),
  ACCESSORIES_VALUE_PROPS, ACCESSORIES_INDEX_NAV, ACCESSORIES_INFO_LABELS,
  AIRPODS_CONSIDER, AIRPODS_INFO_LABELS, TV_GALLERY; (c) the header comment
  rewritten to describe the ACTUAL coverage honestly (the seam list + the
  collected field set), replacing the overclaim. RED pins (three + threshold):
  the collected set must contain the marketing WJ name
  `"MacBook Pro 14″ a⁠n⁠d⁠ 1⁠6⁠″"` (proves name-collection — the audit's own
  example), the TV_GALLERY title "The Family Plan 2" (proves title-collection
  + the new seam walk), the goto label "Recycle your device" (proves the goto
  seam joined the net); the walk-growth threshold re-pinned at the measured
  post-extension count (regression guard against future walk shrinkage — the
  old >500 stays, the new floor is the measured reality). The union detector
  then runs over the extended set: any REAL un-aliased spelling it catches is
  a genuine finding to fix this cycle (the s32 precedent: the strengthened
  spec caught four real overshoots).
- **INFO-1 (the stroke-width parse fallback's SVG unfaithfulness):**
  `effectiveStrokeWidth` maps an unparseable `stroke-width` to 0
  (`parseFloat(sw) || 0`), padding nothing — but SVG treats an invalid
  presentation attribute as unset (inheritance applies; the default is 1).
  Unreachable today (no art carries a garbage stroke-width) but the
  direction of error is "less conservative", the exact class the s32
  "audit the auditor" lesson names. Fix: `parseFloat` failure → the
  attribute counts as unset (the ancestor walk continues; the self-attr
  fallback default becomes 1, per the SVG default table). RED pin: an
  element with `stroke-width="garbage"` (no ancestor setting one) whose
  anchor sits in-bounds at 699.75 — the faithful default-1 padding flags
  699.75 + 0.5 = 700.25 > 700; the current 0-padding false-passes it.
- **No-action ledger entries (INFO):** INFO-2 the unsampled-arc-bulge
  approximation stays documented (the spec header's honest ledger);
  INFO-3 the `href.startsWith("#/product/")` one-liner ×3 stays (a shared
  helper is churn without behavior value — the duplication predates this
  cycle and is convention-consistent); INFO-4 the hand-curated walk list is
  inherent to test-file walks (the count threshold + this cycle's sentinel
  pins are the standing mitigation).

### S33-2..S33-6 (gate, screenshots, docs, commit, push)

- The full gate on the final tree (lint/typecheck ×2/unit/build/e2e/smoke/
  sitemap — the sitemap stays 594/521: this cycle adds NO routes, predicted
  and verified).
- Screenshots: the standing capture script re-run over the final tree
  (99 shots, all valid PNGs, content-verified).
- Docs lockstep: README/AGENTS/CLAUDE/DEPLOYMENT test-count updates (unit
  22 → 23 files, 407 → the measured count); PAD → v2.22 (the revision
  block + §7.1 distribution); SKILL → v2.22.0 (the figures + the §12 s33
  lesson — "a guard's own coverage claim is a spec: pin the sentinels that
  prove the walk, not the comment that claims it"); reference-investigation
  D37 (the F-13 zero-drift record + the tripwire hardening paid); worklog
  Task 145; `docs/session_53.md`; `.env.example` re-verified.
- Atomic commits (fix tree → docs → session log), all on `main`; the
  SSH-wrapper push with the dry-run first; the key shred.

## Session 34 (S34) — the store-top drift cycle: the F-14 seasonal top-band re-model + the s33 audit findings paid

The cycle's context: D37 records the F-13 zero-drift re-measurement (the second
consecutive zero-drift cycle) and no recorded next-cycle candidate. The cycle
runs the standing methodology on the s33 increment and pays THIS cycle's audit
findings — and the F-14 drift re-measurement found the FIRST real reference
drift since F-2..F-11, on ONE surface: the store index's top band.

The audit (read-only subagent, range 28ba1c1..2c73c1b, code delta = 5ba5c1a's
2 test files): **0 CRITICAL / 0 HIGH / 1 MEDIUM / 2 LOW / 4 INFO** — the
increment ships clean; all six machine-claims (the 3068-label walk replayed
exactly, the U+2011 net, the four collector keys mutation-checked, the sentinels
byte-verified in the sources, the SVG-faithful stroke parse) Verified. The one
MEDIUM is the guard's own home seam left unwalked (the "audit the auditor"
discipline applied to the s33 hardening itself).

The F-14 drift re-measurement (live reference, DOM-side): the five buy shelves
byte-stable with every From price; the airpods family byte-stable
(S$199/S$219/S$349/S$749 — the raw-indexOf misses re-confirming the NBSP lesson
on its home ground); the seasonal home page byte-stable (hero + 6-promo
sequence, "PROLED XDR Display" line-wrapped); the store chip row byte-stable
(9 chips at 136px, Mac→Accessories, x=140 at 980px); all seven editorial rails
byte-stable (headers, subheads, card orders, eyebrows, prices); ALL ELEVEN
flyouts re-diffed programmatically against `flyoutSections()` — MATCH. **But
the store index's top band drifted**: the reference replaced the s9-measured
five-label quick-links strip (Shop Gifts · Find a Store · AirPods · Apple
Intelligence · Apple Trade In, pinned in the unit/e2e/smoke suites) with a
seasonal right-aligned subhead band, ADDED two second-headline links to the
"Only at Apple." rail's trade-in/returns cards (both currently pinned ABSENT),
and renders a bottom "Quick Links" section the clone does not model.

### The F-14 measured state (the reference, live, 2026-11-30)

- **The top band** (`rs-shop-header` + `rs-shop-subheader`): h1 "Store"
  80px/600 left; a right-aligned block beside it — subhead "Find gifts
  they\u2019ll love this\u00A0holiday." (the measured NBSP) 28px/600
  rgb(129,8,49), then two right-aligned external CTAs 14px/400 rgb(0,102,204):
  "Connect with a Specialist" (Opens in a new window; the reference's href="#"
  chat widget) and "Find an Apple Store" (opens in a new window; →
  /sg/retail). Below: the chip row at y=326 (unchanged). Mobile (390px): the
  reference itself ships scrollWidth 1024 (the subhead block at x=685) — the
  clone's no-overflow pin stays authoritative; the band stacks under the h1
  below the nav breakpoint (a documented clone improvement, not a deviation).
- **The "Only at Apple." rail**: the trade-in and returns cards each carry a
  SECOND headline link under the main label (24px/600, both links stacked
  inside the same 313-wide card): "Trade in your device, get credit towards a
  new one." + "Pay in full or pay over time. Your choice." (→ the reference's
  financing overlay) and "Free extended returns between now and 8/1/2027." +
  "Set up your new device with help from a Specialist." (→ the personal-setup
  overlay). The clone routes the sub-links to its OWN goto pages (#/financing,
  #/personal-setup — the working superset destinations).
- **The bottom Quick Links section** (after "Savings and offers.", before the
  footer): head "Quick Links" 28px/600 rgb(29,29,31) + five secondary buttons
  14px/400 in a 980px wrap row: "Find a Store" (→ /sg/retail), "Order Status"
  (→ the reference's order list), "Shopping Help" (→ /sg/shop/help), "Returns"
  (→ /sg/shop/help/returns_refund), "Your Saves" (→ /sg/shop/yoursaves). The
  clone routes: Find a Store → the existing info route; Order Status → the
  Support page's working lookup (the F-2 precedent); Shopping Help → the
  #/shopping-help goto page; Returns and Your Saves → generated info routes.

### S34-1 (the guard fix tree — TDD, RED first, test-only)

- **M-1 (the walk omits the store-rails seam's own labels — the seam the
  alias map exists to serve):** `STORE_RAILS`/`STORE_QUICK_LINKS` labels are
  never collected; the it()-name overclaims ("every label-bearing seam") while
  the audit proved 22 of 34 walk-call deletions fail no assertion — and the
  home seam of the NBSP alias map itself ("AirPods 5 - New") is unwalked. Fix:
  add `collectLabels(STORE_RAILS, labels)` + `collectLabels(STORE_QUICK_LINKS,
  labels)` to the walk (RAIL_INFO_LABELS NOT added — its info-routed subset
  derives from these two; pure duplication). RED pins (two): the collected
  set must contain "AirPods 5 - New" (unique to STORE_RAILS — the alias map's
  home seam) and "Apple Intelligence" (unique to STORE_QUICK_LINKS); then the
  threshold comment re-measured (3068 + the seam's ~71 labels).
- **L-1 (the vacuous "ALIASED U+2011" self-check):** the pin at :109-113
  feeds the detector the ASCII-only alias key — no variant bytes — so the
  first filter drops it and the test cannot fail under any detector
  regression. No U+2011 alias key exists (the map's only variant-byte key is
  the NBSP "AirPods\u00A05"), so a full-power aliased-U+2011 pin is not
  writable with real data. Fix: rename the test to what it pins ("a raw ASCII
  alias key does not fire it") + note the non-writability honestly.
- **I-2 (the stroke-extent ledger gap):** `parseFloat` takes the leading
  number of unit/percentage stroke-widths ("50%" → 50, "2em" → 2), an
  under-pad relative to SVG's resolved semantics — latent only (all 87
  shipped stroke elements are unitless). Fix: one ledger line in the
  ProductArt spec header.
- **I-4 (the walk-scope exclusions):** one comment block naming the
  deliberate exclusions (NAV_LINKS' own labels carry explicit hrefs, not
  derived routes; PRODUCT_EYEBROWS/HOME_FOOTNOTES are non-routing display
  fields) so "every routing-label seam" has a documented boundary.
- **L-2 (the PAD's blanket sentinel claim):** fixed in the docs sweep — the
  v2.23 revision block states the accurate mechanism (sentinels pin the
  seam-contributing calls; the >3000 floor is the blunt regression net), not
  "deleting any walk call fails a test by name".
- **I-1 (the s33 "48 U+2011-carrying labels" figure):** recorded in D38 with
  the reproducing bases (126 occurrences / 63 distinct across all seam string
  fields; 83/23 in the walked set) — mid-flight counting bases are not
  final-tree claims.

### S34-2 (the F-14 feature tree — the store index re-model, RED first)

- **The top band (replaces STORE_QUICK_LINKS):** new
  `STORE_TOP_BAND` model — subhead "Find gifts they\u2019ll love
  this\u00A0holiday." (the measured NBSP) + CTAs "Connect with a Specialist"
  (→ generated info route; the reference's chat "#" has no clone equivalent)
  and "Find an Apple Store" (→ generated info route; the reference's
  /sg/retail). Component: `StoreTopBand` renders the h1 row's right block at
  ≥nav width, stacking below the h1 under it (the reference's own mobile
  overflow is not reproduced — the no-overflow pin stays). The five old strip
  labels de-list from the sitemap derivation where unique to the strip;
  the new info labels join it (measured at gate time).
- **The "Only at Apple." two-link cards:** `editorialCard` gains an optional
  second link (`sublink`) — "Pay in full or pay over time. Your choice." →
  #/financing and "Set up your new device with help from a Specialist." →
  #/personal-setup (the clone's working goto destinations). The two absence
  pins (e2e store-flow :163-164, smoke :88) flip to presence pins with the
  goto hrefs.
- **The bottom Quick Links section:** new `STORE_PAGE_QUICK_LINKS` — head
  "Quick Links" + the five buttons routing per the measured destinations
  (Find a Store → info; Order Status → the Support working lookup; Shopping
  Help → the goto page; Returns/Your Saves → info). Rendered after the rails,
  before the superset grid (the standing "superset below" convention).
- **E2E/smoke:** the store-flow spec's quick-links-strip test re-pins to the
  top band + the bottom section; the absence pins flip; new pins for the
  band's NBSP subhead and the two CTAs; the a11y route scan covers the new
  band. Sitemap delta measured at gate time (predicted: − the old strip's
  unique info labels, + the new band/section info labels); counts swept
  across README/AGENTS/CLAUDE/DEPLOYMENT/PAD/SKILL in the same commit.

### S34-3..S34-6 (gate, screenshots, docs, commit, push)

- The full gate on the final tree (lint/typecheck ×2/unit/build/e2e/smoke/
  sitemap — the sitemap delta measured, not predicted).
- Screenshots: the standing capture script re-run over the final tree
  (the store-page shots re-captured for the new top band + bottom section;
  the rail shot for the two-link cards).
- Docs lockstep: README/AGENTS/CLAUDE/DEPLOYMENT count updates; PAD → v2.23
  (the revision block with the accurate sentinel-mechanism wording — L-2);
  SKILL → v2.23.0 (the figures + the §12 s34 lesson); reference-investigation
  D38 (the F-14 drift record + the reproducing U+2011 bases — I-1); worklog
  Task 146; `docs/session_55.md`; `.env.example` re-verified.
- Atomic commits (fix tree → feat tree → docs → session log), all on
  `main`; the SSH-wrapper push with the dry-run first; the key shred.

---

# Session 35 (S35) — the (RED) seasonal drift cycle + the s34 audit findings

The nineteenth renewal: fresh workspace (HEAD 3b9aab4 = the pushed session-34
tree + the operator's session-34 chat-log paste as docs/session_56.md —
docs/session_55.md is the s34 session log). Baseline gates re-verified first,
all byte-matching the docs: lint 0 (+3 accepted) · typecheck ×2 · unit 22/414 ·
build 777.63/195.42 kB · e2e 134/134 · smoke 160/160 · sitemap 597/524
(idempotent). PostgreSQL 17.12 verified via the idempotent `docs/setup_pg_z.sh`
(postgres@app_db @ 127.0.0.1:5432). The dev server boots clean on 5173.

## The s34 increment audit (read-only subagent, range 2c73c1b..ec925d1)

**0C / 0H / 1M / 3L / 6I** — the F-14 model is substantively clean: every href
round-trips `parseHash`, the sibling-links anatomy is real (no nested `<a>`),
the sitemap math is exact, traps #4/#5 respected, zero new security surface.
All machine-claims Verified with one exception: the "measured 3139" walk
count reproduces as **3146**.

- **M-1** — two of the three new tripwire sentinels are vacuous as walk-reach
  pins: "Connect with a Specialist" (STORE_TOP_BAND) and "Your Saves"
  (STORE_PAGE_QUICK_LINKS) are BOTH also delivered by the `INFO_TITLES`
  derivation (via RAIL_INFO_LABELS), so deleting either seam's walk call
  leaves every pin green while the "unique to it" comment claims otherwise.
  No full-power label sentinel exists for either seam: every
  STORE_PAGE_QUICK_LINKS label that is non-info-routed is duplicated
  elsewhere in the walk ("Order Status" in the Store flyout + the footer,
  "Shopping Help" in the footer), and ALL STORE_TOP_BAND labels are
  info-routed (duplicated via INFO_TITLES). Fix: pin the seam objects
  DIRECTLY (shape assertions) + rewrite the comment to state the true
  mechanism.
- **L-1** — `.store-top-band-ctas { align-items: flex-end; }` is dead CSS:
  the ul also carries the `items-start` utility, which wins the cascade per
  the repo's own trap-#5 contract, so the shipped CTAs are left-packed while
  the reference's measured model is right-aligned CTAs (render-measured:
  second CTA 31px short of the subhead's right edge). Fix: drop `items-start`
  (the component rule encodes the reference's measured alignment).
- **L-2** — the "measured 3139" comment is wrong (replay: 3146). Fix: correct
  the comment to the re-measured value at gate time.
- **L-3** — the walk's exclusion rationale names the removed
  `STORE_QUICK_LINKS`; the actual derivation is `STORE_RAILS +
  STORE_TOP_BAND.ctas + STORE_PAGE_QUICK_LINKS`. Fix: update the comment.
- **I-1** — `.rail-card-two-link { position: relative; }` is redundant (the
  element also carries `rail-card`, which already sets it). Fix: remove.
- **I-2** — `StoreTopBandCta` duplicates `StoreQuickLink`'s shape exactly
  (semantic naming is defensible — keep, recorded here as deliberate).
- **I-3** — `sublink` is not variant-scoped on the shared `StoreRailCard`
  (only `editorialCard` can produce it today; the render branch assumes the
  editorial anatomy) and `editorialCard` grew to six positional args.
  Recorded as deliberate (the optional-field convention matches
  `productId`/`eyebrow`; a discriminated union is speculative refactoring —
  the render already guards via the `sublink` branch).
- **I-4** — missing pins: the top-band "beside the h1" test asserts no
  geometry (nothing pins the band's right alignment — exactly the gap that
  let L-1 ship green); no unit pin that exactly two rail cards carry
  `sublink`; the returns card's MAIN href has no exact pin. Fix: add the
  three pins.
- **I-5** — the bottom Quick Links rides the same StorePage else-branch as
  StoreRails, so it also renders on the 7 per-category accessories views.
  Live-verified this cycle: the reference's per-category accessories pages
  carry NEITHER the editorial rails NOR the Quick Links — the clone's whole
  store-family layer there is the documented superset play (session-12).
  Fix: a documentation fix (the model comment states the render reach);
  no behavior change (scoping the Quick Links away while keeping the rails
  would be internally inconsistent).
- **I-6** — `const OrderStatusOrShoppingHelp` is declared after the describe
  that uses it (works; reads oddly). Fix: hoist above the describe.

## The F-15 drift re-measurement (live, 2026-11-30, as_loc=SG)

**Zero drift** on every standing surface: the five buy shelves (mac 9-card
S$999→4,499 · ipad 1,799/1,149/649/999 · iphone 3,099/1,899/1,749/1,449/
1,099/1,249 · watch 599/1,049/1,199/349/1,999/2,149 · home 399/399/199/499),
the airpods family (199/219/349/749), the store top band (F-14 landed state:
subhead 28px/600 rgb(129,8,49) + both CTAs), the store chip row (9 chips),
the 6-promo grid, all seven rails' text EXCEPT the (RED) swap below, the
bottom Quick Links, and **all eleven flyouts** re-diffed programmatically
against `flyoutSections()` via `scripts/flyout-diff.mjs` — MATCH.

**Real drift (F-15) — the (RED) seasonal cycle (World AIDS Day, 1 December):**

1. **The home hero row**: tile 2 is a NEW **(RED) Collection** tile — h2
   "(RED) Collection", subhead "Join us in the fight to end\u00A0AIDS." with a
   footnote-number sup "1" (the reference's own NBSP typography), CTAs
   "Learn more" → /sg/red/ and "Shop" → /sg/shop/goto/store; light theme,
   background rgb(245,245,247). Tiles 3+4 (the iPhone Duo "Hello, hello."
   and iPhone 18 Pro "Pro further." tiles) MERGED into ONE **iPhone** tile —
   h2 "iPhone", subhead "Meet the most powerful iPhone line⁠-⁠up ever."
   (2× U+2060 word joiners around the hyphen — the reference's own
   typography), CTAs "Learn more" → /sg/iphone/ and "Shop iPhone" →
   /sg/shop/goto/buy_iphone; light theme, background rgb(245,245,247).
2. **The store rails**: a NEW **"(RED)."** rail renders in slot 2 (subhead
   "Make a purchase with purpose.") with five rf-recommcard product cards —
   badge "New": "HomePod mini 2 (RED) - Red - New" (S$199.00+), "Apple Watch
   Series 12 with Sport Band (RED) - New" (From S$1,049), "AirPods Max 2 -
   Silver (RED) - New" (S$749.00), "AirTag with AirTag FineWoven Key Ring
   (RED) - New" (S$89.00), "AirPods Pro 3 with Wrist Strap (RED) - New"
   (S$379.00) — plus the editorial promo "Join us in the fight to end AIDS."
   → /sg/red; the **"Colourful finds." rail is GONE** (all seven rails'
   other text byte-stable).
3. **The home footnotes**: the set is now "* Until 4 December 2026, Apple
   will donate US$5 for every purchase made with Apple Pay at an Apple Store,
   in the Apple Store app or on apple.com. Donations are limited to a
   maximum of three million US dollars (US$3,000,000). The donation goes to
   the Fund for the Global Fund, a US charity, to fight AIDS and help fund
   critical health programmes." + (1) "A portion of the proceeds from every
   (RED) purchase goes to the Fund for the Global Fund, a US charity, to
   fight AIDS and help fund critical health programmes." + (2) "Based on data
   from an Apple-conducted study of heart rate accuracy, during July and
   August 2026, utilising commercially available best-selling wearables
   available as of June 2026. For more information, visit
   apple.com/HRAccuracy." + the TV pair; the Watch tile subhead's marker is
   now the literal "2" (plain text, not a sup).

The mobile-nav standing verification (390×844, before the changes): ALL PASS —
bar geometry byte-equal (logo x=0 w=48, Search@246, Bag@294, Menu@342, all
48×48 flush right), 11 rows + 11 expanders, the Mac expansion's 3 sections,
sub-link navigation + unmount, the re-open trap check clear (React-state
mounting — no Tailwind v4 display-toggling defect), zero horizontal overflow
on 22 routes, zero console errors/warnings.

### The clone-side routing decisions (D-rules applied)

- The (RED) tile's "Learn more" AND the (RED) rail's editorial card route to
  ONE generated info page — the rail card's label-derived default
  (`#/info/join-us-in-the-fight-to-end-aids`) — mirroring the reference's one
  /sg/red/ destination for both surfaces; the info route seeds via
  RAIL_INFO_LABELS (the editorial card's default derivation), so the sitemap
  and the rails cannot drift apart.
- The (RED) tile's "Shop" routes to the clone's store index (`#/store` — the
  reference's /sg/shop/goto/store); the merged iPhone tile's "Learn more"
  routes to the clone's iPhone marketing page (`#/iphone` — the reference's
  /sg/iphone/), "Shop iPhone" to the working store category
  (`#/store/iphone`).
- The (RED) rail's four product-naming cards join PRODUCT_ALIASES (the
  "(RED)" variant spellings of four catalog products → their product routes,
  prices deriving from this clone's catalog per D10 — a card never quotes a
  number its product page contradicts); "AirTag with AirTag FineWoven Key
  Ring (RED)" names no catalog product → info-routed with the measured
  S$89.00 as editorial content.

## S35-1 (the fix tree — TDD, RED first, test-only except L-1/I-1)

- **M-1**: replace the two vacuous sentinel pins with direct seam-shape pins
  (`STORE_TOP_BAND.ctas` labels exactly the two measured CTAs;
  `STORE_PAGE_QUICK_LINKS` labels exactly the five measured buttons) + the
  comment states the true mechanism (only "AirPods 5 - New" is a full-power
  walk-reach sentinel; the other two seams' labels all reach the pool via
  other sources, so their walk calls are the alias map's home-seam
  future-proofing, pinned by shape, not by label).
- **L-1**: remove `items-start` from the StoreTopBand ul so the measured
  right-aligned CTAs apply; add the render/e2e geometry pin (both CTA right
  edges align with the subhead's right edge at desktop — paying I-4's
  geometry gap).
- **L-2**: the walk-count comment re-measured at gate time (the F-15 tree
  changes the count).
- **L-3**: the exclusion rationale names STORE_TOP_BAND.ctas +
  STORE_PAGE_QUICK_LINKS.
- **I-1**: delete the redundant `.rail-card-two-link` position rule.
- **I-4**: the two-link card count pin (exactly two cards carry `sublink`) +
  the returns card's main href exact pin + the L-1 geometry pin.
- **I-5**: the STORE_PAGE_QUICK_LINKS comment documents the render reach
  (the store family's else-branch — the index AND the per-category
  accessories views' superset layer; the reference's own per-category pages
  carry neither).
- **I-6**: hoist the const above the describe.

## S35-2 (the feature tree — the F-15 re-model, RED first)

- `src/lib/home-content.ts`: HERO_TILES ids → ["holiday-2026",
  "red-collection", "iphone"]; the (RED) tile (light, subhead with the
  reference's NBSP + the literal "1" marker, Learn more → the (RED) info
  route, Shop → `#/store`); the iPhone tile (light, subhead with 2× U+2060,
  Learn more → `#/iphone`, Shop iPhone → `#/store/iphone`); the Watch tile
  subhead marker "*" → "2"; HOME_FOOTNOTES → the measured five-entry set.
- `src/lib/catalog.ts` + `src/components/ProductArt.tsx`: two new ArtIds
  ("red-collection", "iphone-lineup") with original SVG art (D1 — no
  reference imagery copied).
- `src/components/Tile.tsx`: the iphone-duo special-case Subhead (the reveal)
  goes with the removed tile; the `.duo-*` CSS rules drop (dead); the
  remaining tiles render plain subheads.
- `src/lib/store-rails.ts`: the "(RED)." rail replaces "Colourful finds." in
  slot 2 — a `redCard` helper (badge "New", the accessory recomm anatomy,
  alias-routed, catalog-priced per D10) for the five product cards + the
  editorial promo (default info derivation); PRODUCT_ALIASES gains the four
  (RED) variant spellings; the model header comment re-measured.
- Sitemap delta predicted: −10 "Colourful finds." info labels + 2 (RED)
  info labels = **589 routes / 516 info** (measured at gate time; the
  count-lockstep sentinel fires on the re-run).
- Unit pins RED-first: home-content.test.ts (the hero ids, the two new tiles'
  measured models, the marketing grammar in CTA_ROUTE_RE), store-rails.test.ts
  (the rail sequence, the (RED) card set, the alias routing, the de-listed
  rail), sitemap.test.ts (the route/info counts), the route-title pins for the
  new info page.
- E2E/smoke re-pins: home.spec.ts (the hero trio, the (RED) tile's CTAs, the
  iPhone tile's CTAs — the duo-reveal test goes with the removed tile),
  store-flow.spec.ts (the seven rails with "(RED)." at nth(1), the (RED)
  card family), smoke.mjs (the tile probes + the rail probes + the duo
  reveal probe removed), the a11y route scan unchanged (no new route
  families).

## S35-3..S35-6 (gate, screenshots, docs, commit, push)

- The full clean gate on the final tree (lint → typecheck ×2 → unit → build →
  e2e → smoke → sitemap — the sitemap delta measured, not predicted; the
  walk-count comment re-measured).
- The mobile-nav standing verification re-run AFTER the changes (the
  re-open trap check + the 22-route overflow scan + the console check).
- Screenshots: the standing 99 re-captured over the final tree (the home
  hero shots + the store rails shots change with the re-model).
- Docs lockstep: README (the home hero-row narrative + the store rails
  narrative + the counts), AGENTS + CLAUDE + DEPLOYMENT (the counts + build
  figures), PAD → v2.24 (the revision block + §7.1/§8.1), SKILL → v2.24.0
  (the figures + the §12 s35 lesson), reference-investigation D39 (the F-15
  drift record), worklog Task 147, docs/session_57.md, `.env.example`
  re-verified.
- Atomic commits on main (fix tree → feat tree → docs → session log), pushed
  via `docs/ssh_git_wrapper_v3.py --remote
  git@github.com:nordeim/apple-storefront-clone.git` (dry-run first, the key
  shredded after).

# Session 36 (S36) — the (RED) ribbon cycle + the s35 audit findings paid (2026-12-01)

Workspace refreshed at HEAD `e870c23` (the pushed session-35 tree +
`docs/session_58.md`, the operator's session-35 chat-log paste). Baseline
gates re-verified first, all byte-matching the docs: lint 0 (+3 accepted) ·
typecheck ×2 · unit 22/417 · build 780.60/196.12 kB · e2e 134/134 · smoke
161/161 · sitemap 591/518 (idempotent). PostgreSQL 17 verified via the
idempotent `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432).

## The audit (read-only subagent, range 3b9aab4..2286884)

**0C / 0H / 2M / 2L / 3I** — the F-15 model substantively clean: every href
round-trips `parseHash`, the s34-fix payments are genuine (non-vacuous), the
sitemap delta reconciles label-by-label, traps #4/#5 respected, zero new
security surface. The findings:

- **M-1** — the two new hero arts ("iphone-lineup", "red-collection") escape
  the exhaustive ProductArt bounds guard: `ART_IDS` is
  `[...new Set(PRODUCTS.map((p) => p.art)), "holiday"]` with the now-false
  comment "the only ArtId used outside the catalog". Both new arts are
  in-bounds today (audit-verified by manual geometry) but UNGUARDED — the
  exact defect class the guard exists for.
- **M-2** — the (RED) Collection `artLabel` describes five objects ("an
  over-ear headphone, a watch, a small speaker, earbuds on a strap and a key
  ring") but `RedCollectionArt` draws four (no earbuds) — the label is the
  sole accessible description of a `role="img"` SVG.
- **L-1** — the home e2e spec's header comment still names "the duo reveal"
  (removed by F-15 itself).
- **L-2** — the Apple Pay "*" footnote entry ships with no marker anchor on
  any clone surface (where the live reference anchors it: measured below —
  ON THE RIBBON, paid by F-16c).
- **I-1/I-2/I-3** — the two walk-call deletions remain unpinned (honestly
  documented residual risk); `redCard`'s discarded-price args (deliberate,
  in-code documentation of the measured values); the docs-sweep commit
  convention (process observation, consistent with s34).

Out-of-scope pre-existing doc drift (folded into S36-5): AGENTS.md:77 +
CLAUDE.md:134 claim the a11y tier scans "31 routes" — `a11y.spec.ts`'s ROUTES
has 36 entries (36 + 2 mobile states = the 38 axe tests; 96 + 38 = 134).

## The mobile-nav standing verification (390×844, BEFORE the changes)

ALL PASS — the bar geometry byte-equal (logo x=0 w=48, Search@246, Bag@294,
Menu@342, all 48×48 flush right, nav links hidden), the menu mounts 11 rows +
11 expanders (display=block, visibility=visible, top=48), the Mac expansion
renders its 3 sections (26 links), a sub-link navigates (#/product/macbook-air,
title updates, menu unmounts), the re-open trap check PASSES (React-state
mounting — no Tailwind v4 display-toggling defect), zero horizontal overflow
on 23 routes, zero console errors/warnings.

## The F-16 drift re-measurement — the (RED) ribbon cycle (live, apple.com/sg, 2026-12-01)

Zero drift re-verified on every standing surface: the five buy shelves with
every From price (mac 9-card S$999..4,499 · ipad 1,799/1,149/649/999 ·
iphone 3,099/1,899/1,749/1,449/1,099/1,249 · watch 599/1,049/1,199/349/
1,999/2,149 · home 399/399/199/499), the airpods family, the store top band
(the F-14 landed state — subhead 28px/600 rgb(129,8,49), both CTAs), the
store chip row (9 chips), the 6-promo grid, all seven editorial rails (the
"(RED)." rail in slot 2 with its five "New"-badged cards re-measured —
S$199.00 / From S$1,049 / S$749.00 / S$89.00 / S$379.00), the bottom Quick
Links (5), the home footnotes (the 5-entry set re-measured), and ALL ELEVEN
flyouts re-diffed programmatically against `flyoutSections()` — MATCH.

**But the (RED) seasonal cycle drifted FOUR surfaces:**

1. **F-16a — the hero tile 1 subhead**: the reference's own NBSP — "Find
   their perfect match this holiday\u00A0season." (the clone ships a regular
   space; never pinned).
2. **F-16b — the hero tile 3 subhead**: the reference's NBSP after "up" —
   "Meet the most powerful iPhone line\u2060-\u2060up\u00A0ever." (the clone
   ships "up ever" with a regular space; pinned in home-content.test.ts:76,
   home.spec.ts:145, smoke.mjs:191).
3. **F-16c — the home RIBBON**: the reference's ribbon is now the (RED)
   Apple Pay donation ribbon — "For every purchase made with Apple\u00A0Pay
   at\u00A0Apple, we\u2019re making a donation to the Global Fund\u2019s
   fight to end\u00A0AIDS. Until\u00A04\u00A0December.*" + a "Shop" link →
   /sg/shop/goto/store (the reference's own NBSP typography; the "*" is a
   footnote sup link with aria-label "Footnote * symbol" jumping to the
   footnote set; the settled ribbon is the dark canvas rgb(29,29,31) with
   #f5f5f7 text, 14px/20px — the clone's existing ribbon styling; the Shop
   link #2997ff with the SF-Pro-Icons chevron). The clone still ships the
   pre-(RED) "Shop online and get Specialist help..." ribbon. This pays the
   audit's L-2: the "*" footnote's anchor lives ON THE RIBBON.
4. **F-16d — the search overlay's Quick Links**: the reference's measured
   set is "Shop Gifts" → /sg/shop/goto/store · "Find a Store" → /sg/retail/
   · "AirPods" → /sg/airpods/ · "Apple Intelligence" →
   /sg/apple-intelligence/ · "Apple Trade In" → /sg/shop/goto/trade_in
   (the clone ships "Shop iPhone / Shop Mac / Shop AirPods / Entertainment /
   Support" — an unmeasured set from the initial build).

## The clone-side routing decisions (D-rules applied)

- The ribbon's "Shop" routes to the clone's store index (`#/store` — the
  reference's /sg/shop/goto/store). The ribbon's "*" is an in-page footnote
  anchor: the reference's `href="#footnote-asterisk-1"` cannot be copied
  verbatim (the hash router owns the URL — trap #6: a raw `#...` href would
  404 the route), so the clone's "*" renders as a same-page scroll control
  (aria-label "Footnote * symbol") that scrollIntoView()s the home footnotes
  (`id="home-footnotes"` on the footer's legal-notes block) — the superset
  behavior honoring both the reference's intent and the router contract.
- The search Quick Links route per the standing D-rules: "Shop Gifts" → the
  store index (`#/store`); "Find a Store" → a generated info page (no clone
  equivalent — the F-14 STORE_TOP_BAND precedent); "AirPods" → the airpods
  marketing family (`#/store/airpods` — session-11 D14: the reference's
  /sg/airpods/); "Apple Intelligence" → a generated info page (no clone
  equivalent); "Apple Trade In" → the working goto page (`#/trade-in` — the
  reference's /sg/shop/goto/trade_in).
- The Quick Links move to the content seam (`SEARCH_QUICK_LINKS` in
  `src/lib/site-content.ts`) so the search panel's labels and the sitemap
  derivation cannot drift apart; the info-routed labels join `INFO_TITLES`
  (the isInfoRouted filter keeps the category/goto-routed labels out).
- M-2 fix: DRAW the earbuds-on-a-strap (AirPods Pro 3 with Wrist Strap is a
  measured (RED) product — the label is the accurate description); the
  artLabel stays.

## S36-1 (the fix tree — TDD, RED first, test-only except M-2's art)

- **M-1**: `ProductArt.test.tsx` ART_IDS derives from the seams —
  `[...new Set([...PRODUCTS.map((p) => p.art), ...HERO_TILES.map((t) => t.art),
  ...PROMO_TILES.map((t) => t.art)])]` — the exhaustive guard now covers
  every ArtId any seam uses ("holiday" arrives via the hero tile). RED pin:
  a meta-test asserting every home-content tile art appears in ART_IDS
  (fails on the current literal list: the two new arts are uncovered). The
  bounds loop grows 36 → 38 per-art tests. The stale comment is corrected.
- **M-2**: `RedCollectionArt` gains the earbuds-on-a-strap (two small
  earbuds hanging from a strap arc, the red family, in the free bottom-centre
  region — in-bounds, guarded by the M-1 extension); the component doc
  comment names five objects to match the artLabel.
- **L-1**: the home.spec.ts header comment names the (RED)/merged-tile pins
  (the duo reveal is gone).

## S36-2 (the feature tree — the F-16 re-model, RED first)

- `src/lib/home-content.ts`: HERO_TILES[0].subhead gains the reference's
  NBSP ("holiday\u00A0season"); HERO_TILES[2].subhead gains the NBSP after
  "up" ("line\u2060-\u2060up\u00A0ever"); a new `RIBBON` seam (the measured
  (RED) sentence with the reference's own NBSPs/U+2019s + the Shop link
  target) feeds `Ribbon.tsx`.
- `src/components/Ribbon.tsx`: renders the (RED) sentence, the "*" footnote
  sup control (scrolls to `#home-footnotes`), and the "Shop" link with the
  clone's ChevronRightIcon convention (the reference's SF Pro Icons chevron
  is proprietary — D1).
- `src/components/Footer.tsx`: the legal-notes block carries
  `id="home-footnotes"` (the "*" anchor target).
- `src/lib/site-content.ts`: `SEARCH_QUICK_LINKS` (the five measured labels
  + the D-rule hrefs) + the labels join the `INFO_TITLES` sources;
  `SearchPanel.tsx` renders the seam.
- Sitemap delta predicted +1 info route ("Apple Intelligence" re-seeds;
  "Find a Store" already seeded via the flyout/goto seams — MEASURED at gate
  time; the count-lockstep sentinel fires on any wrong prediction).
- Unit pins RED-first: home-content.test.ts (the two NBSP subheads + the
  RIBBON seam), site-content.test.ts (the five search quick links + their
  hrefs), sitemap.test.ts (the measured counts).
- E2E/smoke re-pins: home.spec.ts:145 + smoke.mjs:191 (the tile 3 subhead),
  home.spec.ts (the ribbon text + the Shop link), the search quick-links
  pin in store-flow.spec.ts (the search overlay opens with the measured
  five labels + the AirPods/Trade In routings), smoke.mjs probes (the
  ribbon, the search quick links).

## S36-3..S36-6 (gate, screenshots, docs, commit, push)

- The full clean gate on the final tree (lint → typecheck ×2 → unit → build
  → e2e → smoke → sitemap — the sitemap delta MEASURED, the count-lockstep
  swept in the same commit).
- The mobile-nav standing verification re-run AFTER the changes (the
  re-open trap check + the route overflow scan + the console check).
- Screenshots: the standing 99 re-captured over the final tree.
- Docs lockstep: README (the ribbon + search quick-links narratives + the
  counts), AGENTS + CLAUDE (the counts + the a11y "36 routes" correction),
  DEPLOYMENT (the counts), PAD → v2.25 (the revision block + §7.1/§8.1),
  SKILL → v2.25.0 (the figures), reference-investigation D40 (the F-16
  drift record), worklog Task 148, `docs/session_59.md`, `.env.example`
  re-verified.
- Atomic commits on main (fix tree → feat tree → docs → session log), pushed
  via `docs/ssh_git_wrapper_v3.py --remote
  git@github.com:nordeim/apple-storefront-clone.git` (dry-run first, the key
  shredded after).

# Session 37 (S37) — the NBSP typography cycle: the F-17 nav-family label corpus re-model + the s36 audit findings paid (2026-12-01)

Workspace refreshed at HEAD `e7cb0c2` (the pushed session-36 tree +
`docs/session_60.md`, the operator's session-36 chat-log paste). Baseline
gates re-verified first, all byte-matching the docs: lint 0 (+3 accepted) ·
typecheck ×2 · unit 22/425 · build 782.26/196.51 kB · e2e 135/135 · smoke
163/163 · sitemap 592/519 (idempotent). PostgreSQL 17 verified via the
idempotent `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432).

## The audit (read-only subagent, range e870c23..1880c4d)

**0C / 0H / 0M / 3L / 2I** — the F-16 model functionally clean: every gate
re-run green by the auditor, all byte-level pins verified exact, all 8
AGENTS.md traps respected, zero new security surface. The findings:

- **L-1** — the M-1 "coverage meta-pin" is tautological by construction
  (the derivation and the pin iterate the same two arrays), so its comment
  ("a new seam art that escapes the set fails here") overclaims twice: a
  new TILE art cannot escape (auto-derived), and a new SEAM naming an
  ArtId (a future `GALLERY_TILES` array) escapes both silently. The
  comment must say what the pin actually does: fail if `ART_IDS` ever
  reverts to a literal list (the derivation itself is the coverage).
- **L-2** — the NBSP/WJ tripwire's walk did not grow with the increment's
  two new label-bearing seams: `SEARCH_QUICK_LINKS` (five `label` fields
  in the most-walked file) and `RIBBON` never joined the walk nor got the
  documented-exclusion treatment `NAV_LINKS`' own labels received.
- **L-3** — dead class name `ribbon-chevron` (Ribbon.tsx:29): no such rule
  exists in `src/index.css`; the span is functionally needed (the flex
  item the `.ribbon-link` gap spaces against) but the class styles
  nothing.
- **I-1** — the `#home-footnotes` e2e pin uses the weaker `toBeAttached()`
  (passes under `display:none`); the comment's intent (the marker scrolls
  HERE) wants `toBeVisible()`.
- **I-2** — two more structurally-identical `{label, href}` interfaces
  (`SearchQuickLink`, `RibbonSpec`) — a convention call, recorded not paid.

## The mobile-nav standing verification (390×844, BEFORE the changes)

ALL PASS — the bar geometry byte-equal (logo x=0 w=48; Search@246, Bag@294,
Menu@342, all 48×48 flush right; only the logo link visible); the menu
mounts 11 rows + 11 expanders (display=block, visibility=visible, top=48);
the Mac expansion renders its 3 sections (Explore Mac / Shop Mac / More
from Mac, 26 links, 37 total); a sub-link navigates (#/product/macbook-air,
title updates, menu unmounts); **the re-open trap check PASSES**
(Remounted display=block, visibility=visible, 11 rows/expanders —
React-state mounting, no Tailwind v4 display-toggling defect); zero
horizontal overflow on 25 routes; zero console errors/warnings. (The e2e
mobile-navigation spec — 135/135 — is the authoritative touch-viewport
contract; this DOM pass re-verifies it live.)

## The F-17 drift re-measurement — the NBSP typography cycle (live, apple.com/sg, 2026-12-01)

Zero drift re-verified on every standing surface: all 11 flyout CONTENT
models re-diffed programmatically against `flyoutSections()` — MATCH
(the DOM wrapper changed — the 11 category LIs are now DIVs inside one
`li.globalnav-menu > .globalnav-menu-list`, and the section heading moved
from `.globalnav-submenu-heading` to `h2.globalnav-submenu-header` — an
invisible implementation detail, not a parity surface); all 9 home tiles
(3 hero + 6 promo, every subhead byte-checked); the (RED) Apple Pay
ribbon (sentence, canvas rgb(29,29,31), #f5f5f7/14px/20, Shop link
#2997ff, the "*" anchor); the store top band (subhead NBSP + both CTAs
"Connect with a Specialist" / "Find an Apple Store"); the 7 rail heads;
the (RED) rail's five card labels + every price (S$199.00 / S$1,049 /
S$749.00 / S$89.00 / S$379.00); the bottom Quick Links (5); the chip row
(9 + the clone's documented "All" superset); the buy-page h1s; the
reference's mobile drawer (11 category rows + the hidden search panel —
`visibility:hidden` while the menu is open, byte-verified).

**But the byte-level census found the reference's own NBSP typography
corpus — invisible to every standing harness (the flyout diff's `norm`
collapses NBSP→space; the label pins shipped regular spaces). Measured
byte-precisely on EVERY nav-family surface, the reference NBSP-joins the
no-wrap compounds, per-surface inconsistently (each surface's own bytes):**

1. **F-17a — the flyout label corpus** (28 labels + 1 heading):
   `STORE_CATEGORY_LABELS.watch` = "Apple\u00A0Watch" (feeds the store
   flyout's category row, the watch flyout's "Explore All/Shop Apple
   Watch" template links, the accessories flyout's row, the buy-watch
   h1 "Shop Apple\u00A0Watch" — ALL measured NBSP; the chip row is a
   separate literal and stays regular; the support flyout uses short
   labels). EXPLORE_FAMILY.mac: "MacBook\u00A0Air", "MacBook\u00A0Pro",
   "Mac\u00A0mini", "Mac\u00A0Studio" (Neo/iMac/Displays stay regular).
   EXPLORE_FAMILY.ipad: "iPad\u00A0Pro", "iPad\u00A0Air",
   "iPad\u00A0mini", "Apple\u00A0Pencil" (iPad/Keyboards stay).
   EXPLORE_FAMILY.watch: "Apple\u00A0Watch\u00A0Nike",
   "Apple\u00A0Watch\u00A0Hermès" (Series 12/Ultra 4/SE 3 stay). The
   vision flyout's "Explore Apple\u00A0Vision\u00A0Pro" (its "Shop Apple
   Vision Pro"/"…Accessories" stay regular). The home flyout:
   "Apple\u00A0TV\u00A04K" (family), "Apple\u00A0TV app" (info row;
   HomeView/HomePod/HomePod mini 2 stay). The entertainment flyout:
   "Apple\u00A0Music", "Apple\u00A0Arcade", "Apple\u00A0Podcasts",
   "Apple\u00A0Books", "App\u00A0Store" ("Apple TV" and "Apple Fitness+"
   in its Explore section stay REGULAR — measured), Support section
   "Apple\u00A0TV Support", "Apple\u00A0Music\u00A0Support". The support
   flyout: "Apple\u00A0Account and Password". The iphone flyout heading
   "Explore\u00A0iPhone" (the only variant-byte heading). The watch
   flyout: "Why Apple\u00A0Watch" (explore extra), "Apple\u00A0Watch
   Support" (more-from row) — its "Apple Watch Straps"/"Apple Watch
   Accessories"/"Apple Watch For Your Kids"/"Apple Watch Series 12"… stay
   REGULAR (measured). The ipad flyout's "Compare\u00A0iPad". The
   airpods flyout: all regular (measured).
2. **F-17b — the footer label corpus** (9 labels): "Apple\u00A0Pay"
   (Apple Wallet column), "Manage Your Apple\u00A0Account" (Account),
   "Apple\u00A0TV", "Apple\u00A0Music", "Apple\u00A0Arcade",
   "Apple\u00A0Fitness+", "Apple\u00A0Books", "App\u00A0Store"
   (Entertainment — "Apple Podcasts" stays REGULAR, measured), and
   "Apple\u00A0Trade\u00A0In" (Apple Store column, both NBSPs).
3. **F-17c — the search overlay's quick link**: "Apple Trade\u00A0In"
   (ONE NBSP, between Trade/In — a different form than the footer's).
4. **F-17d — the chip row**: "Apple Vision\u00A0Pro" (one NBSP).
5. **F-17e — the home footnotes** (sentence typography): fn0 "Until
   4\u00A0December\u00A02026" + "Apple\u00A0Pay" + "Apple\u00A0Store" ×2 +
   "health\u00A0programmes"; fn2 "August\u00A02026" + "June\u00A02026" +
   "visit\u00A0apple.com/HRAccuracy"; fn3 "Apple\u00A0TV"; fn4
   "all\u00A0languages"; fn1 has none (measured).
6. **F-17f — the (RED) rail's fifth card title**: "AirPods\u00A0Pro\u00A03\u00A0with
   Wrist\u00A0Strap\u00A0(RED)" (the reference's own five-word no-wrap
   join; the other four cards are regular — measured).

**Out of scope this cycle (recorded as the D41 next-cycle candidate):**
the store/marketing-family product-name NBSP corpus — the reference
NBSP-joins catalog names on the store rails and buy shelves ("iPhone
18\u00A0Pro", "Apple\u00A0Watch\u00A0Series\u00A012", "MacBook\u00A0Neo",
"iPhone\u00A0Duo", "AirPods\u00A05"…), accessory card names (Tech21/
ShiftCam/mophie/Smart Folio — incl. a measured U+2011 in "11‑inch"),
rail card copy and the marketing/goto/entertainment page corpora. That
re-model moves catalog.ts product names and every surface that renders
them (search, bag, configurators, shelves) — a full-corpus arc, next
cycle's surface. Also noted: the reference's /sg/store serves a STALE
CACHED footer variant (older labels "TV & Home"/"Apple One"/no
"Group Reservations"/"Supply Chain"/regular-space "Apple Trade In" —
no NBSPs): the clone models the CURRENT build's footer (the home
family's) site-wide, the reference's own inconsistency documented like
the s34 "mobile defects are not parity targets" lesson.

## The clone-side routing decisions (validated before the plan)

- `slugify` maps `[^a-z0-9]+` → "-", so every info-routed NBSP label keeps
  its EXACT slug ("Apple\u00A0Pay" → "apple-pay", "Apple\u00A0Account and
  Password" → "apple-account-and-password"): **the sitemap delta is ZERO**
  (592/519 unchanged — the count-lockstep sentinel must NOT fire).
- The product-routed family labels need alias coverage: `familyLink`
  currently exact-matches catalog names, so an NBSP label would silently
  info-route. `familyLink` delegates to the exported alias-aware
  `railCardHref` (store-rails — the s13-4 "one routing rule" convention;
  no import cycle: store-rails imports catalog/router/money/slug only).
  `PRODUCT_ALIASES` gains the nine raw-byte keys: "MacBook\u00A0Air",
  "MacBook\u00A0Pro", "Mac\u00A0mini", "Mac\u00A0Studio", "iPad\u00A0Pro",
  "iPad\u00A0Air", "iPad\u00A0mini", "Apple\u00A0TV\u00A04K" and
  "AirPods\u00A0Pro\u00A03\u00A0with Wrist\u00A0Strap\u00A0(RED) - New".
- The watch shop section's "Apple Watch Accessories" is produced by the
  `${label} Accessories` template — with the NBSP label it would render
  "Apple\u00A0Watch Accessories" but the reference ships it REGULAR
  (measured): the watch branch gets an explicit literal; "Shop Apple
  Watch" (template, NBSP per `STORE_CATEGORY_LABELS`) stays.
- The flyouts' own "Apple Trade In" shop-section labels stay REGULAR
  (measured) — only the footer's and the search overlay's forms carry
  NBSPs, and they differ from each other (one vs two NBSPs, both
  measured twice).
- The tripwire walk grows `SEARCH_QUICK_LINKS` only (the audit's L-2; the
  plan-validation pass corrected the draft: `FOOTER_GROUPS` and
  `LEGAL_LINKS` are ALREADY walked — nbsp-tripwire.test.ts:177-178). Every
  SEARCH_QUICK_LINKS label reaches the pool via other seams ("Shop Gifts"
  via the store flyout, "Apple Intelligence" via INFO_TITLES, "Apple
  Trade In" via the flyout shop rows), so a toContain sentinel is vacuous
  — the s35 M-1 lesson; the payment is the walk call itself + a seam-SHAPE
  pin (the s35 precedent), which pins the seam's export shape;
  `RIBBON` and `HOME_FOOTNOTES` get the documented-exclusion note (prose
  fields the collector never reads — `sentence`/`shopLabel`/`footnoteMarker`
  are not label/name/title/headline keys).

## S37-1 (the fix tree — TDD, RED first, test-only except L-3/I-1)

- **L-1**: `ProductArt.test.tsx` — the ART_IDS coverage comment reworded to
  the pin's actual contract: the derivation is the coverage; the pin fails
  if `ART_IDS` ever reverts to a literal list (RED-verified by mutation:
  reverting the derivation to a literal list must fail the pin).
- **L-2**: `nbsp-tripwire.test.ts` — the walk grows `collectLabels(
  SEARCH_QUICK_LINKS, labels)` + the seam-SHAPE pin (the s35 precedent —
  every label reaches the pool via other seams, so a toContain sentinel
  would be vacuous); the walk's header comment corrected + the
  `RIBBON`/`HOME_FOOTNOTES` exclusion noted.
- **L-3**: `Ribbon.tsx` — the dead `ribbon-chevron` class dropped (the
  span keeps `aria-hidden`; the flex behavior is unchanged).
- **I-1**: `home.spec.ts` — the `#home-footnotes` pin upgraded
  `toBeAttached()` → `toBeVisible()`.

## S37-2 (the feature tree — the F-17 re-model, RED first)

- `src/lib/site-content.ts`: every measured label gains the reference's
  own bytes (the F-17a/b/c/d lists above — 28 flyout labels + the iphone
  heading + `STORE_CATEGORY_LABELS.watch` + 9 footer labels + the search
  quick link + the chip label); `familyLink` delegates to
  `railCardHref`; the watch shop branch's accessories row becomes the
  explicit regular-space literal.
- `src/lib/home-content.ts`: the five `HOME_FOOTNOTES` sentences gain
  the reference's own NBSP joins (F-17e).
- `src/lib/store-rails.ts`: `PRODUCT_ALIASES` gains the nine raw-byte
  keys (F-17f's card title + the eight family names); the (RED) rail's
  fifth card label becomes "AirPods\u00A0Pro\u00A03\u00A0with
  Wrist\u00A0Strap\u00A0(RED) - New".
- Unit pins RED-first: site-content.test.ts (flyout labels/heading
  templates, footer groups, SEARCH_QUICK_LINKS, STORE_CHIPS), 
  home-content.test.ts (HOME_FOOTNOTES), store-rails.test.ts (the (RED)
  card + alias map), sitemap.test.ts (the count sentinel — 592/519
  UNCHANGED, verifying the zero-delta prediction), nbsp-tripwire.test.ts
  (the walk's new labels + the alias self-check for the new NBSP keys).
- E2E/smoke re-pins: mobile-navigation.spec.ts:83 (the Mac expansion's
  "MacBook\u00A0Pro" form), store-flow.spec.ts:17-23 (the search quick
  links' allTextContents — NBSP form), home.spec.ts (the footnotes'
  raw textContent pins), smoke.mjs probes (flyout/footer/search/chip/
  footnote/(RED)-card labels — every probe quoting a re-modeled label).

## S37-3..S37-6 (gate, screenshots, docs, commit, push)

- The full clean gate on the final tree (lint → typecheck ×2 → unit →
  build → e2e → smoke → sitemap — the sitemap delta MEASURED at zero,
  the count-lockstep swept in the same commit).
- The mobile-nav standing verification re-run AFTER the changes (the
  re-open trap check + the route overflow scan + the console check).
- Screenshots: the standing 99 re-captured over the final tree.
- Docs lockstep: README (the counts + the NBSP-corpus narrative), AGENTS
  + CLAUDE (the counts), DEPLOYMENT (the counts + build/CSS figures),
  PAD → v2.26 (the revision block + §7.1/§8.1), SKILL → v2.26.0 (the
  figures + the §12 s37 lesson: the harness-normalized-blind-spot lesson
  — a diff harness's normalization is a blind spot; pin the raw bytes of
  every surface the harness normalizes + Appendix B project_state =
  session 37), reference-investigation D41 (the F-17 drift record + the
  next-cycle product-name corpus candidate + the stale store-footer
  note), worklog Task 149, `docs/session_61.md`, `.env.example`
  re-verified.
- Atomic commits on main (fix tree → feat tree → docs → session log), pushed
  via `docs/ssh_git_wrapper_v3.py --remote
  git@github.com:nordeim/apple-storefront-clone.git` (dry-run first, the key
  shredded after).

---

## Session 38 (S38) — the store-rails NBSP + footnote-marker corpus cycle (the F-18 re-model + the s37-cycle audit findings paid)

Workspace at HEAD `9658123` (the pushed S37 tree + the operator's S37
chat-log paste as `docs/session_63.md`). Baseline gates re-verified first,
all byte-matching the docs: lint 0 (+3 accepted) · typecheck ×2 · unit
22/428 · build 782.60/196.66 kB · e2e 135/135 · smoke 163/163 · sitemap
592/519 (idempotent). PostgreSQL 17 verified via the idempotent
`docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432).

### The audit (read-only subagent, range e7cb0c2..b3a903d): 0C/0H/1M/2L/3I

- **M1** — `STORE_CATEGORY_LABELS.watch`'s NBSP re-byte feeds a FIFTH
  consumer the s37 enumeration never named: the marketing watch page's
  closing superset band (`MarketingPage.tsx` — `Shop {storeLabel}.` h2 +
  CTA) — unmeasured at s37, held by no byte pin (the `getByRole` e2e pin is
  NBSP-blind, empirically verified).
- **L1** — `route-title.ts`'s watch entry keeps the regular form while the
  h1 renders NBSP; the header comment ("the tab and the page never
  disagree") is byte-false + the test quote at
  `route-title.test.ts:17` is stale.
- **L2** — the new e2e NBSP pins' comments mis-justify them: `hasText`/
  `getByRole` normalize NBSP→space on BOTH sides (empirically verified),
  so they are reachability pins; the byte guarantee lives in the unit
  `toEqual` pins + the `allTextContents`/`JSON.stringify` probes.
- **I1** — `CATEGORIES` (catalog.ts) is a label-bearing export not named
  in the tripwire's documented exclusions (its labels feed `NAV_LINKS`'
  explicit-href rows — transitively safe, undocumented).
- **I2** — no blanket "every PRODUCT_ALIASES value resolves" pin (a typo'd
  alias VALUE on a regular-spaced key silently info-routes; the map grew
  16 → 26 keys at s37).
- **I3** — the tripwire pool-size comment cites the s35 measurement
  (3136) — the s37 walk measured 3142.

### The mobile-nav standing verification (390×844, before the changes)

ALL PASS — the bar geometry byte-equal (logo x=0 w=48, Search@246, Bag@294,
Menu@342, all 48×48 flush right); the menu mounts 11 rows + 11 expanders
(display=block, visibility=visible, top=48); the Mac expansion renders its
3 sections (37 links; the NBSP family rows "MacBook\u00A0Air"/"MacBook
\u00A0Pro" byte-verified, "MacBook Neo" regular — measured); a sub-link
navigates (#/product/macbook-air, title updates, menu unmounts); the
re-open trap check PASSES (React-state remount, no Tailwind v4
display-toggling defect); zero horizontal overflow on the 25 standing
routes; zero console errors/warnings.

### The F-18 drift re-measurement (live census, apple.com/sg, 2026-12-02)

Zero CONTENT drift re-verified on the standing surfaces: the chip row
(incl. the F-17d "Apple Vision\u00A0Pro" chip), the 7 rail heads, the top
band + CTAs, the bottom Quick Links, the (RED) rail's five cards + prices,
the buy-page h1s, and the "Only at Apple." SEVEN-slot anatomy (the two
`rf-ccard-17` pairs per slot confirmed — the s34 two-link model is
correct; the 9 `.rf-ccard` count is DOM cards vs visual slots, an
over-count trap the census now documents).

**The byte-level census found the D41 candidate's store-rails surface —
the reference's own NBSP product-name corpus + the footnote-marker system
the rails carry (invisible to every standing harness):**

1. **F-18a — "The latest." rail (7 NBSP titles + 1 NBSP eyebrow):**
   "iPhone\u00A018\u00A0Pro" (2), "Apple\u00A0Watch Series\u00A012" (2),
   "Apple\u00A0HomeView" (1), "iPhone\u00A0Duo" (1), "Apple Watch
   Ultra\u00A04" (1), "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display" (3),
   "AirPods\u00A05" (1 — the alias exists since s31). REGULAR (measured,
   stay): "iPad mini", "Apple TV 4K", "HomePod mini 2", "iMac", "MacBook
   Pro" (the title). The eyebrow "NEW 14” WITH\u00A0M6" (1 NBSP — the
   buy-mac shelf card carries the SAME form, so the PRODUCT_EYEBROWS
   entry re-bytes with it; the five other buy pages' eyebrows are the D42
   corpus).
2. **F-18b — "Personalisation.":** "MacBook\u00A0Neo" (1).
3. **F-18c — "Holiday picks." (six labels):** "Tech21 FlexPulse Fauxven
   Art Case for iPhone\u00A017 (MagSafe compatible)",
   "iPhone\u00A017" (alias), "iPhone\u00A018\u00A0Pro - New" (alias),
   "ShiftCam SnapPocket Light\u00A02 Magnetic LED Ring Light - New",
   "mophie Knit Air Folio Case for 11‑inch iPad\u00A0Air - Only at Apple"
   (the U+2011 ships already), "Smart\u00A0Folio for iPad\u00A0mini
   (A20\u00A0Pro) - Taupe - New" (3 NBSPs).
4. **F-18d — "Home essentials." (two labels + two ROUTING fixes):**
   "HomePod\u00A0mini\u00A02 - Green - New" and "AirPods Max\u00A02 -
   Orange - Free engraving" — the reference routes BOTH to PRODUCT pages
   (measured hrefs; the clone info-routes — the (RED) card 1/3 precedent
   pays this with raw-byte aliases → homepod-mini-2 / airpods-max-2);
   sitemap 592→590 routes / 519→517 info (the two info slugs de-list).
5. **F-18e — "Only at Apple.":** "Join the fun at Apple\u00A0Camp" (slug
   stable) + the trade-in card's end-of-label ‡ footnote marker.
6. **F-18f — "Savings and offers.":** the education card gains its
   trailing period + the mid-text ※ (after "Apple\u00A0Watch") + the
   end-of-label # markers; the refurb card gains "one\u00AD-\u00ADyear"
   (two U+00AD soft hyphens — slug-stable, verified).
7. **F-18g — the GST-approximation lines (∆, exactly FOUR cards
   measured):** "Includes GST of approx. S$X.∆" under the price on the
   MacBook Neo / iPhone 18 Pro / iPhone 17 / Apple HomeView cards —
   derived from THIS clone's catalog via `gstIncluded` (D10: the clone's
   own prices — 899→S$74.25, 1799→S$148.52, 1349→S$111.33, 449→S$37.06).
8. **F-18h — the trial-offer editorial markers:** Apple Music ±
   (end-of-desc), Apple TV § (end-of-label), Apple Arcade † (end-of-desc).
9. **F-18i — the store footnotes section (the markers' destination — a NEW
   surface):** eight footnotes (◊ ∆ § ± † ‡ ※ #) at the store-family
   bottom, rendered after StorePageQuickLinks on the else-branch routes
   (the store index + airpods/accessories + the 7 per-category
   accessories views — exactly where the rails render); the ◊ text
   carries the reference's own NBSP joins ("4\u00A0December\u00A02026",
   "Apple\u00A0Pay"), the ‡ text carries U+2011s ("Trade\u2011in",
   "third\u2011party"); the ServiceFootnotes pattern (marker + text list).

**Out of scope this cycle (recorded as the D42 next-cycle candidates):**
the buy-shelf product-name corpus (buy-mac measured today: "MacBook
\u00A0Pro PROLED\u00A0XDR\u00A0Display", "Studio\u00A0Display XDR", the
five other buy pages unmeasured), the marketing pages' own section heads
("Why Apple is the best place to buy Apple\u00A0Watch.",
"Apple\u00A0Watch essentials.", "All Apple\u00A0Watch accessories"), the
product-page (configurator) h1 forms (the reference's per-product buy
h1s: "Buy iPhone\u00A018\u00A0Pro" NBSP vs "Buy MacBook Neo" regular vs
"Buy MacBook Pro with PROLED XDR Display" a different NAME form), and
the goto/entertainment page corpora. The reference's per-surface
inconsistency is total (the same product NBSP-joined on one surface,
regular on the next) — every surface gets its own measured bytes, never a
canonical form (the s37 lesson, re-confirmed).

### The clone-side model decisions (validated before the plan)

- `StoreRailCard` gains: `footnote?: string` (an end-of-label `<sup>`
  marker), `descFootnote?: string` (an end-of-desc marker),
  `gstApprox?: boolean` (the GST line + ∆ under the catalog-derived
  price), and `labelParts?: readonly (string | { footnote: string })[]`
  (the education card's mid-text ※ — the service-pages ServiceTextPart
  pattern; `label` stays the routing/plain key so slugify, INFO_TITLES
  and the aria name are untouched).
- `PRODUCT_ALIASES` gains the eleven raw-byte keys: "iPhone\u00A018
  \u00A0Pro", "iPhone\u00A018\u00A0Pro - New", "Apple\u00A0Watch Series
  \u00A012", "Apple\u00A0HomeView", "iPhone\u00A0Duo", "Apple Watch
  Ultra\u00A04", "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display",
  "MacBook\u00A0Neo", "iPhone\u00A017", "HomePod\u00A0mini\u00A02 - Green
  - New", "AirPods Max\u00A02 - Orange - Free engraving" — the tripwire
  walk collects the re-byte'd labels and its detector requires exactly
  these (the s37 machinery, unchanged).
- The education/refurb/Apple-Camp label re-bytes keep every slug stable
  (NBSP/U+00AD → "-" in slugify — measured on every changed label; the
  sitemap delta is exactly the TWO de-listed F-18d info slugs).
- The eyebrow fix lands in BOTH places it lives (the store-rails
  literal + `PRODUCT_EYEBROWS["macbook-pro-m6"]`) with both seams' pins
  updated — the shared map move is a D42 refactor candidate, not this
  cycle's drift.
- L1 resolves as a NO-CODE-CHANGE finding on the title itself: the
  reference's own /sg/shop/buy-watch `<title>` is REGULAR ("Buy or Trade
  In Apple Watch - Apple (SG)") while its h1 is NBSP — the clone's regular
  title + NBSP h1 mirrors the reference's own split. The payment is the
  comment reword (the deliberate byte divergence, both forms measured) +
  the stale test quote fix.

### S38-1 (the fix tree — the audit's findings paid, TDD RED first)

- **M1**: the F-17a enumeration comment in site-content.ts names the
  fifth `STORE_CATEGORY_LABELS.watch` consumer (the marketing watch
  page's closing superset band); a byte-exact `textContent()` pin lands
  in marketing.spec.ts (the byte-exact pin class — `toEqual` on raw
  textContent, never `toHaveText` which normalizes).
- **L1**: the route-title.ts header comment states the measured split
  (title regular measured on the reference's own buy-watch `<title>`;
  h1 NBSP measured); `route-title.test.ts:17`'s stale h1 quote fixed.
- **L2**: the four e2e pin comments reworded (reachability pins over a
  whitespace-normalizing matcher; byte parity lives in the unit `toEqual`
  pins + the `allTextContents`/`JSON.stringify` probes).
- **I1**: `CATEGORIES` joins the tripwire's documented exclusions (labels
  feed `NAV_LINKS`' explicit-href rows).
- **I2**: the blanket alias-value pin — every `PRODUCT_ALIASES` value
  resolves through `getProduct` (one loop in nbsp-tripwire.test.ts).
- **I3**: the pool-size comment re-measured after the F-18 landing (the
  walk grows with the re-byte'd labels).

### S38-2 (the feature tree — the F-18 re-model, RED first)

- `src/lib/store-rails.ts`: the eighteen label re-bytes (F-18a/b/c/d/e/f)
  + the eyebrow re-byte + the eleven alias keys + the four `gstApprox`
  flags + the five footnote/descFootnote/labelParts fields +
  `STORE_FOOTNOTES` (the eight-text model, marker + text pairs).
- `src/components/StoreRails.tsx`: the `RailCardFootnote` sup renderer
  (the service-pages `service-fn` pattern), the labelParts renderer, the
  `footnote`/`descFootnote` sups, the GST line ("Includes GST of approx.
  {formatSgd(gstIncluded(basePrice))}.∆"), and the `StoreFootnotes`
  section component (the ServiceFootnotes anatomy).
- `src/lib/category-rails.ts`: the `PRODUCT_EYEBROWS["macbook-pro-m6"]`
  re-byte.
- `src/pages/StorePage.tsx`: `<StoreFootnotes />` after
  `<StorePageQuickLinks />` in the else branch.
- `src/index.css`: `.store-footnotes`/`.store-footnote` (the
  service-footnotes pattern: #f5f5f7 canvas, 12px/1.5, #6e6e73) +
  `.store-fn { font-size: 0.66em; }` — all inside `@layer components`.
- Unit pins RED-first: store-rails.test.ts (the label bytes, the alias
  keys, the GST derivation, the footnote fields, STORE_FOOTNOTES' eight
  texts incl. the ◊ NBSPs + ‡ U+2011s, the sitemap count 590/517),
  category-rails.test.ts (the eyebrow byte), nbsp-tripwire.test.ts (the
  F-18 alias self-check + the pool re-measure), sitemap.test.ts (590/517).
- E2E/smoke re-pins: store-flow.spec.ts (the rail card NBSP forms via
  byte-exact textContent probes where the pin class requires it), the
  smoke.mjs rail-card/footnote probes.

### S38-3..S38-6 (gate, screenshots, docs, commit, push)

- The full clean gate on the final tree (lint → typecheck ×2 → unit →
  build → e2e → smoke → sitemap — the sitemap count-lockstep sweep 592/519
  → 590/517 lands in the same commit).
- The mobile-nav standing verification re-run AFTER the changes (the
  re-open trap check + the route overflow scan + the console check).
- Screenshots: the standing 99 re-captured over the final tree.
- Docs lockstep: README (the counts + the F-18 narrative + the store
  footnotes section), AGENTS + CLAUDE (the counts), DEPLOYMENT (the
  counts + build figures), PAD → v2.27 (the revision block + §7.1 +
  §8.1), SKILL → v2.27.0 (the figures + the §12 s38 lesson: the DOM-card
  vs visual-slot over-count trap — count the SCROLLER SLOTS, not the
  card elements, when measuring a rail's anatomy + Appendix B
  project_state = session 38), reference-investigation D42 (the F-18
  drift record + the next-cycle candidates), worklog Task 150,
  `docs/session_64.md`, `.env.example` re-verified.
- Atomic commits on main (fix tree → feat tree → docs → session log),
  pushed via `docs/ssh_git_wrapper_v3.py --remote
  git@github.com:nordeim/apple-storefront-clone.git` (dry-run first, the
  key shredded after).

## Session 39 (S39) — the per-product name-form corpus cycle (the F-19 product-page h1/title + buy-shelf label re-model + the s38-cycle audit findings paid)

Workspace at HEAD `579e2ff` (the pushed S38 tree + `docs/session_65.md`, the
operator's S38 chat-log paste). Baseline gates re-verified first, all
byte-matching the docs: lint 0 (+3 accepted) · typecheck ×2 · unit 22/432 ·
build 788.35/198.03 kB · e2e 135/135 · smoke 173/173 · sitemap 590/517
(idempotent, zero-delta regeneration). PostgreSQL 17 verified via the
idempotent `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432).

### The audit (read-only subagent, range 9658123..579e2ff): 0C/0H/1M/3L/4I

- **M-1** — three of the eight new STORE_FOOTNOTES bodies (the § TV index 2,
  the ± Music index 3, the † Arcade index 4 — the trial-offer legalese, each
  ~500-700 chars) are pinned NOWHERE: the corpus test pins the markers + the
  texts of indices 0/1/5/6/7 only, and smoke pins footCount===8 + the ◊ text.
  A mis-transcription in the ±/§/† destinations ships with zero detector
  fire — against the pin-the-measured-bytes discipline the other five bodies
  follow.
- **L-1** — the s38 docs sweep left stale CURRENT-STATE figures in contract
  lockstep locations: SKILL Appendix B "Smoke: 163 assertions" (173 — §11 of
  the same file says 173, an internal contradiction) + "Sitemap: 592/519"
  (590/517), SKILL §7 "enumerates 592 routes" (590), SKILL §11 gate comment
  "592/519" (590/517), DEPLOYMENT §1 "592 enumerated routes" (590) + the
  pre-existing "5 per-service pages" (7-item list), "12 products" (35),
  "564 info pages" (517), DEPLOYMENT §29 "592 URLs" (590), and PAD §8.1's
  s37 explanation "the CSS source is unchanged since session 36" — falsified
  by this increment's own +4 CSS rules (`.store-fn` etc.).
- **L-2** — the new F-18i comments in store-rails.ts + StorePage.tsx claim
  the footnotes render on "airpods/accessories" routes: the rails (and the
  footnotes) render ONLY in StorePage's else-branch — the store index + the
  7 per-category accessories views; plain `#/store/airpods` and
  `#/store/accessories` take the if-branch (their own page families) and
  render neither.
- **L-3** — the F-11-era comment on store-rails.test.ts's AirPods-5 card
  still says the Max 2 card "stays info-routed with its measured price — the
  colour-suffix convention": the F-18d landing five lines below re-routed
  that exact card to a product page and dropped its measured price.
- **I-1** — README + the feat commit message say Holiday picks carries
  "five NBSP labels"; the actual count is six (the diff itself is right).
- **I-2** — the sup markers enter the rail-card accessible names — parity
  behavior (the service-pages precedent), no action.
- **I-3** — the gstApprox negative sweep only covers productId cards; a
  future gstApprox on a non-product card would render nothing and escape.
  Cheap hardening: extend the negative sweep to every non-flagged card of
  every rail (all render no GST line).
- **I-4** — StoreFootnotes adds aria-label="Footnotes" (the cited anatomy
  has none) — a small positive deviation, kept.

### The mobile-nav standing verification (390×844, run before the changes)

ALL PASS — the bar geometry byte-equal (logo x=0 w=48, Search@246, Bag@294,
Menu@342, all 48×48 flush right); the menu mounts 11 rows + 11 expanders
(display=block, visibility=visible, top=48); the Mac expansion renders its 3
sections (37 links in the open menu — the 11-row top links + the 26 section
links; the NBSP family rows byte-verified: "MacBook\u00A0Air"/"MacBook\u00A0Pro"/
"Mac\u00A0mini"/"Mac\u00A0Studio" NBSP, "MacBook Neo" regular, measured); a
sub-link navigates (#/product/macbook-air, title updates, menu unmounts);
the re-open trap check PASSES (React-state remount, no Tailwind v4
display-toggling defect); zero horizontal overflow on the 25 standing
routes; zero console errors/warnings.

### The F-19 drift re-measurement (live census, apple.com/sg, 2026-12-01)

The D43 candidates measured live (fresh captures, 1440×900): the six buy
pages' "All models." shelf card labels byte-extracted, all 32 measurable
product configurator pages' h1s + tab titles extracted, the six marketing
pages' h1s + content section heads extracted, and the goto/entertainment
corpora re-measured. THE SCOPE DECISION (the one-arc-per-cycle rule): this
cycle lands the PER-PRODUCT NAME-FORM corpus — the product-page h1/title
forms + the buy-shelf labels (the D43's primary framing); the marketing
section-head corpus + the goto/entertainment corpus + the content gaps are
recorded as the D44 next-cycle candidates (all measured data preserved in
the reference-investigation D43 row).

1. **F-19a — the product-page h1 + tab-title forms (24 pages measured):**
   the reference's own h1s carry "Buy " + per-product NBSP joins; its tab
   titles carry REGULAR forms (the buy-watch title/h1 split precedent,
   extended to every product): "Buy iPhone\u00A018\u00A0Pro" (h1) vs "Shop
   iPhone 18 Pro and iPhone 18 Pro Max" (title); "Buy MacBook Neo" (both
   regular); "Buy MacBook Pro" (h1) vs "Buy MacBook Pro with Liquid Retina
   XDR" (title); "Buy MacBook Pro with PROLED XDR Display" (both regular —
   the catalog name); "Buy Studio\u00A0Display" / "Buy Studio\u00A0Display XDR";
   "Buy iPad\u00A0Air" / "Buy iPad\u00A0mini" (iPad Pro/iPad regular); "Buy
   iPhone\u00A0Duo" / "Buy iPhone\u00A0Air" / "Buy iPhone\u00A017" / "Buy
   iPhone\u00A017e" / "Buy iPhone\u00A016"; "Buy Apple\u00A0Watch Series\u00A012" /
   "Buy Apple\u00A0Watch Ultra\u00A04" / "Buy Apple\u00A0Watch SE\u00A03" / "Buy
   Apple Watch Hermès Series\u00A012" (NBSP ONLY on Series\u00A012) / "Buy Apple
   Watch Hermès Ultra 4" (ALL regular — measured); "Buy Apple\u00A0Vision\u00A0Pro";
   "Buy Apple HomeView" (REGULAR h1 — the inverse of the rail/shelf NBSP
   forms); "Buy Apple\u00A0TV\u00A04K"; "Buy HomePod\u00A0mini\u00A02"; "Buy
   HomePod" (regular); "Buy AirPods\u00A05" / "Buy AirPods\u00A0Pro\u00A03" /
   "Buy AirPods Max 2" (regular). The three clone-only products (WCC,
   AirTag 4-Pack, MagSafe Charger — the reference 404s) carry DERIVED forms
   ("Buy AirPods\u00A05 with Wireless Charging Case" — the family NBSP join;
   the two accessories regular), documented as derived.
2. **F-19b — the buy-shelf product-name corpus (six "All models." shelves):**
   buy-mac: "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display" (3 NBSPs, NO "with" —
   a different NAME form than the product page) + "Studio\u00A0Display XDR"
   (1 NBSP); "MacBook Neo"/"MacBook Air"/"MacBook Pro"/"iMac"/"Mac mini"/
   "Mac Studio"/"Studio Display" stay REGULAR (measured). buy-ipad: ALL
   REGULAR — zero drift. buy-iphone: "iPhone\u00A0Duo", "iPhone\u00A018\u00A0Pro &
   iPhone\u00A018\u00A0Pro Max" (the COMBINED card — the reference's own shelf
   label for its two-Pro family; the clone's single 18 Pro product keeps
   the reference's measured label, the card routes/buys iphone-18-pro),
   "iPhone\u00A017", "iPhone\u00A017e", "iPhone\u00A016"; "iPhone Air" stays
   REGULAR (the inverse of its own h1 NBSP form). buy-watch: "Apple\u00A0Watch
   Series\u00A012" (2 NBSPs); Ultra 4/SE 3/Hermès×2 stay REGULAR. buy-vision:
   "Apple Vision\u00A0Pro" (1 NBSP — Vision REGULAR, only Pro joined). buy-home:
   "Apple\u00A0HomeView" (1 NBSP — the inverse of its regular h1); TV 4K/
   HomePod mini 2/HomePod stay REGULAR. The eyebrows re-measured: ZERO
   drift (every PRODUCT_EYEBROWS entry matches the live shelf tags).
3. **D44 next-cycle candidates (measured, recorded in the D43 row):** the
   marketing section-head corpus (watch h1 "Apple\u00A0Watch", vision h1
   "Apple\u00A0Vision\u00A0Pro", mac "Unlock the world of\u00A0Apple.", iphone's
   hero tile heads "iPhone\u00A0Duo"/"iPhone\u00A018\u00A0Pro" + line-up tile names
   "iPhone\u00A0Air"/"iPhone\u00A017"/"iPhone\u00A017e"/"iPhone\u00A016" + "Upgrade
   to\u00A0iPhone." + the feature-card labels "Apple\u00A0Trade\u00A0In"/"Apple\u00A0Store
   App", watch's "Why Apple is the best place to buy Apple\u00A0Watch."/
   "Apple\u00A0Watch essentials."/"Made for each\u00A0other."/"Apple\u00A0Watch" band,
   vision's "New powerful M5\u00A0chip and comfortable\u00A0Dual\u00A0Knit\u00A0Band."/
   "Take a closer\u00A0look."/"Explore Apple\u00A0Vision\u00A0Pro accessories."/"…for\u00A0developers.",
   home's "Why Apple is the best place to shop Apple\u00A0Home."/"Get to know
   Apple\u00A0Home." — with the MARKETING_INFO_LABELS slug-stability cascade
   verified first: slugify folds NBSP and regular space to the same "-"); the
   goto/entertainment corpora (the trade-in hero's INLINE Footnote◊ sup
   anatomy — one paragraph, visuallyhidden "\u00A0Footnote\u00A0" + the ◊ sup —
   vs the clone's separate footnote paragraph; the entertainment hero's 3
   NBSPs "Spatial\u00A0Audio"/"here\u00A0—"/"on\u00A0Apple"; the section name "Apple\u00A0TV";
   the music subheadAfter " Zero\u00A0ads."; the TV/arcade subhead NBSPs;
   "Apple\u00A0Fitness+" H2); the content gaps (the iphone/watch/home marketing
   pages' "New (RED) collection." sections; the watch shelf's (RED) card —
   a 6-card shelf vs the clone's 5; the iPhone 18 Pro Max catalog question).

### The clone-side model decisions (validated before the plan)

- NEW seam `src/lib/product-display.ts`: `PRODUCT_BUY_NAMES` (the
  Partial<Record<id, name-form>> overrides — 20 entries: the 19 measured
  NBSP/different forms + the derived WCC form; every value's
  NBSP-normalized form equals its product's catalog name — the anti-typo
  guard) + `buyDisplayName(product)` (default: the catalog name);
  `PRODUCT_TITLE_OVERRIDES` (2 entries: iphone-18-pro "Shop iPhone 18 Pro
  and iPhone 18 Pro Max", macbook-pro "Buy MacBook Pro with Liquid Retina
  XDR") + `productPageTitleBase(product)` (default: `Buy ${product.name}`).
  The h1 renders `Buy {buyDisplayName(product)}`; the tab title derives
  from `productPageTitleBase` — the reference's own title/h1 byte split
  (titles regular, h1s NBSP) mirrored per product, the buy-watch precedent
  extended and documented in the route-title comment.
- `src/lib/category-rails.ts`: `PRODUCT_SHELF_NAMES` (the Partial overrides
  — 10 entries, PRODUCT_EYEBROWS' pattern beside it) consumed by
  `categoryProductCards` — `label: PRODUCT_SHELF_NAMES[product.id] ??
  product.name`; the href/productId/buyHref/price derivations unchanged
  (the label is display-only; the aria name carries the NBSP form, as the
  reference's own shelf does).
- `PRODUCT_ALIASES` gains 13 raw-byte keys: "iPhone\u00A017e", "iPhone\u00A016",
  "Studio\u00A0Display XDR", "iPhone\u00A0Air", "Studio\u00A0Display", "iPad\u00A0Air",
  "iPad\u00A0mini", "Apple\u00A0Watch SE\u00A03", "Apple Watch Hermès Series\u00A012",
  "Apple\u00A0Vision\u00A0Pro" (distinct from the chip's "Apple Vision\u00A0Pro"),
  "AirPods\u00A05 with Wireless Charging Case", "AirPods\u00A0Pro\u00A03" + the
  combined "iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max" (its normalized
  form is not a canonical name so the detector cannot fire on it, but the
  alias keeps findProductId resolving + the blanket value pin covering it).
  The tripwire walk grows the new seam (Object.values(PRODUCT_BUY_NAMES) —
  the CATEGORY_RAILS walk already carries the shelf labels) + the F-19
  alias self-check; the pool re-measured after the landing.
- The ProductPage's other name surfaces stay REGULAR (the clone's own
  surfaces, no reference counterpart measured): "Choose your X" h2, the
  "Added X to your Bag" status, the bag rows, the search results — the
  catalog canonical names (documented in the plan + the seam comment).
- L-1's docs corrections are one-line edits at the seven stale locations
  (+ DEPLOYMENT §1's pre-existing "5 per-service"/"12 products"/"564 info"
  staleness, paid while there); L-2/L-3 are comment rewords; M-1 is the
  three missing byte-exact body pins; I-1 is the README count fix; I-3 is
  the cheap negative-sweep extension.

### S39-1 (the fix tree — the audit's findings paid, TDD RED first)

- **M-1**: store-rails.test.ts gains the three byte-exact body pins
  (STORE_FOOTNOTES[2]/[3]/[4] `.text` — `toEqual` on the full measured
  strings, the diamond-text pin class).
- **L-1**: SKILL Appendix B 163→173 + 592/519→590/517; SKILL §7 592→590;
  SKILL §11 gate comment 592/519→590/517; DEPLOYMENT §1 592→590 + "5
  per-service pages"→the 7-item reality + "12 products"→35 + "564 info
  pages"→517; DEPLOYMENT §29 592→590; PAD §8.1's stale "unchanged since
  session 36" clause → the s38 F-18 growth statement.
- **L-2**: the store-rails.ts + StorePage.tsx F-18i comments reworded to
  "the store index + the seven per-category accessories views" (drop the
  "airpods/accessories" claim).
- **L-3**: the store-rails.test.ts F-11-era parenthetical reworded to the
  F-18d re-measurement ("the colour-suffix info-routing was re-measured as
  drift at F-18d — see below").
- **I-1**: README's "five NBSP labels" → six.
- **I-3**: the gstApprox negative sweep extends to every non-flagged card
  of every rail (no GST line renders).

### S39-2 (the feature tree — the F-19 re-model, RED first)

- `src/lib/product-display.ts` (NEW): the 20 buy-name overrides + the 2
  title overrides + the two derivation helpers (the header comment carries
  the full measured corpus + the derived-forms documentation).
- `src/lib/route-title.ts`: the product case routes through
  `productPageTitleBase` + the comment block documents the measured
  title/h1 byte split per product.
- `src/pages/ProductPage.tsx`: the h1 renders `Buy {buyDisplayName(product)}`.
- `src/lib/category-rails.ts`: `PRODUCT_SHELF_NAMES` (10 entries) consumed
  by `categoryProductCards`.
- `src/lib/store-rails.ts`: the 13 new PRODUCT_ALIASES keys.
- Unit pins RED-first: product-display.test.ts (NEW — the SHAPE pins on
  both maps, the byte-exact forms, the dead-key guards, the
  normalized-equals-catalog-name anti-typo guards with the combined-label
  exception documented, the title-base derivation), route-title.test.ts
  (the product titles incl. the two overrides + the byte-split comment),
  category-rails.test.ts (the shelf label byte pins + the negative pins —
  the regular labels stay catalog forms), nbsp-tripwire.test.ts (the new
  seam's walk call + the F-19 alias self-check + the pool re-measure).
- E2E/smoke re-pins: store-flow.spec.ts's two product h1 pins updated to
  the "Buy X" accessible-name forms; smoke.mjs's 8 product-heading pins
  updated to the "Buy X" forms + the F-19 byte-exact probes (the h1 corpus
  + the shelf label corpus via JSON.stringify, the F-18a probe class).

### S39-3..S39-6 (gate, screenshots, docs, commit, push)

- The full clean gate on the final tree (lint → typecheck ×2 → unit →
  build → e2e → smoke → sitemap — the sitemap delta predicted ZERO: no
  label-derived slug changes (the shelf/buy labels never feed slugify;
  slugify folds NBSP anyway), verified by regeneration diff).
- The mobile-nav standing verification re-run AFTER the changes (the
  re-open trap check + the route overflow scan + the console check).
- Screenshots: the standing 99 re-captured over the final tree.
- Docs lockstep: README (the F-19 narrative + any count changes), AGENTS +
  CLAUDE + DEPLOYMENT (the counts + build figures), PAD → v2.28 (the
  revision block + §7.1 + §8.1), SKILL → v2.28.0 (the figures + the §12
  s39 lesson + Appendix B project_state = session 39),
  reference-investigation D43 (the F-19 drift record + the D44 next-cycle
  candidates with ALL the measured marketing/goto/entertainment data),
  worklog Task 151, `docs/session_66.md`, `.env.example` re-verified.
- Atomic commits on main (fix tree → feat tree → docs → session log),
  pushed via `docs/ssh_git_wrapper_v3.py --remote
  git@github.com:nordeim/apple-storefront-clone.git` (dry-run first, the
  key shredded after).

## Session 40 — the marketing + goto/entertainment name-form corpus cycle (S40)

The operator's standing review prompt (the 24th renewal): refresh (HEAD
`bf62f2f` = the pushed session-39 tree + `docs/session_67.md`) → baseline
gates re-verified GREEN byte-matching the docs (lint 0+3 · typecheck ×2 ·
unit 23/445 · build 790.28/198.61 kB · e2e 135/135 · smoke 185/185 ·
sitemap 590/517 idempotent zero-delta) → rootless PostgreSQL 17 verified
via the idempotent `docs/setup_pg_z.sh` → audit the session-39 increment
(read-only subagent, range `579e2ff..2db1b55`, skills/ excluded:
**0C/0H/1M/3L/4I**) → mobile-nav standing verification (pre-change run:
ALL PASS — geometry byte-equal, NBSP family rows byte-verified, 37 menu
links, re-open trap clear, zero overflow on 25 routes, zero console
errors) → the D44 census re-measured live (all forms re-verified 2026-12-01
+ the newly-measured extensions below) → this plan, validated against the
codebase before execution.

### The audit's findings (the s39-cycle audit, 0C/0H/1M/3L/4I)

- **M-1** — PRODUCT_SHELF_NAMES is a duplicated seam: two byte-identical
  10-entry maps, the consumed copy in `category-rails.ts:109-120`, a
  production-dead copy in `product-display.ts:73-92` (imported only by its
  own spec) — while README/PAD/SKILL present product-display.ts as THE
  seam ("the shelf card labels … via the product-display seam"). Two
  homes with no cross-copy identity pin = silent future divergence.
- **L-1** — PAD §11's sitemap row still carries the pre-s38 figures
  ("592 URLs … 519 info"; measured 590/517).
- **L-2** — PAD §11's catalog row says "30 products" (measured 35) + the
  same table's line counts are stale (route-title 112→126, store-rails
  366→583, category-rails 404→444, catalog 946→1054, sitemap 90→current).
- **L-3** — five of the seven product-page h1 e2e pins remain on the
  pre-F-19 bare-name forms (store-flow.spec.ts:449/491/533/584/633 —
  they pass via getByRole whitespace normalization but no longer express
  the measured "Buy X" h1s).
- **I-1** — the tripwire's F-19 alias self-check list omits the two
  two-join forms ("Apple␣Watch Ultra␣4"/"HomePod␣mini␣2" — covered by the
  exhaustive walk, not the list).
- **I-2** — "CSS 86,131 bytes" is a character count (86,135 UTF-8 bytes)
  at PAD:54/121/2297, DEPLOYMENT:9, SKILL:1162.
- **I-3** — product-display.ts's header "Both maps are PARTIAL overrides"
  is ambiguous over three exported maps (BUy/SHELF + TITLE_OVERRIDES).
- **I-4** — positive assurance: no unguarded lookups, `??` fallbacks
  everywhere, no crash paths (verified by the auditor — no action).

### The F-20 corpus (the D44 candidates, byte-measured live 2026-12-01)

The one-arc-per-cycle scope decision: **F-20 = the marketing + goto/
entertainment NAME-FORM corpus** (the recorded D44 (1)+(2), plus the
same-class extensions today's census measured on the same surfaces: the
watch/home line-up tiles, the accordion heads, the Revolutionary head,
the entertainment names/subheads). The content gaps ((RED) sections, the
watch shelf's (RED) card, the Pro Max question), the closing-directory
corpus, the row-copy corpus, and the <br> anatomies are recorded as D45
below (the directories' full link lists beyond the first 10 are
UNMEASURED — the next cycle measures the FULL surfaces before landing).

**F-20a — the marketing name-form corpus (marketing-pages.ts, 40
re-bytes; `title` fields stay REGULAR — the measured title/h1 split):**

1. h1s (2): watch "Apple Watch"→"Apple␣Watch"; vision "Apple Vision
   Pro"→"Apple␣Vision␣Pro" (the reference's titles "Apple Watch - Apple
   (SG)"/"Apple Vision Pro - Apple (SG)" stay regular — the clone's
   MARKETING_PAGE_TITLES match already).
2. Section heads (14): mac "Unlock the world of␣Apple."; iphone
   "Upgrade to␣iPhone."; watch "…best place to buy Apple␣Watch.", "Apple␣Watch
   essentials.", "Made for each␣other." + the final directory heading
   "Apple␣Watch"; vision "New powerful M5␣chip and comfortable␣Dual␣Knit␣Band.",
   "Take a closer␣look.", "Explore Apple␣Vision␣Pro accessories.",
   "An exciting new platform. A world of new opportunities for␣developers.",
   "Revolutionary dual‑chip performance. Now␣powered by M5."; home
   "…best place to shop Apple␣Home.", "Get to know Apple␣Home." (the
   statement heading) + the statement's first paragraph "Get to know
   Apple␣Home.".
3. Chapternav labels (6, iphone): "iPhone␣Duo"/"iPhone␣18␣Pro"/
   "iPhone␣Air"/"iPhone␣17"/"iPhone␣17e"/"iPhone␣16".
4. Hero card headlines (2, iphone): "iPhone␣Duo"/"iPhone␣18␣Pro".
5. Line-up tile names (12): iphone the same six NBSP forms; watch
   "Apple␣Watch Series 12"/"Apple␣Watch Ultra 4"/"Apple␣Watch SE 3"
   (Apple␣Watch joined, the model words REGULAR — measured); home
   "Apple␣HomeView"/"Apple␣TV␣4K"/"HomePod␣mini␣2" ("HomePod" stays —
   single word).
6. Valueprops row titles (5): iphone "Apple␣Trade␣In" ×2 +
   "Apple␣Store App" ×2; home "Apple␣Store App" (the reference's
   mac/ipad/watch rows stay REGULAR — measured; the clone matches).
7. Continuity accordion heads (5): mac "Mac and Apple␣Watch"; iphone
   "iPhone and Apple␣Watch"; watch "Apple␣Watch and␣iPhone", "Apple␣Watch
   and␣AirPods", "Apple␣Watch and Apple␣Fitness+" (the ipad/mac/iPhone
   "and Mac/iPhone/AirPods" heads stay regular — measured).

**F-20b — the goto/entertainment corpora (9 re-bytes + 1 restructure):**

8. `route-title.ts` GOTO_PAGE_TITLES["trade-in"]: "Apple Trade
   In"→"Apple␣Trade␣In" (the reference's title "Apple␣Trade␣In - Apple
   (SG)" — measured; the INVERSE of F-19a's regular-title pattern).
9. The trade-in hero restructure (goto-pages.ts + GotoSections.tsx): the
   reference ships ONE second paragraph "Simply start with a visit to
   our partner website for a trade-in estimate." + an INLINE sup
   (`<sup><span class="visuallyhidden">␣Footnote␣</span>◊</sup>`) + " If
   your device isn't eligible for credit, we'll recycle it for free.
   It's a win-win for you and the planet." — vs the clone's separate
   `footnote` paragraph. The model: intro (the "With Apple Trade In…"
   paragraph, ending at "…precious resources.") + the structured hero
   footnote { lead, label "\u00A0Footnote\u00A0", marker "◊", continuation
   " If your device…" }; the GotoHero renders the second paragraph with
   the inline sup (the F-18h RailCardFootnote pattern, the clone's
   sr-only class standing in for visuallyhidden).
10. Entertainment (7): the intro's "Spatial␣Audio"/"here␣—"/"on␣Apple";
    the Fitness+ section name "Apple␣Fitness+" (the TV name
    "Apple␣TV" is ALREADY NBSP — verified); music's subheadAfter "
    Zero␣ads."; TV's subhead "Apple␣Originals"; arcade's subhead
    "Apple␣Games app".

### S40-1 (the fix tree — the audit's findings paid, TDD first)

- **M-1**: category-rails.ts deletes its PRODUCT_SHELF_NAMES literal and
  imports the map from product-display.ts (the single home the docs
  already claim); the tripwire walk's import follows; a new identity
  guard pins the consumed label set (the category-rails.test.ts label
  pins already pin the rendered behavior — they stay).
- **L-1/L-2**: PAD §11 refreshed (sitemap 590/517; products 35; the line
  counts route-title 126 / store-rails 583 / category-rails 444 /
  catalog 1054 / sitemap current — M-1's import changes category-rails'
  count by −12: re-measure on the final tree).
- **L-3**: the five store-flow.spec.ts h1 pins updated to the "Buy X"
  forms (the measured h1s).
- **I-1**: the tripwire self-check list grows the two two-join forms.
- **I-2**: "86,131 bytes"→"86,131 characters" at PAD:54/121/2297,
  DEPLOYMENT:9, SKILL:1162 (historical session logs stay as-is).
- **I-3**: the product-display.ts header reworded ("Both partial-override
  maps (BUY/SHELF)").

### S40-2 (the feature tree — F-20, RED first)

- The RED pins (unit): marketing-pages.test.ts (the 40 re-bytes — the
  h1/head/chapternav/tile/row/accordion corpus pins, byte-exact
  toEqual); route-title.test.ts (the goto trade-in title); goto-pages
  .test.ts (the hero restructure: the intro split + the structured
  footnote fields); entertainment-page.test.ts (the 7 re-bytes); the
  tripwire pool re-measure + the walk's collected-field audit (the
  collector reads label/name/title/headline — the `heading`/`h1` fields
  are NOT collected: the pool delta comes from the tile `name`s + row
  `title`s; re-measure and pin the new figure).
- The RED pins (e2e/smoke): store-flow L-3 (paid in S40-1);
  marketing.spec.ts the 7 form pins (vision h1, M5 chip, explore-acc,
  developers, the accordion expander, the two home tiles); goto.spec.ts
  the two title pins + the hero structure pins; entertainment.spec.ts
  the names toEqual (Fitness+ NBSP) + the TV subhead + the music
  subheadAfter pins; smoke.mjs the goto trade-in title pin (exact ===)
  + the marketing/goto/entertainment probes re-checked (hasText
  normalizes — only exact ===/toEqual pins are load-bearing).
- The GREEN model changes: the 40 marketing re-bytes + the route-title
  re-byte + the trade-in hero restructure (the model fields + the
  GotoHero renderer + the .goto-hero-footnote CSS in @layer components
  if needed) + the 7 entertainment re-bytes.
- The slug-stability prediction: ZERO sitemap delta (no re-byted label
  feeds slugify — the chapternav/tile/row/head fields are display-only;
  the info-routed labels are untouched; verified by the
  MARKETING_INFO_LABELS set-equality guard staying green + the sitemap
  regeneration diff).

### S40-3..S40-6 (gate, screenshots, docs, commit, push)

- The full clean gate on the final tree (lint → typecheck ×2 → unit →
  build → e2e → smoke → sitemap idempotence) + the mobile-nav standing
  verification re-run AFTER the changes (fresh dev server).
- Screenshots: the standing 99 re-captured over the final tree.
- Docs lockstep: README (the F-20 narrative + the counts), AGENTS +
  CLAUDE + DEPLOYMENT (the counts + build figures), PAD → v2.29 (the
  revision block + §11 refresh + §8.1), SKILL → v2.29.0 (the figures +
  the §12 s40 lesson + Appendix B project_state = session 40),
  reference-investigation D44 (the F-20 drift record + the D45
  candidates with ALL today's measured data), worklog Task 152,
  `docs/session_68.md`, `.env.example` re-verified.
- Atomic commits on main (fix tree → feat tree → docs → session log),
  pushed via `docs/ssh_git_wrapper_v3.py --remote
  git@github.com:nordeim/apple-storefront-clone.git` (dry-run first, the
  key shredded after).

### The D45 candidates (recorded with today's measured data)

1. **The closing-directory corpus** (mac "MacBook␣Air"/"MacBook␣Pro"/
   "Mac␣mini"/"Mac␣Studio"; ipad "iPad␣Pro"/"iPad␣Air"/"iPad␣mini"/
   "Apple␣Pencil"/"Compare␣iPad"; watch "Explore All Apple␣Watch"/
   "Apple␣Watch␣Nike"/"Apple␣Watch␣Hermès"/"Why Apple␣Watch"/"Shop
   Apple␣Watch"; home "Apple␣TV␣4K"; the iphone directory ALL REGULAR —
   the inverse of its own NBSP chapternav) — CAUTION: today's census cut
   at the first 10 links per directory; the next cycle measures the FULL
   directories before landing.
2. **The valueprops row-copy corpus** (the reference ships two-sentence
   copies — the clone's are first-sentence-only — with NBSP forms: mac
   "and␣educators"/"Personal␣Setup"/"and␣more"/"and␣pickup"/"Apple␣Store";
   ipad "Apple␣Trade␣In"/"for␣free"/"mix␣of"/"and␣numbers"/"around␣you";
   iphone the full set incl. "up␣to 24␣months"/"Personal␣Setup"/
   "Apple␣Store"/"␣to␣shop"; watch "Apple␣Watch¹"/"Apple␣Store"/
   "new␣features"; home "Apple␣HomeView"/"a␣Specialist"/"Apple␣Store") — a
   CONTENT extension + the NBSP corpus, measured per page.
3. **The statement/essential-card copy corpus** (home's statement
   paragraphs: "living␣space", "Apple␣Home devices", "HomePod␣mini␣2",
   "Apple␣TV␣4K", "Apple␣HomeView", "Siri␣AI" ×2).
4. **The <br> anatomies**: the "Why Apple is the best…" h2s (mac
   `<span>Why Apple is the best<br>place to shop Mac.</span>`; watch
   "best <br>place to buy Apple␣Watch."; home "best <br
   class=\"large\"><br class=\"medium\"> place") + the entertainment
   storage line's two `<br class=\"large\">` + the `*` footnote marker
   (`<span class="footnote footnote-supglyph"><a href="#footnote-0"
   aria-label="Footnote *">*</a></span>`).
5. **The content gaps**: the iphone/watch/home "New (RED) collection."
   sections (the clone lacks them entirely), the watch shelf's (RED)
   card ("Apple Watch Series 12 with Sport Band (RED)" — the reference's
   6-card shelf vs the clone's 5), the iPhone 18 Pro Max catalog
   question (the reference sells both Pro models; the clone's shelf card
   carries the combined label over its single product).
6. **The visuallyhidden compare labels** (the reference's iphone
   compare links carry REGULAR "iPhone Duo"/"iPhone 18 Pro" + NBSP
   "iPhone␣Duo"/"iPhone␣18␣Pro" twins).

## Session 41 — the closing-directory re-model cycle (S41)

The operator's standing review prompt (the 25th renewal): refresh (HEAD
`6e25262` = the pushed session-40 tree + `docs/session_68.md` +
`docs/session_69.md`, the S40 session log pair) → baseline gates re-verified
GREEN byte-matching the docs (lint 0+3 · typecheck ×2 · unit 23/450 · build
790.79/198.76 kB · e2e 135/135 · smoke 191/191 · sitemap 590/517 idempotent
zero-delta) → rootless PostgreSQL 17 verified via the idempotent
`docs/setup_pg_z.sh` → audit the session-40 increment (read-only subagent,
range `bf62f2f..2e31b53`, skills/ excluded: **0C/0H/0M/1L/2I** — pure
re-bytes verified byte-pure, the increment unusually disciplined) →
mobile-nav standing verification (pre-change run: ALL PASS — bar geometry
byte-equal at 48px, menu opens 11 rows/11 expanders, the Mac section expands
26 links with the NBSP family rows byte-verified "MacBook␣Air"/"MacBook␣Pro",
sub-nav works, the re-open trap CLEAR after both navigate and close, zero
overflow on 25 routes, zero console errors) → the D45 census measured live
per the caution note (the FULL directories, all 5 pages, char-code marking)
→ this plan, validated against the codebase before execution.

### The audit's findings (the s40-cycle audit, 0C/0H/0M/1L/2I)

- **L-1** — the orphaned `.goto-footnote` CSS rule (`src/index.css:661`):
  the F-20b trade-in hero restructure deleted the rule's only consumer (the
  old footnote paragraph) — no `className="goto-footnote"` remains anywhere
  in `src/`. Dead CSS that also inflates the lockstep-pinned CSS figure.
- **I-1** — `src/lib/goto-pages.test.ts:57,59`: the F-20b test comments
  describe the trade-in sup marker as "\u25C8" (◈) but the pinned data, the
  model, the renderer, and the live DOM all carry **\u25CA** (◊) — \u25C8 is
  the store footnotes family's marker. Comment-only, but a future-confusion
  risk between the two measured diamond markers.
- **I-2** — `src/lib/store-rails.ts:197-198`: the F-20 alias-entry comment
  justifies the three watch-tile aliases with "the tile labels reach
  findProductId through the search seam's label surface" — they don't
  (MARKETING_PAGES tiles carry explicit hrefs; searchCatalog never matches
  tile labels). The entries are required by the NBSP tripwire walk (the tile
  names enter the walked label pool and fire the detector un-aliased).

### The F-21 arc (the closing-directory re-model — the D45 candidate (1), FULL-measured)

The scope decision: the D44 caution note ("the census cut at the first 10
links per directory; the next cycle measures the FULL directories first") is
now paid — the full-directory census (all 5 pages, three passes, char-code
marking) reveals the surface is NOT a name-form-only re-byte: the reference
ships a **grouped, large-type directory** the clone models as a flat
small-type strip. All data below measured live 2026-12-01 (desktop 1440 /
tablet 834+1024 / mobile 390; the responsive breakpoints pinned by scan:
3-col ≥1069 · 1+2 at 734–1068 · stacked ≤733 — Apple's standard set).

**The structural discovery (the dominant visual gap):** the reference's
closing directory = a VISIBLE h2 (48px/600/#1d1d1f — the clone renders the
h2 sr-only) + three group columns, each an `h3` (17px/400/#6e6e73, mb 14px)
+ a vertical stack of BIG links (28px/600/#333336/32px-lh, hover → #000 no
underline; the clone renders 14px/400 links in a flat row-flow grid) inside
`nav[display:table]` (column padding-right 88px desktop / 44px tablet);
section bg **#fafafc** (clone: #f5f5f7) with the section CONTIGUOUS to the
previous section (gap 0; the clone ships `margin-top: 72px`).

**The group shapes (3 groups per page; headings measured with the
iphone "Explore␣iPhone" NBSP; link lists byte-marked, ␣ = NBSP):**

- **mac** — h2 "Mac": [Explore Mac] Explore All Mac / MacBook Neo /
  MacBook␣Air / MacBook␣Pro / iMac / Mac␣mini / Mac␣Studio / Displays /
  Compare Mac / Switch from PC to Mac · [Shop Mac] Shop Mac / Mac
  Accessories / Apple Trade In / Financing / Personal Setup · [More from
  Mac] Mac Support / AppleCare / macOS 27 / Apple Intelligence and Siri /
  Apps by Apple / Apple Creator Studio / Better with iPhone / iCloud+ /
  Mac for Business / Education / Apple at Work — 10/5/11 = 26 links.
- **ipad** — h2 "iPad": [Explore iPad] Explore All iPad / iPad␣Pro /
  iPad␣Air / iPad / iPad␣mini / Apple␣Pencil / Keyboards / Compare␣iPad ·
  [Shop iPad] Shop iPad / iPad Accessories / Apple Trade In / Financing /
  Personal Setup · [More from iPad] iPad Support / AppleCare / iPadOS 27 /
  Apple Intelligence and Siri / Apps by Apple / Apple Creator Studio /
  iCloud+ / Education / Apple at Work — 8/5/9 = 22 links.
- **iphone** — h2 "iPhone": [Explore␣iPhone] Explore All iPhone / iPhone
  Duo / iPhone 18 Pro / iPhone Air / iPhone 17 / iPhone 17e / iPhone 16 /
  Compare iPhone / Switch from Android · [Shop iPhone] Shop iPhone / iPhone
  Accessories / Apple Trade In / Financing / Personal Setup · [More from
  iPhone] iPhone Support / AppleCare / iOS 27 / Apple Intelligence and
  Siri / Apps by Apple / iPhone Privacy / Better with Mac / iCloud+ /
  Wallet, Pay / Apple at Work — 9/5/10 = 24 links, ALL regular (the inverse
  of its own NBSP chapternav), the NBSP lives in the group HEADING.
- **watch** — h2 **"Apple␣Watch"** (NBSP — the clone ships "Apple Watch"):
  [Explore Watch] Explore All Apple␣Watch / Apple Watch Series 12 / Apple
  Watch Ultra 4 / Apple Watch SE 3 / Apple␣Watch␣Nike / Apple␣Watch␣Hermès /
  Compare Watch / Why Apple␣Watch · [Shop Watch] Shop Apple␣Watch / Apple
  Watch Straps / Apple Watch Accessories / Apple Trade In / Financing /
  Personal Setup · [More from Watch] Apple␣Watch Support / AppleCare /
  watchOS 27 / Apple Watch For Your Kids / Apps by Apple / Apple Fitness+ /
  Education — 8/6/7 = 21 links (the family-name links stay REGULAR — the
  inverse of the rail/join forms).
- **home** — h2 "Home": [Explore Home] Explore Home / Apple HomeView /
  Apple␣TV␣4K / HomePod / HomePod mini 2 · [Shop Home] Shop Home / Shop
  Home Accessories / Personal Setup · [More from Home] Home Support /
  AppleCare for Apple TV / AppleCare for HomePod / Apple␣TV app / Apple TV
  / Home app / Apple Music / AirPlay — 5/3/8 = 16 links.
- **vision** — the reference ships NO closing directory (verified: no
  Index/index-groups nav on /sg/vision/) — the clone's vision page ships
  none either: NO change.

The clone's five flat link lists already match the reference's full lists
1:1 in order and href routing (26/22/24/21/16) — only the group structure,
the typographic scale, the bg, the padding, and the 17 NBSP link forms + 1
NBSP h2 + 1 NBSP group heading differ (19 re-bytes total).

**The responsive model (measured per breakpoint):**

- Section padding (top=bottom): desktop ≥1069: 144px (mac/ipad/iphone/
  watch), **112px (home)** · tablet 734–1068: 120px (four), **96px (home)**
  · mobile ≤733: 112px (four), **56px (home)** — two variants, the home
  page is the compact one on every breakpoint.
- h2: 48px desktop / 40px tablet / 32px mobile (600 weight, #1d1d1f; ls
  -0.144px desktop · normal tablet · 0.128px mobile; lh ≈1.0835em).
- h2→groups gap: desktop 48px (mac/ipad/watch) / **18px (iphone/home)** ·
  tablet 40px / **10px** · mobile ≈2px — the two header-structure variants
  (the reference's own hgroup vs header-group structures), stable across
  re-measures.
- h3: 17px/mb 14px (desktop+tablet) / 14px/mb 11px (mobile), 400, #6e6e73.
- Links: 28px/32px-lh/ls 0.196px desktop · 24px/28px/0.216px tablet ·
  21px/25px/0.231px mobile (600, #333336, hover #000, NO underline).
- li: mb 11px/mt -1px desktop · mb 9px tablet · mb 8px mobile.
- Column layout: 3-col ≥1069 (groups auto-width, adjacent, padding-right
  88px) · **1+2 at 734–1068** (group 1 full row; groups 2+3 side by side,
  padding-right 44px) · stacked ≤733 (padding-right 0; the group-gap 35px
  for mac/ipad/watch / **26px for iphone/home** — the same variant axis as
  the h2 gap).

**The re-model (TDD, RED first):**

1. **Model** (`src/lib/marketing-pages.ts`): the `directory` section type
   grows `groups: readonly { heading: string | null; links: readonly
   { label: string; href: string }[] }[]` (replacing the flat `links`) +
   the two measured variant fields `pad?: "default" | "compact"` (home:
   compact — 112/96/56 vs 144/120/112) and `gap?: "default" | "compact"`
   (iphone/home: compact — 18/10/26 vs 48/40/35); the 17 link re-bytes +
   the h2 "Apple␣Watch" + the group heading "Explore␣iPhone" land in the
   measured forms; every href stays byte-identical (26/22/24/21/16 —
   the routing rows F-9/F-10 pin stay green through the re-shape).
2. **Renderer** (`src/components/MarketingSections.tsx`): MarketingDirectory
   renders the h2 VISIBLE + the groups as h3-headed columns (nav-free — a
   plain flex-wrap container: groups auto-width, the wrap naturally
   reproduces 1+2 at tablet when group 1 goes basis 100%, stacked block on
   mobile), the variant classes `marketing-directory-pad-compact` /
   `marketing-directory-gap-compact` from the model fields.
3. **CSS** (`src/index.css`): the `.marketing-directory*` family re-write
   to the measured scale (bg #fafafc, no margin-top, padding per variant,
   h2 48/40/32, h3 17/17/14, links 28/24/21 at 600, li margins, column
   padding-right 88/44/0, the mobile group-gap 35/26); the audit's L-1
   deletion (`.goto-footnote`) lands in the same CSS tree — the CSS
   figure re-measured for the lockstep sweep.
4. **Unit RED pins** (`src/lib/marketing-pages.test.ts`): the `everyHref`
   walker re-shapes (`section.groups → group.links`); the F-9/F-10 routing
   pins re-shape (`directory.groups.flatMap(g => g.links)`); the NEW F-21
   corpus block pins the group shapes (per page: the heading triplet, the
   per-group link lists byte-exact incl. the NBSP forms, the variant
   fields) + the h2 forms ("Apple␣Watch" NBSP pinned; the vision page's
   directory ABSENCE pinned: zero `directory` sections on vision).
5. **e2e** (`tests/e2e/marketing.spec.ts`): the directory pins extend —
   the 26-listitem count stays (all groups render), the group headings
   pin per page ("Explore Mac"/"Shop Mac"/"More from Mac"; iphone's
   "Explore␣iPhone" byte-pinned), the watch h2 "Apple␣Watch" pinned.
6. **Smoke** (`tests/e2e/smoke.mjs`): the F-21 byte-exact probes (the
   F-19/F-20 probe pattern): the mac/ipad/watch/home directory group
   arrays + the NBSP link forms + the iphone regular-inverse probe.
7. **Tripwire** (`src/lib/nbsp-tripwire.test.ts`): the pool re-measured
   (the 109 directory labels re-byted in place — count unchanged → 3171
   predicted); the detector CANNOT fire on the composite forms ("Explore
   All X"/"Compare X"/"Why X"/"Shop X"/"X Support" never match canonical
   product names) and every family-name form already resolves through
   PRODUCT_ALIASES (verified: "MacBook␣Air"/"MacBook␣Pro"/"Mac␣mini"/
   "Mac␣Studio"/"iPad␣Pro"/"iPad␣Air"/"iPad␣mini"/"Apple␣TV␣4K"/
   "HomePod␣mini␣2" — the F-18/F-19 alias map covers them; "Apple␣Pencil"
   names no catalog product so it cannot fire); the F-21 alias self-check
   joins the list only if the walk proves a missing alias (the F-19/F-20
   precedent — let the detector speak first).
8. **Sitemap stability**: slugify collapses NBSP (`[^a-z0-9]+` → "-") so
   every re-byted label keeps its slug — predicted 590/517 ZERO delta
   (the MARKETING_INFO_LABELS set-equality guard stays green: the guard
   matches labels to slugs, NBSP-stable; the INFO_TITLES keep their
   current forms — the info page titles are their own measured surface,
   not this arc's).

### Recorded next-cycle candidates (D46) — unchanged except the closing-directory entry is now PAID

1. ~~The closing-directory corpus~~ **PAID by F-21** (the full measurement
   + the re-model above). The vision-page directory ABSENCE verified
   (the reference ships none — the clone matches).
2. **The valueprops row-copy corpus** (unchanged from D45 (2)).
3. **The statement/essential-card copy corpus** (unchanged from D45 (3)).
4. **The <br> anatomies** (unchanged from D45 (4)).
5. **The content gaps** (unchanged from D45 (5)) + **the home chapternav
   structural gap, now FULLY MEASURED**: the reference's home chapternav
   ships 7 chips — "Apple␣HomeView"+New · "Apple␣TV␣4K"+New ·
   "HomePod␣mini␣2"+New · "HomePod" · "Accessories" · "Shop␣Home" ·
   "Home app" (the badge structure mirrors the clone's existing
   `isNew` chapternav chips; the hrefs map to the clone's home family
   routes).
6. **The visuallyhidden compare labels** (unchanged from D45 (6)).

### S41-1 (the fix tree — the audit's findings)

L-1: delete the orphaned `.goto-footnote` rule (`src/index.css:661`), then
re-measure the CSS character/UTF-8-byte/rule figures for the lockstep
sweep. I-1: the two `\u25C8` comment mentions → `\u25CA` (+ "visuallyhidden"
→ "visually hidden") in `goto-pages.test.ts:57,59`. I-2: reword the
F-20 alias-entry comment in `store-rails.ts:197-198` to cite the tripwire
walk as the operative requirement.

### S41-2 (the feature tree — the F-21 re-model, RED first)

The RED pins (the walker + the routing pins + the corpus block) confirmed
failing on the pre-change tree, then GREEN: the model re-shape + the
re-bytes, the renderer, the CSS, the e2e/smoke pin updates, the tripwire
pool re-measure, the sitemap idempotence check.

### S41-3..S41-6 (gate, screenshots, docs, commit, push)

The full gate (lint · typecheck ×2 · unit · build · e2e · smoke ·
sitemap idempotence) → the mobile-nav standing verification re-run
post-change → the F-21 surfaces verified live on the dev server (the
grouped columns, the h2/h3/link scales, the responsive 3-col/1+2/stacked
behavior, the NBSP forms char-code-verified) → the 99 screenshots
re-captured → `.env.example` re-verified → the docs lockstep sweep
(README/AGENTS/CLAUDE/DEPLOYMENT/PAD §8.1+§11/SKILL/reference-
investigation D45 row/worklog Task 153/session_70) → the atomic commits
+ the SSH-wrapper push to main.

## Session 42 — the home chapternav cycle (S42: the F-22 landing + the s41-cycle audit findings paid)

The operator's standing review prompt (the 26th renewal): refresh (the
workspace was RESET — re-cloned at `c392ebe` = the pushed session-41 tree +
`docs/session_70.md` + `docs/session_71.md`, the S41 session log pair; npm
install + the Playwright Chromium re-install + the PostgreSQL 17 data
directory recovered — the reset had dropped its EMPTY subdirectories
(pg_notify, pg_logical/snapshots, …), recreated and re-verified
`postgres@app_db @ 127.0.0.1:5432`) → baseline gates re-verified GREEN
byte-matching the docs (lint 0+3 · typecheck ×2 · unit 23/461 · build
794.67/199.51 kB · e2e 136/136 · smoke 199/199 · sitemap 590/517 idempotent
zero-delta) → audit the session-41 increment (read-only subagent, range
`6e25262..c392ebe`, skills/ excluded: **0C/0H/1M/3L/4I**) → mobile-nav
standing verification (rebuilt script v3 against the current GlobalNav
markup: 27/27 ALL PASS — bar geometry byte-equal 48px with logo x=0 w=48,
Search@246, Bag@294, Menu flush right at 390; 11 rows/11 expanders; the Mac
section's 26 links with the NBSP family rows byte-verified; sub-navigation
works; the re-open trap CLEAR after both navigate and close; zero overflow
on 25 routes; zero console errors) → the D46 census measured live (the home
chapternav in full + the L-2 directory header-gap matrix completed at all
three breakpoints, both reference and clone) → this plan.

### The audit's findings (0C/0H/1M/3L/4I)

- **M-1:** `CLAUDE.md:116` still reads "185-assertion" for the smoke battery
  (the tree ships 199; the cell is stale by ≥5 cycles AND was missed by the
  s41 sweep that updated the two adjacent rows in the same table).
- **L-1:** the watch directory's full link corpus is not DOM-pinned in the
  smoke battery — the commit claims "the five full group arrays" but only
  four pages carry full-array pins; the watch probe pins only the h2, the
  three group headings and the Fitness+ href (a model+pin co-drift on the
  watch directory's 21 rows — incl. six NBSP forms — has no DOM-level net).
- **L-2:** the compact-gap h2 margin is unmeasured/undeclared at ≤734 (the
  ≤1068 block's 10px wins by specificity at mobile). The full measurement
  (below) reveals the mobile values were modeled from the WRONG page family
  and the desktop/tablet compact values carry a +4px systematic error (the
  s41 census measured text-to-text gaps and wrote them as box margins).
- **L-3:** `CLAUDE.md`'s Testing Strategy prose is structurally stale ("the
  one component-level spec, ErrorBoundary" — there are three component
  specs; the e2e bullet lists 4 of the 8 spec files).
- I-1..I-4: informational (the commit-message count nit; the −1px quirk's
  media-qualification; the 1260px container — already the recorded D46
  candidate; the build/CSS figures lockstep-consistent, re-verified green
  by the orchestrator).

### The D46 census (measured live 2026-12-01, both reference and clone)

**(a) The home chapternav — the reference NOW ships one (the D17-era
"home carries none" record is stale): `nav[aria-label="Home family"]`
with 7 links — "Apple␣HomeView"+New · "Apple␣TV␣4K"+New ·
"HomePod␣mini␣2"+New · "HomePod" · "Accessories" · "Shop␣Home" ·
"Home app" (␣ = NBSP; "Home app" REGULAR — the reference's own inverse;
badges on the first three only, the badge structure mirrors the clone's
existing isNew chips). The hrefs map to the clone's home family routes:
apple-homeview / apple-tv-4k / homepod-mini-2 / homepod product pages,
the home accessories grid, the home store page, and the existing
"Home app" info page (already seeded via the flyout seam — NO sitemap
growth; every href round-trips parseHash). The vision page re-verified:
NO chapternav (familyNavs: [] — the clone's empty-array model is right,
but the renderer ships an EMPTY nav element — the reference ships none).

**(b) The L-2 directory header-gap matrix (box-to-box: h2.bottom →
first-h3.top, the clone's own margin convention):**

| breakpoint | default (mac/ipad/watch) | compact (iphone/home) | clone ships |
|---|---|---|---|
| 1440 | 48 | 14 | 48 ✓ / 18 (+4) |
| 834 | 40 | 6 | 40 ✓ / 10 (+4) |
| 390 | 32 | −2 (flush) | 2 (−30!) / 10-inherited (+12) |

The reference's mechanism: the default pages carry the gap INSIDE the nav
structure (h2 mb 0 + the nav's own 48/40/32), the compact pages carry it
on the h2 (mb 48/40/32 — the h2's own size) with the nav pulled up to
14/6/−2. The clone's convention (the h2's margin-bottom carries the whole
box gap) reproduces the reference's geometry exactly with the corrected
values: default 48/40/**32**, compact **14**/**6**/**−2**. The s41 CSS
had the default mobile modeled at 2px (the compact observation — its
text-gap — written into the default rule) and the compact mobile left
inheriting 10px.

**(c) The NEW D47 candidates discovered by the census (recorded with all
today's measured data):** (1) the marketing page TOP STRUCTURE — the
reference's order is h1 FIRST → chapternav BELOW on all five
chapternav-bearing pages at all three breakpoints (the clone inverts:
chapternav above the h1), the h1 family is 80/64/40-48px/600 (iphone and
home ship 48px at 390; mac/ipad/watch 40px) where the clone's PageTitle
ships 40/48px — the desktop 80px and tablet 64px are missing, and the
h1→chapternav gaps measure 52/36/28px (iphone 73/57/49 — its own taller
hero; home 0/0/0 — the chapternav sits flush under the h1); (2) the
chapternav chip VISUAL FAMILY — the reference ships column chips (the
label stacked above the "New" badge: ChapterNav on /sg/{x}/ h≈92-108,
the home family's own 17px/400 ls −0.374px rgb(29,29,31) chips w=116
h=109, badge at +93px) where the clone ships the unified inline pill
family (.accessories-chip 14px, badge inline); (3) the chapternav
aria-label forms — the reference's per-page forms ("Mac Family of
products" on /sg/mac/ vs "Home family" on /sg/home/) vs the clone's
uniform "{h1} family" (the home page's form coincides byte-exact).

### S42-1 (the fix tree — the audit's findings + the L-2 matrix)

M-1: `CLAUDE.md:116` "185-assertion" → "199-assertion". L-3: the CLAUDE
Testing Strategy bullets refreshed to the current reality (20 seam specs +
3 component specs; the 8 e2e spec files). L-2: `src/index.css` —
`.marketing-directory-header` mobile 2px → 32px; the compact-gap family
corrected 18/10 → 14/6 and the ≤734 block gains the explicit compact
`margin-bottom: −2px` (the measured flush form). L-1: the watch smoke
probe grows the full `wlinks` array pin (mirroring the iphone/home
probes — the commit's own "five full group arrays" claim made true).
A new smoke probe pins the corrected gap matrix at all three breakpoints
(default 32px + compact −2px at 390; compact 14px at 1440) — CSS-level
pins, per the L-1 lesson (model pins don't catch CSS wiring drift).

### S42-2 (the feature tree — F-22, the home chapternav, RED first)

The home page model's empty `chapternav: []` grows the 7 measured chips
(labels byte-exact with the NBSP forms + the three isNew badges + the
mapped hrefs); the renderer renders MarketingChapterNav only when
`chips.length > 0` (the vision page ships NO empty nav — the reference's
own shape, pinned); the tripwire pool re-measured on the landed tree
(7 new labels join the walk; the alias coverage pre-verified: every NBSP
form is already aliased through F-18/F-19/F-20, the composites can't fire);
unit pins RED first (the home chapternav corpus + the vision absence), the
e2e home test extended (the 7 chips' labels/hrefs/count), the smoke
battery grows the home chapternav probe (199 → 200+).

### S42-3..S42-6 (gate, screenshots, docs, commit, push)

The full gate (lint · typecheck ×2 · unit · build · e2e · smoke · sitemap
idempotence — 590/517 unchanged, no new route) → the mobile-nav standing
verification re-run post-change → the F-22 surfaces verified live (the 7
chips, the badges, the hrefs, the vision absence) → the 99 screenshots
re-captured → `.env.example` re-verified → the docs lockstep sweep
(README/AGENTS/CLAUDE/DEPLOYMENT/PAD/SKILL/reference-investigation D46
row/worklog Task 154/session_72) → the atomic commits + the SSH-wrapper
push to main.

## Session 43 — the marketing page top structure cycle (S43: the F-23 landing + the s42-cycle audit findings paid)

Task: the operator's standing review prompt (session 43 on this repo, the 27th
renewal): refresh (the workspace was reset — re-cloned at `3fa1a1e`, npm
install + the Playwright chromium-1255 re-install + the rootless PostgreSQL 17
data directory recovered again: the reset dropped its EMPTY subdirectories —
`pg_tblspc`/`pg_serial` joined the known `pg_notify`/`pg_logical/snapshots`
set this time; all recreated, `postgres:postgres@127.0.0.1:5432/app_db`
re-verified) → the baseline gates all green byte-matching the docs (lint 0+3 ·
typecheck ×2 · unit 23/462 · build 795.18/199.57 kB · e2e 137/137 · smoke
206/206 · sitemap 590/517 idempotent zero-delta) → the s42-cycle increment
audit (read-only subagent, range `c392ebe..3fa1a1e`, skills/ excluded:
**0C/0H/4M/0L/2I** — all four M are stale-figure drift: M-1 the SKILL §2
environment table (the Vitest row's 461/397/3172 + the Playwright row's
136/98 vs the actual 462/398/3179 + 137/99), M-2 the SKILL Appendix B
project_state's four inline figures (category-rails 16 vs 20 `it()`, the
"3172-label walk" vs 3179, ProductArt 42/36 vs 45/38, a11y 33 vs 38 — the
breakdown rows sum to 132 against their own 137 header), M-3 the seam's own
comments still documenting the gap-matrix values the L-2 fix declared wrong
(`src/lib/marketing-pages.ts` the `gap` variant JSDoc + the iphone/home
directory comments + `marketing-pages.test.ts`'s home compact-variant comment
— the s41 18/10px text-to-text values in box-margin slots, 4 sites), M-4 the
PAD §11 "Key Files Reference" table (the smoke row's "136 assertions" ~20
cycles stale + the tree diagram's "152-assertion" + ten drifted line counts
incl. index.css/marketing-pages.ts/smoke.mjs which drifted inside this range);
I-1 the smoke F-22 block nests inside the F-21 block (structural only),
I-2 the e2e chapternav lookups are name-form while the byte tier correctly
lives in the unit corpus + smoke probes) → the mobile-nav standing
verification re-run (27/27 ALL PASS — the re-open trap clear, no Tailwind v4
defect) → the D47 census measured live (the FULL top-structure surface) →
this plan → TDD execution → gate → screenshots → docs → commit + push.

### The audit's findings (the s42-cycle audit, 0C/0H/4M/0L/2I)

- **M-1** SKILL `apple-storefront-clone_SKILL.md` §2 environment table:
  the Vitest row (461/397/3172 + the marketing-pages listing missing the
  F-22 corpus pin) and the Playwright row (136/98) — corrected to the
  measured current figures (462/398/3179 + 137/99).
- **M-2** the SKILL Appendix B project_state's four inline figures
  (category-rails 16→20, the 3172-label walk→3179, ProductArt 42/36→45/38,
  a11y 33→38) — the breakdown must sum to its own 137 header.
- **M-3** the seam's stale gap-matrix comments (4 sites:
  `marketing-pages.ts` the `gap` variant JSDoc `:93-97` + the iphone
  directory `:809` + the home directory `:1350-1352` +
  `marketing-pages.test.ts:300-301`): the s41 18/10px values corrected to
  the measured 14/6/−2px box-matrix + the default description gains its
  measured 32px mobile value (mirroring `index.css:642-648,694`).
- **M-4** PAD §11 "Key Files Reference" refresh: the drifted line counts
  (index.css 1302→1313, marketing-pages.ts 1,355→1,486, MarketingSections
  358→418, MarketingPage 33→38, ProductArt 1,115→1,420 (+38 ArtId cases),
  StoreRails 275→352, StorePage 169→188, AirPodsSections 161→165,
  mobile-navigation.spec 178→182, marketing.spec 86→212, smoke.mjs
  235→573) + the stale assertion figures (the §11 table's "136
  assertions"→206; the §4 tree diagram's "152-assertion"→206) + the column
  annotated "as of v2.32" (the §11 rows fall outside the count-lockstep
  contract's named PAD scope — the annotation retires the staleness).

### The D47 census (measured live 2026-12-01, both reference and clone)

The FULL top-structure surface, all five chapternav-bearing pages × three
breakpoints (1440/834/390), box-to-box:

- **ORDER**: the reference is h1 FIRST → chapternav BELOW on every
  chapternav-bearing page at every breakpoint (the clone inverts:
  chapternav above h1 — corrected in the renderer).
- **h1 type family** (uniform on all five pages): 80px/600, LH 84px, LS
  −1.2px, rgb(29,29,31) desktop ≥1069; 64px/600, LH 68px, LS −0.576px
  tablet 735–1068; mobile ≤734: 40px LH 44px LS normal (mac/ipad/watch) or
  48px LH 52px LS −0.144px (iphone/home). The clone's PageTitle ships
  40/48px only — the desktop 80px and tablet 64px families are missing.
  The h1 is LEFT-aligned at the container's left edge (x=90/52/24).
- **top matrix** (gnav-bottom → h1-top box gap): mac/ipad "default"
  148/124/92px; iphone/watch "tall" 148/144/132px; home "flush"
  112/112/132px. (Decomposition: a constant 52px pre-section gap at
  desktop + the band's own 96/72/40px padding on default; the tall pages
  carry 72/72 + 92/40 at tablet/mobile; home's page-hero ships 60px
  constant band padding.)
- **gap matrix** (h1-bottom → chapternav-top box gap): mac/ipad/watch
  "default" 52/36/28px; iphone "tall" 73/57/49px; home "flush" 0/0/0px
  (the nav mounts flush under the h1).
- **band bottoms** (chapternav-bottom → next-section-top): the gap-default
  family 52/36/28px (ipad/watch measured; mac's own 2-row chapternav
  overflow makes its section read 0 at desktop — the reference's own
  quirk, re-measures when the column-chip family lands); gap-tall 21px
  constant; gap-flush 16/0/8px.
- **aria-label forms** (per-page, byte-exact): "Mac Family of products" ·
  "iPad family of products" · "iPhone family" · "Apple Watch family of
  products" · "Home family" (the clone's uniform "{h1} family" is wrong on
  mac/ipad/watch; home coincides byte-exact).
- **alignment**: the chapternav chips are LEFT-aligned (the ul at the
  container's left edge minus the chips' own 4px optical bleed —
  ulX 86/48/20 vs the container's 90/52/24) — the clone ships centered
  chips on the marketing pages. The left-alignment lands this arc (the
  −4px bleed + the chip column-family internals are the recorded D48
  chip-family arc).
- **container**: the top band renders the marcom content width — 1260px
  @ x=90 (1440), 730px @ x=52 (834), 341px @ x=24 (390) — the same
  1260px family the F-21 directory landed; the clone's top band ships
  max-w-1024 today.
- **the store-surface discovery** (recorded for D48): the reference's
  /sg/shop/accessories/all ships the SAME top family — h1 "Accessories"
  80px/600 left-aligned, chapternav BELOW the h1 (gap 65px) — the store
  accessories surfaces carry the same inversion gap the marketing pages
  carried; /sg/store/accessories and /sg/store/mac/accessories are 404s
  on the reference (the clone's own superset routes).
- **the vision page** (recorded for D48): its h1 is the 34px/600 LH 50px
  LS −0.374px family deep inside the hero (y 893/870/956) — its own
  top-structure arc; this arc leaves the vision page's current shape
  untouched (no chapternav ships there — the F-22 pin holds).

### S43-1 (the fix tree — the audit's findings)

M-1/M-2: the SKILL figures corrected (the environment table's two rows +
the project_state's four inline figures — every corrected figure
recounted from the tree, not inherited). M-3: the four seam comment sites
swept to the measured 14/6/−2px matrix + the default's 32px mobile value
(mirroring the index.css comment block the L-2 fix itself landed).
M-4: the PAD §11 table refreshed (the eleven line counts + the two
assertion figures) and the column header annotated "as of v2.32"; the §4
tree diagram's smoke figure corrected.

### S43-2 (the feature tree — F-23, the top structure re-model, RED first)

- **The model** (`src/lib/marketing-pages.ts`): every page gains
  `chapternavLabel: string | null` (the measured per-page aria forms; null
  on vision) and the five chapternav-bearing pages gain the two measured
  variant fields — `top?: "default" | "tall" | "flush"` (mac/ipad
  default, iphone/watch tall, home flush) and `gap?: "default" | "tall" |
  "flush"` (mac/ipad/watch default, iphone tall, home flush) — the
  directory section's own two-field precedent (pad + gap) applied to the
  top band. The mobile h1 family + the band bottoms track the `gap`
  field (the reference's own coupling: the tall/flush gap pages ship the
  48px mobile h1).
- **The renderer** (`src/pages/MarketingPage.tsx`): the order corrected —
  the top band (`section.marketing-top` with the variant classes) renders
  the h1 FIRST, then the chapternav BELOW it (mounted only when chips
  exist AND the label is non-null — the F-22 convention); the band
  renders for pages carrying `top` (the five) — the vision page keeps its
  legacy top (its own family is the recorded D48 arc). The chapternav
  mounts with the measured per-page `chapternavLabel`.
- **The chips** (`src/components/MarketingSections.tsx`): the marketing
  chapternav's ul drops the `justify-center` utility for a left-aligned
  flex family (`marketing-chapternav-list`) — the store accessories
  chapternav keeps its centered family (its own reference surface).
- **The CSS** (`src/index.css`, `@layer components`): the
  `.marketing-top` band family — the top matrix (default 148/124/92 ·
  tall 148/144/132 · flush 112/112/132 at the three breakpoints), the
  `.marketing-h1` type family (80px/84px/−1.2px → 64px/68px/−0.576px →
  40px/44px default | 48px/52px/−0.144px tall+flush), the gap matrix
  (default 52/36/28 · tall 73/57/49 · flush 0), the band bottoms
  (52/36/28 · 21 · 16/0/8), and the band's container (max-w-1260 →
  max-w-730 at tablet → px-24 at mobile, the F-21 directory's container
  family + the measured tablet/mobile widths).
- **Pins, RED first**: the unit corpus pin (the five labels byte-exact +
  the top/gap variant assignments + the vision null + the coupling
  guards: label non-null ⟺ chips exist; top set ⟺ chips exist) — the e2e
  marketing spec grows the top-structure test (the order on all five
  pages, the h1 computed family at the three breakpoints on mac + iphone,
  the aria forms via role lookups — the mac/ipad/watch lookups re-based to
  the measured forms) — the smoke battery grows the box-gap probes (the
  gnav-bottom→h1-top + h1-bottom→nav-top matrices at the three
  breakpoints, CSS-level pins per the L-1 lesson) + the aria byte pins +
  the h1 computed-style pins at the three breakpoints.
- **The tripwire pool re-measured on the landed tree** (predicted: 3179
  unchanged — the new `chapternavLabel` field is not a
  label/name/title/headline field, and none of its values names a catalog
  product modulo whitespace; re-measured, not inherited).

### S43-3..S43-6 (gate, screenshots, docs, commit, push)

The full gate (lint · typecheck ×2 · unit · build · e2e · smoke · sitemap
idempotence — 590/517 unchanged, no new route) → the mobile-nav standing
verification re-run post-change → the F-23 surfaces verified live (the
order, the h1 family, the gap matrix byte-matching the reference's
measured matrix on all five pages at all three breakpoints) → the 99
screenshots re-captured → `.env.example` re-verified → the docs lockstep
sweep (README/AGENTS/CLAUDE/DEPLOYMENT/PAD v2.32/SKILL
v2.32.0/reference-investigation D47 row/worklog Task 155/session_73) →
the atomic commits + the SSH-wrapper push to main.

---

## S44 — the chapternav chip VISUAL family (the D48 primary), live census 2026-12-02

The D48-recorded primary candidate, measured in FULL before the plan (both
reference and clone at 1440/834/390, all six chapternav surfaces). The
reference ships THREE chip families where the clone ships ONE inline pill
family; every chip on the reference carries an ICON.

### The measured reference state (all Verified live 2026-12-02)

**Family A — the marketing ChapterNav (mac/ipad/iphone/watch, 42 chips):**
- Chip anatomy: `a` display block, no pill, pad 0 → [icon figure h 64
  (iphone 66; display flex, justify center, align end)] + [label 14px/600,
  ls −0.224px, rgba(0,0,0,0.8), lh 18] + [optional "New" badge 10px/600,
  ls −0.08px, rgb(182,68,0), h 12, BELOW the label].
- Internal gaps: icon→label 10px; label→badge 4px. Chip heights: 92/108
  (mac/ipad), 94/110 (iphone, icon 66), 110/126 (watch, 2-line labels h 36).
- Chip widths content-driven (max of icon/label; nowrap labels); the watch
  chips icon-driven at 86.
- The watch labels ship the reference's own 2-line `<span>Apple
  Watch<br>Series 12</span>` family (all 5 product chips, REGULAR spaces).
- **Single row at ALL breakpoints; the ul scrolls horizontally** (mac/watch
  scroll even at 1440 — scrollW 1377/1305 > 1268; ipad/iphone scroll ≤834);
  scrollbar hidden (scrollbar-width none). The s43-era "the chips wrap at
  mobile, no scroll strip" record was WRONG (re-measured: rowCount=1,
  canScroll=true at all three breakpoints) — the wrap family is corrected
  to the reference's single-row scroll strip.
- The ul's 4px optical bleed at all breakpoints (ulX 86/48/20 vs the
  container 90/52/24: margin-inline −4px + padding-inline 4px); mac's own
  ul pad-bottom 56/40/32 (the band-bottom mechanism; the others 4/3).
- a-to-a gap 40px; hover: NO visual change (no color/decoration delta).
- 28 unique icon glyphs across the 42 chips (incl. the service glyphs:
  Compare, Displays, Accessories, Shop, Golden Gate, iPadOS/iOS/watchOS,
  Apple Pencil, Keyboards, Straps, Apple Fitness+, Home app).

**Family B — the home overview chapternav (7 chips, its own family):**
- `a` display flex, column, center; pad 0 20px 15px (390: 0 11px 15px);
  chip w 116 (390: 100), h 109 (390: 103).
- Icon h 64 (per-glyph widths: HomeView 51, TV 51, HomePod mini 35,
  HomePod 51, Accessories 100, Shop 103, Home app 65).
- Label P 14px/600 ls −0.224px rgb(29,29,31), h 30 (390: 24): the label
  text line + the badge on its own line — the "New" badge span sits INSIDE
  the label P (12px/600 ls −0.12px rgb(182,68,0), h 16).
- The ul: display flex, pad 56/40/32px 0px (top+bottom), overflow-x scroll;
  li mR 12 (834: 10; 390: li pad 0 9px) — a-to-a gap 12/10/18; single row,
  scrolls (scrollW 872 > 341 at 390).

**Family C — the store re-chapternav (/sg/shop/accessories/all, 9 chips):**
- nav > `div.re-chapternav-items` (**overflow scroll auto — the scroll
  container**, scrollW 1137 at 390) > chips (in item divs).
- `a` display grid, pad 0; icon h 64 (390: 72) + label 14px/600 h 18
  (dy 74/82); chip h 92 (390: 100); a-to-a gap 40; chips at +3 from the
  container edge (93/55/27 vs 90/52/24); single row always, scrolls ≤834.
- The visible label is the short form ("iPhone"); the accessible name
  carries " - Accessories" (the clone's model already matches).

### The clone's gaps (all Verified on the current tree)

1. The marketing chapternav ships inline pill chips (.accessories-chip,
   14px pill, badge inline, ~35px tall) — no icons, wrong anatomy.
2. The home chapternav ships the SAME pill family — should be family B.
3. The store chapternav ships centered text pills — should be family C
   (icon column chips, left-aligned, gap 40, single-row scroll).
4. The marketing list WRAPS (4 rows at 390) — should be single-row scroll.
5. No chip carries an icon; the watch 2-line label family missing; the 4px
   optical bleed missing; the badge sits INLINE not below the label.

### The F-24 plan (TDD, RED first)

**S44-1 (RED — the pins):**
- Unit `marketing-pages.test.ts`: the icon corpus pin (every chip's icon
  id on all five chapternav-bearing pages) + the watch labelLines forms
  (the 5 two-line chips) + the absence pins (no other page ships them).
- Unit `accessories-page.test.ts`: the 9 store chips' icon ids.
- Component `ChapterIcon.test.tsx` (new): the glyph set spec — every
  ChapterIconId renders an aria-hidden svg with its intrinsic size.
- E2E `marketing.spec.ts`: the chip anatomy test — family A on mac +
  iphone + watch (a display block, no pill background, the label
  14px/600 ls −0.224px, the badge 10px rgb(182,68,0) BELOW the label,
  icon h 64/66, chip h 92/108 | 94/110 | 110/126, gap 40, single-row
  scroll at 390, the watch 2-line label) + family B on home (a flex
  column center, chip w 116/h 109, the badge INSIDE the label at 12px,
  single-row scroll at 390) — the L-1 audit pin (the family now has
  runtime pins).
- E2E `store-flow.spec.ts`: family C on the accessories page (a grid,
  icon h 64, label 14px/600, gap 40, single-row scroll at 390, h 92).
- Smoke: CSS-level pins for all three families at the three breakpoints.
- Re-base (the class split): the marketing nav drops the vestigial
  `accessories-chapternav` class (nav.marketing-chapternav only; the
  store nav keeps nav.accessories-chapternav) — the vision no-nav pins
  (marketing.spec ×2, smoke ×2), the home chip/badge selectors (smoke
  F-20a/F-22, marketing.spec F-22 badge count) re-base to the new chip
  classes; `.accessories-chip`/`.marketing-chip-badge` die (no remaining
  consumers).

**S44-2 (GREEN — the implementation):**
- `src/components/ChapterIcon.tsx` (new): the 28-glyph set (original
  monochrome SVG silhouettes, intrinsic h 64/66, per-glyph aspect from
  the census: macbook 69/64, imac 73/64, mac-mini 61/64, mac-studio
  77/64, studio-display 79/64, compare 84/64, accessories 83/64,
  shop-bag, golden-gate 85/64, ipad 56/64, ipad-mini 62/64,
  apple-pencil 83/64, keyboard 72/64, os 69/64, iphone 37/66,
  iphone-duo 76/66, watch 86/64, straps 62/64, fitness 101/64,
  homeview 51/64, tv 51/64, homepod-mini 35/64, homepod 51/64,
  home-app 65/64, vision 99/64, airpods 88/64, airtag 99/64,
  beats 99/64) — aria-hidden decorative glyphs.
- Model `marketing-pages.ts`: MarketingChapterChip gains
  `icon: ChapterIconId`; the watch chips gain
  `labelLines?: readonly [string, string]` (the 2-line forms); the home
  chips gain their icons; no label text changes (the byte-exact NBSP
  corpus is untouched).
- Model `accessories-page.ts`: AccessoriesChapterChip gains
  `icon: ChapterIconId` (9 chips).
- Renderer `MarketingSections.tsx`: the chip column anatomy (family A)
  + the home overview variant (family B, the badge inside the label) +
  the single-row scroll ul (gap 40, the −4px/+4px bleed, hidden
  scrollbar); the nav className drops accessories-chapternav.
- Renderer `AccessoriesSections.tsx`: family C (the grid chips + the
  inner scroll container `accessories-chapternav-items`, left-aligned,
  gap 40, +3px edge offset, label 14px/600).
- CSS `src/index.css` (@layer components): the three chip families +
  the dead pill classes deleted (.accessories-chip,
  .accessories-chip:hover, .marketing-chip-badge, the mobile pill
  overrides).

**S44-3..S44-6 (gate, screenshots, docs, commit, push):** the full gate
(lint · typecheck ×2 · unit · build · e2e · smoke · sitemap idempotence
— no new route) → the tripwire pool re-measured (prediction: 3179
unchanged — `icon`/`labelLines` are not label/name/title/headline
fields; the label text itself is untouched) → mobile-nav standing
verification re-run → the chip surfaces verified live against the
reference's measured matrices → the 99 screenshots re-captured →
.env.example re-verified → the docs lockstep sweep (README / AGENTS /
CLAUDE / DEPLOYMENT / PAD v2.33 / SKILL v2.33.0 / the D48 row / worklog
Task 156 / docs/session_76.md) → atomic commits + the SSH-wrapper push.

### The recorded D49 deferrals (measured, not landed this arc)

- The store accessories TOP structure (the reference's h1 "Accessories"
  80px/600 left-aligned + the 65px h1→nav gap — the store surface's own
  top-structure arc).
- The vision page's own top structure (the 34px/600 LH 50px LS −0.374px
  hero h1 family, y 893/870/956).
- The carried copy-corpus candidates (the valueprops two-sentence corpus,
  the statement copies, the <br> anatomies, the (RED) content gaps, the
  visuallyhidden compare labels, the remaining sections' container
  widths incl. the band-vs-directory tablet 730/790 question).


## S45 — the store accessories TOP structure (the D49 primary), live census 2026-12-01/02

The D49-recorded primary candidate, measured in FULL before the plan (both
reference and clone at 1440/834/390 — the all-accessories page plus all seven
per-category accessories pages). The reference ships a marcom-band header the
clone renders as a centered-in-shell PageTitle; the top matrix, the h1 type
family, the right-section and the gap matrix are all re-measured live.

### The measured reference state (all Verified live 2026-12-01/02)

**The all-accessories page (/sg/shop/accessories/all):**
- The h1 type family: 80px/600 LH 84px LS −1.2px desktop ≥1069 · 64px/600
  LH 68px LS −0.576px tablet · 48px/600 LH 52.0077px LS −0.144px mobile —
  the SAME family the marketing top ships (the tall/flush mobile form), NOT
  the clone's 48px-centered PageTitle.
- The top matrix (gnav bottom 44 → h1 top): 80/80/56.
- The header band: the marcom width matrix 1260 @ x 90 / 730 @ x 52 / 341 @
  x 24 — the h1 sits left-aligned at the band edge (x 90/52/24).
- The right-section: two links ("Connect with a Specialist" + "Find an Apple
  Store", 17px/400 #06c, no underline, rows h 20 at 37px pitch) — BESIDE the
  h1 at ≥835 (right-aligned at the band's right edge, x 1030 @ 1440 / x 475
  @ 834; the first row 13px below the h1's top at 1440, 5px at 834), stacked
  BELOW the h1 at mobile (x 24, first row 18px below the h1's bottom, rows
  y 174/211 — the 78px stacked block).
- The gap (the h1 section bottom → the chapternav strip top): 65/65 at
  ≥835 · 53 at mobile (the raw 131px mobile h1-bottom→nav distance decomposes
  as the 78px stacked right-section + the 53px gap — measured, not guessed).
- The chapternav band: the SAME marcom width matrix (1260/730/341 @ x 90/52/24),
  the strip h 92/92/100, chips at +3 inside the band edge.

**The per-category pages (/sg/shop/{mac,ipad,iphone,watch,vision,airpods,home}/accessories):**
- The same h1 type family + top matrix (80/80/56), left-aligned at the band
  edge x 90/52/24. NO right-section (the header is the h1 alone).
- The gap matrix (h1 bottom → nav top): 60/60/46 on six pages — the vision
  page's own tighter 51/51/37.
- The h1 texts: "Mac Accessories" · "iPad Accessories" · "iPhone Accessories"
  · "Apple Watch Accessories" · "Apple Vision\u00A0Pro Accessories" (the
  vision h1 carries the reference's own NBSP join — the clone ships regular
  spaces) · "AirPods & Accessories" · "Home Accessories".
- The h1 wraps at mobile (2-line, h 104 at 390 on every page) and the vision
  h1 wraps at tablet too (h 136 at 834, h 156 at 390 — 3 lines).
- The nav band: the same marcom width matrix; the bands carry their own
  heights (mac 102/102/114 · vision 120/120/132 vs the all-page's 92/92/100)
  — the band-internal anatomy + the gallery top offset are recorded as D50
  candidates, not landed this arc.

### The clone's gaps (all Verified on the current tree)

1. The accessories h1 ships the in-shell PageTitle (48px/600 LH 52.8 LS
   normal @ x 230 at 1440) — the 80/64/48px family + the marcom band edge
   are missing on all eight surfaces.
2. The top matrix is 56/56/40 (the reference's 80/80/56).
3. The gap is 68/68/68 on every surface (the reference's 65/65/53 all-page
   · 60/60/46 per-category · 51/51/37 vision).
4. No right-section on the all-page.
5. The chapternav band spans the 1024 shell at tablet/mobile (w 790 @ x 22
   at 834; w 346 @ x 22 at 390) — the reference's marcom matrix 730 @ x 52 /
   341 @ x 24.
6. The vision per-category h1 uses regular spaces ("Apple Vision Pro
   Accessories") — the reference's NBSP form is "Apple Vision\u00A0Pro
   Accessories".

### The F-25 plan (TDD, RED first)

**S45-1 (RED — the pins):**
- Unit `accessories-page.test.ts`: the F-25 header model pin (the gap
  variant field + the right-section CTA corpus — the shared SPECIALIST_CTAS
  constant, byte-exact labels + hrefs).
- Unit `accessories-category-pages.test.ts`: the per-page gap variant pins
  (six pages "category" 60/60/46, vision "tight" 51/51/37) + the vision h1
  NBSP re-byte + the 41-chip icon corpus pin (the s44 audit's L-4).
- E2E `store-flow.spec.ts`: the F-25 top-structure test — the all-page (h1
  type family at the three breakpoints, the top matrix 80/80/56, the band
  x-edge 90/52/24, the right-section's two links + geometry + routing, the
  gap 65/65/53, the band widths 1260/730/341) + per-category pages (mac 60/
  60/46, vision 51/51/37 + the NBSP h1 lookup).
- E2E: the s44-audit M-1 pin — the store band escape at ≥1300 (computed
  margin-inline −140px, the band w 1260 @ x 90 at 1440, the escape OFF at
  1299).
- E2E/smoke: the s44-audit L-5 pin — the family-B (home overview) chip band
  at tablet (gap 10px / padding-top 40px at 834).
- Smoke: the CSS-level pins at the three breakpoints (the h1 family, the
  top/gap matrices, the band width matrix, the aside links 17px #06c, the
  M-1 escape pins).
- Re-base: the smoke/e2e pins that assume the PageTitle-centered h1 (the
  store-flow accessories geometry probes).

**S45-2 (GREEN — the implementation):**
- `src/lib/store-rails.ts`: export `SPECIALIST_CTAS` (the two CTAs' labels +
  info-page hrefs) — shared by STORE_TOP_BAND and the accessories header
  (one content source; the labels already join the INFO_TITLES derivation,
  no sitemap delta).
- `src/lib/accessories-page.ts`: the model gains the header spec (the gap
  variant "default" 65/65/53 + the rightSection reference).
- `src/lib/accessories-category-pages.ts`: each page gains its gap variant
  ("category" 60/60/46 · vision "tight" 51/51/37); the vision h1 re-byted
  to the reference's NBSP form.
- `src/components/AccessoriesSections.tsx`: the new `AccessoriesHeader`
  component (the full-width top section, the marcom band, the h1 family,
  the optional right-section stacked/beside per breakpoint).
- `src/pages/StorePage.tsx`: the accessories + accessoriesView branches
  render the header; the PageTitle block retires from those branches.
- CSS `src/index.css` (@layer components): the `.accessories-top` family
  (the top matrix 80/80/56, the h1 family 80/64/48 LH 84/68/52.0077 LS
  −1.2/−0.576/−0.144, the band widths 1260/730/341 + the ≥1300 escape, the
  aside links 17px/400 #06c beside ≥835 / stacked below at mobile, the gap
  matrices 65/65/53 · 60/60/46 · 51/51/37 composed with the chapternav
  band's own 26px top pad) + the chapternav band's tablet/mobile width fix
  (max-width 730 @ ≤1068, the 24px gutters @ ≤734).
- The s44-audit pays: M-1 (the escape runtime pin), L-1 (the stale F-23
  comment reworded), L-2 (the overview branch honors badgeText), L-3 (the
  family-B side padding moves to the chip), L-4 (the icon corpus pin),
  L-5 (the tablet probe), I-1 (the 4px top-pad comment), I-3 (the stale
  "measured 92px strip" comment folded into the F-24 block).

**S45-3..S45-6 (gate, screenshots, docs, commit, push):** the full gate
(lint · typecheck ×2 · unit · build · e2e · smoke · sitemap idempotence —
no new route) → the tripwire pool re-measured (prediction: 3179 unchanged —
the two CTA labels already ship in store-rails and the vision h1's NBSP
form is already aliased) → mobile-nav standing verification re-run → the
top surfaces verified live against the reference's measured matrices → the
99 screenshots re-captured → .env.example re-verified → the docs lockstep
sweep (README / AGENTS / CLAUDE / DEPLOYMENT / PAD / SKILL / the D49 row /
worklog / docs/session_78.md) → atomic commits + the SSH-wrapper push.

### The recorded D50 deferrals (measured, not landed this arc)

- The vision page's own top structure: the 34px/600 LH 50px LS −0.374px h1
  deep in the hero (y 793/770/856; gnav→h1Top 679/656/673), x 90/52/24,
  mobile CENTERED, the hero-copy div pad 0/58/58/38, the hero art region
  above (the page is hero-led; the clone ships the legacy PageTitle top).
- The valueprops two-sentence corpus (fully measured on all five pages):
  the h2 `<br>` anatomies — mac `<span>Why Apple is the best<br>place to
  shop Mac.</span>` · ipad `<span>...best<br>place to buy iPad.</span>` ·
  iphone `best<br>place to buy iPhone.` · watch `best <br>place to buy
  Apple&nbsp;Watch.` · home `best <br class="large"><br class="medium">
  place to shop Apple&nbsp;Home.` — plus the two-sentence row corpus per
  page (the bold head sentence + the description sentence; the clone ships
  the heads only).
- The store index's own top: the h1 "Store" ships the 80px family too but
  its own matrix (y 182/182/259, x 140 @ 1440 in the 640px band beside the
  seasonal top band — x 22 at 834/390; 80px even at tablet, 48px mobile).
- The store nav bands' internal anatomy (the all-page strip 92/92/100 vs
  the per-category bands 102/102/114 mac · 120/120/132 vision) + the
  gallery's top offset (unmeasured).
- The carried copy-corpus candidates (the statement copies, the (RED)
  content gaps, the visuallyhidden compare labels, the remaining sections'
  container widths).

## S46 — the valueprops card-gallery re-model (the D50 primary), live census 2026-12-02

The D50-recorded primary candidate, re-measured in FULL before the plan (the
standing s44 lesson — a recorded measurement is a claim about the day it was
taken): both reference and clone at 1440/834/390 on all five marketing pages
(mac/ipad/iphone/watch/home — iphone ships TWO identical sections). The
discovery: the reference's valueprops family is a horizontal SCROLL-SNAP image
card gallery, not the static icon-row grid the clone ships.

### The measured reference state (all Verified live 2026-12-02)

**The h2 — the five `<br>` anatomies, byte-exact:**
- mac: `<span>Why Apple is the best<br>place to shop Mac.</span>`
- ipad: `<span>Why Apple is the best<br>place to buy iPad.</span>`
- iphone (×2): `Why Apple is the best<br>place to buy iPhone.` (no span)
- watch: `<span>Why Apple is the best <br>place to buy Apple&nbsp;Watch.</span>`
  (space before the br + the NBSP join inside "Apple Watch")
- home: `Why Apple is the best <br class="large"><br class="medium"> place to
  shop Apple&nbsp;Home.` (space + two classed brs + space + the NBSP join)

**The h2 typography:** 48px/600 LH 52.0077 LS −0.144 (≥1069) · 40px/600
LH 44 LS normal (735–1068) · 32px/600 LH 36 LS +0.128 (≤734) — at the marcom
band edge x 90/52/24, w 945/547/341 (mac @ d; iphone/home ship w 630 @ d).

**The section:** bg #f5f5f7 · padding-top 144/120/112 (d/t/m) · the h2 sits
gnav→h1-style 324/332/338 below the gnav (y 368/376/386 at gnavBottom
44/44/48) · the h2→gallery gap 40 (d) / 33 (t).

**The head CTA** ("Shop Mac"/"Shop iPhone"/"Shop Apple Watch"/"Shop Apple
Home" — the ipad page's valueprops section ships NO CTA; its "Shop iPad" link
lives in the NEXT MarcomSection): 17px/400 #06c at d/t — right-aligned at the
band edge on the h2's second line (d x 1198–1261 y 447 · t x 693 y 35); at
mobile BELOW the h2 (x 24, +18 under the h2 bottom, 14px #06c).

**The gallery:** a single-row horizontal scroll — the scroll DIV carries
`overflow-x: scroll` + `scroll-snap-type: x mandatory` (the scrollbar hidden),
the ul gap 20px full-bleed, the cards starting at the band edge. Card widths
372 (d) / 344 (t) / 260 (m). The paddlenav arrows: two 36×36 buttons
("Previous/Next item, Why Apple gallery") 28px below the gallery bottom,
right-aligned at the band edge (d x 1258/1314 · t 690/746 · m 274/330).

**The card anatomy — two families:**
- Family A (mac/ipad/watch — FeatureCardPro): H3 title 17/17/14px · 600 ·
  LH 21.0012/21.0012/18.0008 · LS −0.374/−0.374/−0.224 · flush at the card
  edge (x +0) · y +8/+7/+5; the head sentence 28/24/21px · 600 · LH 32/28/25 ·
  LS 0/+0.216/+0.231 · x +32/+28/+24; the body sentence 17/17/14px · 400 ·
  same LH/LS as the title · color rgba(0,0,0,0.88) · x +32/+28/+24; the IMG
  bottom-anchored at the card edge (x +0), w = card w, h per card (measured
  284–369 @ d), radius 0.
- Family B (iphone/home — feature-card): the same three text blocks ALL
  indented x +32/+28/+24 (title included, y +32), img w 372 h 284, the
  footnote sup links attached to the sentence ends (*, **, *** per card).

**The card corpus (32 cards, titles + head + body sentences all measured):**
- mac (7): Financing · Education Pricing · Personal Setup · Customise Your
  Mac · Delivery and Pickup · Guided Shopping · Apple Store App.
- ipad (8): Financing · Apple Trade In · Education · Personal Setup ·
  Delivery and Pickup · Engraving · Guided Shopping · Apple Store App.
- iphone (6, ×2 sections): Apple NBSP Trade NBSP In · Financing · Personal
  Setup · Delivery and Pickup · Guided Shopping · Apple NBSP Store App.
- watch (7): Financing · Apple Trade In · Education · Delivery and Pickup ·
  Personal Setup · Guided Shopping · Apple Store App.
- home (4): Guided Shopping · Personal Setup · Delivery and Pickup ·
  Apple NBSP Store App.
The head/body sentence corpus (with the reference's NBSP joins and the
word-joiner anatomy in "e⁠d⁠u⁠c⁠a⁠t⁠i⁠o⁠n⁠ ⁠p⁠r⁠i⁠c⁠i⁠n⁠g⁠") is recorded in the
census JSON and ships in the model byte-exact.

### The clone's gaps (all Verified on the current tree)

1. The h2 ships the in-shell 40px/1.08 family @ x 230 — the 48/40/32 band
   family, the five `<br>` anatomies and the band edge are missing.
2. The head CTA renders inline in the h2 ("...shop Mac. Shop Mac") — the
   reference's top-right/below placement is missing.
3. The gallery is a wrapped grid (1/2/3 columns) — the single-row scroll-snap
   gallery, the arrows and the card anatomy are missing.
4. No card art (the reference ships a photo per card; the clone ships
   original SVG art per the standing deviation D-imagery).
5. The rows ship title+copy icon-rows — the head/body sentence corpus, the
   per-card measured art heights and the footnote sups are missing.
6. The section pad-top is 72/24 (the reference's 144/120/112 + the composed
   h2→gallery gap 40/33).

### The s45-cycle audit pays (0C/0H/1M/5L/4I, this session's read-only subagent)

- **M-1 RESOLVED BY RE-MEASUREMENT (the census refutes the premise):** the
  reference ships the right-section BESIDE the h1 at 735 AND 834 (asideX
  469/475, stacked:false) — the clone's ≤734 stacking breakpoint matches the
  reference. The D49 record's "≥835" wording was imprecise (measured only at
  834/390, never between). The pay: reword the five "≥835" comments to the
  measured ≥735 behavior + ADD the unpinned tablet-aside pin (e2e + smoke at
  834: beside, x 475, +5px first-row offset).
- L-1: the e2e vision NBSP pin is ineffective (Playwright's
  normalizeWhitespace collapses NBSP) — assert via page.evaluate textContent.
- L-2: the 5 INFO_LABELS vision NBSP re-bytes unpinned — pin the bytes.
- L-3: the dead tablet `max-width: none` (cascade-order) — move the ≤1068
  chapternav block after the base rules.
- L-4: the misattached ACCESSORIES_GALLERY doc comment + the stale StorePage
  h1-position comment — re-attach/reword.
- L-5: the 37px mobile row pitch asserted as an inequality — pin the pitch
  directly.
- I-1: the 341 @ x 24 mobile band width — pin navW at 390.
- I-4a: the all-page h1 "Accessories" hardcoded at the call site — model it
  in ACCESSORIES_HEADER.

### The F-26 plan (TDD, RED first)

**S46-1 (RED — the pins):**
- Unit `marketing-pages.test.ts`: the F-26 model pins — the headingLines
  anatomy per page (byte-exact), the card corpus per page (titles in order +
  the head/body sentences with the NBSP/word-joiner bytes + the footnote
  marks), the headCta presence matrix (mac/iphone/watch/home ship it, ipad
  does not), the L-2 pay (the INFO_LABELS vision NBSP byte pin).
- E2E `marketing.spec.ts`: the F-26 structure test — the h2 family + the
  `<br>` line anatomy at the three breakpoints, the CTA placement (beside
  ≥735 / below at mobile), the gallery geometry (the single row, the card
  widths 372/344/260, the gap 20, the scroll-snap container, the hidden
  scrollbar), the card anatomy (the title/head/body fonts + the indents), the
  arrows' geometry + the click-scroll behavior, the ipad no-CTA state.
- E2E `store-flow.spec.ts`: the M-1 pay — the 834 tablet-aside pin (beside,
  x 475); the L-1 pay — the vision h1 NBSP via page.evaluate; the L-5 pay —
  the 37px row-pitch direct pin; the I-1 pay — the mobile navW pin.
- Smoke: the CSS-level pins (the .marketing-valueprops family at the three
  breakpoints — the h2 family, the band padding, the scroll container, the
  card fonts, the arrows) + the M-1/L-5/I-1 CSS-level bases.

**S46-2 (GREEN — the implementation):**
- `src/lib/marketing-pages.ts`: the valueprops model re-shape —
  `headingLines: string[]` (the five measured forms), the row becomes the
  card `{ title, head, body, footnote, artId, artHeight }`, the headCta
  stays `{ label, href }` (ipad: null); the href round-trip walk updated.
- `src/components/ValuePropArt.tsx`: the new parameterized original-SVG art
  family (the standing imagery deviation — no Apple assets): 9 scene
  archetypes (financing, trade-in, education, setup, delivery, guided
  shopping, store app, engraving, customise) × per-card palettes, exact
  command-path grammar per the ChapterIcon precedent.
- `src/components/MarketingSections.tsx`: the ValueProps renderer re-model —
  the full-width section, the h2 with the headingLines `<br>` rendering, the
  CTA top-right/below, the scroll-snap gallery (ul + the snap container),
  the card anatomy per family field, the paddlenav arrows (click-scroll,
  reduced-motion honored, aria-labels per the reference).
- CSS `src/index.css` (@layer components): the `.marketing-valueprops` family
  re-model — the pad-tops 144/120/112, the h2→gallery gap 40/33, the band
  edge x 90/52/24, the h2 48/40/32 family, the scroll container (overflow-x
  scroll + snap x mandatory + the hidden scrollbar), the card fonts (the
  measured matrices), the arrows 36×36 at the band edge.
- The audit pays: M-1 (the comment rewords + the 834 pins), L-1, L-2, L-3,
  L-4, L-5, I-1, I-4a.

**S46-3..S46-6 (gate, screenshots, docs, commit, push):** the full gate
(lint · typecheck ×2 · unit · build · e2e · smoke · sitemap idempotence —
no new route) → the tripwire pool re-measured (prediction: it GROWS by the
new label fields that join the walk — the head/body sentences carry NBSP
joins; re-measure, do not guess) → the mobile-nav standing verification
re-run → the F-26 surfaces verified live against the reference's measured
matrices → the 99 screenshots re-captured → .env.example re-verified → the
docs lockstep sweep (README / AGENTS / CLAUDE / DEPLOYMENT / PAD / SKILL /
the D50 row / worklog / docs/session_80.md) → atomic commits + the
SSH-wrapper push.

### The recorded D51 deferrals (measured, not landed this arc)

- The vision page's own top structure (re-measured this census: the 34px/600
  LH 50 LS −0.374 h1 at y 808/785/800, gnavBottom 114/114/183 — the h1 sits
  deep in the hero-led page, mobile centered; the hero-copy div pads + the
  hero art region above).
- The store index's own top (re-measured: the h1 "Store" 80/80/48 family, y
  182/182/259, x 140 @ d beside the seasonal band / x 22 at t/m).
- The store nav bands' internal anatomy (the all-page strip 92/92/100 vs
  the per-category 102/102/114 mac · 120/120/132 vision) + the gallery top
  offset (still unmeasured).
- The mobile overview line-box form + the carried copy-corpus candidates
  (the statement copies, the (RED) content gaps, the visuallyhidden compare
  labels, the remaining sections' container widths).
