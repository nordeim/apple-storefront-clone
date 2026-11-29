Repo cloned successfully. Let me review the core documentation files.
Now let me check the docs folder for session logs and remediation plan.
I now have a clear picture of the cycle structure. The repo is at the end of the session-23 cycle (HEAD `0678f8d` = the session-23 tree + the operator's chat-log paste as `docs/session_34.md`). This is the **session-24 cycle**: inputs `session_33.md` + `session_34.md`, audit range `ec718ea..b202094`, worklog Task 136, log → `docs/session_35.md`.

Let me review the remaining core docs and the skills catalog.
Let me check the package.json, the PG setup script, and the SSH wrapper instructions.
Now let me install dependencies and start the baseline gate verification.
Build byte-matches the docs (729.86 kB / 186.15 kB gzip). Now let me set up PostgreSQL per `docs/setup_pg_z.sh` and run the e2e suite.
PostgreSQL 17.12 ready on the repo contract. Now the e2e suite:
All gates byte-match the documented baseline (unit 20/333, build 729.86 kB, e2e 117/117, smoke 139/139, sitemap 601 idempotent, lint 0+3, typecheck ×2). Now let me clone the homenest reference repo and launch the audit subagent in parallel.
Audit: **0 Critical / 0 High / 0 Medium / 4 Low / 4 Info** — a clean increment. Now the live parity pass with the standing mobile-nav focus. Let me check the agent-browser skill and start the dev server.
The dev server is up but on `localhost` (which resolves to `::1` — the documented trap). Let me verify:
Dev server bound to `::1` (the documented trap — reachable via `localhost`). Now let me review the mobile navigation contract from the e2e spec, then run the live mobile-nav verification.
Mobile bar geometry verified: logo flush left (x=0), Search → Bag → Menu flush right (48px targets), no overflow. Now the accordion menu:
Sub-link navigation works and the menu unmounts (React state mounting — no Tailwind v4 display-toggling defect). Now the overflow/console sweep across the nine routes:
Mobile navigation verification: **ALL PASS** (bar layout, 11 rows + expanders, sub-link navigation + unmount, zero overflow on nine routes). Now for the next-cycle candidate from the ledger — the seasonal rail-content re-measurement. Let me first study the clone's store-rails content model, then capture the live reference.
Now the F-4 candidate — the seasonal rail-content re-measurement. Let me capture the live reference store rails:
The seven rail headers match. Now let me extract the full card sets per rail for the drift comparison:
My generic selectors don't match the reference DOM. Let me inspect the actual structure:
Excellent measurement. Let me verify the DOM order matches visual order (bounding boxes) and confirm the "Only at Apple." rail card count:
DOM order = visual order (all monotonic). The drift is confirmed. Let me also verify the quick-links strip, chip row, and rail header colour:
Rail header colour still burgundy `rgb(129,8,49)` — no drift. The F-4 measurement is complete: **card-order drift in 3 rails + card-set drift in "Only at Apple." (9 → 7)**. Let me check the clone's test blast radius:
The blast radius is mapped. Let me check for slug collisions of the two cards to be dropped, and the smoke battery pins:
No collisions — the two dropped slugs are rails-only (sitemap 601 → 599 exactly). Let me read the SSH wrapper skill and check the distill skills for the SKILL.md update:
paramiko installed. Let me check the distill skills and the current SKILL.md state before writing the plan:
Now let me verify the audit's L-1/L-2 findings directly in code before planning:
All findings verified. Let me check the remaining L-3/L-4 cosmetic sites and the capture script:
All context gathered. Now let me write the session-24 remediation plan (S24-* task list) into `docs/REMEDIATION_PLAN.md`:
Plan written. Now the plan-validation pass against the codebase:
Let me capture the reference's current "Only at Apple." card themes to confirm the visual model still matches:
The surviving 7 cards' themes are byte-stable vs the clone (`#fae492`, `#420052`, `#9bceaa`, white, `#71cfff`, `#ffc1db`, white). Plan validated. Now executing S24-1 (the fix tree). First, let me understand the accessories test walk structure:
Now let me implement the S24-1 fix tree. First L-1 (scrollTarget guard tightening) and L-2 (promo walk):
Now L-2 — the promo walk in accessories-page.test.ts:
There's a duplicate assertion — let me clean it up:
Now L-3/L-4 — the shared constants export. Let me view the exact sites:
No circular dependency — category-rails already imports from store-rails. Now the edits:
Now category-rails.ts — import the constants, delete the local block, normalize cosmetics:
Now L-3's last site — the `routeHref.info("")` literal in accessories-page.ts:
Now let me verify the fix tree — typecheck and the affected unit tests:
Fix tree green (125 tests pass). Now **S24-2 — the F-4 feat tree, RED first**. Writing the failing order pins:
Now the RED order pins — the seasonal re-measurement test:
Now let me confirm the RED state:
RED confirmed (3 failing pins). Now **GREEN** — the model edits:
GREEN. Now the sitemap de-list pins and sentinel update:
Now S24-3 — the e2e pins. Let me add the Only at Apple count pin and Personalisation order pin to store-flow.spec.ts:
Now the smoke battery probe:
Now regenerate the sitemap and run the full gate:
Two issues: the sitemap count and a TS error in the smoke probe. Let me investigate:
The two slugs are also seeded by the category buy-pages' "Savings and offers." shelves — the de-list arithmetic needs a fresh measurement of those shelves. Let me capture the live reference buy-page:
The buy-mac savings shelf now shows only 2 cards vs the clone's 8. Let me verify this isn't a lazy-load artifact — capture all shelves on the page:
The reference buy-mac now carries 7 shelves with different counts. Let me compare against the clone's mac model:
Key discovery: the two slugs are still seeded by the category pages' "Only at Apple." shelves (the store-rail drop doesn't de-list them) — the sitemap stays at 601. My plan's arithmetic was wrong; let me correct the tests and record the discovery:
Now fix the smoke.mjs TS null error:
Unit: 20 files / 335 tests (was 333 — +2 F-4 pins). Sitemap stays 601, idempotent. Now build + e2e + smoke:
All gates GREEN (unit 20/335, build 729.44 kB, e2e 118/118, smoke 140/139→140, sitemap 601). Now the live dev-server verification at both viewports:
The dev server renders the re-measured content correctly. Now the mobile viewport verification:
Mobile all clear. Now **S24-5 — re-capture the affected screenshots**. Let me check the capture script's base and re-capture the three changed shots:
79/79 shots valid. Let me visually verify the two new F-4 shots:
Both shots have real rendered content. Now **S24-6 — the docs-lockstep sweep**. Let me find every count site:
Now the docs-lockstep sweep. First AGENTS.md, CLAUDE.md, README.md, DEPLOYMENT.md:
Now README.md — counts plus the F-4 paragraph in the store-rails description:
Now the README's store-rails paragraph — add the F-4 note:
Now DEPLOYMENT.md counts:
Now the PAD — revision block and figures. Let me check its structure:
Now the PAD §8.1 verification figures:
CSS is byte-identical to last cycle (85,714 bytes — no CSS changed), so the documented rule count stands. Now the reference-investigation ledger:
Now the SKILL.md update (v2.13.0). Let me check its frontmatter and project_state:
Breakdown sums to 118 ✓. Now the §12 seasonal-drift lesson:
Now update the project_state session references in Appendix B:
Now worklog Task 136 and the session_35.md cycle log:
Now the session_35.md cycle log:
Let me append the plan-execution correction to the remediation plan (the honest-arithmetic note):
Now the final full gate re-run before committing:
All gates GREEN. Now the atomic commit split (fix → feat → docs → log). The `store-rails.ts` file carries both fix (constants export) and feat (model edits) hunks — let me construct the fix-only intermediate per the session-23 convention:
The test files carry the F-4 pins — for the fix-only tree they must be at HEAD. Let me stage the fix commit properly:
The fix-only tree is green. Committing it:
Now restore the feat tree (final store-rails.ts + the F-4 test pins) and commit it:
Now the docs commit:
Tree is clean with 4 atomic commits (fix → feat → docs → log). Now the final pre-push verification, then the SSH-wrapper push:
Key parses (ed25519). Now deploying the paramiko ssh shim on PATH (outside the repo):
Shim deployed. Now the dry-run push with the wrapper:
Dry-run green (remote `0678f8d` → `b56dfb3`). Executing the real push:
Push succeeded — remote verified at `b56dfb3` == local HEAD. Now shredding the operator key per the runbook:
The **session-24 cycle is complete and pushed**. Here's the final report:

---

## Session-24 cycle summary — apple-storefront-clone

**Baseline + environment (all Verified):** Workspace re-cloned (HEAD `0678f8d` = the pushed session-23 tree + the operator's chat-log paste); every gate byte-matched the docs before any change — lint 0(+3), typecheck ×2, unit 20/333, build 729.86 kB/186.15 kB gzip, e2e 117/117, smoke 139/139, sitemap 601 idempotent. Rootless **PostgreSQL 17.12** installed via `docs/setup_pg_z.sh` on the contract `postgresql://postgres:postgres@127.0.0.1:5432/app_db` (the SPA reads no DB). The homenest reference was re-cloned for tech-stack patterns; vitest + playwright configs verified as already correctly wired; SEO posture verified (sitemap/robots/OG+JSON-LD from the tested seam).

**Audit (0C / 0H / 0M / 4L / 4I)** — the second clean increment in a row; all four Lows verified in code and fixed: the scrollTarget guard now pins the renderer's hard-coded `"service-hero"` id value; the accessories routing walk covers promos (the TV-promo re-route joins the round-trip); the F-2 cosmetics normalized; the deep-content offer URLs deduplicated to one exported canonical source.

**Mobile navigation (the standing focus, Verified):** ALL PASS at 390×844 — bar geometry (logo flush left; Search → Bag → Menu flush right, all 48×48), 11 rows + 11 independent expanders, Mac expansion with its three sections, sub-link navigation + menu unmount, zero overflow on nine routes, zero console errors. **No Tailwind v4 display-toggling defect** — the menu mounts/unmounts via React state, per the pinned contract.

**F-4 (the cycle's parity feature, TDD RED-first):** the store rails' seasonal placement re-measured live — three rails re-ordered (the editorial cards now interleave with the accessory cards; ALL ACCESSORIES closes Holiday picks.) and Only at Apple. re-measured to the reference's current **7 cards** (two dropped this season). Pinned by full label-sequence unit pins, an e2e DOM-order spec and a smoke probe.

**Honest correction during execution:** the plan's sitemap prediction (601→599) was wrong — the category pages' own shelves still seed the two dropped slugs, so the sitemap **holds at 601** (measured after the change; sentinel kept, de-list pins reverted with an encoded note). The category-shelf drift discovered mid-cycle is recorded as the next cycle's candidate (D28 row), not fixed without its own measurement.

**Final gates (Verified):** unit **20/335** · build **729.44 kB/185.95 kB gzip** (CSS byte-identical) · e2e **118/118** · smoke **140/140** · 79/79 screenshots · `.env.example` re-verified (zero runtime env reads). Docs swept in lockstep: README/AGENTS/CLAUDE/DEPLOYMENT, PAD → v2.13, SKILL → v2.13.0, reference-investigation D28, worklog Task 136, `docs/session_35.md`.

**Delivered:** 4 atomic Conventional Commits on `main` (`fix 4ccefe2` → `feat abc6eca` → `docs 53c2559` → log `b56dfb3`), pushed via `docs/ssh_git_wrapper_v3.py` + the paramiko shim with the dry-run first, **remote verified at `b56dfb3` == local HEAD**, operator key shredded, tree clean.

**Deferred debt:** the category-shelf re-measurement (next cycle's candidate), the s22 I-2 pill-ternary flattening and I-4 pill hover states (behavior-neutral Infos), Safari/Firefox real-device verification (documented limitation).
