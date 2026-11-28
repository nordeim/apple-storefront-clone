# Session 15 — the goto marketing-family cycle

The operator's standing review prompt (session 15 on this repo). HEAD at start: `b4e6724` (the session-14 tree + the session-14 logs — the sandbox had recycled, so a fresh clone; the mobile-nav verification re-run first thing confirmed the tree).

## Environment

- Fresh clone; `npm install` clean on the first foreground run. Playwright Chromium re-synced (cache had 1200, the suite needs 1255). PostgreSQL 17 rootless via `docs/setup_pg_z.sh` — **ready on the FIRST attempt** (no recycled-data-dir corruption this cycle): `postgresql://postgres:postgres@127.0.0.1:5432/app_db` accepting connections.
- A first for this repo's sessions: the dev server survived BETWEEN tool calls (a `setsid` detach held) — the live-parity batches no longer needed the server-up/probe/server-down scoping.

## Baseline (byte-matching the docs)

lint 0 errors + 3 accepted warnings · typecheck ×2 clean · unit 16 files / 187 tests · build 512.55 kB / 135.12 kB gzip · e2e 64/64 · smoke 45/45, zero console errors · sitemap 590 routes idempotent. The docs and the codebase agree.

## Audit (read-only subagent, web-application methodology, `skills/` excluded)

**0 CRITICAL / 0 HIGH / 1 MEDIUM / 2 LOW / 3 INFO.** The session-14 changes verified clean end-to-end — every claimed fix traced to code. The real findings, all pre-existing:

- **M-1 (MEDIUM):** six chapternav labels in `accessories-category-pages.ts` are missing the space BEFORE "&" — "Headphones& Speakers", "Chargers& Adapters", "Health& Fitness" across the iphone/watch/airpods/home pages (6 label+ariaLabel pairs + 6 INFO_LABELS mirrors = 12 user-visible strings, incl. the derived info-page titles). The S14-9 guard regex tests `/&[A-Z]/` (the missing space AFTER "&") — the inverse class `[a-z]&` was unguarded. Decisive evidence: the same labels render correctly on sibling pages in the same file.
- **L-1:** `MarketingSections.tsx` ships dangling ARIA idrefs — `StatementSection` sets `aria-labelledby` unconditionally (the vision foundation section renders no h2), and the tabs/accordion buttons carry `aria-controls` for unmounted panels. axe stays green (not in the wcag2a/aa tags).
- **L-2:** the S14-1 per-index id scheme was never applied to LineupGallery/MarketingAccordion/MarketingDirectory.
- INFO: `\u2019` escapes (stylistic), NBSP/U+2060 (intentional fidelity, verified slug-safe), the duplicated CONTINUITY card (documented intentional).

## Live parity (agent-browser, both sites)

- Mobile navigation **CONFIRMED WORKING** at 390×844: bar byte-equal to the pins (logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, 48px bar); menu opens (top=48, h=796, rgba(22,22,23,.98), 11 rows); accordion expansion via `aria-expanded`; the Mac sub-link navigates → `#/mac` + title update + menu unmount; zero console errors. The mount/unmount pattern holds — **no Tailwind v4 display-toggling defect**.
- The five goto reference pages measured in full (captures under `.scratch/s15/`):
  - **Trade In** (`/sg/shop/trade-in`): hero + footnote ◊ · "Select your device:" five partner chips · "Get credit via bank transfer." three steps · "Quick answers" six lazy gallery cards (render only after scroll — captured post-scroll) · "All the reasons… 🌍ne" five value cards · the FAQ: seven filter chips, six category groups, thirteen Q&A pairs — **the answers captured by clicking every accordion row open** (the noscript h3 fallback cross-checked).
  - **Financing**: h1 + intro · six partner banks (DBS/POSB, UOB, OCBC, HSBC, Standard Chartered, Trust Bank) with the measured offers · four info bullets · Ready-Set-Shop · Get-help-buying · the * and ^ T&C footnotes in full.
  - **Personal Setup**: hero · Setup Focus (7 cards) / Feature Focus (7 cards) topic tabs · already-purchased CTAs · the perks band's six shop links · the support closer.
  - **Shopping Help**: h1 "How can we help?" · "Help yourself." + "Go to your order" · the 11-category directory (from the local-nav browse-all tray).
  - **Certified Refurbished**: hero "Designed for an encore." · six shop chips · three featured cards with prices · why cards · holiday returns · the trade-in cross-sell.
- **D19 (scope decision):** the `/sg/services/` Entertainment family stays the next-cycle candidate (the clone's `#/entertainment` page covers the family honestly today); this cycle is the goto family.

## The session-15 remediation plan

Appended to `docs/REMEDIATION_PLAN.md` (findings + S15-1..S15-16 + the validation notes) and validated against the codebase before execution: the goto routes reuse the marketing family's single-segment parseHash shape (no grammar change); the five re-routed labels leave INFO_TITLES through the existing derivation (no manual set surgery); the FAQ accordion mounts/unmounts via React state (the pinned v4 contract); zero config or dependency changes.

## TDD execution

- **RED first:** the router tests (the five goto parse cases + href round-trips + the hostile `#/trade-in/x` → 404), the route-title tests (the five measured titles), the M-1 guard extension (`[a-z]&` — RED on the 12 shipped artifacts), and the goto-pages seam spec written against the not-yet-existing seam. **The new guards caught two modeling bugs before any code shipped**: the cap-length rule false-positived on a legitimate 34-char measured title (refined: mid-word endings at the copy caps only), and the INFO-labels set-equality failed in label space (moved to slug space — a context-routed "Learn more" CTA legitimately carries its card headline's slug).
- **The seam + renderer:** `src/lib/goto-pages.ts` (five typed content models; every standalone CTA routed per the established families — clone routes where they exist, info routes otherwise (D11); the refurbished featured grid derives from THIS clone's catalog at 15% savings with product-page deep-links (D10/D12); FAQ answers carry the reference's inline link labels as running text (D19)) + `GOTO_INFO_LABELS` for the INFO_TITLES derivation; `GotoSections.tsx` + `GotoPage.tsx` (hero, device chips, steps, quick answers, value cards, the FAQ accordion with filter chips, bank grid, info list, topic tabs, directory, featured grid); `goto-*` CSS in `@layer components`; the footer/flyout re-routing; the sitemap seam's five goto routes; App.tsx's one case.
- **The audit fixes:** M-1's 12 string fixes; L-1's aria fixes (labelledby only when the heading renders; aria-controls only while the panel is mounted — the GlobalNav convention); L-2's id derivation for the remaining three section kinds.
- **The test tiers:** the new `goto.spec.ts` (9 e2e: the five models, the FAQ accordion state machine, the topic tabs, the featured-grid derivation, the footer + mobile-menu re-routing, the 390px no-overflow) · the five goto routes joined the axe-core a11y tier · the smoke battery's two goto assertions (47 total).
- **Two e2e selector bugs caught and fixed honestly:** the "Mac" chip selector matched the global nav's Mac link too (strict-mode violation — scoped to `.goto-device-chip`); the footer test wrongly assumed "Personal Setup" was a footer label (it is flyout-only, as on the reference — replaced with the mobile-menu Store-row check, where the expand button has `aria-label="Store menu"` and NO text content, so `hasText` never matched).

## Final gate + live verification

lint 0 errors (3 accepted warnings unchanged) · typecheck ×2 · unit **17 files / 205 tests** (+18) · build **548.88 kB / 143.92 kB gzip** (CSS 53,824 B / 777 rules — the goto-* family added ~4.2 kB / 56 rules) · e2e **78/78** (55 pins + 23 axe scans) · **47/47** smoke, zero console errors · sitemap **590 → 616 routes / 552 → 573 info pages** idempotent. Live on the dev server: all five goto routes render their measured h1s + titles with zero console errors; the FAQ accordion + topic tabs work; the footer links land.

## Screenshots + docs

- 41/41 valid PNGs — the standing 34 re-captured + shots 35-41 (the five goto pages desktop, the FAQ close-up with the scroll position verified by DOM geometry, the mobile Trade In).
- Docs swept in lockstep: README/AGENTS/CLAUDE/DEPLOYMENT (17/205 · 78 = 55+23 · 47 · 616/573 · 548.88 kB / 143.92 kB gzip · CSS 53,824/777 + the goto family paragraph + the architecture tree); PAD → v2.4 (the revision block; §7.1's goto test row; §8.1; the tree); SKILL → v2.4.0 (the goto seam in §2/§7, the quick-reference counts, project_state = session-15 measurements, lesson 22); reference-investigation (the D18 deviation row + the session-15 ledger rows); worklog Task 127; `.env.example` re-verified unchanged.

## Pushed

main @ this commit (3 atomic commits: `feat:` the goto family + audit fixes, `docs:` the lockstep sweep, `chore:` the session log) via `docs/ssh_git_wrapper_v3.py --remote git@github.com:nordeim/apple-storefront-clone.git` — remote verified equal to HEAD, operator key shredded, no new branch.

**Next-cycle candidates:** the `/sg/services/` Entertainment family (the per-service sections — the remaining named gap), the goto sub-families (Shopping Help's 11 category sub-pages, the per-category refurbished grids), or the per-category accessories pages' remaining INFO debt (the audit's F10/F11/F12).
