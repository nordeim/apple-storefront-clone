This is a large continuation task. Let me set up a structured plan and work through it methodically.
Repo cloned. Now let me review the docs structure to understand the current state.
The repo is at session 73 already — this is a long-running remediation series. Let me read the key session docs to understand the current state.
The repo is at cycle S42 complete (session_73.md is the S42 log). My session is the next renewal cycle (S43). Let me read the core context docs.
Now let me start `npm install` in the background (workspace was reset) while I read the remaining context docs.
I have the full picture now. This is the 27th renewal cycle (S43) in an established loop. Let me check the recovery steps — npm install progress, PG setup script, and the SSH wrapper runbook.
npm install ran in the wrong directory (shell cwd resets between commands). Let me restart it properly in the repo.
PG data dir persisted but the sandbox reset dropped its empty subdirectories (known issue from session log). Let me recreate them and run the setup script.
Found it — `pg_tblspc` and `pg_serial` are also missing. Let me recreate the complete standard set and restart.
PostgreSQL 17 recovered and verified. Now let me check npm install and read the remaining docs.
Dependencies installed. Now check Playwright Chromium (sandbox reset wipes browser binaries).
Unit 23/462 matches docs. Now the build gate.
Build byte-matches docs (795.18/199.57 kB). Now e2e and smoke gates.
The reset left an older browser build (1200) but @playwright/test 1.65.1 needs 1255. Installing.
E2E 137/137. Now the smoke battery and sitemap idempotence.
**Baseline gate fully GREEN, byte-matching the docs**: lint 0+3 · typecheck ×2 · unit 23/462 · build 795.18/199.57 kB · e2e 137/137 · smoke 206/206 · sitemap 590/517 idempotent.

Now let me launch the S42 increment audit (read-only subagent) while I work on the mobile-nav standing verification.
Baseline green. Now launching the S42 increment audit subagent while I run the mobile-nav standing verification in parallel.
Audit returned **0C/0H/4M/0L/2I** — all findings are docs/comment staleness (SKILL figures, seam JSDoc 18/10px values, PAD §11). Now the mobile-nav standing verification. Let me check for prior scripts and the current GlobalNav markup.
The prior sessions' scripts persist in `/home/z/my-project/scripts/`. Let me find the most recent mobile-nav verification script (v3).
The v2 script is the standing verification. Per session log, the dev server dies between commands — so I'll start it and run the check in one command.
**Mobile-nav standing verification: ALL PASS** — bar geometry byte-equal (48px, logo@0, search@246, bag@294, menu@342), 11 rows/11 expanders, Mac NBSP rows byte-verified, sub-link navigation works, re-open trap clear (no Tailwind v4 defect), zero overflow on 25 routes, zero console errors.

Now the D47 census. Let me examine the clone's current top-structure implementation first.
Now I have the full picture of the clone's current top structure. Let me review the prior session's D47 discovery scripts, then write a comprehensive D47 census.
Now let me write a comprehensive D47 census script that measures the full top-structure surface on the reference — h1 typography family, order, gaps, aria-labels, and chip visual family at all three breakpoints.
The h1 family is fully measured. My nav filter caught the Global nav — let me fix it to target the family chapternav.
Complete reference census captured. Now the same probe on the clone for the delta comparison.
The probe hit the store category pages, not the marketing pages. Let me check the actual marketing routes.
Complete delta matrix captured. Now let me examine the current chapternav CSS family and its pins to scope the chip-family change.
The chip family is shared with store accessories pages — that's a cross-cutting arc. Let me measure the complete top geometry chain on the reference (globalnav→h1→nav→next section) to fully scope the F-23 arc.
The chain is measured. One critical open question: the h1's actual alignment (text-align "start" + the iphone h1's 237px parent suggests a fit-content wrapper). Let me measure the h1 box position precisely.
The full structure is now clear — three page families (default mac/ipad/watch, tall iphone, flush home). One last measurement gap: the iphone band's bottom edge. Let me probe it.
The band geometry matrix is complete. Now let me check the existing e2e pins on the current top structure before planning.
Now let me study the marketing-pages model structure to plan the model changes.
Let me examine the F-21 directory's container CSS pattern (the established 1260px convention) and the e2e token pins for the h1.
No existing pins on the marketing h1 — the F-23 arc adds new pins. Let me review the unit test structure and then write the remediation plan.
Let me check where the accessories-chapternav class is used across the clone — the alignment change scope matters.
The `.accessories-chapternav` class serves marketing pages AND store accessories pages. Let me check the reference's store accessories page alignment before scoping the alignment change.
The band's internal decomposition is ambiguous between probes. Let me run one definitive structural probe on the mac reference page.
Now I have the complete measured matrices. Let me check how the F-21 directory models its 1260px container (the established pattern), then write the plan.
The container pattern is established (`mx-auto max-w-[1260px]`). Now let me check the tripwire pool construction to assess whether the new aria-label strings join it.
The pool reads exact keys (`label`/`name`/`title`/`headline`) — `chapternavLabel` won't join it, but I'll re-measure to confirm. Now let me look at the REMEDIATION_PLAN format and append the S43 plan.
Now I'll write the S43 remediation plan and append it to REMEDIATION_PLAN.md.
Plan appended. Now let me validate it against the codebase — checking all "family" navigation lookups across tests that the aria change would affect.
Only two e2e lookups affected (mac changes, home stays). Let me check the smoke battery's viewport handling for the breakpoint probes.
The smoke pattern is clear. Now let me locate the model objects' boundaries in marketing-pages.ts to prepare the changes.
All page objects located. Now executing TDD — writing the RED pins first. Let me check the unit test file's structure for the insertion point.
Now writing the unit RED pin. Let me first check for the unit count pin.
No global count pin in tests — counts live in docs. Now writing the unit RED pin.
Unit RED pin written. Now the e2e RED pins — the top-structure test in marketing.spec.ts.
E2e RED pins written. Now the smoke RED probes — let me check the smoke helper signature and the F-22 block placement.
All RED pins in place. Now confirming RED on the pre-change tree — unit first.
Unit RED confirmed (1 failed — the new corpus pin). Now e2e RED.
E2E RED confirmed (3 failing). All tiers RED. Now GREEN — implementing. First the model interface and page objects.
Now adding the fields to the six page objects:
The h1 values use literal NBSP characters. Let me check and fix.
All six page objects patched. Let me verify the state around each.
All model changes verified. Now the renderer changes — MarketingChapterNav component first.
Now the MarketingPage renderer restructure:
Fixing the TypeScript narrowing — the boolean const doesn't narrow the label type:
Now the CSS — let me find the marketing family region in index.css.
I conflated the pad/gap variant bottoms. Let me fix the CSS cleanly with proper variant separation:
Now the media queries. Let me find the marketing family's existing breakpoint blocks.
I'll add self-contained media queries right after the top-band block:
Critical cascade check: `.accessories-chapternav ul` (mobile scroll strip, specificity 0,1,1) would beat my ul class (0,1,0). Fixing specificity:
Now the fast gates — typecheck and unit tests for GREEN.
Typecheck clean, unit GREEN (36/36). Now lint, typecheck:tests, and build.
My edit dropped the enclosing block's closing lines. Restoring them:
Cleanest fix — the helpers return a fail-shaped sentinel instead of null:
Let me view the actual code and fix it directly:
All gates clean so far. Let me do a quick live verification of the new top structure before running the full suites.
The live check matches the measured matrices — order, h1 family, gap matrix, aria forms all correct at both breakpoints. Now the full gate — unit first, then e2e + smoke.
The test navigated to #/iphone while still at the mobile viewport. Fixing the viewport order:
Marketing spec 13/13, smoke 210 PASS zero FAIL (206 + 4 new). Now the full e2e suite.
**Full gate GREEN**: lint 0+3 · typecheck ×2 · unit 23/463 · build 797.63/200.05 kB · e2e 139/139 · smoke 210/210 · sitemap 590/517 idempotent.

Now the tripwire pool re-measure (predicted 3179 unchanged). Let me check the established method.
**POOL = 3179** — exactly as predicted. Now the mobile-nav standing verification re-run on the final tree.
Mobile-nav verification ALL PASS. Now the audit pays — M-3 first (the stale 18/10px seam comments).
M-3 paid. Now M-1/M-2 — the SKILL file figures.
M-1/M-2 paid. Now M-4 — the PAD §11 Key Files Reference refresh. Let me get the current actual line counts.
M-4 paid. Now measuring the CSS figures for the docs sweep.
Figures confirmed: build 797.63/200.05 kB, CSS 90,579 chars (90,583 UTF-8)/1,268 rules. Now the screenshots re-capture.
99/99 valid PNGs. Now the density check against the known profiles.
Density 0.999 on all three — doesn't match the profiles. The raw-byte method must not be the established one. Let me find the real method.
The established method decodes actual pixels. Let me write a proper density check via Playwright canvas.
Store/product byte-match the profiles; home is 0.848 vs 0.846 — let me check which route shot 01 captures.
Let me compare the new shot 01 against the committed previous one to see if the landing page actually changed.
The old committed shot measures identically (0.848) — the 0.846 was the prior method's reading; content unchanged. Screenshots verified. Now .env.example re-verification.
All code work is done. Now the docs lockstep sweep. Let me check how the S42 cycle committed its plan and session logs.
The commit pattern is clear. Let me plan the atomic split — first, back up the current working tree state.
Let me examine the diff hunks for the M-3 comment fixes to plan precise staging.
The hunks are cleanly separable. Let me build a patch with only the M-3 hunks and stage it.
The patch offsets break across the removed F-23 hunks. Cleaner approach — build the staged file content directly from HEAD + the 4 comment fixes:
Staged. Now verify the fix-tree state green (stash unstaged → test → restore), per the S42 precedent.
Fix-tree verified green. Committing the fix tree (S43-1).
Fix tree committed. Now staging the feat tree (S43-2).
Both commits in. Now the docs lockstep sweep — first, find all stale figures across the doc set.
Full inventory captured. Sweeping file by file — README first.
README done. Now AGENTS, CLAUDE, DEPLOYMENT.
DEPLOYMENT done. Now the PAD — header, revision block, §7.1/§7.3/§8.1.
PAD done. Now the SKILL — frontmatter, quick-gate, environment rows, project_state, and the §12 lesson.
SKILL figures done. Now the §12 s43 lesson.
Now the D47 row in reference-investigation.md — the F-23 record plus the D48 candidates.
D47 row appended. Now the worklog Task 155 entry.
Now the session log docs/session_74.md.
Session log written. Now the final stale-figure sweep before committing.
All remaining occurrences are historical records — sweep clean. Final sanity check on the merged tree before the docs commit.
Unit 23/463 confirmed. Committing the docs sweep (S43-3).
All 4 commits in, tree clean. Now the SSH-wrapper push — let me read the runbook.
The runbook is clear. Let me set up: key file, paramiko check, and the ssh shim.
A real `ssh` binary exists. Let me check the bin directory and the PATH order.
No real ssh — the paramiko shim at `/home/z/my-project/bin/ssh` is the way. Install paramiko and verify the key parses.
Shim works (correctly refuses the no-command test). Wrapper integrity confirmed. Now the dry-run.
Dry-run passed — fast-forward `3fa1a1e..ca3a095`. Executing the real push.
**Push verified: remote `main @ ca3a095` == local HEAD, tree clean, operator key shredded.** The cycle is complete.
## Session 43 complete — pushed to main @ `ca3a095`

**Recovery (the workspace was reset):** re-cloned at `3fa1a1e`, `npm install`, Playwright chromium-1255 re-installed, and the PostgreSQL 17 data directory recovered a third time — the reset dropped its empty subdirectories (`pg_tblspc`/`pg_serial` joined the known set); all recreated, `postgres:postgres@127.0.0.1:5432/app_db` re-verified.

**Baseline + audit:** all gates byte-matched the docs (unit 23/462, e2e 137/137, smoke 206/206, sitemap 590/517); the S42 increment audited **0C/0H/4M/0L/2I** (all stale-figure drift); mobile-nav standing verification ALL PASS — re-open trap clear, **no Tailwind v4 defect** (React-state mount/unmount contract intact).

**F-23 (the arc, TDD red→green):** the marketing pages' top structure re-modeled to the reference's measured matrices — **h1 first, chapternav below** (the clone's inversion corrected), the **80/64/40|48px h1 family** the clone never had (the mobile form tracking the gap variant — the reference's own coupling), the top matrix (148/124/92 · 148/144/132 · 112/112/132), the gap matrix (52/36/28 · 73/57/49 · 0/0/0), per-page aria-label forms byte-exact ("Mac Family of products" capital-F et al.), left-aligned chips (their own (0,2,0) wrap family so the accessories mobile scroll-strip rule cannot reach them), and the 1260/730/341 container.

**Audit findings paid:** M-1/M-2 (SKILL figures recounted), M-3 (the seam's stale 18/10px comments → the measured 14/6/−2px matrix), M-4 (PAD §11 refreshed, "as of v2.32").

**Final gate (all verified):** lint 0+3 · unit **23/463** · build **797.63/200.05 kB** · CSS **90,579 chars/1,268 rules** · e2e **139/139** · smoke **210/210** · sitemap 590/517 idempotent · tripwire pool 3179 (predicted unchanged, verified) · screenshots 99/99 (pixel-decode densities byte-matching) · `.env.example` re-verified.

**Handoff for the next cycle (D48, fully measured):** the chapternav chip visual family (column chips vs inline pills — cross-cutting over both surfaces), the vision page's own 34px top structure, plus the carried copy-corpus candidates.

Vitest and Playwright suites, sitemap/SEO (590 routes, robots.txt, idempotent regeneration), and `.env.example` were all re-verified as part of the gate. Four atomic commits on main (fix → feat → docs → session log), pushed via the SSH wrapper with remote ref verification and the operator key shredded.
