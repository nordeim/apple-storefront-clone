# Session 57 — Session 35 (S35): the (RED) seasonal drift cycle — the F-15 home-hero + store-rail re-model + the s34 audit findings paid

The operator's standing review prompt (the nineteenth renewal): refresh the
workspace, review the doc set, validate against the codebase, the PostgreSQL
contract, audit the increment, the mobile-nav standing verification, the
parity iteration, the remediation plan + TDD, screenshots, docs lockstep,
commit + SSH-wrapper push to main.

## The cycle's context

Workspace refreshed at HEAD `3b9aab4` (the pushed session-34 tree +
`docs/session_56.md`, the operator's session-34 chat-log paste). Baseline
gates re-verified first, all byte-matching the docs: lint 0 (+3 accepted) ·
typecheck ×2 · unit 22/414 · build 777.63/195.42 kB · e2e 134/134 · smoke
160/160 · sitemap 597/524 (idempotent). PostgreSQL 17.12 verified via the
idempotent `docs/setup_pg_z.sh` (postgres@app_db @ 127.0.0.1:5432). The dev
server started cleanly on 5173.

## The audit (read-only subagent, range 2c73c1b..ec925d1)

**0C / 0H / 1M / 3L / 6I** — the F-14 model substantively clean: every href
round-trips `parseHash`, the sibling-links anatomy is real, the sitemap math
exact, traps #4/#5 respected, zero new security surface. The findings:

- **M-1** — two of the three new tripwire sentinels are vacuous as walk-reach
  pins: "Connect with a Specialist" (STORE_TOP_BAND) and "Your Saves"
  (STORE_PAGE_QUICK_LINKS) are both ALSO delivered by the `INFO_TITLES`
  derivation, so deleting either seam's walk call leaves every pin green
  while the comment claims "unique to it". No full-power label sentinel
  exists for either seam (verified by replay: every non-info label of
  STORE_PAGE_QUICK_LINKS is duplicated elsewhere — "Order Status" in the
  Store flyout + the footer, "Shopping Help" in the footer; ALL
  STORE_TOP_BAND labels are info-routed).
- **L-1** — `.store-top-band-ctas { align-items: flex-end; }` is dead CSS:
  the ul also carries the `items-start` utility, which wins the cascade per
  the repo's own trap-#5 contract — the shipped CTAs left-packed, the second
  31px short of the subhead's right edge (render-measured on the built
  bundle) while the reference's measured model is right-aligned.
- **L-2** — the "measured 3139" walk-count comment never reproduced (replay:
  3146). **L-3** — the walk's exclusion rationale names the removed
  STORE_QUICK_LINKS. **I-1** — the redundant `.rail-card-two-link` position
  rule. **I-2/I-3** — the duplicated CTA type + the six-arg editorialCard
  (recorded as deliberate). **I-4** — missing pins: the top-band geometry,
  the two-link card count, the returns card's main href. **I-5** — the
  bottom Quick Links also renders on the 7 per-category accessories views
  (live-verified: the reference's own pages there carry NEITHER the rails
  NOR the section — the clone's whole store layer is the documented
  superset play). **I-6** — the const-after-describe readability.

## The mobile-nav standing verification (390×844, run TWICE — before and after the changes)

ALL PASS both runs — the bar geometry byte-equal (logo x=0 w=48, Search@246,
Bag@294, Menu@342, all 48×48 flush right); the menu mounts 11 rows + 11
expanders (display=block, visibility=visible, top=48); the Mac expansion
renders its 3 sections (26 links); a sub-link navigates (#/product/macbook-air,
the title updates, the menu unmounts); **the re-open trap check PASSES**
(remounted display=block, visibility=visible, 11 rows/expanders — React-state
mounting, no Tailwind v4 display-toggling defect); zero horizontal overflow
on 20-22 routes (incl. the new (RED) info route + the merged-tile surfaces);
zero console errors/warnings.

## The F-15 drift re-measurement — the (RED) seasonal cycle (World AIDS Day, 1 December)

Zero drift re-verified on every standing surface: the five buy shelves with
every From price (mac 9-card S$999..4,499 · ipad 1,799/1,149/649/999 ·
iphone 3,099/1,899/1,749/1,449/1,099/1,249 · watch 599/1,049/1,199/349/
1,999/2,149 · home 399/399/199/499), the airpods family (S$199/S$219/
S$349/S$749), the store top band (the F-14 landed state), the store chip
row (9 chips), the 6-promo grid, the six unchanged rails' text, the bottom
Quick Links, and ALL ELEVEN flyouts re-diffed programmatically against
`flyoutSections()` via `scripts/flyout-diff.mjs` — MATCH.

**But the (RED) seasonal cycle drifted TWO surfaces:**

1. **The home hero row**: tile 2 is a NEW **(RED) Collection** tile — light
   #f5f5f7, h2 "(RED) Collection", subhead "Join us in the fight to
   end\u00A0AIDS." (the reference's own NBSP) with a footnote-number sup "1",
   "Learn more" → /sg/red/, "Shop" → /sg/shop/goto/store. Tiles 3+4 (the
   iPhone Duo "Hello, hello." and iPhone 18 Pro "Pro further." tiles) MERGED
   into ONE **iPhone** tile — light #f5f5f7, h2 "iPhone", subhead "Meet the
   most powerful iPhone line⁠-⁠up ever." (2× U+2060 word joiners around the
   hyphen), "Learn more" → /sg/iphone/, "Shop iPhone" →
   /sg/shop/goto/buy_iphone. The home footnotes moved to the (RED) seasonal
   five-entry set (the Apple Pay donation footnote *, the (RED) proceeds
   footnote 1, the heart-rate study footnote 2 with its apple.com/HRAccuracy
   tail, the TV pair) and the Watch tile's subhead marker follows
   ("wearable.2" — plain text, not a sup).
2. **The store rails**: a NEW **"(RED)."** rail in the measured slot 2 —
   subhead "Make a purchase with purpose." + five "New"-badged rf-recommcard
   product cards ("HomePod mini 2 (RED) - Red - New" S$199.00+, "Apple Watch
   Series 12 with Sport Band (RED) - New" From S$1,049, "AirPods Max 2 -
   Silver (RED) - New" S$749.00, "AirTag with AirTag FineWoven Key Ring
   (RED) - New" S$89.00, "AirPods Pro 3 with Wrist Strap (RED) - New"
   S$379.00) + the editorial promo "Join us in the fight to end AIDS." →
   /sg/red; the **"Colourful finds." rail is GONE**.

## The TDD execution (S35-1 + S35-2, RED first)

RED confirmed first — the fix tree's geometry pin failed on the left-packed
CTAs; the feature tree's 8 pins failed on the pre-change tree. Then GREEN:

1. **The S35-1 guard fixes**: the two vacuous sentinel pins replaced with
   direct seam-shape pins + honest comments; the `items-start` utility
   dropped so the measured right-aligned CTAs apply (paid with the
   bounding-box geometry pin); the walk-count comment corrected to the
   measured 3136; the exclusion rationale fixed; the redundant CSS rule
   dropped; the two-sublink count + returns main href pins added; the Quick
   Links' render reach documented; the const hoisted.
2. **The S35-2 F-15 re-model**: HERO_TILES → holiday-2026 / red-collection
   / iphone (the (RED) tile's Learn more AND the (RED). rail's editorial
   promo route to ONE info page — the reference's single /sg/red/
   destination mirrored; the merged iPhone tile routes to #/iphone +
   #/store/iphone); the duo-subhead reveal + its CSS went with the removed
   tile; four (RED) alias spellings join PRODUCT_ALIASES (catalog-derived
   prices per D10); the "(RED)." rail replaces "Colourful finds." in slot 2
   (the redCard helper: badge "New", the accessory recomm anatomy); the
   measured five-entry HOME_FOOTNOTES; two new original SVG arts
   (iphone-lineup + red-collection). The sitemap delta MEASURED 597 → 591
   routes / 524 → 518 info — the count-lockstep sentinel fired on the
   predicted 589 (only 8 of the old rail's 10 info labels de-list: "Lots of
   bright ideas." stays seeded via the Accessories page promo, the Beats 360
   Pink-with-Pink card via the per-category accessories grids).

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 417 tests** (19 seam
/ 356 + 3 component / 61 — the store-rails spec 18, the home-content spec 7)
· build **780.60 kB / 196.12 kB gzip** (CSS 85,675 bytes / 1,186 rules) ·
e2e **134/134** (96 pins + 38 axe — the duo-reveal test replaced by the
(RED)+merged-tile pins; the over-long-label pin retargeted to the mac
accessories view; the in-app Buy CTA pin retargeted to the Apple HomeView
promo tile) · smoke **161/161** (zero FAIL lines, zero console errors) ·
sitemap **591 routes / 518 info** (idempotent).

Ops notes: a long-lived dev server went stale across the ~20-edit session
(blank root, zero console errors, while the built artifact ran the smoke
battery clean) — restarted before visual verification; the screenshot run's
agent-browser zygote failures were resource exhaustion from too many
concurrent sessions — closed and re-ran clean.

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, content-density sampled on the changed shots (home 0.90, store 0.24,
the dark canvases 1.0). `.env.example` re-verified unchanged (zero runtime
env reads; VITE_SITE_URL sitemap-generator-only).

## The docs lockstep + delivery

README (the counts + the home hero-row narrative + the store-rails
narrative), AGENTS + CLAUDE + DEPLOYMENT (the counts + build/CSS figures),
PAD → v2.24 (the revision block + §7.1 distribution 356/61 + §8.1 + the
sitemap route split corrected to the measured 35 product + 518 info — the
old line's 30/529 was stale), SKILL → v2.24.0 (the figures + the §12 s35
lessons: the sentinel-honesty lesson, the utility-vs-component cascade
lesson, the stale-dev-server lesson, the sitemap-measure-don't-predict
lesson + Appendix B project_state = session 35), reference-investigation
D39 (the F-15 drift record), worklog Task 147, this log.

Atomic commits (all on main): fix (the S35-1 guard hardening) → feat (the
S35-2 F-15 re-model) → docs (the lockstep sweep) → the session log. The
SSH-wrapper push via `docs/ssh_git_wrapper_v3.py --remote
git@github.com:nordeim/apple-storefront-clone.git` (the paramiko shim on
PATH, the dry-run first, the operator key shredded after).

## Standing deferred debt (unchanged)

Safari/WebKit + Firefox real-device verification (the sandbox provides
headless Chromium only); real-device touch; real screen-reader output
(VoiceOver/NVDA).
