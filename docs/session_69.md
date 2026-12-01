The workspace persists from previous sessions. Let me check the repo state and pull the latest changes.
The repo exists locally on `main`, clean and up to date with origin at last fetch. Let me pull the latest and check the session docs mentioned (session_66/67).
`git pull` fast-forwarded to `bf62f2f`, adding `docs/session_67.md`. Both session_66 and session_67 now exist. Let me set up the task plan and read the core documents.
Sessions 66/67 document the completed S39 cycle (pushed at `2db1b55`; workspace now at `bf62f2f` with session_67.md). This is the next standing renewal (**S40**), with the D44 candidates recorded as next-cycle scope. Let me review the core docs now.
Now the README and the plan/worklog tails plus the D43 parity dossier row.
The context is fully loaded. This is the S40 cycle (24th renewal) with the D44 candidates as the recorded scope. Let me read the D43 row in the reference-investigation dossier — it preserves ALL the measured D44 data — and the SKILL project state.
The D43 row preserves all D44 measured data. This cycle (S40) scope: (1) the marketing section-head corpus, (2) the goto/entertainment corpora, (3) the content gaps. Let me validate the baseline against the codebase — first the structure, then the full clean gate.
Structure matches the docs. Now the full baseline clean gate — lint, typecheck ×2, and unit tests first.
Unit 23/445 matches. Now build, then e2e + smoke + sitemap idempotence.
Baseline gate GREEN. Let me confirm the smoke count, then verify the PostgreSQL contract.
Baseline fully verified GREEN: lint 0+3 · typecheck ×2 · unit 23/445 · build 790.28/198.61 kB · e2e 135/135 · smoke 185/185 · sitemap 590/517 idempotent. Now the PostgreSQL contract.
The Bash tool hit a transient failure. Let me retry.
Bash is failing consistently. Let me check whether other tools still work to isolate the issue.
The sandbox session has stopped responding — every tool call (Bash, Read, LS, Glob) is now failing at the infrastructure level, not because of any command I ran. I have to pause here.

**The tool calls are timing out frequently. Please click the **restart** button in the top right corner to restart the session and try again.**

The work is safely preserved on disk (`/home/z/my-project/apple-storefront-clone`, clean tree on `main` @ `bf62f2f` — nothing was lost or left half-done). Status at the break:

**Completed this session (S40 cycle start):**
- Workspace refreshed: `git pull` fast-forwarded `2db1b55 → bf62f2f` (only `docs/session_67.md` added)
- Doc set reviewed: AGENTS, CLAUDE, README, session_66/67, REMEDIATION_PLAN + worklog Task 151, and the D43 row — the S39 cycle is confirmed complete/pushed; this is the 24th renewal (S40) with the D44 candidates as recorded scope
- **Baseline gate verified GREEN, byte-matching the docs**: lint 0 (+3 accepted) · typecheck ×2 · unit **23 files / 445 tests** · build **790.28/198.61 kB** · e2e **135/135** · smoke **185/185** · sitemap **590/517 idempotent, zero-delta**

**Remaining (next session picks up here):** PostgreSQL verification via `docs/setup_pg_z.sh` → read-only audit of the S39 increment (`579e2ff..2db1b55`) → mobile-nav standing verification (390×844, the re-open/Tailwind v4 trap check) → D44 live census (marketing section-head corpus, goto/entertainment corpora, content gaps) → S40 remediation plan + TDD execution → screenshots + docs sweep + SSH-wrapper push to main.

PostgreSQL 17 verified (idempotent run — already running, `postgres@app_db @ 127.0.0.1:5432`). Now the audit phase — first re-anchor on the repo skills, then scope the S39 increment.
Now let me scope the S39 increment for the audit.
The S39 increment: 22 files, +1010/−89. Let me re-anchor on the web-application skill's audit methodology, then launch the audit subagent and the dev server in parallel.
Re-anchored. Now launching the read-only audit subagent on the S39 increment and the fresh dev server in parallel.
Audit returned **0C/0H/1M/3L/4I** — functionally clean; findings are pin-coverage and docs-lockstep gaps. Dev server is up. Now the mobile-nav standing verification before any changes. Let me check for an existing verification script.
There's an existing mobile-nav verification script from S39. Let me review and re-run it.
ALL PASS on the pre-change tree — but JSON.stringify doesn't escape U+00A0, so let me byte-verify the Mac family rows explicitly (the standing precedent).
Mobile-nav standing verification: **ALL PASS, byte-verified** (NBSP family rows confirmed by char codes, 37 menu links, re-open trap clear, zero overflow, zero console errors). Now the D44 live census — let me reuse the S39 census scripts for the marketing/goto/entertainment corpora.
The census scripts are ready. Let me re-run the live D44 census (marketing + goto/entertainment) to confirm the measured forms still hold.
Marketing h1s confirmed live ("Apple␣Watch", "Apple␣Vision␣Pro" NBSP). The H2s shown are footer heads — let me use the deeper census script for content section heads.
The live census confirms the D43 marketing-head data and reveals the pages' own section heads (post-footer DOM). Now let me examine the clone's marketing model for comparison.
Now the clone's model is clear: the marketing h1s/heads ship regular forms while the reference ships NBSP forms. Let me run the goto/entertainment census and a targeted tile/feature-card census to complete the D44 data.
The goto/entertainment D44 data confirmed live. Now let me compare against the clone's current models.
Clone confirmed shipping regular forms throughout. Now a targeted DOM census of the remaining structures: the trade-in hero's inline sup anatomy, the iphone tiles/feature cards, the storage-line marker, and the "best place" h2 `<br>` structure.
Rich DOM anatomy captured. Now a focused re-census of the remaining D44 items: the iphone line-up tile names, the feature-card labels, the "…for␣developers." form, and the continuity accordion heads.
Syntax error in the mark function. Let me fix that line.
The line is missing a closing paren. Let me replace it.
Valuable data — the AND-HEADS reveal NBSP patterns (watch: "Apple␣Watch and␣iPhone" etc.) and the feature-card labels are per-surface inconsistent. Let me extract the reference's iphone line-up tile names precisely and check the clone's current forms for all these surfaces.
The reference's tile-level heads are surfacing (watch tiles ship "New Apple␣Watch Series 12" NBSP forms). Let me dump the line-up tile name DOM precisely.
Empty — let me dump the raw structure around the line-up head directly.
The chapternav labels ship NBSP ("iPhone␣Duo", "iPhone␣18␣Pro", "iPhone␣Air", "iPhone␣17", "iPhone␣17e", "iPhone␣16") and the hero tile headlines too. Now let me examine the clone's iphone model + chapternavs to compile the drift list.
The clone ships regular forms throughout the iphone model. Let me measure the reference's marketing page `<title>`s (the title/h1 split question) and check the clone's watch/vision/home lineup + directory surfaces.
Title/h1 split confirmed (titles regular, h1s NBSP). Now let me check the clone's watch/vision/home lineup tiles and directory links.
The corpus is nearly complete. Let me do one final comprehensive census of the valueprops row titles and footer directory labels across all reference pages, and check the clone's Footer.
Key finding: the valueprops row titles are per-page inconsistent — iphone ships "Apple␣Trade␣In"/"Apple␣Store App" (NBSP), home ships "Apple␣Store App", while watch/ipad/mac stay regular. Let me check the clone's iphone/home valueprops rows and the Footer's directory source.
The corpus is growing clear. Let me byte-verify the reference's footer-directory and flyout "Apple Trade In" forms, the trade-in title, and check the clone's corresponding surfaces.
The corpus is expanding with each measurement (row copies, trade-in title). Let me do one final comprehensive measurement pass on the remaining surfaces — row copies, statement paragraphs, home/vision tiles, and the watch tile name isolation.
The census reveals the row copies carry extensive NBSP forms and two-sentence structures (beyond the clone's first-sentence models — a D45 content arc). The footer directory also ships NBSP links. Let me check the clone's goto trade-in model, vision statements, and footer structure to finalize the scope.
The clone already models Nike/Hermès NBSP flyout forms (F-17 landing). Let me run the standing flyout-diff harness and check the reference's trade-in hero anatomy + footer directory to close the measurement phase.
Flyout surface is clean (F-17 holds). Now the footer directory context in the clone and the reference's trade-in hero anatomy.
The footer already ships "Apple␣Trade␣In" (F-17b landing holds). Now the final measurement: the reference's trade-in page paragraph inventory vs the clone's intro model.
The trade-in hero anatomy is fully measured. Now let me check the clone's goto title derivation and the goto/entertainment renderers to complete the model understanding.
One last measurement — the home and vision lineup tile names — then I'll compile the plan.
The last run's normalization collapsed NBSPs — let me re-verify the home tiles without normalization to settle their forms.
A typo in the unused mark function — let me remove it.
The measurement phase is complete — the home tiles ship NBSP forms too ("Apple␣HomeView", "Apple␣TV␣4K", "HomePod␣mini␣2"). Now let me verify the slug-stability cascade (MARKETING_INFO_LABELS), the tripwire walk coverage, and the e2e/smoke pin surfaces before writing the plan.
The test infrastructure is clear. Let me survey the e2e/smoke pins that touch the F-20 forms before writing the plan.
Now the e2e specs on the F-20 surfaces.
Let me read the entertainment spec's pinned names to understand its current state.
The entertainment spec already pins "Apple␣TV" NBSP. Let me read the entertainment model's actual section forms.
The e2e pins "Apple␣TV" but the model appears regular — let me byte-check the file precisely.
Critical catch — the display collapses NBSP. The entertainment model already ships "Apple␣TV". Let me byte-check ALL the F-20 candidate forms in the models precisely.
All forms confirmed regular in the clone. Let me byte-check the remaining tile names, row titles, and directory headings precisely.
One final measurement — the reference's closing directory link labels (the bottom bands) on all pages.
The reference's per-surface inconsistency is absolute (chapternav NBSP vs closing directory regular on iphone; tiles NBSP vs directory regular on home). Let me byte-check the clone's directory models.
The full corpus is measured. Let me check the clone's visuallyhidden CSS pattern and the smoke/e2e trade-in hero pins, then write the remediation plan.
All pin surfaces surveyed. Let me read the PAD §11 table and §8.1 CSS figure (the audit's L-1/L-2/I-2 targets) to prepare exact edits.
All targets located. Now let me write the S40 remediation plan — appending to REMEDIATION_PLAN.md in the established format.
Plan appended (3893→4108 lines). Now the plan-validation pass against the codebase — first the M-1 seam structure and the tripwire walk mechanics.
M-1 structure confirmed. Let me read the tripwire's full walk to predict the pool delta from the F-20 changes.
The walk is understood (pool prediction: 3170→3171 from the trade-in `label` field). Now let me read the goto trade-in test pins and the GotoHero renderer to prepare the restructure.
The restructure design is clear. Let me check the CSS classes and the GotoHero usages, then begin the TDD execution.
The plan validates fully (`.store-fn { font-size: 0.66em; }` is the reusable sup pattern; Tailwind's sr-only exists). Now executing **S40-1** — the fix tree, starting with M-1: the single-seam fix.
Now the M-1 fix: single-seam the PRODUCT_SHELF_NAMES.
Now the tripwire's import follows the single seam.
M-1 done. Now I-1 — the F-19 self-check list extension. Let me read the current list.
Now L-3 — the five store-flow product h1 pins.
Let me verify the exact buy-name forms from the seam before running.
The 17e form needs the NBSP — let me fix that pin.
Now I-3 — the product-display.ts header reword.
Now I-2 — the CSS byte/char relabels across PAD, DEPLOYMENT, SKILL.
I-2 done. Now L-1/L-2 — the PAD §11 refresh. Let me measure current line counts first.
S40-1 complete. Running the fast gates on the fix tree.
Fix tree green. Committing S40-1 atomically.
S40-1 committed (`c775b72`). Now **S40-2** — the F-20 feature tree, RED pins first. Let me survey the existing marketing test pins.
The existing lookups will break with NBSP forms — perfect RED candidates. Let me view the test file structure to place the new corpus block.
The test pins h1===title for all pages — that breaks for watch/vision (the measured split). But first: the watch chapternav is unmeasured — let me close that question before writing the RED pins.
Partial extraction. Let me retry with longer waits and the exact chapternav structure.
The normalization again destroyed NBSP evidence. Let me extract the label elements raw, without normalization.
The chapternav census reveals more NBSP forms (mac/ipad/watch/home chapternavs) — but several surfaces are incompletely measured, so they go to D45. The F-20 scope holds at the fully-measured surfaces. Let me check the existing tile-name pins before writing the RED pins.
The tile names aren't byte-pinned yet — the corpus block will be new RED pins. Let me write the RED pins now, starting with marketing-pages.test.ts.
Now the chapternav lookup keys — updating to the NBSP forms.
The chapternav forms are surfacing (mac "MacBook␣Neo", ipad "iPad␣Pro", watch family labels REGULAR, home "Shop␣Home"). One final chapternav census to complete the iphone + watch + mac gaps.
The chapternav corpora are now complete. Let me check the clone's mac chapternav last chip (the reference ships "Golden␣Gate").
The clone ships "Golden Gate" — only the NBSP forms differ. Let me byte-check the clone's remaining chapternav labels to complete the re-byte enumeration.
The complete chapternav corpus: 22 re-bytes (mac 6, ipad 6, iphone 8, watch 2 — the watch family labels stay regular, two-span structure is a D45 anatomy item). Let me update the chapternav routing pins.
The iphone pins are updated. Now let me add the F-20 corpus describe block — the byte-exact pins for all the re-byted surfaces.
**RED confirmed: 9 failing in marketing-pages.test.ts.** Now the remaining RED pins — route-title, goto-pages, entertainment-page.
Now let me read the goto-pages trade-in test pins before writing the restructure RED pins.
Now writing the remaining RED pins — entertainment, route-title, and the goto hero restructure.
The intro anchor mismatched. Let me check the exact bytes of those lines.
The endsWith pin already expects "on␣Apple" with an NBSP — the model's intro carries some NBSPs already. Let me byte-check the model's intro precisely.
The model already carries "on␣Apple" — only "Spatial␣Audio" + "here␣—" remain in the intro. Let me rewrite the entertainment RED pins with correct anchors.
**RED confirmed: 13 failing pins across 4 files.** Now GREEN — the model changes. Starting with marketing-pages.ts (the 62 re-bytes, context-scoped so directories stay regular).
The watch chapternav entry differs. Let me check its actual form.
All 22 chapternav re-bytes applied. Now the h1s, section heads, hero headlines, and tile names.
Now the row titles and accordion heads.
The row copies are identical across pages — I need page-block scoping. Let me do positional replacements within the iphone and home page blocks.
All marketing re-bytes applied. Now route-title + entertainment, then the goto restructure.
Now the trade-in hero restructure — the model shape + the renderer + the CSS.
The model anchor mismatched. Let me read the exact bytes of the intro/footnote in the file.
The interface change applied but the model anchor failed on a subtle byte difference. Let me test with smaller anchors.
A subtle byte difference: the clone's footnote marker is U+25CA (◇), not U+25C8. Let me re-measure the reference's actual marker char code.
The reference's marker is U+25CA (matching the clone's existing form — my RED pin had the wrong codepoint). Let me fix the pin and apply the restructure.
Two fixes needed — the GotoSections import anchor and test type narrowing. Let me check the import structure first.
Let me see the failure details — some should be green now.
The first chapternav script failed before writing — only the watch re-bytes landed. Let me re-apply the mac/ipad/iphone chapternav re-bytes.
The badge-pin lookup needs the NBSP key too. Let me fix it.
My corpus pins have wrong section indices. Let me check the actual model structures and fix them.
Fixing my corpus pins' wrong indices.
Three issues found — a broken literal in route-title.ts (my Python string didn't interpolate), the mac accordion section index, and the missing watch final-band re-byte. Let me fix all three.
Wait — issue #2 has the same interpolation bug. Let me check and fix it properly.
All F-20 files GREEN. Now the full unit suite + the tripwire pool re-measure.
The tripwire detector fired — exactly as designed. Let me see which spellings fired.
The detector caught the three new watch tile forms — exactly as designed. Following the F-18/F-19 precedent: the tile forms join PRODUCT_ALIASES + an F-20 self-check.
The synthetic probe used "Apple␣Watch Ultra 4" — now aliased. Let me find a fresh un-aliased NBSP form for the probe.
"AirPods␣Max 2" is un-aliased and names a real product — the new synthetic probe.
The expected value line still pins the old probe. Fixing.
Full unit suite GREEN: 23 files / 450 tests. Now re-measure the tripwire pool.
The /tmp script can't resolve vite. Let me use the absolute node_modules path.
My script misses several walk sources. Let me complete it with the full walk's seam list.
My replication drifts from the test's exact walk (3161 vs the expected ~3171). Let me read the test's exact call list and replicate it precisely.
Two walk pieces I missed: the section-level flyout walk and STORE_CHIPS. Let me fix the measurement.
**POOL: 3171** — exactly as predicted (+1 from the trade-in footnote label). Updating the pool comment.
Lint shows 1 error and there's a typecheck error at L517. Let me inspect both.
Two issues: the GotoHero renderer edit was lost (the earlier script failed before writing), and the watch/mac/ipad row accesses need narrowing. Let me check GotoSections' current state.
The GotoHero renderer is fixed (lint 0 errors). The rows anchor differs — let me check the current form.
The heredoc wrote literal `\u00A0` escapes into the file — my anchor used actual characters. Redoing with escaped form.
The typecheck passed this time — let me verify the current state cleanly.
The gates now pass. Let me run the full fast-gate set to confirm the state.
The app typecheck still fails on L517. Let me replace the direct row accesses line-by-line.
The goto interface edit was lost with the earlier failed write. Let me apply it now.
All fast gates GREEN (lint 0+3 · typecheck ×2 · unit 23/450). Now the e2e/smoke pin updates. Let me survey marketing.spec.ts's watch/home pins too.
The spec pins normalize whitespace so they pass, but per the L-3 lesson I'll align them to the measured forms. Let me check the watch page pins too.
Now updating the marketing.spec.ts pins to the measured NBSP forms.
Now goto.spec.ts — the title pins (exact match, must update) and the hero structure pins.
Now entertainment.spec.ts — the names toEqual and subhead pins.
Now smoke.mjs — the goto title pin and any other exact-match probes on the F-20 forms.
Only the goto title pin is load-bearing in smoke. Let me update it and add the F-20 byte-exact probes (the F-19 probe pattern).
The interpolation broke — but the F-19 probes use `\u00A0` JS escapes, so I can write everything in pure ASCII. Let me redo it cleanly.
The anchor had a transcription error. Let me redo with the exact text.
Before running, let me verify my F-20 probe selectors actually match the renderers' classes.
The chapternav class is `accessories-chapternav`, not `marketing-chapternav`. Let me check the lineup container and fix the selectors.
The chapternav chips carry a "New" badge span — the textContent concatenates. Let me fix the probe to read the first text node.
Four F-20 probes fail. Let me debug them against the built dist.
The counts suggest NBSP forms present — let me check the char codes precisely to see what's failing.
The dist is correct — the failures must be in the probe script itself. Let me inspect the smoke battery's failure details.
The goto sup probe expects just "◊" but the sup includes the sr-only label. Let me check the smoke battery's viewport (the chapternav may not render there).
The regular-form `count===0` checks are wrong (getByRole normalizes NBSP) and the sup expectation missed the sr-only label. Let me debug the chapternav toEqual exactly.
They look equal but aren't. Let me diff at char level.
Found it — my smoke probe's expected array omitted the NBSP escapes on the last two chips, and the count===0 checks can't work (normalization). Let me fix all four probes.
One probe still failing. Let me debug the watch heads conditions.
The debug shows all conditions true — the failure must come from the smoke battery's context. Let me check its desktop viewport.
The probe reads correctly — maybe a timing issue in sequence. Let me replicate the smoke battery's exact sequence.
Reproduced — the sequence run's h2 differs. Let me print its exact char codes.
The codes prove the NBSP is there — yet the check failed. Let me re-run the sequence debug to check for intermittency.
Bizarre — let me test the includes on the exact element directly.
It passes now with the same sequence — let me hexdump the failing script's check line to find the difference.
Let me diff the two scripts' string literals byte-wise.
The h2's NBSP presence appears non-deterministic. Let me read it at two timestamps across several runs.
Found it — `Array.includes` checks element equality, but the valueprops h2 carries the CTA text. Fixing with a substring check.
**Smoke battery: 191 PASS, zero FAIL.** Now the sitemap idempotence check and the CSS/doc figure measurements.
Sitemap idempotent zero-delta as predicted. Let me verify the CSS addition landed in the dist (the character count looks unchanged).
The CSS addition was lost with the failed script. Let me add it now.
CSS landed (86,226 chars / 1,196 rules). Now the final full clean gate on the final tree.
One strict-null error in my smoke probe. Let me fix it with the established pattern.
The pipe masked the exit code — the error persists. Let me check line 203 now.
The entertainment probe has the same issue. Fixing.
Full gate GREEN: lint 0+3 · typecheck ×2 · unit 23/450 · build 790.79/198.76 kB · e2e 135/135 · smoke 191/191 · sitemap 590/517 zero-delta. Now the mobile-nav standing verification (post-change, fresh dev server per the s35 lesson).
Mobile-nav: **ALL PASS, byte-verified** post-change. Now a live verification of the F-20 surfaces on the dev server, then the screenshots.
All F-20 surfaces verified live — the h1/title split, chapternav NBSP forms, the inline sup, the entertainment hero bytes. Now the 99 screenshots re-capture.
99/99 valid screenshots. Let me sample the content densities (the known-profile check) and re-verify `.env.example`.
The density sampling method was flawed (PNG bytes ≠ pixels). Let me do a proper pixel-level check.
Densities match the known profiles exactly. Now the docs sweep — first the exact figures.
All figures gathered. Now the docs lockstep sweep — first find every stale figure.
Count sweep complete. Now the narratives — let me look at the README's F-19 narrative section.
Now applying the README F-20 narratives.
README done. Now the PAD updates — the revision block and §8.1/§11.
Now the PAD §8.1 CSS growth statement — the "byte-identical" claim is now false.
PAD done. Now the SKILL file updates.
The SKILL frontmatter version was missed by two consecutive sweeps (2.26.0 vs the title's 2.28.0) — a lockstep gap to pay now. Applying the full SKILL update.
Let me verify the per-file test counts for the Appendix B detail sweep.
The tripwire stays at 10 tests (the self-check joined an existing test). Let me sweep the Appendix B details for the F-20 mentions.
Now the D44 reference-investigation row — the F-20 drift record with all the measured data.
D44 row appended. Now worklog Task 152 and the session log.
All docs written. Now the final stale-count sweep + placeholder check before committing.
The 4 PAD matches are historical revision-block records (correct as-is). Final fast gates, then the atomic commits.
Now the docs commit and the session log commit.
All 4 commits are on main, but the docs commit message says "worklog Task 151" — it should be Task 152. Let me fix that before the push (no push yet, safe to redo).
The stash captured the staged changes — let me pop it and re-commit properly.
The stash popped cleanly. Now committing the docs sweep + session log with the corrected message.
Let me check what the feat commit actually contains vs the docs commit.
The structure is functionally complete but the session log rode with docs. Let me split it properly (simple soft reset of one commit).
Four atomic commits on main, tree clean. Now the push — let me read the SSH wrapper runbook first.
The runbook is clear. Let me check the shim situation, write the key, and do the dry-run.
Key verified. Now the dry-run with the shim on PATH.
Dry-run passed (fast-forward `bf62f2f..2e31b53`). Executing the real push.
**Push verified: remote `main @ 2e31b53` == local HEAD, keys shredded.** Final verification pass.
Session 40 (S40) is complete and pushed. Summary:

**Baseline (Verified)**: workspace refreshed at `bf62f2f`; all gates byte-matched the docs (lint 0+3 · typecheck ×2 · unit 23/445 · build 790.28/198.61 kB · e2e 135/135 · smoke 185/185 · sitemap 590/517 idempotent); PostgreSQL 17 verified via the idempotent `docs/setup_pg_z.sh`.

**Audit**: **0C/0H/1M/3L/4I** — all paid TDD-first (the PRODUCT_SHELF_NAMES duplicated seam single-homed on product-display.ts, PAD §11's stale figures refreshed, the five bare-name e2e h1 pins aligned to the "Buy X" forms, the self-check list grown, the CSS figure relabeled characters, the header reworded).

**Mobile nav (Verified)**: ALL PASS before and after — geometry byte-equal, the re-open trap clear (no Tailwind v4 defect), zero overflow on 25 routes, zero console errors.

**F-20 (Verified)**: the D44 census measured live per surface (three passes — two normalization-blind ones taught the char-code-marking lesson) and landed the marketing + goto/entertainment name-form corpus: the watch/vision h1s with regular titles (the measured split), 22 chapternav NBSP joins, the line-up tile forms, the 14 section heads, the valueprops rows, the accordion heads, the trade-in hero's inline Footnote sup restructure + its NBSP title, and the entertainment joins. The tripwire's detector fired on the three un-aliased tile forms exactly as designed (aliases 50→53, pool 3171); the D45 candidates recorded with all measured data (the closing-directory corpus, the row copies, the <br> anatomies, the content gaps incl. the home chapternav).

**Gate (Verified)**: lint 0 · unit **23/450** · build **790.79/198.76 kB** (CSS 86,226 chars/1,196 rules) · e2e 135/135 · smoke **191/191** (six F-20 probes) · sitemap 590/517 zero-delta as predicted; 99 screenshots re-captured; docs swept (PAD v2.29, SKILL v2.29.0, D44 row, worklog Task 152, session_68).

**Pushed (Verified)**: 4 atomic commits to main via the SSH wrapper — remote `main @ 2e31b53` == HEAD, key shredded, tree clean.
