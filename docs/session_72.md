# Session 72 — S42 (the 26th renewal): the home chapternav cycle

The standing review prompt, refreshed: the workspace had been RESET — the
clone came back fresh at `c392ebe` (the pushed session-41 tree +
`docs/session_70.md` + `docs/session_71.md`, the S41 session log pair), with
`npm install`, the Playwright Chromium download, and a PostgreSQL data
directory missing its EMPTY subdirectories (the reset had dropped them —
`pg_notify`, `pg_logical/snapshots`, … — recreated and the 17 instance
re-verified `postgres@app_db @ 127.0.0.1:5432`). This is the next standing
renewal (**S42**), with the D46 candidates as the recorded scope.

The baseline gate verified GREEN, byte-matching the docs: lint 0 (+3
accepted) · typecheck ×2 · unit **23 files / 461 tests** · build
**794.67/199.51 kB** · e2e **136/136** · smoke **199/199** · sitemap
**590/517 idempotent zero-delta**.

The audit (read-only subagent, range `6e25262..c392ebe`, skills/ excluded):
**0C/0H/1M/3L/4I**. M-1: `CLAUDE.md`'s smoke figure ("185-assertion") stale
by ≥5 cycles — inside the table the s41 sweep itself edited two rows above.
L-1: the watch directory's full link corpus not DOM-pinned (the commit
claimed "five full group arrays"; only four pages carry them). L-2: the
compact-gap h2 margin unmeasured at ≤734 (inheriting the tablet 10px).
L-3: the CLAUDE Testing Strategy prose structurally stale (one component
spec claimed, three exist; 4 of 8 e2e specs listed).

The mobile-nav standing verification: rebuilt v3 against the current
GlobalNav markup — **27/27 ALL PASS** — bar geometry byte-equal (48px bar,
logo x=0 w=48, Search@246, Bag@294, Menu flush right at 390), 11 rows/11
expanders, the Mac section's 26 links with the NBSP family rows
byte-verified, sub-navigation + unmount, the **re-open trap clear** after
both navigate and close (React-state remount — no Tailwind v4
display-toggling defect), zero overflow on 25 routes, zero console errors.

The D46 census — two discoveries rewrote the arc's shape. **(1) The
reference's home page NOW ships a chapternav** (`nav[aria-label="Home
family"]`, 7 chips: "Apple␣HomeView"+New · "Apple␣TV␣4K"+New ·
"HomePod␣mini␣2"+New · "HomePod" · "Accessories" · "Shop␣Home" · "Home
app" — REGULAR space, the reference's own inverse) — the D17-era "home
carries none" record was stale; vision re-verified: still none. **(2) The
L-2 matrix completed box-to-box on both the reference and the clone at
1440/834/390: DEFAULT (mac/ipad/watch) 48/40/32px** — the gaps sit inside
the reference's nav structure and track the h2's own font size; **COMPACT
(iphone/home) 14/6/−2px** — the reference's mobile compact form is FLUSH.
The s41 values were wrong in both directions: the default mobile 2px was
the compact observation's TEXT gap written into the default rule, and the
compact 18/10 values were text-to-text measurements written as box margins
(a +4px systematic error — the h2's 52px line box carries 4px of leading).
The census also recorded the NEW D47 candidates with all the measured
data: the marketing page TOP STRUCTURE (the reference's h1-FIRST order vs
the clone's inversion; the 80/64/40-48px h1 family vs the clone's
40/48px; the h1→chapternav gaps 52/36/28px — iphone 73/57/49, home
0/0/0), the chapternav chip VISUAL family (the reference's column chips
vs the clone's inline pills), and the aria-label per-page forms.

The plan (S42-1..S42-6 appended to REMEDIATION_PLAN.md, validated against
the codebase before execution): every home chapternav href maps to an
EXISTING route (the "Home app" info page already seeded via the flyout
seam — NO sitemap growth), the alias coverage of every new NBSP form
pre-verified (the composites can't fire), the pool growth predicted at +7.

The TDD execution. **S42-1** (the fix tree): M-1 + L-3 the CLAUDE figure
and prose; L-2 the gap-matrix CSS (default mobile 2→32px; compact
18/10/inherited-10 → 14/6/−2px); L-1 the watch full-array smoke pin.
**S42-2** (the feature tree): RED confirmed — the unit count+corpus pins
and the two e2e tests failed on the pre-change tree — then GREEN: the home
model's empty chapternav grew the 7 measured chips; the renderer mounts
MarketingChapterNav only when chips exist (the vision page ships NO empty
nav — the reference's own shape, now pinned). The mid-landing catches:
the smoke probe's badge-in-textContent trap (`childNodes[0]`, the
established convention) and the gapAt helper's JSDoc types (the .mjs is
typechecked). The tripwire pool re-measured **3172→3179** via the esbuild
walk replication (the import from an absolute path); the detector silent
exactly as predicted.

The gate, all GREEN on the final tree: lint 0 (+3 accepted) · typecheck
×2 · unit **23 files / 462 tests** (20 seam / 398 + 3 component / 64) ·
build **795.18 kB / 199.57 kB gzip** (CSS 88,721 characters (88,725
UTF-8 bytes) / 1,236 rules) · e2e **137/137** (99 pins + 38 axe) · smoke
**206/206** (199 + seven probes) · sitemap **590/517 idempotent
zero-delta**. The mobile-nav standing verification re-run post-change:
27/27 ALL PASS. The F-22 surfaces verified live: the 7 chips byte-exact
(labels/badges/hrefs/aria), the vision page shipping only the Global nav,
and the clone's gap matrix byte-matching the reference's measured matrix
at all three breakpoints.

Screenshots: the standing 99 re-captured over the final tree, all valid
PNGs, the pixel-level content densities matching the known profiles
(0.846/0.172/0.225 — measured at FULL resolution; a thumbnail resize
distorts the density). `.env.example` re-verified unchanged.

The docs lockstep: README (the counts + the F-22/L-2 narratives), AGENTS +
CLAUDE (the counts — M-1/L-3 paid), DEPLOYMENT (the counts + build/CSS
figures), PAD → v2.31 (the revision block + §7.1 distribution 398/64 +
§7.3 + §8.1's F-22 growth statement), SKILL → v2.31.0 (the figures + the
§12 s42 lessons: a measurement convention is itself a surface — pin the
basis, not just the number + a stale "carries none" record is a live-site
drift risk), reference-investigation D46 (the F-22 drift record + the D47
candidates with all the measured data), worklog Task 154, this log.

**Pushed (Verified):** the atomic commits to main via the SSH wrapper —
the remote verified against HEAD, the key shredded after.
