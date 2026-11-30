# Session 51 — the drift-sweep cycle (session 32 / F-12): zero reference drift + the s31 audit findings paid

The operator's standing review prompt (the sixteenth renewal): refresh the
workspace, review the doc set, validate against the codebase, PostgreSQL
contract, audit the increment, the mobile-nav standing verification, the
parity iteration, the remediation plan + TDD, screenshots, docs lockstep,
commit + SSH-wrapper push to main.

## The cycle's context

Pulled tree: HEAD `ca9680f` = the pushed session-31 tree (`fee97cc`) + the
operator's session-31 chat-log paste as `docs/session_50.md` (a 201-line raw
log, docs-only). D35's tail states the standing status: **"No recorded
next-cycle candidate remains"** — every category line-up (F-6..F-11) and the
services family (D21..D25) are landed. The standing deferred debt: the
Safari/Firefox real-device verification (still not executable in this
sandbox — no real devices).

Baseline gates re-verified first (fast trio): lint 0 (+3) · typecheck ×2 ·
unit 21/398 — byte-matched the docs; e2e 133 / smoke 157 / sitemap 594-521
verified on the identical tree in the immediately-prior session (the only
new commit is a markdown file). PostgreSQL 17.12 re-verified via the
idempotent `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432).

## The audit (read-only subagent, range 1b81d49..ca9680f)

**0C / 0H / 0M / 1L / 4I** — the increment ships clean; all four
machine-claims Verified:

- **L-1** the bounds spec samples anchors/corners/cardinals but never
  inflates by `stroke-width/2` (the art carries strokes up to 34 units) —
  the header's documented-approximation ledger was false-by-omission.
- I-1 the colour-suffixed Max 2 cards keep the measured S$749 beside the
  clone's S$649 (the pinned colour-suffix convention — deliberate).
- I-2 the category-rails local `accessoryCard` helper has no productId
  branch (the F-11 conversion bypassed it with an inline literal).
- I-3 the transform grammar guard is narrower than legal SVG grammar (by
  design — fail-loud).
- I-4 the NBSP normalization lives only in the store-rails alias map — no
  cross-seam tripwire (the latent s31-lesson class).

The audit's four questions answered clean: no un-aliased NBSP product
labels remain (full byte-scan); all geometry in-bounds with zero
zero-headroom elements; no implementation-detail assertions in the touched
specs; no measured reference price renders on any converted surface.

## The mobile-nav standing verification (390×844)

ALL PASS — the bar geometry byte-equal (logo x=0 w=48, Search@246, Bag@294,
Menu@342, all 48×48 flush right); the menu mounts 11 expanders; the Mac
expansion renders its 3 sections; a sub-link navigates (#/product/macbook-air)
and the menu unmounts; the **re-open trap check PASSES** (display=block,
visibility=visible — React-state mounting, no Tailwind v4 display-toggling
defect); zero horizontal overflow on 21 routes; zero console errors/warnings.

## The F-12 drift re-measurement — ZERO reference drift

With no recorded candidate, the cycle re-measured the live reference against
every recorded baseline:

- **The five buy shelves** byte-match D30–D34's recorded line-ups — mac
  (9-card: Neo S$999-ref → Air S$1,899-ref → Pro M6 S$2,699-ref → Pro
  PROLED S$3,999-ref → iMac S$2,099-ref → mini S$1,299-ref → Studio
  S$3,499-ref → SD S$2,199-ref → SD XDR S$4,499-ref), ipad (Pro → Air →
  iPad → mini NEW), iphone (Duo NEW → 18 Pro NEW → Air → 17 → 17e → 16 —
  the Duo's clone price S$2,799 is the recorded pre-F-8 provenance, not
  drift), watch (Series 12 → Ultra 4 → SE 3 → Hermès ×2), home (HomeView →
  TV 4K → mini 2 → HomePod).
- **The airpods family** byte-stable vs the s31 capture: the heroes
  (AirPods 5 / Pro 3 / Max 2 ×2), the taglines, the prices
  (S$199/S$219/S$349/S$749), the compare module, the buy-airpods/airpods-5
  page (the two model radios + the flat prices).
- **The seasonal home page** matches the clone's landed state ("Gifts
  they'll love." + the TV+ rails + the footer).
- **The store index chip row** 11/11.
- **All eleven flyouts** re-extracted from the live DOM and diffed
  programmatically against `flyoutSections()` through a temporary vitest
  harness: 10/10 categories MATCH + the store mega-menu MATCH (17 = 17) —
  the harness deleted after the diff.

## The TDD execution (S32-1)

RED confirmed first: 4 failing pins (2 stroke-extent + 2
categoryAccessoryCard). Then GREEN:

1. **The L-1 fix** — `effectiveStrokeWidth` walks the element's ancestor
   chain (jsdom does not inherit SVG presentation attributes, so the walk
   is explicit); every sampled point is padded by ±sw/2 axis-aligned
   (conservative and sound: a painted stroke cannot cross the viewBox
   without a padded point crossing first); the header's approximation
   ledger updated honestly. **The strengthened spec immediately caught
   FOUR real sub-unit stroke-extent overshoots** invisible to anchor
   sampling — the iphone-18-pro rotated body corner at 699.1+1.5=700.6, and
   three ipad bodies (pro/air/mini) sitting exactly at y=700 with
   stroke-widths 2–3. The four bodies trimmed (470→468, 390→387, 390→388,
   420→418 — all <0.8% visually, verified live on the dev server with the
   exact rendered geometry) and pinned by the spec's new describe block
   (4 cases: the floor crosser, the inherited-stroke ceiling crosser, the
   legal extent, the zero-width).
2. **The I-2 fix** — `categoryAccessoryCard` exported with the store-rails
   productId branch (a product-named label drops the measured price and
   routes `productId`), the internal callers aliased zero-diff, pinned
   both ways (the product drop + the info-routed keep).
3. **The I-4 guard** — `nbsp-tripwire.test.ts`: 19 label-bearing exports
   walked, any label that names a catalog product modulo whitespace but
   carries NBSP/U+2060 MUST resolve through `findProductId` (aliased) —
   else it would silently info-route. Two detector self-checks
   (fixture-proven: a synthetic `iPhone\u00A0Duo` spelling fires; the
   aliased `AirPods\u00A05` does not).

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 407 tests** (19
seam / 348 + 3 component / 59 — the bounds spec now 40 cases) · build
**775.20 kB / 195.00 kB gzip** (CSS unchanged 85,796 B / 1,194 rules) ·
e2e **133/133** (95 pins + 38 axe) · smoke **157/157** (zero FAIL lines,
zero console errors) · sitemap **594 routes / 521 info** (idempotent —
zero routes added, as predicted).

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, content-verified (0.93–0.99 non-white density). `.env.example`
re-verified unchanged (zero runtime env reads; VITE_SITE_URL
sitemap-generator-only).

## The docs lockstep + delivery

README (22/407 + 775.20), AGENTS + CLAUDE + DEPLOYMENT (counts + figures),
PAD → v2.21 (the revision block + §7.1 distribution + §8.1 + the pre-ship
checklist), SKILL → v2.21.0 (the figures + the two §12 s32 lessons +
Appendix B project_state = session 32), reference-investigation D36 (the
zero-drift record + the findings paid), worklog Task 144, this log.

Atomic commits (all on main): fix (the spec strengthening + the four art
trims + the helper branch + the tripwire) → docs (the lockstep sweep) →
the session log. The SSH-wrapper push via `docs/ssh_git_wrapper_v3.py
--remote git@github.com:nordeim/apple-storefront-clone.git` (the paramiko
shim on PATH, the dry-run first, the operator key shredded after).
