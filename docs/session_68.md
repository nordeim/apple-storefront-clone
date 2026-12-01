# Session 68 — Session 40 (S40): the marketing + goto/entertainment name-form corpus cycle — the F-20 re-model + the s39-cycle audit findings paid

The operator's standing review prompt (the 24th renewal): refresh the
workspace, review the doc set, validate against the codebase, the
PostgreSQL contract, audit the increment, the mobile-nav standing
verification, the parity iteration, the remediation plan + TDD,
screenshots, docs lockstep, commit + SSH-wrapper push to main.

## The cycle's context

Workspace refreshed at HEAD `bf62f2f` (the pushed session-39 tree +
`docs/session_67.md`, the operator's S39 chat-log paste). Baseline gates
re-verified first, all byte-matching the docs: lint 0 (+3 accepted) ·
typecheck ×2 · unit 23/445 · build 790.28/198.61 kB · e2e 135/135 · smoke
185/185 · sitemap 590/517 (idempotent, zero-delta regeneration).
PostgreSQL 17 verified via the idempotent `docs/setup_pg_z.sh`
(postgres@app_db @ 127.0.0.1:5432).

## The audit (read-only subagent, range 579e2ff..2db1b55)

**0C / 0H / 1M / 3L / 4I** — the F-19 increment functionally clean (every
claimed count reproduced exactly: unit 23/445, smoke 185, aliases 50, pool
3170, build figures; all three guard classes genuinely present; no
unguarded lookups). The findings:

- **M-1** — PRODUCT_SHELF_NAMES is a duplicated seam: two byte-identical
  10-entry maps, the consumed copy in category-rails.ts, a
  production-dead copy in product-display.ts (imported only by its own
  spec) — while README/PAD/SKILL present product-display.ts as THE seam.
- **L-1** — PAD §11's sitemap row still carried the pre-s38 figures
  (592/519; measured 590/517).
- **L-2** — PAD §11's catalog row said "30 products" (35) + the table's
  line counts were stale.
- **L-3** — five of the seven product-page h1 e2e pins remained on the
  pre-F-19 bare-name forms (passing via getByRole normalization but no
  longer expressing the measured "Buy X" h1s).
- **I-1** — the tripwire's F-19 alias self-check list omitted the two
  two-join forms ("Apple␣Watch Ultra␣4"/"HomePod␣mini␣2" — walk-covered
  but list-absent). **I-2** — "CSS 86,131 bytes" was a character count
  (86,135 UTF-8 bytes). **I-3** — the product-display.ts header's "Both
  maps" was ambiguous over three exported maps. **I-4** — positive
  assurance: no new unguarded lookups (verified, no action).

## The mobile-nav standing verification (390×844, run before and after)

ALL PASS both runs — the bar geometry byte-equal (logo x=0 w=48,
Search@246, Bag@294, Menu@342, all 48×48 flush right); the menu mounts 11
rows + 11 expanders; the Mac expansion renders its 3 sections (37 links
in the open menu; the NBSP family rows "MacBook\u00A0Air"/"MacBook\u00A0Pro"
byte-verified, "MacBook Neo" regular); a sub-link navigates (#/product/
macbook-air — the title "Buy MacBook Air - Apple (Singapore)", the menu
unmounts); **the re-open trap check PASSES** (React-state remount, no
Tailwind v4 display-toggling defect); zero horizontal overflow on the 25
standing routes; zero console errors/warnings.

## The F-20 drift re-measurement (live census, apple.com/sg, 2026-12-01)

The D44 candidates re-measured live + the chapternav/valueprops/accordion
extensions today's census measured on the same surfaces (three census
passes after two normalization-blind ones — the scripts' own \s+ collapses
and JSON.stringify displays destroyed the NBSP evidence twice; the
char-code marking is the only reliable display). **The scope decision
(the one-arc-per-cycle rule): F-20a landed the marketing name-form corpus
(62 re-bytes) + F-20b the goto/entertainment corpora (9 re-bytes + the
trade-in hero restructure); the content gaps + the closing-directory
corpus + the row-copy corpus + the <br> anatomies are recorded as D45
with all the measured data (the directories' full link lists beyond the
first 10 are UNMEASURED — the next cycle measures the FULL surfaces
first).**

1. **F-20a — the marketing name-form corpus**: the watch h1
   "Apple\u00A0Watch" + vision h1 "Apple\u00A0Vision\u00A0Pro" (the titles stay
   REGULAR — the measured title/h1 split); 22 chapternav chips with NBSP
   joins (mac 6 incl. "Golden\u00A0Gate", ipad 6 incl. "Shop\u00A0iPad",
   iphone 8 incl. "Shop\u00A0iPhone"/"iOS\u00A027", watch 2 — "Apple\u00A0Fitness+"/
   "watchOS\u00A027" while the watch FAMILY chips stay REGULAR, and the
   iphone closing directory stays ALL regular — the reference's own
   inverses); the iphone hero headlines + line-up tiles (the six NBSP
   forms), the watch tiles ("Apple\u00A0Watch Series 12" — the join on
   Apple\u00A0Watch only, the model words regular) and the home tiles
   ("Apple\u00A0HomeView"/"Apple\u00A0TV\u00A04K"/"HomePod\u00A0mini\u00A02"); the 14
   NBSP-bearing section heads; the iphone valueprops rows
   "Apple\u00A0Trade\u00A0In"/"Apple\u00A0Store App" (the inverse of the
   watch/ipad/mac regular rows) + home's "Apple\u00A0Store App"; the
   continuity accordion heads (5).
2. **F-20b — the goto/entertainment corpora**: the trade-in hero
   restructured to the reference's INLINE Footnote sup anatomy (ONE second
   paragraph: the lead + a real <sup> carrying the sr-only
   "\u00A0Footnote\u00A0" label + the U+25CA marker + the continuation — the
   F-18h pattern) and the tab title ships the NBSP "Apple\u00A0Trade\u00A0In -
   Apple (SG)" (the INVERSE of the regular-title pattern — the s15
   measurement was normalization-blind); the entertainment hero's three
   joins ("Spatial\u00A0Audio"/"here\u00A0\u2014"/"on\u00A0Apple" — the last landed
   at D20, re-verified), the section names "Apple\u00A0TV"/"Apple\u00A0Fitness+"
   and the subheads "Apple\u00A0Originals"/"Apple\u00A0Games app"/" Zero\u00A0ads.".

## The TDD execution (S40-1 + S40-2, RED first)

The S40-1 fix tree's pins passed immediately where they pin
current-correct behavior (the M-1 single-homing refactor kept every byte
pin green; the L-3 pin-expression upgrades; the I-1 list extension). The
S40-2 feature tree's **13 pins failed on the pre-change tree** (the
marketing h1/vision-heads/chapternav-lookups + the new corpus block's 5,
the goto hero restructure, the entertainment re-bytes, the goto title).
Then GREEN, with the existing machinery catching the mistakes exactly as
designed: **the tripwire's detector fired on the three un-aliased watch
tile forms** (PRODUCT_ALIASES grew 50→53 + the synthetic probe moved to
"AirPods\u00A0Max 2"), and **the smoke battery's first pass caught four
probe-authoring defects** (the Array.includes element-equality trap —
composite headings that embed their CTAs need some/startsWith; the
getByRole NBSP normalization making count===0 checks unpassable; the
sup's textContent including the sr-only label; two missing \u00A0 escapes
in the chapternav expectations).

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **23 files / 450 tests** (20
seam / 386 + 3 component / 64) · build **790.79 kB / 198.76 kB gzip**
(CSS 86,226 characters (86,230 UTF-8 bytes) / 1,196 rules — the F-20b
growth over the s38/s39 trees is the goto-hero sup CSS) · e2e **135/135**
· smoke **191/191** (185 + six F-20 byte-exact probes, the goto title pin
re-byted) · sitemap **590 routes / 517 info** (idempotent — ZERO delta,
the prediction held: no re-byted label feeds slugify).

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, the pixel-level content densities matching the known profiles
(home 0.847, store 0.172, product 0.225). `.env.example` re-verified
unchanged.

## The docs lockstep + delivery

README (the counts + the F-20 narratives on the marketing/goto/
entertainment families), AGENTS + CLAUDE + DEPLOYMENT (the counts + the
build/CSS figures), PAD → v2.29 (the revision block + §7.1 distribution
386/64 + §8.1's F-20 growth statement + §11's line-count refresh), SKILL
→ v2.29.0 (the figures + the §12 s40 lessons: the per-surface inversion
across adjacent surfaces + Array.includes element equality + the
frontmatter version 2.26.0→2.29.0 the s38/s39 sweeps missed + Appendix B
project_state = session 40), reference-investigation D44 (the F-20 drift
record + the D45 next-cycle candidates with ALL today's measured data:
the closing-directory corpus, the row-copy corpus, the statement copies,
the <br> anatomies, the content gaps incl. the home chapternav
structural gap), worklog Task 152, this log.

Atomic commits (all on main): fix (the S40-1 guard fixes) → feat (the
S40-2 F-20 re-model) → docs (the lockstep sweep) → session log. The
SSH-wrapper push via `docs/ssh_git_wrapper_v3.py --remote
git@github.com:nordeim/apple-storefront-clone.git` (the paramiko shim on
PATH, the dry-run first, the operator key shredded after).

## Standing deferred debt (unchanged)

Safari/WebKit + Firefox real-device verification (the sandbox provides
headless Chromium only); real-device touch; real screen-reader output
(VoiceOver/NVDA). Next cycle: the D45 candidates — the closing-directory
corpus (measure the FULL directories first — today's census cut at 10
links), the valueprops row-copy corpus (the reference ships two-sentence
copies), the statement/essential-card copies, the <br> anatomies (the
Why-Apple h2s, the storage line, the watch chapternav's two-span family
labels), and the content gaps (the "(RED) collection." sections, the
watch shelf's (RED) card, the iPhone 18 Pro Max catalog question, the
home chapternav structural gap).
