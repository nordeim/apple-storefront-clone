# Session 55 — Session 34 (S34): the store-top drift cycle — the F-14 seasonal top-band re-model + the s33 audit findings paid

The operator's standing review prompt (the eighteenth renewal): refresh the
workspace, review the doc set, validate against the codebase, the PostgreSQL
contract, audit the increment, the mobile-nav standing verification, the
parity iteration, the remediation plan + TDD, screenshots, docs lockstep,
commit + SSH-wrapper push to main.

## The cycle's context

Fresh clone at HEAD `2c73c1b` (the pushed session-33 tree + its two session
logs — no operator paste this cycle). D37's tail records the standing
status: the second consecutive zero-drift cycle, no recorded next-cycle
candidate, the standing deferred debt the Safari/Firefox real-device
verification. Baseline gates re-verified first (the fast trio): lint 0 (+3)
· typecheck ×2 · unit 22/412 — byte-matched the docs; PostgreSQL 17.12
verified via the idempotent `docs/setup_pg_z.sh` (postgres@app_db @
127.0.0.1:5432). The dev server started cleanly on 5173 (the port was free
this cycle). Playwright's Chromium re-installed for the fresh sandbox
(`npx playwright install chromium` — 133/133 verified before any change).

## The audit (read-only subagent, range 28ba1c1..2c73c1b, code delta = 5ba5c1a's 2 test files)

**0C / 0H / 1M / 2L / 4I** — the increment itself ships clean; all six
machine-claims Verified (the 3068-label walk replayed EXACTLY by an
independent esbuild harness; the four collector keys mutation-checked by
per-key drop math; the three sentinels byte-verified in the sources; the
SVG-faithful stroke parse pinned both ways; the byte-identical-build claim
consistent with the test-only delta). The one MEDIUM:

- **M-1** the tripwire walk omitted the store-rails seam's own labels — the
  HOME seam of the alias map itself (8 product-matching labels including
  "AirPods 5 - New" invisible to the guard; "Colourful finds." 10 cards and
  "Savings and offers." 3 cards carried no byte-pins — a future variant-byte
  product label there would silently info-route with every gate green) while
  the it()-name claimed "every label-bearing seam".
- **L-1** the "ALIASED U+2011" self-check was vacuous (the pin fed the
  detector an ASCII-only alias key — no variant bytes, filtered by the first
  stage, zero mutation power; no U+2011 alias key exists to write the
  full-power pin).
- **L-2** the PAD's "deleting any walk call fails a test by name" blanket
  claim was false (22 of 34 walk-call deletions fail no assertion).
- **I-1** the s33 "48 U+2011-carrying labels" pre-flight figure doesn't
  reproduce on the final tree (126 occurrences / 63 distinct across all seam
  string fields; 83/23 in the walked set — the material conclusion holds).
- **I-2** the stroke-extent ledger lacked the parseFloat unit/percentage
  approximation line; **I-3** the plan-stage "23 files" estimate superseded
  (append-only); **I-4** the walk-scope exclusions undocumented.

## The mobile-nav standing verification (390×844, run TWICE — before and after the changes)

ALL PASS both runs — the bar geometry byte-equal (logo x=0 w=48, Search@246,
Bag@294, Menu@342, all 48×48 flush right); the menu mounts 11 rows + 11
expanders (display=block, visibility=visible); the Mac expansion renders its
3 sections (Explore Mac / Shop Mac / More from Mac); a sub-link navigates
(#/product/macbook-air, the title updates, the menu unmounts); **the re-open
trap check PASSES** (remounted display=block, visibility=visible, 11
rows/expanders — React-state mounting, no Tailwind v4 display-toggling
defect); zero horizontal overflow on 20 routes; zero console errors/warnings.

## The F-14 drift re-measurement — the FIRST real reference drift since F-2..F-11

Zero drift re-verified on every standing surface: the five buy shelves
byte-stable with every From price (mac 9-card incl. the PROLED XDR Display
S$3,999; ipad Pro S$1,799/Air S$1,149/iPad S$649/mini S$999; iphone
3,099/1,899/1,749/1,449/1,099/1,249; watch Series 12→Ultra 4→SE 3→Hermès ×2;
home S$399.00/S$399/S$199/S$499); the airpods family byte-stable
(S$199/S$219/S$349/S$749 — the raw indexOf misses re-confirming the NBSP
lesson on its home ground); the seasonal home page byte-stable (hero +
6-promo sequence); the store chip row byte-stable (9 chips at 136px); all
seven editorial rails byte-stable (headers, subheads, card orders, eyebrows,
prices); ALL ELEVEN flyouts re-diffed programmatically against
`flyoutSections()` — section counts + label sets + order all MATCH (after
correcting three reference-JSON section-boundary errors against the live
`.globalnav-submenu-group` DOM — "Certified Refurbished" belongs to Shop
Special Stores, "Better with iPhone" to Mac's More-from, Support has 3
sections).

**But the store index's TOP BAND drifted** (live, DOM-side, measured):

1. The s9-measured five-label quick-links strip (Shop Gifts · Find a Store ·
   AirPods · Apple Intelligence · Apple Trade In — pinned in the unit/e2e/
   smoke suites) was REPLACED by the reference's seasonal band: h1 "Store"
   80px/600 left + a right-aligned `.rs-shop-subheader` "Find gifts
   they\u2019ll love this\u00A0holiday." 28px/600 rgb(129,8,49) (the
   reference's own NBSP) over two right-aligned 14px rgb(0,102,204) CTAs
   ("Connect with a Specialist" — the reference's href="#" chat widget;
   "Find an Apple Store" → /sg/retail).
2. The "Only at Apple." rail's trade-in and returns cards each gained a
   SECOND 24px/600 headline link (sibling `rf-ccard-content-headerlink`
   elements: "Pay in full or pay over time. Your choice." → the financing
   overlay; "Set up your new device with help from a Specialist." → the
   personal-setup overlay) — both ABSENCE-pinned since the s24 season.
3. A bottom "Quick Links" section renders after "Savings and offers." (a
   28px/600 head over five 14px secondary buttons: Find a Store / Order
   Status / Shopping Help / Returns / Your Saves) — not modeled by the clone.

The reference's own mobile store top band ships horizontal overflow
(scrollWidth 1024 at 390px) — not reproduced (the clone's no-overflow
contract is a documented superset improvement).

## The TDD execution (S34-1 + S34-2, RED first)

RED confirmed first — the tripwire sentinel pins failed without the walk
extension, and 4 store-rails pins failed without the new model. Then GREEN:

1. **The S34-1 guard fixes:** the walk now collects STORE_RAILS +
   STORE_TOP_BAND + STORE_PAGE_QUICK_LINKS (the alias map's home seam;
   **3139 labels** measured — the audit's 71-label prediction exact), the
   sentinels "AirPods 5 - New"/"Connect with a Specialist"/"Your Saves" pin
   the seam family's reach, RAIL_INFO_LABELS deliberately not walked (pure
   duplication); the vacuous self-check renamed to "a raw ASCII alias key
   does not fire it" with the non-writability note; the ProductArt ledger
   gains the parseFloat unit/percentage line; the walk's deliberate
   exclusions documented (NAV_LINKS labels, PRODUCT_EYEBROWS, HOME_FOOTNOTES).
2. **The S34-2 F-14 re-model:** `STORE_TOP_BAND` (the measured NBSP subhead +
   the two info-routed CTAs — the reference's chat/retail destinations have
   no clone equivalents, the placeholder convention) replaces
   `STORE_QUICK_LINKS`; `STORE_PAGE_QUICK_LINKS` (Order Status → the working
   Support lookup per the F-2 precedent, Shopping Help → the goto page, the
   rest info-routed) renders after the rails, before the superset grid; the
   `editorialCard` gains the two-link `sublink` anatomy — implemented as
   SIBLING links after the nested-`<a>` first attempt failed the e2e
   strict-mode locator (invalid HTML + a WCAG nested-interactive violation —
   the lesson encoded in SKILL §12); the ROUTE_RE gains the goto grammar;
   the sitemap delta MEASURED 594 → **597 routes / 521 → 524 info** (−1
   de-list +4 seeded — exactly as predicted, the count-lockstep sentinel
   firing on schedule).

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 414 tests** (19 seam
/ 353 + 3 component / 61 — the store-rails spec 17, the tripwire 6) · build
**777.63 kB / 195.42 kB gzip** (CSS 86,559 bytes / 1,202 rules) · e2e
**134/134** (96 pins + 38 axe — the store-flow spec 27) · smoke **160/160**
(zero FAIL lines, zero console errors) · sitemap **597 routes / 524 info**
(idempotent).

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, content-density sampled (the store shots 10-21% non-white — the known
profiles). `.env.example` re-verified unchanged (zero runtime env reads;
VITE_SITE_URL sitemap-generator-only).

## The docs lockstep + delivery

README (the counts + the store-page narrative), AGENTS + CLAUDE + DEPLOYMENT
(the counts + build figures), PAD → v2.23 (the revision block + §7.1 — the
table's unit rows had been left at the s32-era 348/59 by the s33 sweep, now
353/61 + the store-flow row 27 + the smoke row 160 + §7.3 + §8.1), SKILL →
v2.23.0 (the figures + the §12 s34 lessons: the negative-pin lesson, the
sibling-links lesson, the reference-mobile-defects lesson + Appendix B
project_state = session 34), reference-investigation D38 (the drift record +
the U+2011 reproducing bases), worklog Task 146, this log.

Atomic commits (all on main): fix (the S34-1 guard hardening, test-only) →
feat (the S34-2 F-14 store-index re-model) → docs (the lockstep sweep) → the
session log. The SSH-wrapper push via `docs/ssh_git_wrapper_v3.py --remote
git@github.com:nordeim/apple-storefront-clone.git` (the paramiko shim on
PATH, the dry-run first, the operator key shredded after).

## Standing deferred debt (unchanged)

Safari/WebKit + Firefox real-device verification (the sandbox provides
headless Chromium only); real-device touch; real screen-reader output
(VoiceOver/NVDA).
