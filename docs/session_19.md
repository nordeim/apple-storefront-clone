# Session 16 — the services Entertainment-family cycle

The operator's standing review prompt (session 16 on this repo). HEAD at start: `c6a9ca4` (the session-15 tree + the session-15 logs — session_18.md is the session-15 chat log paste).

## Environment

- Pulled tree (fast-forward `c6a9ca4` = the session_18.md log paste over the session-15 tree); `npm install` clean. PostgreSQL 17 rootless was already running and accepting connections (the sandbox's previous life survived — verified `postgresql://postgres:postgres@127.0.0.1:5432/app_db`). Playwright Chromium 1255 already synced.
- One infra hiccup: the leftover dev server (started before the sandbox's previous recycle) served stale module transforms after the file edits — its file watcher had silently died (curl of the module served the pre-edit version while the source on disk was current). A fresh `setsid` server fixed it; the lesson is in the debugging order: when a render error contradicts the source on disk, check what the dev server actually serves before reading the source again.

## Baseline (byte-matching the docs)

lint 0 errors + 3 accepted warnings · typecheck ×2 clean · unit 17 files / 205 tests · build 548.88 kB / 143.92 kB gzip · e2e 78/78 · smoke 47/47, zero console errors · sitemap 616 routes idempotent. The docs and the codebase agree.

## Audit (read-only subagent, web-application methodology, `skills/` excluded)

**0 CRITICAL / 1 HIGH (2 instances) / 3 MEDIUM / 5 LOW / 5 INFO.** The goto family itself verified clean end-to-end. The real findings:

- **H-1 (HIGH):** the session-15 footer re-routing removed the `shopping-help` slug from `INFO_TITLES` while two component-local surfaces still built `#/info/shopping-help` hrefs — the site-wide footer's "a retailer" link and the Support page's Shopping Help topic card. Both render the 404 page. No test follows rendered info hrefs, so both regressed through a fully-green gate. Proven by the old-vs-new sitemap slug diff + a bundle grep.
- **M-1:** the D11 re-routing had been applied to the footer/flyouts only — sixteen more Trade In/Financing/Personal Setup hrefs (the six marketing closing directories, the store quick link, the accessories value props ×10, the Support topics) still routed to placeholder info pages, keeping three shadow slugs in the sitemap.
- **M-2:** no goto-route sitemap enumeration pin (deleting the `GOTO_PAGE_IDS` loop would pass the unit suite). **M-3:** four doc passages claimed "five labels left the info set" — only two had. L-1..L-5 + five INFOs (the details in `docs/REMEDIATION_PLAN.md` session-16).

## Live parity (agent-browser, both sites)

- Mobile navigation **CONFIRMED WORKING** at 390×844: bar byte-equal to the pins (logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, 48px bar); menu opens (top=48, h=796, rgba(22,22,23,.98), 11 rows + 11 expand buttons); accordion expansion via `aria-expanded` with the panel mounted; the Mac sub-link navigates → `#/mac` + title update + menu unmount; zero console errors. **No Tailwind v4 display-toggling defect.**
- The `/sg/services/` Entertainment family measured in full (captures under `.scratch/s16/`; the nav's Entertainment link → `/sg/entertainment/` which redirects to `/sg/services/`): the 96px statement hero + intro; the dark Apple One banner; the five service sections (h2 17px + h3 40px + the white-pill/ghost-pill CTA anatomy; the podcasts section the light variant) + their marquee rails — 110 measured cards (20/7/30/27/26; the fitness pair includes two same-named "Meditation with Christian — 10 minutes" workouts with distinct hrefs; the podcasts set includes four Chinese-language shows); the section split measured (the dark promo head over the WHITE rail band, dark-ink card copy); the per-card artwork base colours captured from the reference's own inline palettes; the light Apple One section + the four footnotes. VLM-assisted cross-checks of the reference's section visuals (the pill CTAs, the card rail anatomy, the marquee band background).

## The session-16 remediation plan

Appended to `docs/REMEDIATION_PLAN.md` (findings + S16-1..S16-17 + the validation notes) and validated against the codebase before execution: the four-slug exit list (apple-trade-in/financing/personal-setup/order-status), the seven-chip derivation (six labels already seeded by the flyout/footer; `iCloud+` was already present too — `icloud` seeded by the flyout's iCloud+ rows), the marquee CSS-keyframe design over the reference's own duplicated track.

## TDD execution

- **RED first:** the S16-1 H-1 regression pin (walk the rendered DOM on home + support + a marketing page, collect every `#/info/` href, navigate each and assert the 404 headline never renders — the class guard, not the two known instances); the entertainment seam spec (11 tests against the not-yet-existing module); the goto sitemap enumeration pin (mutation-proven); the uppercase-left separator-guard extension (RED by injection).
- **The audit fixes:** S16-2's D11 completion sweep (16 hrefs across five seams → the goto family; Order Status → `#/support`'s working lookup); the integer-cent refurbish math with literal pinned expectations; the MarketingCards aria fix; the Personal Setup tabs upgraded to the full WAI-ARIA pattern (roving tabindex + Arrow keys, e2e-pinned); the FAQ chips re-roled to aria-pressed toggles; the FAQ accordion's composite keys; the CSS dedupe.
- **The D20 feature:** the entertainment seam + `EntertainmentSections.tsx` + `EntertainmentPage.tsx` + the `entertainment-*` CSS + the measured title "Entertainment - Services" + `ENTERTAINMENT_INFO_LABELS` in the derivation + six e2e pins + five smoke assertions + the axe tier keeps the route.
- **The honest mid-flight log:** three test-scoping bugs (the reference's own NBSP in "Apple TV" — three e2e assertions; the `<sup>` marker inside the Apple One h2's textContent; the FAQ-chip re-role requiring the goto spec's selector update). The axe tier caught TWO real visual-fidelity defects in the first CSS pass — the CTAs were blue text links where the reference ships the white pill + ghost pill (fixed by measuring the reference's own pill styles + the section split), and the card-sub grey (the reference's own rgb(134,134,139)) fails WCAG AA on white — lightened to the clone's accessible secondary token #6e6e73. The chapternav class rename and the overflow-clipped pause button each broke one e2e — both caught by the suite and fixed.

## Final gate + live verification

lint 0 errors (3 accepted warnings unchanged) · typecheck ×2 · unit **18 files / 217 tests** (+12) · build **578.72 kB / 152.10 kB gzip** (CSS 60,739 B / 859 rules — the entertainment-* family added ~6.9 kB / 82 rules) · e2e **85/85** (62 pins + 23 axe) · **52/52** smoke, zero console errors · sitemap **616 → 612 routes / 573 → 569 info pages** idempotent. Live on the dev server: `#/entertainment` renders the measured model with zero console errors; the marquee animates and pauses (button + hover/focus-within); mobile 390×844 — no horizontal overflow, h1 44px, cards 241×172; the H-1 class pin green on the built artifact.

## Screenshots + docs

- 46/46 valid PNGs — the standing 41 re-captured + shots 42-46 (the services hero, the paused marquee close-up, the Apple One section + close-up, the mobile hero). Content verified by VLM probes, not just PNG validity.
- Docs swept in lockstep: README (the services paragraph + all counts) · AGENTS/CLAUDE (the counts + the L-1 axe-tier figure + trap T7's sweep list extended) · DEPLOYMENT · PAD → v2.5 (the revision block; the tree; §7.1; §8.1; the v2.4 claim corrected) · SKILL → v2.5.0 (the services seam, lesson 23, project_state = session-16 measurements); reference-investigation: the D20 deviation row + three session-16 ledger rows; worklog Task 128; `.env.example` re-verified unchanged (the app still reads zero env vars).

## Pushed

main @ this commit (atomic commits: `fix:` the audit fixes, `feat:` the services family, `docs:` the lockstep sweep, `chore:` the session log) via `docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git` — remote verified equal to HEAD, operator key shredded, no new branch.

**Next-cycle candidates:** the goto sub-families (Shopping Help's eleven category sub-pages, the per-category refurbished grids), the remaining `/sg/services/` per-service sub-pages (each chapternav chip's own destination — iCloud+/Apple TV/Apple Music/…), or the per-category accessories pages' remaining INFO debt (the audit F10/F11/F12 class).
