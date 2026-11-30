# Session 53 — the guard-hardening cycle (session 33 / F-13): zero reference drift, again + the tripwire's own blind spots closed

The operator's standing review prompt (the seventeenth renewal): refresh the
workspace, review the doc set, validate against the codebase, PostgreSQL
contract, audit the increment, the mobile-nav standing verification, the
parity iteration, the remediation plan + TDD, screenshots, docs lockstep,
commit + SSH-wrapper push to main.

## The cycle's context

Pulled tree: HEAD `28ba1c1` = the pushed session-32 tree (`213c1a3`) + the
operator's session-32 chat-log paste as `docs/session_52.md` (110 lines,
docs-only). D36's tail states the standing status: zero reference drift on
every surface, no recorded next-cycle candidate, the standing deferred debt
the Safari/Firefox real-device verification. Baseline gates re-verified first
(fast trio): lint 0 (+3) · typecheck ×2 · unit 22/407 — byte-matched the
docs; PostgreSQL 17.12 re-verified via the idempotent `docs/setup_pg_z.sh`
(postgres@app_db @ 127.0.0.1:5432). The dev server restarted cleanly on 5173
(the port had an orphan vite instance — killed by port owner, the standing
ritual).

## The audit (read-only subagent, range ca9680f..28ba1c1, code delta = de8ac66's 5 files)

**0C / 0H / 0M / 2L / 4I** — the increment ships clean; all four
machine-claims (the stroke-extent padding, the four trims, the
categoryAccessoryCard branch, the 19-export walk) Verified, Q1–Q4 answered
clean, all three mutation-checks pass by reading the math. The two LOW
findings are the s32 guard's own coverage gaps:

- **L-1** the tripwire walk is not exhaustive over the label-bearing seams
  (entertainment-page and goto-pages unwalked entirely; site-content's
  FOOTER_GROUPS/STORE_CATEGORY_LABELS/LEGAL_LINKS/INFO_TITLES unwalked;
  the accessories value-props/index-nav, the airpods consider block and the
  TV gallery unwalked) — and the collector reads only `label` fields, so
  the marketing line-up cards' `name:` fields (carrying real WJ product
  spellings) are invisible to the guard — while the in-file comment claims
  "walks EVERY label-bearing seam".
- **L-2** the detector normalizes only U+00A0/U+2060 — U+2011 (the
  non-breaking hyphen the reference's own typography uses throughout the
  very labels it guards: "USB‑C", "11‑inch") evades the net: a hyphen-
  variant product spelling would silently info-route without tripping it.

Plus INFO-1 (the stroke-width parse fallback maps garbage to 0 — SVG treats
invalid presentation values as unset, the default is 1) and the no-action
ledger entries (the documented arc-bulge approximation; the ×3
href-prefix one-liner; the hand-curated walk list).

## The mobile-nav standing verification (390×844)

ALL PASS — the bar geometry byte-equal (logo x=0 w=48, Search@246, Bag@294,
Menu@342, all 48×48 flush right); the menu mounts 11 expanders; the Mac
expansion renders its 3 sections (Explore Mac / Shop Mac / More from Mac);
a sub-link navigates (#/product/macbook-air) and the menu unmounts; the
**re-open trap check PASSES** (remounted display=block, visibility=visible
— React-state mounting, no Tailwind v4 display-toggling defect); zero
horizontal overflow on 21 routes; zero console errors/warnings.

## The F-13 drift re-measurement — ZERO reference drift, the second consecutive cycle

The live reference re-verified DOM-side against every recorded baseline:

- **The five buy shelves** byte-stable with every From price re-extracted:
  mac (Neo S$999 → Air S$1,899 → Pro M6 S$2,699 → Pro PROLED S$3,999 → iMac
  S$2,099 → mini S$1,299 → Studio S$3,499 → SD S$2,199 → SD XDR S$4,499 —
  the XDR card found in the raw text window after the tile filter missed
  its headline level), ipad (Pro S$1,799 / Air S$1,149 / iPad S$649 / mini
  S$999), iphone (3,099 / 1,899 / 1,749 / 1,449 / 1,099 / 1,249 in the
  recorded Duo→18 Pro→Air→17→17e→16 order), watch (Series 12 → Ultra 4 →
  SE 3 → Hermès Series 12 → Hermès Ultra 4), home (HomeView S$399.00 / TV
  4K S$399 / mini 2 S$199 / HomePod S$499).
- **The airpods family** byte-stable: S$199 / S$219 / S$349 / S$749 and
  every hero/tagline — the extraction lesson re-learned live: the plain
  indexOf probes missed the hero strings while the raw-window dumps
  revealed them, because the reference hides NBSP in its own typography
  (the s31 lesson re-confirmed on its home ground).
- **The seasonal home page** ("Gifts they'll love." + the tile sequence)
  matches the clone's landed state exactly.
- **All eleven flyouts** re-verified DOM-side against the live reference —
  the Store mega-menu and all ten category flyouts, every section
  byte-identical including the More-from tails (Watch's full three
  sections, Entertainment's Support section).

## The TDD execution (S33-1)

RED confirmed first — 5 failing pins: the two U+2011 detector self-checks
("AirPods 5 ‑ New" must fire; "AirTag 4 pack ‑ Free engraving" must fire —
pinning the hyphen direction), the name-collection sentinel (the marketing
WJ name "MacBook Pro 14″ a⁠n⁠d⁠ 1⁠6⁠″" must be collected), and the two
SVG-faithful stroke-extent pins (a garbage stroke-width and a
painted-no-width stroke must both pad the default 1 and flag a
699.75+0.5 floor-crosser the pre-s33 spec false-passed). Then GREEN:

1. **The L-2 fix** — the detector's variant-byte net now spans
   U+00A0/U+2060/U+2011, normalized with U+2011 → "-" (not " "), pinned
   by direction; the pre-flight scan enumerated all 48 U+2011-carrying
   labels against the canonical set — zero hits, proving the extension is
   future-proofing (the 48 are info-routed accessory strings, the audit's
   exact threat model).
2. **The L-1 fix** — the walk now covers every routing-label seam the
   audit listed: ENTERTAINMENT_PAGE, ENTERTAINMENT_INFO_LABELS, GOTO_PAGES
   + GOTO_INFO_LABELS (string[]), FOOTER_GROUPS, LEGAL_LINKS, the
   STORE_CATEGORY_LABELS values (Record), the INFO_TITLES values (Map —
   iterated explicitly, a Map's values are invisible to the object walk),
   ACCESSORIES_VALUE_PROPS/INDEX_NAV/INFO_LABELS, AIRPODS_CONSIDER/
   INFO_LABELS and TV_GALLERY joined the net; the collector reads
   label/name/title/headline (the marketing line-up's WJ names are now
   visible); the walk measured at **3068 labels** with the threshold
   re-pinned at >3000; the header comment rewritten to the tested reality;
   and the walk's reach is pinned by sentinels — the marketing WJ name,
   the TV gallery title, the goto cta — so deleting any walk call fails a
   test by name.
3. **The INFO-1 fix** — `effectiveStrokeWidth` parses SVG-faithfully: an
   unparseable or negative stroke-width counts as unset (the ancestor walk
   continues), and a painted stroke with no declared width falls back to
   the default 1 (the `strokePainted` walk mirrors the width walk); the
   corpus is untouched (paintedNoSw = 0, swNoStroke = 0 — byte-identical
   build).

Mutation checks (all fail-on-regression): reverting the ipad-pro trim
387→390 fails the per-art spec; the wrong U+2011 direction fails both
U+2011 pins; deleting the GOTO_PAGES walk call fails the sentinel pin.

## The gate (all GREEN on the final tree)

lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 412 tests** (19
seam / 351 + 3 component / 61 — the tripwire now 6, the ProductArt bounds
spec 42) · build **775.20 kB / 195.00 kB gzip — byte-identical to v2.21**
(a test-only cycle: zero shipped-code change, CSS unchanged 85,796 B / 1,194
rules) · e2e **133/133** · smoke **157/157** (zero FAIL lines, zero console
errors) · sitemap **594 routes / 521 info** (idempotent — zero routes
added, as predicted).

Screenshots: the standing 99 re-captured over the final tree, all
signature-verified PNGs, content-density sampled across the known
profiles (light marketing heroes 8–13% non-white, dark/marquee surfaces
55–98%). `.env.example` re-verified unchanged (zero runtime env reads;
VITE_SITE_URL sitemap-generator-only).

## The docs lockstep + delivery

README (22/412), AGENTS + CLAUDE + DEPLOYMENT (the counts), PAD → v2.22
(the revision block + §7.1 distribution 19/351 + 3/61 — the v2.21
historical block deliberately keeps its own 407, append-only), SKILL →
v2.22.0 (the figures + the §12 s33 lesson — "a guard's coverage claim is a
spec, not a comment: pin the sentinels that prove the walk" + Appendix B
project_state = session 33), reference-investigation D37 (the zero-drift
record + the hardening paid), worklog Task 145, this log.

Atomic commits (all on main): fix (the hardened tripwire + the
SVG-faithful spec — test-only, the build byte-identical) → docs (the
lockstep sweep) → the session log. The SSH-wrapper push via
`docs/ssh_git_wrapper_v3.py --remote
git@github.com:nordeim/apple-storefront-clone.git` (the paramiko shim on
PATH, the dry-run first, the operator key shredded after).
