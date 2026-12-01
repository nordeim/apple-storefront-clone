# Session 64 — Session 38 (S38): the store-rails NBSP + footnote-marker corpus cycle — the F-18 re-model + the s37-cycle audit findings paid

The operator's standing review prompt (the 22nd renewal): refresh the
workspace, review the doc set, validate against the codebase, the
PostgreSQL contract, audit the increment, the mobile-nav standing
verification, the parity iteration, the remediation plan + TDD,
screenshots, docs lockstep, commit + SSH-wrapper push to main.

## The cycle's context

Workspace refreshed at HEAD `9658123` (the pushed session-37 tree +
`docs/session_63.md`, the operator's S37 chat-log paste). Baseline gates
re-verified first, all byte-matching the docs: lint 0 (+3 accepted) ·
typecheck ×2 · unit 22/428 · build 782.60/196.66 kB · e2e 135/135 · smoke
163/163 · sitemap 592/519 (idempotent). PostgreSQL 17 verified via the
idempotent `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432).

## The audit (read-only subagent, range e7cb0c2..b3a903d)

**0C / 0H / 1M / 2L / 3I** — the F-17 increment functionally clean: every
gate re-run green by the auditor, all ten new `PRODUCT_ALIASES` keys
verified to resolve live, the `familyLink` delegation routing-verified
per label against the pre-change rule, every planted NBSP verified in
position. The findings:

- **M1** — the `STORE_CATEGORY_LABELS.watch` NBSP re-byte feeds a FIFTH
  consumer the s37 enumeration never named: the marketing watch page's
  closing superset band (`MarketingPage.tsx` renders `Shop
  {storeLabel}.`), unmeasured at s37, held by no byte pin — and the
  `getByRole` e2e pin is NBSP-blind (verified empirically: Playwright's
  `hasText`/role-name matching normalizes NBSP→space on both sides).
- **L1** — `route-title.ts`'s watch entry keeps the regular form while
  the h1 renders NBSP; the header comment ("the tab and the page never
  disagree") is byte-false + the test comment's h1 quote stale.
- **L2** — the four new e2e NBSP pin comments mis-justify them ("hasText
  does substring matching — the raw form must be quoted" is wrong in
  both directions).
- **I1** — `CATEGORIES` (catalog.ts) undocumented in the tripwire's
  exclusions. **I2** — no blanket alias-value pin. **I3** — the pool-size
  comment cites the s35 measurement.

## The mobile-nav standing verification (390×844, run before and after)

ALL PASS both runs — the bar geometry byte-equal (logo x=0 w=48,
Search@246, Bag@294, Menu@342, all 48×48 flush right); the menu mounts 11
rows + 11 expanders (display=block, visibility=visible, top=48); the Mac
expansion renders its 3 sections (37 links, the NBSP family rows
byte-verified — "MacBook\u00A0Air"/"MacBook\u00A0Pro" NBSP, "MacBook Neo"
regular, measured); a sub-link navigates (#/product/macbook-air, the
title updates, the menu unmounts); **the re-open trap check PASSES**
(remounted display=block, 11 rows/expanders — React-state mounting, no
Tailwind v4 display-toggling defect); zero horizontal overflow on the 25
standing routes; zero console errors/warnings.

## The F-18 drift re-measurement — the store-rails corpus (live, apple.com/sg, 2026-12-02)

Zero CONTENT drift re-verified on every standing surface — the chip row,
the 7 rail heads, the top band + CTAs, the bottom Quick Links, the (RED)
rail's five cards + prices, the buy-page h1s — including the "Only at
Apple." anatomy re-verified as SEVEN scroller slots (the 9 `.rf-ccard`
DOM count is an over-count of a nested structure: two slots hold a
stacked PAIR of `rf-ccard-17` cards, confirming the s34 two-link model).

**The byte-level census landed the D41 candidate's store-rails surface —
the reference's own NBSP product-name corpus plus the footnote-marker
system the rails carry (invisible to every standing harness):**

1. **F-18a** — "The latest.": seven NBSP titles ("iPhone\u00A018\u00A0Pro",
   "Apple\u00A0Watch Series\u00A012", "Apple\u00A0HomeView",
   "iPhone\u00A0Duo", "Apple Watch Ultra\u00A04", "MacBook\u00A0Pro
   PROLED\u00A0XDR\u00A0Display", "AirPods\u00A05") + the NBSP eyebrow
   "NEW 14” WITH\u00A0M6" (measured on BOTH the rail card and the buy-mac
   shelf card — `PRODUCT_EYEBROWS["macbook-pro-m6"]` re-bytes with it);
   "iPad mini"/"Apple TV 4K"/"HomePod mini 2"/"iMac"/"MacBook Pro" stay
   REGULAR on this rail (measured).
2. **F-18b** — Personalisation's "MacBook\u00A0Neo" (its own buy-page h1
   stays REGULAR — the reference's per-surface inconsistency).
3. **F-18c** — Holiday picks' five NBSP-joined labels (the Tech21
   "iPhone\u00A017", the standalone "iPhone\u00A017", "Light\u00A02",
   "iPad\u00A0Air", and the three-NBSP "Smart\u00A0Folio for
   iPad\u00A0mini (A20\u00A0Pro) - Taupe - New").
4. **F-18d** — Home essentials' "HomePod\u00A0mini\u00A02 - Green - New"
   and "AirPods Max\u00A02 - Orange - Free engraving" — BOTH re-route to
   product pages (the reference's own measured hrefs; the clone's
   info-routing was drift, not a convention — the (RED) card 1/3
   precedent pays this), de-listing two info slugs: **592→590 routes /
   519→517 info** (the prediction held, MEASURED).
5. **F-18e** — "Only at Apple.": "Join the fun at Apple\u00A0Camp" + the
   trade-in card's end-of-label ‡ footnote marker.
6. **F-18f** — "Savings and offers.": the education card's trailing
   period + the mid-text ※ (after "Apple\u00A0Watch") + the end-of-label #
   (modeled as `labelParts` — the service-pages pattern; `label` stays
   the routing key, the slug unchanged) + the refurb card's measured
   U+00AD soft hyphens ("one\u00AD-\u00ADyear").
7. **F-18g** — the GST-approximation lines: "Includes GST of approx.
   S$X.∆" under the price on exactly FOUR cards (MacBook Neo / iPhone 18
   Pro / iPhone 17 / Apple HomeView — the Green card carries none,
   measured), the amounts derived from THIS clone's catalog
   (gstIncluded — D10: 899→S$74.23, 1799→S$148.54, 1349→S$111.39,
   449→S$37.07).
8. **F-18h** — the trial-offer editorial markers: Music ± (end-of-desc),
   TV § (end-of-label), Arcade † (end-of-desc).
9. **F-18i** — the store footnotes section (a NEW surface): eight
   marker+text pairs (◊ ∆ § ± † ‡ ※ #) rendered after the bottom Quick
   Links on every route that renders the rails; the ◊ text carries the
   reference's NBSP joins, the ‡ text carries 9 U+2011s.

**Recorded next-cycle candidates (D43):** the buy-shelf product-name
corpus (buy-mac measured today), the marketing pages' section heads, the
product-page h1 forms (the reference's per-product buy h1s — NBSP,
regular and different-NAME forms for the same products), the
goto/entertainment corpora, and the five other buy pages' eyebrows.

## The TDD execution (S38-1 + S38-2, RED first)

The fix tree's pins passed immediately where they pin current-guard
behavior (the s35 seam-SHAPE precedent); the feature tree's **9 pins
failed on the pre-change tree** (the store-rails label/eyebrow blocks,
the footnote-corpus + store-footnotes blocks, the F-18 alias self-check,
the category-rails eyebrow, the sitemap count). Then GREEN:

1. **The S38-1 guard fixes**: the fifth watch-label consumer enumerated
   + its first BYTE-EXACT pin (`textContent()`+`toBe` — the byte-exact
   pin class); the title/h1 split comment (both forms measured on the
   reference's own buy-watch — no code change, the clone already mirrors
   it); the four e2e pin comments corrected; the CATEGORIES exclusion
   documented; the blanket alias-value pin; the pool re-measured (3140).
2. **The S38-2 F-18 re-model**: the 18 label re-bytes + the 11 raw-byte
   alias keys (the tripwire's F-18 self-check pins them all); the
   footnote/descFootnote/labelParts/gstApprox card fields; the
   `RailCardFootnote` sup + `RailCardLabelParts` renderers (the
   service-pages patterns); the GST line derived from the catalog; the
   Green/Orange re-routes; the `STORE_FOOTNOTES` model + the
   `StoreFootnotes` section + the `.store-fn`/`.store-footnotes`/
   `.store-footnote` CSS in `@layer components`. The smoke battery
   caught the JSX attribute-string trap mid-landing
   (`marker="\u2206"` rendered the literal six characters until the
   expression form `marker={"\u2206"}` replaced it — the byte-exact
   probe class working as designed).

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 432 tests** (19
seam / 368 + 3 component / 64) · build **788.35 kB / 198.03 kB gzip** (CSS
86,131 bytes / 1,194 rules, measured as the inlined `<style>` block) ·
e2e **135/135** (97 pins + 38 axe) · smoke **173/173** (163 + ten
byte-exact F-18 probes; zero FAIL lines, zero console errors) · sitemap
**590 routes / 517 info** (idempotent — the two de-listed slugs verified
as the only diff).

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, content-density sampled (home 0.848, store 0.172 — the known
profiles). `.env.example` re-verified unchanged.

## The docs lockstep + delivery

README (the counts + the F-18 narrative), AGENTS + CLAUDE + DEPLOYMENT
(the counts + the build/CSS figures), PAD → v2.27 (the revision block +
§7.1/§7.3/§8.1), SKILL → v2.27.0 (the figures + the §12 s38 lessons:
count the scroller SLOTS, not the card elements; a JSX attribute string
literal is not a JS string; the reference's per-surface inconsistency is
total — never promote a measured form to a canonical form + Appendix B
project_state = session 38), reference-investigation D42 (the F-18 drift
record + the D43 next-cycle candidates), worklog Task 150, this log.

Atomic commits (all on main): fix (the S38-1 guard fixes) → feat (the
S38-2 F-18 re-model) → docs (the lockstep sweep) → session log. The
SSH-wrapper push via `docs/ssh_git_wrapper_v3.py --remote
git@github.com:nordeim/apple-storefront-clone.git` (the paramiko shim on
PATH, the dry-run first, the operator key shredded after).

## Standing deferred debt (unchanged)

Safari/WebKit + Firefox real-device verification (the sandbox provides
headless Chromium only); real-device touch; real screen-reader output
(VoiceOver/NVDA). Next cycle: the D43 candidates — the buy-shelf
product-name corpus (buy-mac measured), the marketing pages' section
heads, the product-page h1 forms, the goto/entertainment corpora, and
the five other buy pages' eyebrows.
