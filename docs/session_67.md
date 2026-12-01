The workspace exists from previous sessions. Let me set up a task plan and refresh the workspace first.
Workspace is clean on main. Let me pull the latest and check the docs directory.
`docs/session_65.md` (pulled just now) documents the completed S38 cycle — remote main @ 8fb93d7 was pushed, plus a final session-log commit. This is the standing review prompt's next renewal (S39). Let me review the core docs now.
Now the remediation plan tail, worklog tail, and reference-investigation (full).
Now the SKILL file's project state and the remaining docs.
Docs reviewed. Now let me validate the baseline against the codebase — structure first, then the full clean gate.
Structure matches the docs (22 unit files, 8 e2e specs + smoke battery, vitest + playwright configured). Now the full baseline clean gate.
Baseline gate GREEN and byte-matching the docs. Let me confirm sitemap idempotence against the committed file.
Baseline gate fully verified GREEN — all figures byte-match the docs. Now the PostgreSQL contract.
The script hung. Let me run it with logging to see where.
PostgreSQL 17 verified (postgres@app_db @ 127.0.0.1:5432, idempotent script run — the earlier timeout was a one-off apt-cache slowness; the traced run completed green). Now the audit phase — first scoping the S38 increment.
S38 increment: 18 code files, +561/−115. Let me re-anchor on the web-application skill's audit methodology, then launch the audit subagent + dev server in parallel.
Now launching the read-only audit subagent and the fresh dev server in parallel.
Audit returned **0C/0H/1M/3L/4I** — functionally clean increment; findings are pin-coverage gaps and docs-lockstep staleness. Now the mobile-nav standing verification on the fresh dev server.
选择器不匹配。让我检查一下代码库中的实际移动端导航标记。
The first click likely worked; the failure is at the re-open stage. Let me debug step-by-step.
Structure understood — expanders are `button[aria-label="Mac menu"]` style. Rewriting the standing verification.
The heredoc mangled the selector. Let me fix that line directly.
Something in the shell pipeline eats the `a[href="#` sequence. Let me use the Write tool instead.
Geometry, menu state machine, re-open trap, overflow, and console are all green — but I should double-check the Mac family-row bytes (display shows regular-looking spaces) and the link count (26 vs 37 recorded last cycle).
JSON.stringify doesn't escape U+00A0 — I need explicit char-code checks. Let me verify byte-precisely.
Mobile-nav standing verification: **ALL PASS** — geometry byte-equal (logo x=0 w=48, Search@246, Bag@294, Menu@342, all 48×48), menu mounts 11 rows + 11 expanders, Mac expansion NBSP family rows byte-verified ("MacBook␣Air"/"MacBook␣Pro" NBSP, "MacBook Neo" regular), sub-link navigation + unmount, **re-open trap check PASSES** (React-state remount — no Tailwind v4 defect), zero overflow on 25 routes, zero console errors.

Now the live parity pass — the D43 candidates. Let me first map the clone's buy pages and marketing surfaces.
Now the live parity pass — the D43 candidates. Let me census the reference's buy pages byte-precisely with a live browser script.
H1s measured. The card extraction missed — the shelf renders client-side with different classes. Let me inspect the actual DOM structure.
已找到结构 — `H3.rf-hcard-content-title`。现在开始对所有六个购买页面进行字节级精确的完整普查。
The buy-shelf corpus is measured — the reference's per-surface inconsistency is total ("MacBook Air" regular on the shelf vs "MacBook␣Air" NBSP in the flyout). Now let me compare against the clone's current shelf model.
The reference shelf corpus vs the clone's catalog-derived labels — let me examine the clone's iphone/watch/vision shelf models in detail.
The clone's shelf model derives labels from the catalog canonical names. Let me check how the marketing pages render these shelves, and what h1 they carry.
Let me check the reference's marketing pages (/sg/mac/, /sg/watch/) — the section-heads D43 candidate — and compare with the clone's model.
The footer heads drowned the signal, but the marketing H1s are measured — **"Apple␣Watch" (NBSP) and "Apple␣Vision␣Pro" (2 NBSPs) on the reference**. Let me byte-check the clone's marketing h1s and find the pages' own section heads (before the footer).
Clone's h1s are regular-spaced. Now let me measure the reference's own marketing section heads — before the footer heads begin.
The heads appear after the footer in DOM order. Let me see the remaining pages' content heads.
The marketing section-head corpus is measured — 10+ NBSP drifts. Now candidate 3: the product-page (configurator) h1 forms. Let me check the clone's h1 logic first, then measure the reference.
The clone's ProductPage h1 renders the catalog name. Let me extract the reference's product-page buy URLs from the buy pages, then measure their h1s.
The product-page h1 corpus is measured — the reference carries "Buy " + per-product NBSP forms. Let me examine the clone's ProductPage anatomy in full.
The clone's product h1 renders the bare catalog name — the reference renders "Buy " + NBSP-joined per-product form. Now candidate 4: the goto/entertainment corpora. Let me map the clone's goto pages first.
Entertainment hero has 3 NBSP drifts. Let me byte-check the clone's goto pages against the measured forms (the trade-in hero carries "estimate.␣Footnote␣◊").
Let me see the reference's exact DOM around "Footnote◊" and how the clone renders the trade-in intro.
The trade-in hero carries an inline sup "◊" with a visuallyhidden " Footnote " span — the clone renders a separate paragraph. Let me complete the entertainment census (section heads + chapternav bytes).
The entertainment corpus is measured. Let me check whether the clone's marketing pages carry the "New (RED) collection." sections and the iphone hero tile forms.
The iphone page anatomy is measured — several NBSP forms + the missing "(RED) collection" sections. Let me check whether the product-page h1 form was ever measured/documented before deciding scope.
The D43 scope decision needs the reference's product-page top anatomy. Let me measure it.
The title/h1 split is measured — titles regular, h1s NBSP, per-product. Let me check the clone's product route-title and h1 handling.
The clone's product tab title derives from the catalog name. Let me measure the FULL product title corpus for the remaining products.
Nearly complete. Let me measure the airpods + accessories families' product pages.
The full corpus is measured. Let me check the clone's configurator option labels vs the reference's dimension headers, then write the remediation plan.
The full corpus is measured. Before writing the plan, let me study the tripwire's walk mechanics (which seams it collects) — the new display-name seams must satisfy or be excluded from its detector.
The tripwire mechanics are clear. One more measurement — the watch family product pages (they use family URLs).
Complete corpus measured. Let me check the ProductId typing to design the seam correctly.
The corpus design is settled. Let me check the router's product-route degradation (unknown ids) before finalizing the plan.
All measurements complete. Let me check which e2e/smoke pins touch the product-page titles/h1s before writing the plan.
The pin impact is surveyed. One scope-critical check — what feeds MARKETING_INFO_LABELS (whether re-byting marketing section heads changes sitemap slugs).
The scope is now settled (the per-product name-form corpus). Let me confirm where CATEGORY_RAILS renders, then write the plan.
All confirmed. Now writing the S39 remediation plan (appending to REMEDIATION_PLAN.md), validated against everything measured.
Plan appended. Now the plan-validation pass against the codebase before executing.
The plan validates fully against the codebase. One last check — smoke battery title probes on product routes.
Plan validated. Executing S39-1 (the fix tree). First the M-1 pins — let me read the STORE_FOOTNOTES bodies.
Now executing S39-1. Let me read the footnote test block to place the M-1 pins.
M-1 pins in. Now the I-3 negative sweep extension — let me find the GST test block.
Now L-2 — the F-18i comment rewords in store-rails.ts and StorePage.tsx.
Now L-3 — the stale F-11-era comment near the AirPods 5 card test.
L-3 done. Now L-1 — the docs-lockstep staleness fixes. Let me locate each stale figure.
Now I-1 — the README Holiday-picks count fix.
All S39-1 payments in. Running the fast gates on the fix tree.
S39-1 committed. Now S39-2 — writing the RED pins first, starting with the new product-display spec.
Now the route-title.test.ts product-title pin updates.
Now the category-rails.test.ts label-array RED pins.
Now the tripwire updates — the walk call, the F-19 alias self-check, and the pool re-measure.
Now the e2e + smoke RED pin updates.
Now the smoke.mjs updates — the product-heading pins and the new F-19 byte-exact probes.
Now adding the F-19 byte-exact smoke probes. Let me see the F-18 probe pattern first.
The shelf cards share the `.rail-card-name` classes. Adding the F-19 smoke probes block now.
The editorial cards also render `.rail-card-name` — my F-19b probe arrays undercount. Fixing all six probes.
All RED pins written. Confirming RED on the current tree.
**RED confirmed: 6 failing across 4 files.** Now GREEN — writing the new product-display seam.
Now the route-title, ProductPage, category-rails, and alias changes.
Now the 13 new PRODUCT_ALIASES keys in store-rails.ts.
Some planned keys already exist (F-17a's "iPad␣Air"/"iPad␣mini"). Let me check the exact current key set, then add only the missing ones.
The map's 37 keys include a literal-NBSP "AirPods␣5" (the s31 precedent) — so 11 new keys are needed, not 13. Adding them now.
All GREEN changes in. Running the targeted unit tests.
The WCC product's real id is "airpods-5-with-wireless-charging-case" — my "airpods-5-wcc" guess was wrong, and the blanket alias-value pin caught it exactly as designed. Fixing.
Three fixes needed: the shelf sort order, the macbook-pro-proled "with"-drop exception (not a pure byte-variant), and the title override key must be "macbook-pro-m6" (the real catalog id).
The detector caught two more un-aliased buy-form variants — "Apple␣Watch Ultra␣4" and "HomePod␣mini␣2" (the full 2-NBSP buy-h1 forms differ from the existing 1-NBSP alias keys). Adding them.
Full unit suite GREEN — **23 files / 445 tests**. Now re-measuring the tripwire pool for the comment update.
Let me measure the pool directly from the real test file.
Build 790.28/198.61 kB, sitemap idempotent (590), e2e 135/135. Now the smoke battery.
My F-19b block navigated away from the store page, breaking the following F-14 block's context. Adding the return navigation.
Smoke battery GREEN — **185/185** (173 + 12 new F-19 probes). Now the mobile-nav standing verification on the final tree with a fresh dev server.
ALL PASS — note the subnav title is now "Buy MacBook Air - Apple (Singapore)" (the F-19a form). Quick byte re-check of the family rows, then visual verification of the F-19 surfaces.
All F-19 surfaces verified live. Now the standing 99 screenshots re-capture.
99/99 screenshots valid. Now the final full clean gate on the exact final tree.
FINAL GATE GREEN — unit 23/445, build 790.28/198.61, e2e 135/135, smoke 185/185, sitemap 590 idempotent. Measuring the CSS figure for the docs sweep.
CSS is byte-identical to s38 (86,131 B / 1,194 rules — the F-19 content is JS strings, no CSS growth). Now counting the new test file's blocks for the docs sweep.
23 files / 445 confirmed (20 seam / 381 + 3 component / 64). Now the docs lockstep sweep — finding all stale figures.
Now the PAD updates — the v2.28 revision block, §7.1, §8.1.
PAD done. Now the SKILL updates — version bump, gate figures, Appendix B project_state, and the §12 s39 lesson.
Now the SKILL category-rails entry, the README F-19 narrative, the D43 row, worklog Task 151, and the session log.
Now the D43 row in reference-investigation.md.
D43 行已添加。现在 worklog 任务 151 和会话日志。
Session log written. Now the final stale-count sweep + placeholder check before committing.
All clean. Final fast gates + inventory before committing.
Now the atomic commits — feat tree first.
All four atomic commits on main, tree clean. Now the push — reading the SSH wrapper runbook first.
Dry-run passed (fast-forward 579e2ff..2db1b55). Executing the real push.
Session 39 (S39) is complete and pushed. Summary:

**Baseline (Verified)**: workspace refreshed at `579e2ff`; all gates byte-matched the docs (lint 0+3 · typecheck ×2 · unit 22/432 · build 788.35/198.03 kB · e2e 135/135 · smoke 173/173 · sitemap 590/517 idempotent); PostgreSQL 17 verified via the idempotent `docs/setup_pg_z.sh`.

**Audit**: **0C/0H/1M/3L/4I** — all paid TDD-first (the three unpinned §/±/† footnote bodies, the docs-lockstep staleness across 7 locations, the render-reach comments corrected, the colour-suffix comment de-contradicted, the gstApprox negative sweep extended, README's count fixed).

**Mobile nav (Verified)**: ALL PASS before and after — geometry byte-equal, the re-open trap clear (no Tailwind v4 defect), zero overflow on 25 routes, zero console errors.

**F-19 (Verified)**: the live census measured the D43 candidates (all 32 product pages' h1s + titles, the six buy shelves, the marketing heads, goto/entertainment) and landed the per-product name-form corpus — a new `product-display.ts` seam with three guard classes (SHAPE, byte-exact, normalized-equality), "Buy X" h1s with regular tab titles (the measured split, incl. the combined 18 Pro title), the shelf's no-"with" PROLED form + the COMBINED 18 Pro card; aliases 37→50, pool 3140→3170. The blanket alias-value pin caught a wrong WCC id mid-landing exactly as designed.

**Gate (Verified)**: lint 0 · unit **23/445** · build **790.28/198.61 kB** (CSS byte-identical) · e2e 135/135 · smoke **185/185** (12 new probes) · sitemap 590/517 (zero delta as predicted); 99 screenshots re-captured; docs swept (PAD v2.28, SKILL v2.28.0, D43 row, worklog Task 151, session_66).

**Pushed (Verified)**: 4 atomic commits to main via the SSH wrapper — remote `main @ 2db1b55` == HEAD, key shredded, tree clean. Next cycle: the D44 candidates (marketing section-head corpus, goto/entertainment corpora, the "(RED) collection" content gaps) — all measured data preserved in the D43 row.
