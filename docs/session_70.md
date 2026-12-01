# Session 70 — S41 (the 25th renewal): the closing-directory re-model cycle

The standing review prompt, refreshed: the workspace persisted from the S40
push (`main @ 2e31b53` + the session-log pair commit `6e25262`). This is the
next standing renewal (**S41**), with the D45 candidates as the recorded
scope. Let me pull and re-anchor.

`git pull` fast-forwarded `2e31b53 → 6e25262` (only `docs/session_69.md` —
the S40 cycle's session-log pair). The doc set: session_68/69 (the S40 cycle
complete and pushed), REMEDIATION_PLAN's Session 40 section, worklog Task
152, the D44 row's D45 candidates. This cycle: baseline → PostgreSQL →
audit → mobile-nav → the D45 full-directory census (the caution note) →
the S41 plan → TDD → gate → screenshots → docs → push.

The baseline gate verified GREEN, byte-matching the docs: lint 0 (+3
accepted) · typecheck ×2 · unit **23 files / 450 tests** · build
**790.79/198.76 kB** · e2e **135/135** · smoke **191/191** · sitemap
**590/517 idempotent zero-delta**. PostgreSQL 17 verified via the
idempotent `docs/setup_pg_z.sh` (`postgres@app_db @ 127.0.0.1:5432`).

The audit (read-only subagent, range `bf62f2f..2e31b53`, skills/ excluded):
**0C/0H/0M/1L/2I** — the increment unusually disciplined (the 62 re-bytes
verified byte-pure: normalizing NBSP→space makes the minus/plus lines
identical; the re-byted labels never feed a slug/href/anchor; the M-1
single-homing byte-identical; the pool claim reproduced at 3171). The
findings: the orphaned `.goto-footnote` CSS rule (L), the wrong diamond
escape in the F-20b test comments (\u25C8 vs the pinned \u25CA, I), the
inaccurate routing-rationale comment on the F-20 alias entries (I).

The mobile-nav standing verification: the /tmp script from S39 had drifted
from the current GlobalNav markup (`nav.globalnav` and button `id`s are
gone) — rewrote it v2 against the current implementation
(`nav.globalnav-bar`, the `aria-label="{label} menu"` expanders with
`aria-controls` only when open, the label flip to "Close menu"): **ALL
PASS, byte-verified** — bar geometry byte-equal at 48px, the menu opens 11
rows/11 expanders, the Mac section expands 26 links with the NBSP family
rows byte-verified, sub-navigation works, the **re-open trap clear** after
both navigate and close, zero overflow on 25 routes, zero console errors.

The D45 census — the caution note paid: the first pass caught the
globalnav flyout instead of the closing directory (the "Explore All"
heuristic); the second pass's `\s+` normalization destroyed the NBSP
evidence (the S40 lesson, re-learned); the third pass marked the char
codes and measured the FULL directories on all 5 pages. **The structural
discovery:** the reference's closing directory is a GROUPED, LARGE-TYPE
strip — a VISIBLE 48px/600 h2 (the clone shipped it sr-only), three
h3-headed group columns, big links at 28px (the clone shipped 14px), on the
reference's own #fafafc contiguous band (the clone shipped #f5f5f7 with a
72px gap above). The flat link lists already matched 1:1 in order and
routing — only the shapes differed. The responsive model measured by scan:
3 columns ≥1069px · group 1 full row + groups 2/3 side by side at 735–1068px
· stacked ≤734px (one 734px read was transient — the re-measure confirmed
the transitions sit exactly at the clone's established 1068/734
conventions). The per-page variants measured: home's compact section
padding (112/96/56px), the iphone/home compact header gap (18/10px + 26px
mobile). The vision page ships NO closing directory (verified live — the
clone matches).

The second census pass — the itemElevated discovery: the first CSS
anatomy pass measured the FIRST link's computed style (28px) and the model
generalized it to the family. The per-item pass found the reference's own
split: the Explore group's product rows ship the BIG form (28/24/21px per
breakpoint, li mb 11px) while every other row ships the SMALL form
(17/17/14px, ls -0.374/-0.374/-0.224px, li mb 14px), the Compare rows carry
the measured separator gap (30/22/19px — the iphone page's own 31px tall
desktop form), and the h3s carry a 1px margin quirk (g0 14px vs g1/g2
15px). The first-pass model's wider columns wrapped 2+1 at the 1069px
breakpoint — the per-item correction fixed both the typography and the
breakpoint behavior.

The plan (S41-1..S41-6 appended to REMEDIATION_PLAN.md, validated against
the codebase before execution): the slugify NBSP-stability (every re-byted
label keeps its slug), the alias coverage of every family form (the
detector cannot fire on composites), the MARKETING_INFO_LABELS guard's
NBSP-tolerant label→slug matching, the walk's group-shape collection (the
109→110 labels re-byted in place, the headings not collected).

The TDD execution. **S41-1** (the fix tree): L-1 the orphaned
`.goto-footnote` rule deleted, I-1 the diamond-escape comment corrected,
I-2 the alias-entry comment reworded — committed `deaa9e5`. **S41-2** (the
feature tree): RED confirmed — **8 failing pins** (the `everyHref` walker,
the two F-9/F-10 routing pins, the five corpus blocks) — then 5 more
big/sep pins RED in the second pass. GREEN: the model re-shape (the
`groups` array + the `pad`/`gap` variant fields + the per-item `big`/`sep`
flags + 17 NBSP re-bytes + the iphone NBSP group heading + the watch
h2 confirmed already NBSP from F-20a), the added "Apple Fitness+" row (the
reference's own 21st watch link — routes to the service page the watch
chapternav already routes), the renderer re-model (the visible h2 + the
h3-headed flex-wrap columns), the CSS family to the measured scale, the
pool re-measured **3172** (replicated the walk's exact call list via an
esbuild bundle), the e2e F-21 grouped-shapes test with byte-exact NBSP
pins, the eight smoke probes. The mid-landing catches: the F-9/F-10 pins
needed the re-byted label forms; two strict-null guard fixes in the smoke
probe; the model file's mixed literal-NBSP vs `\u00A0`-escape forms (the
flag script learned both).

The gate, all GREEN on the final tree: lint 0 (+3 accepted) · typecheck ×2
· unit **23 files / 461 tests** (20 seam / 397 + 3 component / 64) · build
**794.67 kB / 199.51 kB gzip** (CSS 88,641 characters (88,645 UTF-8 bytes)
/ 1,235 rules) · e2e **136/136** (98 pins + 38 axe) · smoke **199/199** ·
sitemap **590/517 idempotent zero-delta** (the prediction held: slugify
collapses NBSP). The mobile-nav standing verification re-run post-change:
ALL PASS, byte-equal. The F-21 surfaces verified live: the visible h2, the
3-group columns, the big/small typography split byte-matching the
reference's computed styles (big 28/32/ls 0.196, small 17/21/ls -0.374,
sep 30/31, li mb 11/14, h3 mb 14/15, first li -1px), the variant classes,
the breakpoint scan matching the reference's pinned transitions exactly.

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, the pixel-level content densities matching the known profiles
(0.846/0.172/0.225 at the <245 threshold that reproduces them).
`.env.example` re-verified unchanged.

The docs lockstep: README (the counts + the F-21 narrative), AGENTS +
CLAUDE + DEPLOYMENT (the counts + build/CSS figures), PAD → v2.30 (the
revision block + §7.1 distribution 397/64 + §7.3 checklist + §8.1's F-21
growth statement + §11's index.css 1302 + the Last-Updated field), SKILL →
v2.30.0 (the figures + the §12 s41 lessons + Appendix B project_state =
session 41), reference-investigation D45 (the F-21 drift record + the D46
candidates with all the measured data — the home chapternav now fully
measured (7 chips with badges), the NEW page-wide container-width
question (the reference's sections all render 1260px content width — the
clone's marketing sections ship 1024px), the row-copy corpus, the
statement copies, the <br> anatomies, the content gaps), worklog Task 153,
this log.

**Pushed (Verified):** the atomic commits to main via the SSH wrapper —
the remote verified against HEAD, the key shredded after.
