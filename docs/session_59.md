# Session 59 — Session 36 (S36): the (RED) ribbon cycle — the F-16 NBSP/ribbon/search re-model + the s35 audit findings paid

The operator's standing review prompt (the twentieth renewal): refresh the
workspace, review the doc set, validate against the codebase, the PostgreSQL
contract, audit the increment, the mobile-nav standing verification, the
parity iteration, the remediation plan + TDD, screenshots, docs lockstep,
commit + SSH-wrapper push to main.

## The cycle's context

Workspace refreshed at HEAD `e870c23` (the pushed session-35 tree +
`docs/session_58.md`, the operator's session-35 chat-log paste). Baseline
gates re-verified first, all byte-matching the docs: lint 0 (+3 accepted) ·
typecheck ×2 · unit 22/417 · build 780.60/196.12 kB · e2e 134/134 · smoke
161/161 · sitemap 591/518 (idempotent). PostgreSQL 17 verified via the
idempotent `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432). The dev
server started cleanly on 5173.

## The audit (read-only subagent, range 3b9aab4..2286884)

**0C / 0H / 2M / 2L / 3I** — the F-15 model substantively clean: every href
round-trips `parseHash`, the s34-fix payments are genuine (non-vacuous), the
sitemap delta reconciles label-by-label, traps #4/#5 respected, zero new
security surface. The findings:

- **M-1** — the two new hero arts ("iphone-lineup", "red-collection")
  escaped the exhaustive ProductArt bounds guard: `ART_IDS` was a literal
  list ("catalog arts + holiday") whose comment claimed an exhaustiveness
  the list had silently lost; both arts were in-bounds today but UNGUARDED.
- **M-2** — the (RED) Collection `artLabel` names five objects while
  `RedCollectionArt` drew four ("earbuds on a strap" missing — the (RED)
  AirPods Pro 3 with Wrist Strap).
- **L-1** — the home e2e spec's header comment still named "the duo reveal"
  (removed by F-15 itself). **L-2** — the Apple Pay "*" footnote entry
  shipped with no marker anchor on any clone surface (resolved by F-16c
  below). **I-1/I-2/I-3** — the documented residual risks/process
  observations (unpinned walk-call deletions; the redCard discarded-price
  args as in-code measured-value documentation; the docs-sweep commit
  convention).

Out-of-scope pre-existing doc drift (paid in this cycle's sweep): AGENTS.md
+ CLAUDE.md claimed the a11y tier scans "31 routes" — `a11y.spec.ts`'s ROUTES
has 36 entries (36 + 2 mobile states = the 38 axe tests).

## The mobile-nav standing verification (390×844, run TWICE — before and after the changes)

ALL PASS both runs — the bar geometry byte-equal (logo x=0 w=48, Search@246,
Bag@294, Menu@342, all 48×48 flush right); the menu mounts 11 rows + 11
expanders (display=block, visibility=visible, top=48); the Mac expansion
renders its 3 sections (26 links); a sub-link navigates (#/product/macbook-air,
the title updates, the menu unmounts); **the re-open trap check PASSES**
(remounted display=block, visibility=visible, 11 rows/expanders — React-state
mounting, no Tailwind v4 display-toggling defect); zero horizontal overflow
on 23-24 routes (incl. the two new info routes); zero console errors/warnings.

## The F-16 drift re-measurement — the (RED) ribbon cycle (live, apple.com/sg, 2026-12-01)

Zero drift re-verified on every standing surface: the five buy shelves with
every From price (mac 9-card S$999..4,499 · ipad 1,799/1,149/649/999 ·
iphone 3,099/1,899/1,749/1,449/1,099/1,249 · watch 599/1,049/1,199/349/
1,999/2,149 · home 399/399/199/499), the airpods family, the store top band
(the F-14 landed state — subhead 28px/600 rgb(129,8,49), both CTAs), the
store chip row (9 chips), the 6-promo grid, all seven editorial rails (the
"(RED)." rail's five "New"-badged cards re-measured — S$199.00 / From
S$1,049 / S$749.00 / S$89.00 / S$379.00), the bottom Quick Links (5), the
home footnotes (the 5-entry set re-measured), and ALL ELEVEN flyouts
re-diffed programmatically against `flyoutSections()` — MATCH.

**But the (RED) seasonal cycle drifted FOUR surfaces:**

1. **F-16a** — the hero tile 1 subhead carries the reference's own NBSP:
   "Find their perfect match this holiday\u00A0season." (the clone had
   shipped a regular space; never pinned).
2. **F-16b** — the hero tile 3 subhead carries an NBSP after "up": "Meet the
   most powerful iPhone line\u2060-\u2060up\u00A0ever." (pinned in three
   places with the regular-space bytes).
3. **F-16c** — the home RIBBON is now the (RED) Apple Pay donation ribbon:
   the measured sentence (the reference's own NBSPs/U+2019s — "Apple\u00A0Pay
   at\u00A0Apple", "end\u00A0AIDS.", "Until\u00A04\u00A0December.") closed by
   the "*" footnote sup link (aria-label "Footnote * symbol") and a "Shop"
   link → /sg/shop/goto/store. The settled reference measures the dark
   canvas rgb(29,29,31) / #f5f5f7 text / 14px/20px — byte-equal to the
   clone's existing ribbon CSS; the Shop link #2997ff with the SF Pro Icons
   chevron. This pays the audit's L-2: the "*" footnote's anchor lives ON
   THE RIBBON.
4. **F-16d** — the search overlay's empty-query Quick Links are the measured
   five-label set: Shop Gifts → /sg/shop/goto/store · Find a Store →
   /sg/retail/ · AirPods → /sg/airpods/ · Apple Intelligence →
   /sg/apple-intelligence/ · Apple Trade In → /sg/shop/goto/trade_in (the
   clone's initial-build set was never measured).

## The TDD execution (S36-1 + S36-2, RED first)

RED confirmed first — the fix tree's ART_IDS coverage meta-pin failed on
the literal list; the feature tree's 7 pins failed on the pre-change tree
(F-16a + F-16b + the 2 F-16c ribbon pins + the 2 F-16d search pins + the
sitemap count). Then GREEN:

1. **The S36-1 guard fixes**: ART_IDS derives from every seam that names an
   ArtId (the catalog + the hero/promo tile arts — "holiday" arrives via the
   hero tile) with the coverage as a pinned claim, not a comment;
   RedCollectionArt draws the earbuds-on-a-strap (visually verified — all
   five objects render fully in-tile, in-bounds under the extended guard);
   the home e2e header comment corrected.
2. **The S36-2 F-16 re-model**: the two NBSP subheads; the RIBBON seam
   (home-content.ts) + the Ribbon re-model (the "*" is an in-page scroll
   control to `id="home-footnotes"` on the footer's legal-notes block —
   mirroring the reference's #footnote-asterisk-1 anchor without a
   hash-href that would 404 the route; the Shop link with the inline-SVG
   chevron per D1; an explicit line-height:1 on the marker button — the
   reset font shorthand inherits a 0px line-height through the button
   default on this stack, caught by the e2e toBeVisible pin and fixed
   GREEN); the SEARCH_QUICK_LINKS seam (site-content.ts) joining the
   INFO_TITLES derivation with the D-rule routings. The sitemap delta
   MEASURED 591 → 592 routes / 518 → 519 info — the +1 "Apple Intelligence"
   prediction held.

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 425 tests** (19 seam
/ 361 + 3 component / 64 — the ProductArt bounds spec 45 incl. the coverage
pin) · build **782.26 kB / 196.51 kB gzip** (CSS 85,987 bytes / 1,190 rules)
· e2e **135/135** (97 pins + 38 axe — the new (RED) ribbon pin; the search
quick-links pins live in the existing store-flow test) · smoke **163/163**
(zero FAIL lines, zero console errors) · sitemap **592 routes / 519 info**
(idempotent).

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, content-density sampled on the changed shots (home 0.844, store
0.172). `.env.example` re-verified unchanged (zero runtime env reads;
VITE_SITE_URL sitemap-generator-only).

## The docs lockstep + delivery

README (the counts + the (RED) ribbon narrative + the hero NBSP notes + the
search quick-links narrative), AGENTS + CLAUDE (the counts + the a11y
tier's stale "31 routes" corrected to 36), DEPLOYMENT (the counts +
build/CSS figures), PAD → v2.25 (the revision block + §7.1 distribution
361/64 + §8.1 + the route split 592 = 35 product + 519 info), SKILL →
v2.25.0 (the figures + the §12 s36 lessons: the exhaustive-list-is-a-pin
lesson, the artLabel-is-a-parity-surface lesson, the
in-page-anchor-under-hash-routing lesson + Appendix B project_state =
session 36), reference-investigation D40 (the F-16 drift record), worklog
Task 148, this log.

Atomic commits (all on main): fix (the S36-1 guard fixes) → feat (the S36-2
F-16 re-model) → docs (the lockstep sweep) → the session log. The
SSH-wrapper push via `docs/ssh_git_wrapper_v3.py --remote
git@github.com:nordeim/apple-storefront-clone.git` (the paramiko shim on
PATH, the dry-run first, the operator key shredded after).

## Standing deferred debt (unchanged)

Safari/WebKit + Firefox real-device verification (the sandbox provides
headless Chromium only); real-device touch; real screen-reader output
(VoiceOver/NVDA).
