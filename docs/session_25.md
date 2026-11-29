# Session 19 — the D22 fidelity debt + the D23 page: Apple Fitness+

The operator's standing review prompt (session 19 on this repo). HEAD at start: `3f31241` (the session-18 tree + the operator's session-18 chat-log paste as `docs/session_24.md`; my log for this cycle is `docs/session_25.md`, worklog Task 131).

## Environment

- Pulled tree (fast-forward `948c8e9..3f31241`; `session_24.md` brought in as the session-18 chat log — no new operator instructions in it, the regular cycle). The baseline reproduced the documented session-18 numbers exactly (unit 19/253, e2e 101/101, smoke 88/88, sitemap 612 md5-stable, build 645.67 kB / 166.42 kB gzip).
- PostgreSQL 17 rootless: "already running" (accepting connections at `postgresql://postgres:postgres@127.0.0.1:5432/app_db` — the idempotent `docs/setup_pg_z.sh` probe).
- The sandbox's background-process reaping stands: every dev-server + browser measurement runs inside one batched helper script (`.scratch/s19/` — the session-16/17/18 lesson still operational).

## Audit (read-only, web-application methodology, `skills/` excluded)

**0 CRITICAL / 0 HIGH / 4 MEDIUM / 6 LOW / 8 INFO — the first cycle where the increment itself shipped real fidelity defects.** All four Mediums verified against fresh live captures before any fix: M-1 the Arcade FAQ's two three-paragraph answers shipped their first paragraphs only (footnotes 2/3 dangled; the controller row concatenated its cta label into its answer string); M-2 the two badge-carrying Podcasts cards flattened ("The Joe Rogan ExperienceExplicit" / "凹凸电波Explicit") with the artist subtitles lost; M-3 the Podcasts hero shipped the TV dark anatomy (34px/64px) where both s18 probes measure 17px/72px — the Books light shape; M-4 the rails-grouping walk dropped a standalone rail run before a featured section and double-rendered rails across two featured sections — latent, but exactly the shapes iCloud+/Music/Fitness+ contain. The Lows: the "Fruit Ninja.1" inline marker, the Arcade promo's measured rgb(51,51,54), the Podcasts 195×244 portrait cards, a dead CSS class, six stale comment blocks, and DEPLOYMENT's "2 per-service pages" enumeration.

## Live parity (the standing mobile-nav check + the D23 scoping)

Mobile navigation re-confirmed working at 390×844 (bar byte-equal: 48px bar, Search 246, Bag 294, Menu 342; menu top=48 h=796 rgba(22,22,23,.98), 11 rows + 11 expanders with independent toggles — the stable per-row aria-label selectors close the s18 locator re-resolution lesson; sub-link navigates + unmounts; zero overflow on home + services + all four per-service routes; zero console errors; no Tailwind v4 defect).

The three remaining service pages re-measured in full (structured detail walks + the parts extractor + computed-style probes under `.scratch/s19/`: icloud 10 sections/15.3k px, music 7/10.3k px, fitness-plus 8/11.3k px). **D23 lands Apple Fitness+** — the lightest de-seed sweep (11 live seed sites vs music 13 / icloud 14), the light page on the white body with the dark #1d1d1f hero lockup + the light #f5f5f7 closing band, the pricing-tile pair the one genuinely new section kind (and it repeats: the hero band + the devices band). One page deliberately: the audit's four Mediums were this cycle's other payload, and the session-18 lesson (two pages landed with four fidelity defects shipped) set the pace.

The measured model: the plain-text ribbon (the family's only promo with no cta/footnote); the ink hero with the brand-green rgb(170,255,0) pill; three 28px/600 grey statements + the two trial tiles (the green mini-pills — "Shop now" routes to the clone's store route); the two Get-Started feature tiles; the three trainer marquee rails (28 + 14 + 14); the 12-type activity rails (non-linked tiles); the Instagram follow band (art-only cards with aria names); the four-device grid; the 13-row FAQ; the Apple Music closing cross-sell; five footnotes. D1: this page ships photo key art over a uniform rgb(221,221,221) placeholder — no per-card inline palette hints exist (unlike TV/Arcade/Podcasts) — so the rail cards carry an original curated Fitness-family palette, deterministic per card; the video/phone/progress mocks render text-only (the Books precedent).

## The S19-1 fix (TDD: 10 RED pins first — commit 0d5df6b)

The four Mediums restored against the fresh live captures (the three-paragraph joins per the TV Q5 convention; the card title/badge/subtitle re-splits with the dark-band badge token; the hero `theme: "light"`); the controller row's cta label out of its answer + the campaign `cid` joined the strip list; the grouping walk bounded per featured + flushed before a featured consumes it — pinned by a new render-level component spec (`ServiceSections.test.tsx`, the ErrorBoundary act() harness + a matchMedia stub) with both hostile shapes + the regression tier; the features copy migrated to parts arrays (the "Fruit Ninja." + `{footnote:"1"}` split); the ink promo strip + the portrait rail cards; the fidelity guard grew the two defect classes that actually shipped (the Explicit-title suffix + the inline-digit tail). The axe tier caught two contrast regressions the fixes themselves introduced (the dark-band badge at 2.78:1; the measured link at 4.31:1 on the ink strip — the reference's own AA failure) — both fixed with scoped tokens before any human look.

## The D23 execution (TDD, the plan validated against the codebase first)

The 11-site de-seed map independently re-verified by grep before execution. The D23 spec written RED (11 failing cases) → the grammar grew additively (the promo's nullable footnote/cta, the hero `ink` theme + `green` pill, the rail card's nullable href + aria, the standalone-cta's measured position above the rail, the closing mark + link, the NEW pricing kind) → the model generated from the captures (the mergeParts boundary rule restores the reference's inter-node spaces the capture's trim lost — the e2e toContainText tier caught the loss) → the walk's band-boundary semantic (a rail with its own heading opens a NEW standalone band — pinned by a fourth hostile-shape test) → the renderer + the CSS families inside the layer → the sweep → sitemap +1 service −1 info = 612 idempotent (info 565 → 564). The ROUTE_RE set-equality guard flagged the new slug exactly as planned.

## Gates (all green, on the committed tree)

lint 0 errors (3 accepted warnings unchanged) · typecheck ×2 clean · unit **20 files / 276 tests** · build **673.12 kB / 171.89 kB gzip** (CSS 73,782 B / 1,030 rules — every new family byte-verified inside the layer span by the extended smoke guard + nothing unlayered between components and utilities) · e2e **106/106** (78 pins + 28 axe) · **98/98** smoke, zero console errors · sitemap **612 routes (unchanged: +1 service −1 info, 564 info pages; idempotent)**. Live verification: the page renders the measured model at 1440×900 + 390×844, the marquee animates + pauses, zero horizontal overflow, zero console errors.

## Screenshots

59/59 valid PNGs — the standing 55 + shots 56-59 (the ink hero, the paused trainer-rails close-up, the activity band, the mobile Fitness hero); 51 + 54 re-captured (the light Podcasts hero + the ink Arcade strip — the M-3/L-2 fixes changed those pages).

## Docs lockstep

README (the per-service paragraph grows to five pages with the Fitness+ anatomy; all counts), AGENTS + CLAUDE (counts + the a11y twenty-eight routes), DEPLOYMENT (all figures + the route enumeration fixed once at five pages), PAD → v2.8 (the revision block; §7.1's table — the seam 268 + the component-spec row + service-pages 16 + a11y 28 + smoke 98; the checklist; §8.1), SKILL → v2.8.0 (§2 figures, Appendix B project_state = session-19), reference-investigation (the D23 deviation row + the session-19 audit/parity/gate ledger rows — live-tense only), worklog Task 131, `.env.example` re-verified unchanged (the app still reads zero env vars at runtime).

## Next-cycle candidates (recorded for the plan)

Music (7 sections/10.3k px, the 59-card album gallery + the plan-table grammar shared with iCloud+, 13 seed sites) and iCloud+ (10 sections/15.3k px, the 19-row plan-comparison table, 14 seed sites) — the two remaining per-service pages, both re-measured this cycle with captures in place under `.scratch/s19/`; the goto sub-page family and the accessories INFO debt stand as before.
