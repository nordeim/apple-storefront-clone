# Session 61 — Session 37 (S37): the NBSP typography cycle — the F-17 nav-family label corpus re-model + the s36 audit findings paid

The operator's standing review prompt (the twenty-first renewal): refresh the
workspace, review the doc set, validate against the codebase, the PostgreSQL
contract, audit the increment, the mobile-nav standing verification, the
parity iteration, the remediation plan + TDD, screenshots, docs lockstep,
commit + SSH-wrapper push to main.

## The cycle's context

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

- **L-1** — the M-1 "coverage meta-pin" is tautological by construction (the
  derivation and the pin iterate the same arrays), so its comment overclaims
  twice: a new TILE art cannot escape (auto-derived) and a new SEAM naming
  an ArtId escapes both the derivation and the pin silently.
- **L-2** — the NBSP/WJ tripwire's walk did not grow with the increment's
  two new label-bearing seams (`SEARCH_QUICK_LINKS`, `RIBBON`).
- **L-3** — dead class name `ribbon-chevron` (no such rule in
  `src/index.css`; the span is functionally needed).
- **I-1** — the `#home-footnotes` e2e pin uses the weaker `toBeAttached()`.
  **I-2** — two more structurally-identical `{label, href}` interfaces (a
  convention call, recorded not paid).

## The mobile-nav standing verification (390×844, run TWICE — before and after the changes)

ALL PASS both runs — the bar geometry byte-equal (logo x=0 w=48, Search@246,
Bag@294, Menu@342, all 48×48 flush right); the menu mounts 11 rows + 11
expanders (display=block, visibility=visible, top=48); the Mac expansion
renders its 3 sections (37 links — the NBSP family rows
"MacBook\u00A0Air"/"MacBook\u00A0Pro"/"Mac\u00A0mini"/"Mac\u00A0Studio"
rendering after the re-model, byte-matching the reference's own mobile
drawer); a sub-link navigates (#/product/macbook-air, the title updates, the
menu unmounts); **the re-open trap check PASSES** (remounted display=block,
visibility=visible, 11 rows/expanders — React-state mounting, no Tailwind v4
display-toggling defect); zero horizontal overflow on 25 routes; zero
console errors/warnings.

## The F-17 drift re-measurement — the NBSP typography cycle (live, apple.com/sg, 2026-12-01)

Zero CONTENT drift re-verified on every standing surface: ALL ELEVEN flyouts
re-diffed programmatically against `flyoutSections()` — MATCH (the
reference's nav DOM re-wrapped — the 11 category LIs are now DIVs inside one
`li.globalnav-menu > .globalnav-menu-list`, the section heading moved
`.globalnav-submenu-heading` → `h2.globalnav-submenu-header` — an invisible
implementation detail, not a parity surface); all 9 home tiles; the (RED)
Apple Pay ribbon; the store top band + CTAs; the 7 rail heads; the "(RED)."
rail's five cards + prices (S$199.00 / From S$1,049 / S$749.00 / S$89.00 /
S$379.00); the bottom Quick Links; the chip row; the buy-page h1s; the
reference's mobile drawer (11 rows + the hidden search panel).

**But the byte-level census found the reference's own NBSP no-wrap
typography corpus — invisible to every standing harness (the flyout diff's
`norm` collapses NBSP→space; the label pins shipped regular spaces). Six
drifts modeled, each byte-measured per surface (the reference's own usage
is per-surface inconsistent):**

1. **F-17a** — the flyout label corpus: 28 labels + the iphone
   "Explore\u00A0iPhone" heading (`STORE_CATEGORY_LABELS.watch` =
   "Apple\u00A0Watch" feeding the store flyout's category row, the watch
   flyout's template links, the accessories flyout's row and the buy-watch
   h1; the mac/ipad/watch family rows; the vision Explore row; the home
   flyout's Apple TV 4K + Apple TV app; the entertainment flyout's five
   service labels + two support rows — its own "Apple TV"/"Apple Fitness+"
   stay regular, measured; the support flyout's Apple Account and Password).
2. **F-17b** — the footer's nine labels (Apple Pay, Manage Your Apple
   Account, the Entertainment column's six — "Apple Podcasts" stays
   REGULAR, the inverse of the flyout's own label — and Apple Trade In
   with both NBSPs).
3. **F-17c** — the search overlay's "Apple Trade\u00A0In" (ONE NBSP — a
   different form than the footer's).
4. **F-17d** — the chip row's "Apple Vision\u00A0Pro".
5. **F-17e** — the home footnotes' sentence joins (fn0/fn2/fn3/fn4; fn1
   measured NBSP-free).
6. **F-17f** — the (RED) rail's fifth card title
   "AirPods\u00A0Pro\u00A03\u00A0with Wrist\u00A0Strap\u00A0(RED)".

**Recorded next-cycle candidates (D41):** the store/marketing-family
product-name NBSP corpus (the reference NBSP-joins catalog names on the
store rails and buy shelves — moves catalog.ts product names and every
surface rendering them), and the reference's stale-cached /sg/store footer
variant (older labels, no NBSPs — the clone models the current build's
footer site-wide).

## The TDD execution (S37-1 + S37-2, RED first)

RED confirmed first — the fix tree's walk/shape pins failed on the current
tree (the mutation check: reverting ART_IDS to a literal list fails the
coverage pin); the feature tree's **18 pins failed on the pre-change tree**.
Then GREEN:

1. **The S37-1 guard fixes**: the ART_IDS comment states the pin's actual
   contract (mutation-verified); the tripwire walk grows
   `SEARCH_QUICK_LINKS` + the seam-SHAPE pin (the s35 M-1 precedent — every
   label reaches the pool via other seams, so a label sentinel would be
   vacuous) + the RIBBON exclusion documented; the dead `ribbon-chevron`
   class dropped; the `#home-footnotes` pin upgraded to `toBeVisible`.
2. **The S37-2 F-17 re-model**: the label corpus carries the reference's
   own bytes; `familyLink` delegates to the alias-aware `railCardHref` (the
   s13-4 one-routing-rule, no import cycle) and `PRODUCT_ALIASES` gains the
   ten raw-byte keys — **the tripwire detector itself FIRED on the chip
   label mid-landing and caught the missing alias, exactly as designed**;
   slugify maps `\u00A0` → `-` so every info slug is byte-stable — the
   sitemap delta MEASURED ZERO (592/519, idempotent).

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 428 tests** (19 seam
/ 364 + 3 component / 64 — the tripwire's 7 tests incl. the new alias
self-check) · build **782.60 kB / 196.66 kB gzip** (CSS 85,943 bytes / 1,190
rules, measured as the inlined `<style>` block — hash-verified
byte-identical to the session-36 build; the s36 record's 85,987 was the
standalone-asset measurement) · e2e **135/135** (97 pins + 38 axe — the NBSP
family-row/search/RED-card pins updated, raw forms quoted) · smoke
**163/163** (zero FAIL lines, zero console errors) · sitemap **592 routes /
519 info** (idempotent).

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, content-density sampled on the changed shots (home 0.844, store
0.172). `.env.example` re-verified unchanged (zero runtime env reads;
VITE_SITE_URL sitemap-generator-only).

## The docs lockstep + delivery

README (the counts + the F-17 narratives), AGENTS + CLAUDE (the counts),
DEPLOYMENT (the counts + the build/CSS figures with the measurement-method
note), PAD → v2.26 (the revision block + §7.1 distribution 364/64 + the
3142-label walk + §7.3 + §8.1), SKILL → v2.26.0 (the figures + the §12 s37
lesson: a diff harness's normalization is a blind spot — pin the raw bytes
of every surface the harness normalizes + Appendix B project_state =
session 37), reference-investigation D41 (the F-17 drift record + the two
next-cycle candidates), worklog Task 149, this log.

Atomic commits (all on main): fix (the S37-1 guard fixes) → feat (the
S37-2 F-17 re-model) → docs (the lockstep sweep). The SSH-wrapper push via
`docs/ssh_git_wrapper_v3.py --remote
git@github.com:nordeim/apple-storefront-clone.git` (the paramiko shim on
PATH, the dry-run first, the operator key shredded after).

## Standing deferred debt (unchanged)

Safari/WebKit + Firefox real-device verification (the sandbox provides
headless Chromium only); real-device touch; real screen-reader output
(VoiceOver/NVDA). Next cycle: the D41 candidate — the store/marketing-family
product-name NBSP corpus (moves catalog.ts product names and every surface
rendering them).
