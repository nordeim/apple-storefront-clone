# apple-storefront-clone — Master Project Architecture Document (PAD) v2.35

**Classification:** Internal Engineering Reference
**Status:** DEFINITIVE, PRODUCTION-LOCKED BLUEPRINT
**Companion Document:** `README.md` (quick start), `AGENTS.md` (agent traps), `CLAUDE.md` (conventions), `docs/reference-investigation.md` (parity dossier)
**Last Updated:** 2026-12-02 (session 46)
**Audience:** Senior Engineers, Tech Leads, DevOps, and Onboarding Engineers
**Rule:** Every architectural decision in this document traces to a specific rationale.
Nothing is here "because it's popular."

#### Revision Block — v2.35 (the session-46 cycle — the valueprops card-gallery re-model: the F-26 landing + the s45-cycle audit findings paid)

- `[FIX]` **The s45-cycle audit findings paid (0C/0H/1M/5L/4I):** M-1
  RESOLVED BY RE-MEASUREMENT — the reference ships the accessories
  right-section BESIDE the h1 at 735 AND 834 (asideX 469/475, re-measured
  live 2026-12-02); the clone's ≤734 stacking was already correct and the
  D49 record's "≥835" wording was imprecise — the pay: the five "≥835"
  comments reworded + the unpinned tablet-aside state pinned at both tiers
  (e2e: beside at 834 with the +5px first-row offset; smoke: the same basis)
  + the mobile row pitch pinned directly (L-5 — 37px, not an inequality) +
  the mobile band width pinned (I-1 — the runtime 342px) + the vision e2e
  NBSP pin switched to the textContent read (L-1 — Playwright's
  normalizeWhitespace collapses NBSP on both sides, so toHaveText passed
  under either byte form) + the five vision INFO_LABELS NBSP bytes pinned
  (L-2) + the dead tablet `max-width: none` relocated after the base rules
  (L-3 — the same-specificity base rule at the later position had won,
  leaving the media line dead; no visual delta) + the misattached
  ACCESSORIES_GALLERY comment re-attached + the stale StorePage h1-position
  comment reworded (L-4) + the all-page h1 modeled in ACCESSORIES_HEADER
  (I-4a — was hardcoded at the call site).
- `[FEAT]` **F-26 — the valueprops card-gallery re-model (the D50 primary,
  live census 2026-12-02 at 1440/834/390 on all five marketing pages, both
  reference and clone; the iphone page ships TWO sections):** the
  reference's "Why Apple is the best place to shop X." family re-measured
  in FULL and re-modeled from the in-shell icon-row grid to the
  horizontal scroll-snap image-card gallery — the h2 with the reference's
  five `<br>` line anatomies (byte-exact, the watch/home NBSP joins) in the
  48/40/32px band family at the band edge x 90/52/24; the 17px #06c head
  CTA right-aligned on the h2's row (below it at mobile, 14px) with the
  ipad page shipping none (measured — its "Shop iPad" link lives in the
  next MarcomSection); the scroll-snap scroller (x mandatory, the
  scrollbar hidden, the snapport insets 90/52/24, cards 372/344/260 @ gap
  20) with the keyboard-accessible region (tabIndex + the aria-label) and
  the two 36px paddlenav arrows at the band edge honoring
  prefers-reduced-motion; the two-sentence card corpus (32 cards, 6
  sections — iphone's second keeps its own Android trade-in corpus) with
  the per-sentence footnote sup marks; the `cardFamily` field ("pro" — the
  flush FeatureCardPro title on mac/ipad/watch — vs "feature" — the
  indented title on iphone/home); the ValuePropArt parameterized scene set
  (9 original archetypes, the ChapterIcon exact-sampling grammar, the
  component spec pinning the render/bounds/palette) bottom-anchored at the
  measured per-card art heights (the `--art-h` custom property with the
  0.92/0.85 tablet/mobile scales); the measured internal rhythm
  (title→head 40/36/32, head→body 12, body→art 0 — the reference's head is
  a 2-line 64px block). **Known deviation (documented):** the cards run
  535/467/449 vs the reference's 503/466/419 — the clone's font stack
  renders the 28px head sentences wider (2–3 lines where SF Pro fits 1–2);
  the internal anatomy (the head/body positions 69/145/208) byte-matches
  and the uniformity holds structurally (the flex row). The model re-shape:
  `headingLines` + the card `{title, head, body, footnotes, artId,
  artHeight}` replace `heading`/`rows` (the href round-trip walk re-based;
  the ipad headCta retires → the tripwire pool 3179→3178, predicted and
  verified via the in-tree walk replication).

#### Revision Block — v2.34 (the session-45 cycle — the store accessories top structure: the F-25 landing + the s44-cycle audit findings paid)

- `[FIX]` **The s44-cycle audit findings paid (0C/0H/1M/5L/3I):** M-1 the
  F-24 store band escape (−140px @ ≥1300px) gained its runtime pin (the
  e2e computed-margin assertion + the smoke CSS-level probe — on at 1440
  with the 1260px band @ x 90, off at 1299); L-1 the stale F-23 comment
  reworded (the single-row scroll family + the store re-family split); L-2
  the overview badge branch honors `badgeText`; L-3 family B's side padding
  moved to the chip (`0 20px 15px` / `0 11px 15px` mobile — on the `a`,
  where the label's 100% width resolves against the ~76px content column);
  L-4 the 41 per-category chips' icon corpus pinned; L-5 the home overview
  band's tablet state probed (gap 10px / padding-top 40px); I-1 the ul's
  4px top padding documented as the reference's own all-four-sides optical
  bleed (verified live: margin −4px, padding 4px 4px 56px 4px — the top
  margin stays 0 because the F-23 measured gap matrix already nets it);
  I-2 informational (the mobile overview label's 14px-in-12px-line form —
  the D50 census candidate); I-3 the stale "measured 92px strip" comment
  folded into the F-24 block.
- `[FEAT]` **F-25 — the store accessories TOP structure (the D49 primary,
  live census 2026-12-01/02 at 1440/834/390 on the all-page plus all seven
  per-category pages):** the reference's marcom-band header
  (`.rs-accessories-header-section` family) replaces the centered-in-shell
  PageTitle on every store accessories surface — the full-width top section
  carrying the measured top matrix (gnav bottom → h1 top 80/80/56) and the
  band content at the marcom width matrix (1260 @ x 90 / 730 @ x 52 / 341 @
  x 24); the h1 left-aligned at the band edge in the marketing top's own
  80/64/48px family (LH 84/68/52.0077 LS −1.2/−0.576/−0.144, the tall/flush
  mobile form); the all-page's right-section (the two 17px/400 #06c
  specialist links — the shared `SPECIALIST_CTAS` constant that also feeds
  `STORE_TOP_BAND`, one content source) beside the h1 at ≥735 (re-measured
  2026-12-02 — the reference ships it beside at 735 AND 834; right-aligned
  at the band's right edge, first row +13/+5 under the h1 top) and stacked
  below at mobile (18px under the h1 bottom, 37px row pitch); the measured
  h1→chapternav-strip gap matrices composed with the band's own top pad
  (26px ≥735 · 18px ≤734) — default 65/65/53 → 39/39/35 · category
  60/60/46 → 34/34/28 · tight (vision) 51/51/37 → 25/25/19, via the
  `AccessoriesTopGap` variant field on both models; the vision h1
  re-byted to the reference's NBSP form ("Apple Vision\u00A0Pro
  Accessories" — the five chip ariaLabels + the five INFO_LABELS entries
  re-byted with it, the slugs unchanged because slugify collapses NBSP);
  the chapternav bands' tablet/mobile widths joined the marcom matrix
  (730px max-width at ≤1068, the 24px mobile gutters via the nav's 2px
  escape from the shell's 22px — formerly the full 1024-shell span at
  790/346); the PageShell `flushTop` variant (the header owns the top
  spacing on the accessories routes). Known deviation (documented): the
  mobile aside's border box is 75px vs the reference's 78px — the
  reference's rows sit in invisible 25px-line-box wrappers; every visible
  row position and the composed gap basis are byte-exact, the raw h1→chip
  distance differs by the 3px box slack.

#### Revision Block — v2.33 (the session-44 cycle — the chapternav chip visual family: the F-24 landing + the s43-cycle audit findings paid)

- `[FIX]` **The s43-cycle audit findings paid (0C/0H/0M/1L/4I):** L-1 the
  F-23 left-aligned wrap family shipped no runtime pin — superseded by the
  F-24 chip-family pins (the e2e anatomy tests + the smoke CSS-level pins
  now pin the whole chip family incl. its single-row scroll strip); I-1
  the (0,2,0) isolation comment over-stated — superseded by the full class
  split (the marketing nav drops `accessories-chapternav`; the store
  surface keeps it — the two families no longer share a selector at all);
  I-2 the dead `marketing-top-pad-default` token accepted (the symmetric
  variant-class pattern); I-3 the 341/342px one-pixel figure note accepted
  (unpinned, subpixel); I-4 historical.
- `[FEAT]` **F-24 — the chapternav chip VISUAL family (the D48 primary,
  live census 2026-12-02 at 1440/834/390 on all six chapternav surfaces):**
  the reference ships an ICON on every chapternav chip in three distinct
  families where the clone shipped one inline pill family — (A) the
  marketing ChapterNav column chips: an icon (h 64, iphone 66) above the
  14px/600 ls −0.224px label, the "New"/"New Colours" badge BELOW the
  label (10px/600 rgb(182,68,0)), a-to-a gap 40, single row that SCROLLS
  horizontally at every breakpoint (the s43-era wrap record was re-measured
  wrong), the ul's 4px optical bleed, the watch page's 2-line labels
  ("Apple Watch<br>Series 12") + its "New Colours" badges, the iphone
  page's uniform 66px icon family; (B) the home overview family: centered
  116px chips (100 at mobile) with the badge INSIDE the label at 12px; (C)
  the store re-family: grid chips (icon 64 desktop / 72 mobile) in the
  inner scroll container, left-aligned at the container edge +3, gap 40,
  the band escaping the 1024px shell to the reference's 1260px marcom
  width at ≥1300px. 28 original two-tone SVG silhouettes
  (`src/components/ChapterIcon.tsx` + the `src/lib/chapter-icons.ts`
  inventory), modeled with `icon: ChapterIconId` + `labelLines` +
  `badgeText` + `chapternavFamily` + `chapternavIconHeight` fields, pinned
  at every tier (unit corpus pins + the ChapterIcon glyph spec + the e2e
  anatomy tests + the smoke CSS-level pins). The tripwire pool re-measured
  3178 unchanged (predicted and verified).

#### Revision Block — v2.32 (the session-43 cycle — the marketing top structure cycle: the F-23 landing + the s42-cycle audit findings paid)

- `[FIX]` **The s42-cycle audit findings paid (0C/0H/4M/0L/2I):** M-1/M-2
  the SKILL's environment-table rows and Appendix B project_state figures
  corrected (the Vitest row's 461/397/3172 + the Playwright row's 136/98;
  category-rails 16, the "3172-label walk", ProductArt 42/36, a11y 33 — the
  breakdown rows summed to 132 against their own 137 header; every figure
  recounted from the tree); M-3 the seam's own comments still documenting
  the gap-matrix values the L-2 fix itself declared wrong (4 sites swept to
  the measured 14/6/−2px matrix + the default's measured 32px mobile
  value); M-4 the PAD §11 "Key Files Reference" refreshed (eleven drifted
  line counts + the smoke row's ~20-cycles-stale "136 assertions" + the §4
  tree's "152-assertion" figure) with the column annotated "as of v2.32" —
  the annotation retires the staleness contract for the rows outside the
  count-lockstep's named PAD scope.
- `[FEAT]` **F-23 — the marketing top structure (the D47 candidate, live
  census 2026-12-01 at 1440/834/390 on all five chapternav-bearing pages):**
  the reference's order is the h1 FIRST with the chapternav BELOW it (the
  clone's former chapternav-above-h1 inversion corrected) and the h1 ships
  the 80/64/40|48px family the clone never had (80px/600 LH 84px LS −1.2px
  desktop · 64px LH 68px LS −0.576px tablet · the mobile 40px form on the
  gap-default pages, the 48px LH 52.008px LS −0.144px form on the
  tall/flush pages — the reference's own coupling: the mobile h1 family
  tracks the gap variant); the measured top matrix (gnav-bottom→h1-top:
  default 148/124/92 · tall 148/144/132 · flush 112/112/132) + the gap
  matrix (h1-bottom→chapternav-top: default 52/36/28 · tall 73/57/49 ·
  flush 0/0/0) + the band bottoms (default 52/36/28 · tall 21 · flush
  16/0/8) all pinned at the three breakpoints; the chapternav aria-labels
  are the reference's own per-page forms ("Mac Family of products" with
  the capital F · "iPad family of products" · "iPhone family" · "Apple
  Watch family of products" · "Home family"); the chapternav chips are
  LEFT-aligned in the band with their own wrap family (the centered chip
  family belongs to the store accessories surface — the marketing ul's
  (0,2,0) specificity keeps the accessories mobile scroll-strip rule
  out); the band's container is the marcom content width (1260/730/341px);
  the vision page keeps its legacy top (its 34px hero h1 family is the
  recorded D48 arc). The tripwire pool re-measured 3178 unchanged
  (predicted and verified: the new `chapternavLabel` field is not a
  label/name/title/headline field and none of its values names a catalog
  product). Unit 25/479 (the F-23 corpus pin + the coupling guards), e2e
  137→139 (the top-structure test + the h1 type-family test + the aria
  re-bases), smoke 206→210 (the order + aria forms, the top matrix, the
  gap matrix, the h1 type family — CSS-level pins at the three
  breakpoints).

#### Revision Block — v2.31 (the session-42 cycle — the home chapternav cycle: the F-22 landing + the s41-cycle audit findings paid)

- `[FIX]` **The s41-cycle audit findings paid (0C/0H/1M/3L/4I):** M-1 the
  `CLAUDE.md` smoke figure corrected ("185-assertion" → the current figure —
  the cell was stale by ≥5 cycles and missed by the s41 sweep that updated
  the two adjacent rows); L-3 the same file's Testing Strategy prose refreshed
  to the current reality (the 20 seam + 3 component specs; the 8 e2e spec
  files); L-1 the watch directory's full link corpus joined the byte-exact
  DOM-pin class the other four pages carry (the commit's own "five full
  group arrays" claim, made true); L-2 the directory header-gap matrix
  corrected to the reference's full box-to-box measurement — the DEFAULT
  pages' gaps track the h2's own font size at every breakpoint (48/40/32px;
  the former mobile 2px was the compact observation's text gap written into
  the default rule) and the COMPACT pages' gaps are 14/6/−2px (the s41
  18/10 values were text-to-text measurements written as box margins — a
  +4px systematic error — and the mobile compact form is the reference's
  FLUSH −2px, formerly inheriting the tablet 10px).
- `[FEAT]` **F-22 — the home chapternav (the D46 candidate, live census
  2026-12-01):** the reference's /sg/home/ NOW ships
  `nav[aria-label="Home family"]` with 7 chips (the D17-era "home carries
  none" record was stale) — "Apple\u00A0HomeView"/"Apple\u00A0TV\u00A04K"/
  "HomePod\u00A0mini\u00A02" each carrying the reference's New badge, then
  "HomePod"/"Accessories"/"Shop\u00A0Home"/"Home app" (a REGULAR space — the
  reference's own inverse), every href mapping to the clone's existing home
  family routes (three product configurators, the home accessories grid, the
  home store page, the already-seeded "Home app" info page — no new route,
  sitemap 590/517 unchanged); the vision page ships NO chapternav at all
  (re-verified live — the renderer mounts the chapternav only when chips
  exist, no empty nav element). The tripwire pool re-measured 3172→3178
  (the 7 new labels; the detector silent exactly as predicted — every NBSP
  form already aliased, the composites can't fire). Unit 23/462 (the F-22
  corpus pin + the count pin), e2e 136→137 (the home chapternav test + the
  vision no-nav pin), smoke 199→206 (the watch full-array, the home
  chapternav, the vision/mac no-nav and still-11 pins, the header-gap
  matrix ×3 breakpoints).

#### Revision Block — v2.30 (the session-41 cycle — the closing-directory re-model cycle: the F-21 grouped large-type directory + the s40-cycle audit findings paid)

- `[FIX]` **The s40-cycle audit findings paid (0C/0H/0M/1L/2I):** L-1 the
  orphaned `.goto-footnote` CSS rule deleted (the F-20b trade-in hero
  restructure left the rule's only consumer behind — no
  `className="goto-footnote"` remains in src/); I-1 the F-20b test
  comment's wrong diamond escape corrected (\u25C8 → \u25CA — the
  pinned data, model, renderer and live DOM all carry U+25CA; \u25C8 is
  the store footnotes family's own marker); I-2 the F-20 alias-entry
  comment's inaccurate routing rationale reworded (the tile names enter
  the NBSP tripwire's walked label pool, not the search seam's label
  surface).
- `[FEAT]` **F-21 — the closing-directory re-model (the D45 candidate's
  full-directory census, 2026-12-01, the D44 caution note paid):** the
  reference ships a GROUPED, LARGE-TYPE closing directory the clone
  modeled as a flat small-type strip — the directory sections now carry
  the measured 3-group shapes (mac 10/5/11, ipad 8/5/9, iphone 9/5/10,
  watch 8/6/7, home 5/3/8 links — the flat lists already matched 1:1 in
  order and routing, only the shapes differed) + the measured variant
  fields (pad: home compact 112/96/56px; gap: iphone/home compact
  18/10px + 26px mobile) + the per-item big/sep flags (the reference's
  itemElevated split: the Explore group's product rows 28/24/21px big vs
  every other row 17/17/14px small, li mb 11 vs 14, the Compare separator
  30/22/19px + the iphone page's own 31px tall desktop form) + 17 NBSP
  link re-bytes + the iphone group heading "Explore\u00A0iPhone" (every
  iphone link stays regular — the reference's own inverse); the watch
  directory's missing 21st row "Apple Fitness+" added (routes to the
  service page the watch chapternav already routes); the vision page's
  directory ABSENCE verified live and pinned (the reference ships none).
  The renderer re-model: a VISIBLE 48/40/32px h2 (formerly sr-only) +
  h3-headed flex-wrap columns on the reference's own #fafafc contiguous
  band, laid out by the measured breakpoints (3-col \u22651069 · 1+2 at
  735\u20131068 · stacked \u2264734 — matching the established 1068/734
  conventions exactly, pinned by scan). The tripwire pool re-measured
  3171\u21923172 (the added Fitness+ label; the detector silent exactly as
  predicted). Unit 23/461 (11 new F-21 pins), e2e 136/136 (the new
  grouped-shapes test with byte-exact NBSP pins), smoke 191\u2192199
  (eight F-21 probes), sitemap 590/517 idempotent zero-delta (slugify
  collapses NBSP — no label feeds a slug).

#### Revision Block — v2.29 (the session-40 cycle — the marketing + goto/entertainment name-form corpus cycle: the F-20 re-model + the s39-cycle audit findings paid)

- `[FIX]` **The s39-cycle audit findings paid (0C/0H/1M/3L/4I):** M-1 the
  PRODUCT_SHELF_NAMES duplicated seam single-homed (category-rails.ts
  deleted its byte-identical literal and imports the map from
  product-display.ts — the single home the docs already claimed; the
  tripwire's flat-push import follows); L-1/L-2 PAD §11's stale figures
  refreshed (sitemap 590/517, catalog 35 products, the line counts); L-3
  the five bare-name product h1 e2e pins updated to the measured
  "Buy X" forms; I-1 the tripwire self-check list grew the two two-join
  forms it omitted; I-2 the CSS figure relabeled characters; I-3 the
  product-display header's ambiguous "Both maps" reworded.
- `[FEAT]` **F-20a — the marketing name-form corpus (62 re-bytes, live
  census 2026-12-01):** the watch/vision h1s ship "Apple\u00A0Watch"/
  "Apple\u00A0Vision\u00A0Pro" while their titles stay regular (the measured
  title/h1 split); 22 chapternav chips join with NBSPs across the four
  chapternav-bearing pages (mac 6 incl. "Golden\u00A0Gate", ipad 6 incl.
  "Shop\u00A0iPad", iphone 8 incl. "Shop\u00A0iPhone"/"iOS\u00A027", watch 2 —
  "Apple\u00A0Fitness+"/"watchOS\u00A027" while the watch family chips stay
  regular, the reference's own inverse); the iphone hero headlines + six
  line-up tile names, the watch three ("Apple\u00A0Watch Series 12" — the
  join on Apple\u00A0Watch only, the model words regular) and the home three
  ("Apple\u00A0HomeView"/"Apple\u00A0TV\u00A04K"/"HomePod\u00A0mini\u00A02"); the 14
  NBSP-bearing section heads ("Unlock the world of\u00A0Apple.",
  "Upgrade to\u00A0iPhone.", "Made for each\u00A0other.", "New powerful
  M5\u00A0chip and comfortable\u00A0Dual\u00A0Knit\u00A0Band.", "Take a closer\u00A0look.",
  "…for\u00A0developers.", "Now\u00A0powered by M5.", "Get to know Apple\u00A0Home."
  and the trailing product-name joins); the iphone valueprops rows ship
  "Apple\u00A0Trade\u00A0In"/"Apple\u00A0Store App" (the inverse of the
  watch/ipad/mac regular rows); the continuity accordion heads join the
  product names — every surface byte-pinned, no label feeds a slug.
- `[FEAT]` **F-20b — the goto/entertainment corpora:** the trade-in hero
  restructured to the reference's INLINE Footnote sup anatomy (one second
  paragraph: lead + a real <sup> with the sr-only "\u00A0Footnote\u00A0" label
  + the \u25CA marker + the continuation — the F-18h pattern, the
  .goto-hero-sup CSS) and its tab title ships the NBSP
  "Apple\u00A0Trade\u00A0In" (the inverse of the regular-title pattern); the
  entertainment hero's three NBSP joins ("Spatial\u00A0Audio",
  "here\u00A0\u2014", "on\u00A0Apple"), the section names
  "Apple\u00A0TV"/"Apple\u00A0Fitness+" and the subheads
  "Apple\u00A0Originals"/"Apple\u00A0Games app"/"Zero\u00A0ads.". The alias map
  grew 50→53 (the watch tile forms), the tripwire pool 3170→3171.

#### Revision Block — v2.28 (the session-39 cycle — the per-product name-form corpus cycle: the F-19 product-page h1/title + buy-shelf label re-model + the s38-cycle audit findings paid)

- `[FIX]` **The s38-cycle audit findings paid (0C/0H/1M/3L/4I):** M-1 the
  three unpinned STORE_FOOTNOTES bodies (the § TV / ± Music / † Arcade
  trial-offer texts — the destinations of the F-18h markers) joined the full
  byte-exact pin class the other five bodies follow; I-3 the gstApprox
  negative sweep extended to every card outside the measured four
  (productId cards or not — a future flag on a non-product card rendered
  nothing and escaped both sweeps); L-1 the docs-lockstep staleness swept
  (SKILL Appendix B 163→173 + 592/519→590/517 — internally contradictory
  with SKILL §11's own correct figures; SKILL §7 592→590 + the catalog
  count 12→35; DEPLOYMENT §1/§29 592→590 + "5 per-service pages"→7 +
  12 products→35 + 564 info→517; PAD §8.1's falsified "CSS unchanged since
  session 36" clause → the measured F-18 growth statement); L-2 the F-18i
  render-reach comments reworded (the rails/footnotes render on the store
  index + the seven per-category accessories views ONLY — the plain
  airpods/accessories routes take the if branch, no rails); L-3 the F-11-era
  colour-suffix comment no longer contradicts the F-18d landing five lines
  below it; I-1 README's Holiday-picks NBSP count five→six.
- `[FEAT]` **The F-19 per-product name-form re-model (live census,
  2026-12-01):** the D43 candidate's per-product corpus landed on its two
  surfaces — the NEW seam `src/lib/product-display.ts`
  (`PRODUCT_BUY_NAMES`: 20 measured/derived h1 name forms — the
  reference's own product-page h1s ship "Buy " + per-product NBSP joins
  while their TAB TITLES ship regular forms, the buy-watch title/h1 split
  extended to every product; `PRODUCT_SHELF_NAMES`: 10 shelf card label
  forms — a THIRD surface with its own bytes, incl. the shelf's no-"with"
  "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display" name form and the reference's own
  COMBINED "iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max" card; and
  `PRODUCT_TITLE_OVERRIDES`: 2 structural exceptions — the 18 Pro's combined
  two-model title with the SHOP prefix, the MacBook Pro M6's Liquid Retina
  XDR suffix). The ProductPage h1 renders "Buy {buyDisplayName}"; the tab
  titles derive from `productPageTitleBase`; the shelf cards' labels route
  through `PRODUCT_SHELF_NAMES ?? product.name` (display-only — the
  href/productId/buyHref/price derivations unchanged, D12, so no slug or
  sitemap moves, verified idempotent 590/517). PRODUCT_ALIASES grew 37→50
  raw-byte keys (the buy-h1 forms + the full "Apple\u00A0Watch Ultra\u00A04"/
  "HomePod\u00A0mini\u00A02" two-join forms); the tripwire walk joined the new
  seams (pool 3140→3170) + the F-19 alias self-check. The blanket
  alias-value pin caught a wrong WCC id mid-landing exactly as designed.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **23 files / 450 tests**
  (20 seam / 381 + 3 component / 64 — the new product-display spec's 12 +
  the tripwire's F-19 self-check) · build **790.79 kB / 198.76 kB gzip**
  (CSS 86,226 characters (86,230 UTF-8 bytes) / 1,196 rules — the F-20b growth over the s38 tree:
  F-19 content is JS strings, no CSS growth) · e2e **135/135** · smoke
  **185/185** (173 + the twelve F-19 probes: 6 h1/title + 6 shelf) ·
  sitemap **590 routes / 517 info** (idempotent, zero delta — the
  prediction held). 99 screenshots re-captured over the final tree.
- **Recorded next-cycle candidates (D44):** the marketing section-head
  corpus (the watch/vision NBSP h1s, mac's "Unlock the world of\u00A0Apple.",
  the iphone hero/line-up tile NBSP names, "Upgrade to\u00A0iPhone.", the
  feature-card labels, the watch/vision/home section heads — with the
  MARKETING_INFO_LABELS slug-stability cascade), the goto/entertainment
  corpora (the trade-in hero's inline Footnote◊ sup anatomy, the
  entertainment hero's 3 NBSPs + the section subhead NBSPs), and the
  content gaps (the marketing pages' "New (RED) collection." sections,
  the watch shelf's (RED) card, the iPhone 18 Pro Max catalog question).
  All measured data preserved in the reference-investigation D43 row.

#### Revision Block — v2.27 (the session-38 cycle — the store-rails NBSP + footnote-marker corpus cycle: the F-18 re-model + the s37-cycle audit findings paid)

- `[FIX]` **The s37-cycle audit findings paid (0C/0H/1M/2L/3I):** M1 the
  `STORE_CATEGORY_LABELS.watch` enumeration names its FIFTH consumer (the
  marketing watch page's closing superset band — "Shop Apple\u00A0Watch.")
  and the band carries its first BYTE-EXACT pin (`textContent()` + `toBe` —
  `hasText`/`getByRole` normalize NBSP→space on both sides, empirically
  verified, so byte parity cannot live in those matchers); L1 the
  route-title header comment states the deliberate title/h1 byte split
  (the reference's own /sg/shop/buy-watch ships a regular `<title>` + an
  NBSP h1 — both measured; the clone mirrors the split, so NO code change
  — the payment is the comment reword + the stale test comment quote fix);
  L2 the four e2e NBSP pin comments reworded to their actual contract
  (reachability pins over a whitespace-normalizing matcher; the byte
  guarantee lives in the unit `toEqual` pins + the byte-exact
  `allTextContents`/`JSON.stringify` probes); I1 `CATEGORIES` joins the
  tripwire's documented exclusions (its labels feed `NAV_LINKS`'
  explicit-href rows — transitively safe, undocumented until now); I2 the
  blanket alias-value pin (every `PRODUCT_ALIASES` VALUE resolves through
  `getProduct` — a typo'd VALUE on a regular-spaced key silently
  info-routes with no detector fire); I3 the pool-size comment re-measured
  (3140 on the final s38 tree — the two F-18d de-listed labels dropped it
  from the s37 tree's 3142).
- `[FEAT]` **The F-18 store-rails NBSP + footnote-marker re-model (live
  census, 2026-12-02):** the D41 candidate's store-rails surface landed —
  the reference's own NBSP product-name corpus on the rail labels
  (byte-measured per card: "The latest." seven NBSP titles + the NBSP
  eyebrow "NEW 14” WITH\u00A0M6" re-byted in BOTH the rail literal and
  `PRODUCT_ALIASES`-adjacent `PRODUCT_EYEBROWS["macbook-pro-m6"]`,
  Personalisation's "MacBook\u00A0Neo", Holiday picks' five NBSP-joined
  labels incl. the three-NBSP "Smart\u00A0Folio for iPad\u00A0mini
  (A20\u00A0Pro) - Taupe - New", Home essentials' Green/Orange cards),
  the footnote-marker system the rails carry (the trade-in card's ‡
  end-of-label sup, the trial-offer ± / § / † markers, the education
  card's mid-text ※ + end-of-label # — modeled as `labelParts`, the
  service-pages ServiceTextPart pattern; `label` stays the routing/plain
  key so every slug and the sitemap derivation stay untouched), the
  GST-approximation lines (∆, exactly FOUR cards, the amounts derive from
  THIS clone's catalog via `gstIncluded` — D10: 899→S$74.23,
  1799→S$148.54, 1349→S$111.39, 449→S$37.07), the refurb card's measured
  U+00AD soft hyphens ("one\u00AD-\u00ADyear" — slug-stable), and the
  STORE FOOTNOTES SECTION (a NEW surface: eight marker+text pairs — ◊ ∆ §
  ± † ‡ ※ # — rendered after the bottom Quick Links on every route that
  renders the rails, the ServiceFootnotes anatomy; the ◊ text carries the
  reference's NBSP joins, the ‡ text carries 9 U+2011s). Eleven raw-byte
  alias keys joined `PRODUCT_ALIASES`, and the Green/Orange cards RE-ROUTE
  to the product pages (the reference's own measured hrefs — the (RED)
  card 1/3 precedent), de-listing their two info slugs: sitemap 592→590
  routes / 519→517 info (MEASURED, the prediction held).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 432
  tests** (19 seam / 368 + 3 component / 64) · build **788.35 kB / 198.03
  kB gzip** (CSS 86,226 characters (86,230 UTF-8 bytes) / 1,196 rules, measured as the inlined
  `<style>` block — the F-18 growth: the store footnotes + the sup marker
  CSS) · e2e **135/135** (97 pins + 38 axe) · smoke **173/173** (163 + the
  ten new F-18 probes, byte-exact `textContent`/`JSON.stringify` pins)
  · sitemap **590 routes / 517 info** (idempotent, MEASURED). 99
  screenshots re-captured over the final tree.
- **Recorded next-cycle candidates (D42):** the buy-shelf product-name
  corpus (buy-mac measured today: "MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display",
  "Studio\u00A0Display XDR", the eyebrow "WITH\u00A0M6" — the five other buy
  pages unmeasured), the marketing pages' section heads ("Why Apple is the
  best place to buy Apple\u00A0Watch.", "Apple\u00A0Watch essentials.", "All
  Apple\u00A0Watch accessories"), the product-page h1 forms (the reference's
  per-product buy h1s: "Buy iPhone\u00A018\u00A0Pro" NBSP vs "Buy MacBook Neo"
  regular vs "Buy MacBook Pro with PROLED XDR Display" a different NAME
  form), and the goto/entertainment page corpora. The reference's
  per-surface inconsistency is TOTAL — the same product NBSP-joined on one
  surface, regular on the next — so every surface keeps its own measured
  bytes, never a canonical form (the s37 lesson, re-confirmed at every
  measurement this cycle).

#### Revision Block — v2.26 (the session-37 cycle — the NBSP typography cycle: the F-17 nav-family label corpus re-model + the s36 audit findings paid)

- `[FIX]` **The s36 audit findings paid (0C/0H/0M/3L/2I):** L-1 the ART_IDS
  coverage pin's comment now states its actual contract (the derivation IS
  the coverage — a tile art joins the bounds loop by construction; the pin
  fails only if ART_IDS ever reverts to a literal list, mutation-verified;
  a new seam naming an ArtId escapes both, noted for the next guard
  extension); L-2 the NBSP/WJ tripwire walk grows SEARCH_QUICK_LINKS (its
  labels all reach the pool via other seams, so the payment is the walk
  call + a seam-SHAPE pin, the s35 M-1 precedent; the RIBBON seam joins
  HOME_FOOTNOTES in the documented exclusions — its
  sentence/shopLabel/footnoteMarker fields are prose the collector never
  reads); L-3 the dead `ribbon-chevron` class dropped (no such rule ever
  shipped; the bare span stays as the .ribbon-link gap's flex item); I-1
  the `#home-footnotes` e2e pin upgraded toBeAttached → toBeVisible.
- `[FEAT]` **The F-17 NBSP typography re-model (live census, 2026-12-01):**
  the reference's own NBSP no-wrap joins — invisible to every standing
  harness (the flyout diff's `norm` collapses NBSP→space) — byte-measured
  on every nav-family surface and re-modeled per surface: F-17a the flyout
  label corpus (28 labels + the iphone Explore heading —
  `STORE_CATEGORY_LABELS.watch` = "Apple\u00A0Watch" feeding the store
  flyout's category row, the watch flyout's Explore-All/Shop template
  links, the accessories flyout's row and the buy-watch h1; the mac/ipad
  family rows; the watch Nike/Hermès family rows; the vision Explore row;
  the home flyout's Apple TV 4K + Apple TV app; the entertainment flyout's
  five service labels + its two support rows — its own "Apple TV" and
  "Apple Fitness+" stay regular, measured; the support flyout's Apple
  Account and Password; the watch shop branch's accessories row ships as
  an explicit regular-space literal — the template would render the NBSP
  form the reference does not ship there); F-17b the footer's nine labels
  (Apple Pay, Manage Your Apple Account, the Entertainment column's six
  — "Apple Podcasts" stays regular, measured — and Apple Trade In with
  both NBSPs); F-17c the search overlay's "Apple Trade\u00A0In" (one NBSP —
  a different form than the footer's); F-17d the chip row's "Apple
  Vision\u00A0Pro"; F-17e the home footnotes' sentence joins; F-17f the
  (RED) rail's fifth card title. `familyLink` delegates to the alias-aware
  `railCardHref` (the s13-4 one-routing-rule) and `PRODUCT_ALIASES` gains
  the ten raw-byte keys (the nine product-naming NBSP spellings + the
  chip's — the tripwire detector itself fired on the chip label and
  caught the missing alias, exactly as designed).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 428
  tests** (19 seam / 364 + 3 component / 64) · build **782.60 kB / 196.66
  kB gzip** (CSS 85,943 bytes / 1,190 rules, measured as the inlined
  <style> block — byte-identical to the session-36 build, hash-verified
  across the S37 trees) · e2e **135/135** (97 pins + 38 axe) · smoke
  **163/163** zero FAIL lines, zero console errors · sitemap **592 routes /
  519 info** (the ZERO-delta prediction held — slugify maps \u00A0 to
  "-", so every info slug is byte-stable; MEASURED idempotent). 99
  screenshots re-captured over the final tree.
- **Recorded next-cycle candidate (D41):** the store/marketing-family
  product-name NBSP corpus (the reference NBSP-joins catalog names on the
  store rails and buy shelves — "iPhone 18 Pro", "Apple Watch Series
  12", "MacBook Neo", incl. a measured U+2011 in an accessory card name)
  moves catalog.ts product names and every surface rendering them; the
  reference's /sg/store stale-cached footer variant documented (older
  labels, no NBSPs — the clone models the current build's footer).

#### Revision Block — v2.25 (the session-36 cycle — the (RED) ribbon cycle: the F-16 NBSP/ribbon/search re-model + the s35 audit findings paid)

- `[FIX]` **The s35 audit findings paid (0C/0H/2M/2L/3I):** M-1 the
  ProductArt exhaustive bounds guard now derives `ART_IDS` from every seam
  that names an ArtId (the catalog + the home-content hero/promo tile arts —
  the literal list had shipped the two F-15 hero arts outside the guard with
  a now-false "the only ArtId used outside the catalog" comment) and the
  guard's coverage is now a pin, not a comment (every home-content tile art
  must appear in the set — RED-confirmed on the pre-change tree); M-2 the
  (RED) Collection art draws the artLabel's fifth object (the
  earbuds-on-a-strap — the (RED) AirPods Pro 3 with Wrist Strap; the label
  is the sole accessible description of the role=img SVG and named five
  objects while the art drew four); L-1 the home e2e spec's header comment
  names the (RED)/merged-tile pins. L-2 (the "*" footnote anchor) is paid by
  F-16c below — the anchor lives on the ribbon.
- `[FEAT]` **The F-16 re-model (TDD, RED-first — 7 pins failed on the
  pre-change tree):** all three hero subheads carry the reference's own NBSP
  typography (F-16a "holiday\u00A0season" + F-16b "up\u00A0ever" — the
  clone had shipped regular spaces); the home ribbon is the (RED) Apple Pay
  donation ribbon (F-16c — the measured sentence with the reference's own
  NBSPs/U+2019s, the "*" footnote marker as an in-page scroll control to
  `id="home-footnotes"` on the footer's legal-notes block (mirroring the
  reference's `#footnote-asterisk-1` anchor without a hash-href that would
  404 the route), and the Shop link with the inline-SVG chevron (the SF Pro
  Icons glyph is proprietary, D1); the settled reference measures the same
  dark canvas/#f5f5f7/14px the clone's ribbon CSS already ships); the search
  overlay's Quick Links carry the measured five-label set (F-16d — Shop
  Gifts / Find a Store / AirPods / Apple Intelligence / Apple Trade In; the
  initial build's set was never measured; modeled as `SEARCH_QUICK_LINKS`
  in the site-content seam so the labels join the `INFO_TITLES` derivation —
  "Apple Intelligence" is the one new seed).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 425
  tests** (19 seam / 361 + 3 component / 64 — the ProductArt bounds spec 45
  incl. the new coverage pin) · build **782.26 kB / 196.51 kB gzip** (CSS
  85,987 bytes / 1,190 rules) · e2e **135/135** (97 pins + 38 axe) · smoke
  **163/163** zero FAIL lines, zero console errors · sitemap **592 routes /
  519 info** (the +1 "Apple Intelligence" prediction held; MEASURED
  idempotent). 99 screenshots re-captured over the final tree.

#### Revision Block — v2.24 (the session-35 cycle — the (RED) seasonal drift cycle: the F-15 home-hero + store-rail re-model + the s34 audit findings paid)

- `[MEASURE]` **The F-15 live drift re-measurement — the (RED) seasonal
  cycle (World AIDS Day, 1 December).** Zero drift re-verified on the five
  buy shelves (card orders + every From price), the airpods family
  (S$199/S$219/S$349/S$749), the store top band (the F-14 landed state),
  the store chip row, the 6-promo grid, the six unchanged rails' text, the
  bottom Quick Links and ALL ELEVEN flyouts (re-diffed programmatically via
  `scripts/flyout-diff.mjs` — MATCH). Two real drifts: (1) the home hero row
  — a NEW (RED) Collection tile (light #f5f5f7, h2 "(RED) Collection",
  subhead "Join us in the fight to end\u00A0AIDS." with the reference's own
  NBSP + the footnote marker 1, Learn more → /sg/red/, Shop →
  /sg/shop/goto/store) and the two iPhone tiles MERGED into one "iPhone"
  tile (light #f5f5f7, subhead "Meet the most powerful iPhone
  line\u2060-\u2060up ever." with 2x U+2060, Learn more → /sg/iphone/,
  Shop iPhone → /sg/shop/goto/buy_iphone); (2) the store rails — a NEW
  "(RED)." rail in slot 2 (subhead "Make a purchase with purpose.", five
  "New"-badged rf-recommcard product cards + the editorial promo → /sg/red)
  and "Colourful finds." gone. The home footnote set moved to the measured
  (RED) seasonal five-entry state (the Apple Pay donation footnote *, the
  (RED) proceeds footnote 1, the heart-rate study footnote 2 with its
  apple.com/HRAccuracy tail) and the Watch tile's subhead marker follows
  ("wearable.2").
- `[FIX]` **The s34 audit findings paid (0C/0H/1M/3L/6I) — the sentinel
  honesty tree:** M-1 the two vacuous tripwire sentinels replaced with
  direct seam-shape pins (both labels also reach the pool via the
  INFO_TITLES derivation — no full-power label sentinel exists for either
  seam, stated in the comment); L-1 the dead `align-items: flex-end` vs
  `items-start` cascade contradiction resolved (the utility dropped; the
  reference's measured right-aligned CTAs restored — paid with a
  bounding-box geometry pin that closes the audit's I-4 gap); L-2 the
  walk-count comment corrected on the measured 3136 (the s34 "3139" never
  reproduced); L-3 the stale STORE_QUICK_LINKS exclusion rationale now
  names STORE_TOP_BAND.ctas + STORE_PAGE_QUICK_LINKS; I-1 the redundant
  `.rail-card-two-link` position rule dropped; I-4 the exactly-two-sublink
  count pin + the returns card's main href pin added; I-5 the bottom Quick
  Links' render reach documented against the live reference (its
  per-category accessories pages carry neither the rails nor the section —
  the clone's full store layer there is the documented superset play).
- `[FEAT]` **The F-15 re-model (TDD, RED-first):** HERO_TILES →
  ["holiday-2026", "red-collection", "iphone"] (the (RED) tile's Learn more
  and the (RED). rail's editorial promo route to ONE info page — the
  reference's single /sg/red/ destination mirrored; the merged iPhone
  tile's Learn more routes to the clone's #/iphone marketing page, Shop
  iPhone to #/store/iphone); the duo-subhead reveal + its CSS go with the
  removed tile; the "(RED)." rail (a `redCard` helper: badge "New", the
  accessory recomm anatomy, alias-routed, catalog-priced per D10) with four
  new (RED) alias spellings; two new original SVG arts (iphone-lineup +
  red-collection); HOME_FOOTNOTES → the measured five-entry set. The
  sitemap delta MEASURED 597 → 591 routes / 524 → 518 info (the
  count-lockstep sentinel fired on the predicted 589 — only 8 of the old
  rail's 10 info labels de-list: "Lots of bright ideas." stays seeded via
  the Accessories page promo, the Beats 360 Pink-with-Pink card via the
  per-category accessories grids; the s34 measure-don't-predict lesson
  again).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 417
  tests** (19 seam / 356 + 3 component / 61) · build **780.60 kB / 196.12 kB
  gzip** (CSS 85,675 bytes / 1,186 rules) · e2e **134/134** (96 pins + 38
  axe) · smoke **161/161** zero FAIL lines, zero console errors · sitemap
  **591 routes / 518 info** (−8 de-list +2 seeded, idempotent). 99
  screenshots re-captured over the final tree, all valid PNGs.

#### Revision Block — v2.23 (the session-34 cycle — the store-top drift cycle: the F-14 seasonal top-band re-model + the s33 audit findings paid)

- `[MEASURE]` **The F-14 live drift re-measurement: the FIRST real reference
  drift since F-2..F-11, on one surface.** Zero drift re-verified on the five
  buy shelves (card orders + every From price), the airpods family
  (S$199/S$219/S$349/S$749), the seasonal home page (hero + 6-promo sequence),
  the store chip row (9 chips at 136px), all seven editorial rails
  (headers/subheads/card orders/eyebrows/prices — the two-link additions
  excepted below) and ALL ELEVEN flyouts (re-diffed programmatically against
  `flyoutSections()` — section counts + label sets + order, MATCH). The store
  index's top band drifted: the reference replaced the s9-measured five-label
  quick-links strip with a right-aligned seasonal band (subhead "Find gifts
  they\u2019ll love this\u00A0holiday." 28px/600 rgb(129,8,49) with the
  reference's own NBSP + two 14px CTAs), added second 24px/600 headline links
  to the "Only at Apple." trade-in/returns cards (both previously
  absence-pinned), and renders a bottom "Quick Links" section (head + five
  secondary buttons) the clone did not model.
- `[FIX]` **The s33 audit findings paid (0C/0H/1M/2L/4I) — the guard's home
  seam walked:** M-1 the tripwire walk now collects STORE_RAILS +
  STORE_TOP_BAND + STORE_PAGE_QUICK_LINKS (the alias map's home seam —
  "AirPods 5 - New", "Connect with a Specialist" and "Your Saves" pin its
  reach; 3139 labels, the threshold comment re-measured); L-1 the vacuous
  "ALIASED U+2011" self-check renamed to what it pins (a raw ASCII alias key
  — no U+2011 alias key exists to write the full-power pin); I-2 the
  ProductArt ledger gains the parseFloat unit/percentage approximation line;
  I-4 the walk's deliberate exclusions documented (NAV_LINKS' own labels,
  PRODUCT_EYEBROWS, HOME_FOOTNOTES). The sentinel mechanism stated honestly
  (L-2): the sentinels pin the seam-contributing walk calls; the >3000 floor
  is the blunt regression net — NOT "deleting any walk call fails a test by
  name" (22 of 34 deletions fail nothing).
- `[FEAT]` **The F-14 store-index re-model (TDD, RED-first):** `STORE_TOP_BAND`
  (the seasonal subhead with the measured NBSP + the two info-routed CTAs —
  the reference's chat-widget/retail destinations have no clone equivalents)
  replaces `STORE_QUICK_LINKS`; `STORE_PAGE_QUICK_LINKS` (the bottom section —
  Order Status routes to the working Support lookup, Shopping Help to the goto
  page) renders after the rails, before the superset grid; the
  `editorialCard` gains the two-link `sublink` anatomy (sibling links, never
  nested — a nested `<a>` is invalid HTML and a WCAG nested-interactive
  violation) routing to the clone's working #/trade-in, #/financing and
  #/personal-setup pages. The reference's own mobile top band overflows
  horizontally (scrollWidth 1024 on a 390 viewport) — the clone stacks the
  band under the h1 and keeps the no-overflow contract (a documented
  improvement, not a deviation).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 414
  tests** (19 seam / 353 + 3 component / 61) · build **777.63 kB / 195.42 kB
  gzip** (CSS 86,559 bytes / 1,202 rules) · e2e **134/134** (96 pins + 38
  axe) · smoke **160/160** zero FAIL lines, zero console errors · sitemap
  **597 routes / 524 info** (−1 de-list +4 seeded, idempotent). 99
  screenshots re-captured over the final tree, all valid PNGs.

#### Revision Block — v2.22 (the session-33 cycle — the guard-hardening cycle: the tripwire's own blind spots closed + the F-13 zero-drift re-measurement)

- `[MEASURE]` **The F-13 live drift re-measurement: ZERO reference drift,
  the second consecutive zero-drift cycle.** The live reference re-verified
  against every recorded baseline: the five buy shelves byte-stable (mac
  9-card with all From prices S$999/S$1,899/S$2,699/S$3,999/S$2,099/
  S$1,299/S$3,499/S$2,199/S$4,499; ipad Pro S$1,799/Air S$1,149/iPad
  S$649/mini S$999; iphone 3,099/1,899/1,749/1,449/1,099/1,249; watch
  Series 12→Ultra 4→SE 3→Hermès ×2; home S$399/S$399/S$199/S$499), the
  airpods family byte-stable (S$199/S$219/S$349/S$749 — the indexOf
  misses that re-confirmed the s31 lesson: the reference hides NBSP in
  the very hero strings), the seasonal home page matches the clone's
  landed state, and ALL ELEVEN flyouts re-verified DOM-side against the
  live reference — every section byte-identical.
- `[FIX]` **The session-32 audit findings paid (0C/0H/0M/2L/4I) — the guard
  itself audited and hardened (the "audit the auditor" discipline applied to
  the s32 tripwire):** L-2 the detector's variant-byte net extended to U+2011
  (the non-breaking hyphen the reference's own typography uses in "USB‑C"/
  "11‑inch" — one codepoint family over the s31 lesson it was built from),
  normalized to "-" not " " and pinned by direction; L-1 the walk's coverage
  gaps closed — ENTERTAINMENT_PAGE, GOTO_PAGES, the footer/store-category/
  info-title groups, the accessories value-props/index-nav, the airpods
  consider block and the TV gallery joined the net (string[]/Record/Map
  exports pushed explicitly), the collector extended from `label`-only to
  label/name/title/headline (the marketing line-up's WJ `name:` spellings
  were invisible to the s32 guard), the 3068-label walk pinned by sentinels
  (the marketing WJ name, the TV gallery title, the goto cta — deleting any
  walk call fails a test by name) and the overclaiming header comment
  rewritten to the tested reality; INFO-1 the stroke-extent spec's parse
  fallback made SVG-faithful (an unparseable stroke-width counts as unset —
  the ancestor walk continues — and a painted stroke with no declared width
  falls back to the default 1, pinned by a 699.75+0.5 floor-crosser the
  pre-s33 spec false-passed).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 412
  tests** (407 + the 3 tripwire hardening pins + the 2 SVG-faithful
  stroke-extent pins) · build **775.20 kB / 195.00 kB gzip** — byte-identical
  to v2.21 (a test-only cycle: zero shipped-code change, CSS unchanged
  85,796 bytes / 1,194 rules) · e2e **133/133** · smoke **157/157** ·
  sitemap **594 routes / 521 info** idempotent (no routes added, as
  predicted). 99 screenshots re-captured over the final tree, all valid.

#### Revision Block — v2.21 (the session-32 cycle — the drift-sweep cycle: zero reference drift + the s31 audit findings paid)

- `[MEASURE]` **The F-12 live drift re-measurement: ZERO reference drift on
  every standing surface.** D35 records "No recorded next-cycle candidate
  remains" — the cycle re-measured the live reference against every
  recorded baseline: the five buy shelves byte-match D30-D34's recorded
  line-ups (mac 9-card Neo → Air → Pro M6 → Pro PROLED → iMac → mini →
  Studio → SD → SD XDR; ipad Pro → Air → iPad → mini NEW; iphone Duo NEW →
  18 Pro NEW → Air → 17 → 17e → 16; watch Series 12 NEW → Ultra 4 NEW →
  SE 3 → Hermès Series 12 NEW → Hermès Ultra 4 NEW; home HomeView NEW →
  TV 4K NEW → mini 2 NEW → HomePod — identical From prices throughout),
  the airpods family (heroes/taglines/compare/buy pages) byte-stable vs
  the s31 capture, the seasonal home page matches the clone's landed
  state ("Gifts they'll love."), the store index chip row matches 11/11,
  and ALL ELEVEN flyouts re-extracted from the live DOM and diffed
  programmatically against `flyoutSections()` — MATCH (10/10 categories +
  the store mega-menu 17 = 17). No feature tree this cycle.
- `[FIX]` **The session-31 audit findings paid (0C/0H/0M/1L/4I):** the L-1
  stroke-extent blind spot closed in the bounds spec — every sampled point
  is padded by half the element's EFFECTIVE stroke-width (the nearest
  ancestor that sets one, per SVG inheritance — jsdom does not inherit SVG
  presentation attributes, so the walk is explicit); the header's
  approximation ledger updated honestly (strokes modeled). The
  strengthened spec immediately caught FOUR real sub-unit stroke-extent
  overshoots the anchor-sampling could never see (iphone-18-pro's rotated
  body corner 699.1 + sw/2 = 700.6; the ipad-pro/air bodies and the
  ipad-mini body sitting exactly at y=700 with sw 2-3) — the four bodies
  trimmed 2-3 units (470→468, 390→387, 390→388, 420→418), visually
  imperceptible (<0.8%), pinned by the spec's new stroke-extent describe
  block (a synthetic anchor-in-bounds-but-stroke-out floor-crosser must
  FAIL; an inherited-stroke ceiling crosser must FAIL; a legal extent
  stays green). The I-2 category-rails `accessoryCard` productId branch
  mirrored from store-rails and exported as `categoryAccessoryCard` (the
  s13-4 shared-seam precedent) with pins; the I-4 NBSP/WJ cross-seam
  tripwire guard landed (`nbsp-tripwire.test.ts`) — every label-bearing
  seam (19 exports walked) is guarded against un-aliased NBSP/U+2060
  product spellings, the s31 "reference typography hides in the bytes"
  lesson now enforced at every seam, fixture-proven.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **22 files / 407
  tests** (21/398 + the 4 stroke-extent pins + the 2 helper pins + the 3
  tripwire tests) · build **775.20 kB / 195.00 kB gzip** (CSS unchanged
  85,796 bytes / 1,194 rules) · e2e **133/133** · smoke **157/157** ·
  sitemap **594 routes / 521 info** idempotent. 99 screenshots re-captured
  over the final tree, all valid.
#### Revision Block — v2.20 (the session-31 cycle — the s30 audit findings + the F-11 airpods catalog line-up expansion)

- `[FIX]` **The session-31 audit: 0C/0H/1M/1L/4I** — the increment shipped
  clean; the findings live in the NEW bounds spec's own machinery: the M-1
  own-transform gap (`applyAncestorTransforms` walked from
  `el.parentElement`, so an element carrying its own `rotate()` was
  bounds-checked unrotated — no current false pass, the 10 own-rotate
  elements hand-verified in-bounds, but a future edit moving such an
  element out of bounds would stay green) and the L-1 reversed
  nested-rotate application order (`.reverse()` applied the outermost
  rotate first; latent only — no art nests two rotates). Both fixed in
  `ProductArt.test.tsx`: the walk starts at the element itself, the chain
  applies innermost-first (the correct SVG composition order), and a
  grammar guard FAILS any transform string outside the modeled
  `rotate(a px py)` grammar instead of silently skipping it; the spec's
  sampling approximations (arc endpoints, text anchors, circle cardinal
  points) documented in the header (the I-1). The s30 L-1 dead-arg class
  swept to completion: the three aliased accessoryCard call sites' dead
  measured-price args dropped (AirPods Pro 3 - Free engraving / Apple TV
  4K - New / Apple HomeView - New), pinned by the tightened
  store-rails spec. The strengthened spec re-ran GREEN over the whole
  tree (33/33 — the audit's hand-math held).
- `[FEAT]` **F-11 landed: the airpods catalog line-up expansion — the
  D34 ledger's named candidate, the LAST remaining category gap closed**
  (fresh captures under `.scratch/s31/`; the reference's `/sg/airpods/`
  family sells 4 models — AirPods 5 S$199, AirPods 5 with Wireless
  Charging Case S$219, AirPods Pro 3 S$349, AirPods Max 2 S$749 — the
  compare module's measured columns; the clone's airpods catalog carried
  only the Pro 3). The clone's airpods catalog grows 1 → 4 products in
  the measured compare order; every new model carries a working
  configurator (the reference's measured option shapes: the Max 2's
  Colour group — Purple/Blue/Midnight/Starlight/Orange, five flat-priced
  finishes; the two AirPods 5 models ship no option group, the Pro 3's own
  convention — the reference's buy pages carry no colour choice for
  them), clone-own illustrative pricing (D6: exactly S$100 below the
  reference's measured prices — S$99 / S$119 / S$649) and its own
  hand-drawn SVG art (3 new ArtIds — the earbud pair with its wide flat
  case, the WCC variant with its Qi arcs, the over-ear Max 2 with its
  canopy band and digital crown; all geometry in-bounds — pinned by the
  strengthened bounds spec). TEN derived surfaces upgraded in the one
  change: the marketing page's three heroes + four compare columns +
  two chapternav chips (all product/productBuy routed, the measured price
  strings dropped for the catalog-derived render prices), the flyout's
  family links + two shop rows (the exact-name rule + the manual
  conversion), the store-rail "The latest." card + the accessories-rail
  "- New" alias card (with its NBSP-spelled sibling — the reference's
  no-wrap typography, the word-joiner alias precedent), the accessories
  landing's gallery promo CTA + curated grid card, the four accessories
  grids' gallery cards + the six exact-name curated cards + the two WCC
  cards, and the ipad accessories shelf's card (the S11-2 D10 guard
  class).
- `[SEO]` Sitemap **598 → 594 routes / 528 → 521 info pages** (+3
  product: airpods-5, airpods-5-with-wireless-charging-case,
  airpods-max-2; −7 info: airpods-5, airpods-5-new,
  airpods-5-wireless-charging-case, airpods-5-with-wireless-charging-case,
  airpods-max-2, shop-airpods-5, shop-airpods-max-2 — every seeding
  surface enumerated in `.scratch/s31/f-11-measurement.md`, all converting
  in the same change; the colour-suffixed Max 2 variant slugs and the
  /info/airpods-pro-3 index-nav route stay seeded — the colour-suffix
  convention). The delta was measured after the change (594/521/35) and
  matched the plan's prediction exactly (the s30 mis-summed-prediction
  lesson applied).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **21 files / 398**
  (18 seam / 343 + 3 component / 55 — the F-11 RED blocks + the tightened
  store-rails pins) · build **775.07 kB / 194.94 kB gzip** (CSS 85,796
  bytes / 1,194 rules) · e2e **133/133** (95 pins + 38 axe scans — the
  F-11 marketing-page line-up/bag-walk pin + the three new-model a11y
  routes) · smoke **157/157** zero FAIL lines, zero console errors (the
  five F-11 probes) · sitemap **594 routes / 521 info** idempotent. 99
  screenshots (shots 97-99: the converted airpods heroes, the Max 2
  configurator, the four-model superset grid). Live verification at
  1440×900 and 390×844: the marketing page renders the converted
  heroes/compare/chapternav (S$99 / S$349 / From S$649), the Max 2
  configurator → Purple → Add to Bag → "AirPods Max 2 Purple · Qty 1
  S$649" bag popover walk, the flyout re-routes, the search finds the new
  models, zero horizontal overflow on 24 routes, zero console errors; the
  mobile navigation standing focus ALL PASS (bar geometry byte-equal,
  11 rows + expanders, the re-open check clean — the React-state mounting
  contract holds).

#### Revision Block — v2.19 (the session-30 cycle — the s29 audit findings + the F-10 home catalog line-up expansion)

- `[FIX]` **The session-30 audit: 0C/0H/1M/2L/2I** — the first M-class
  finding in three cycles: the two new watch art components' bottom straps
  terminated at on-curve anchors y=716 — 16 SVG units past the Frame's 0-700
  viewBox floor (path-trace arithmetic, Verified) while the code comment, the
  worklog and the D33 ledger row all claimed in-bounds geometry. Fixed by
  shortening the three violating straps (the pre-existing Series-12 strap at
  y=708 fixed alongside — the L-2). The audit's I-1 landed as the new
  `ProductArt.test.tsx` geometry-bounds spec (33 cases — one per ArtId):
  renders every art, parses every path anchor/control point, rect/circle
  corner and text anchor, applies every ancestor `rotate()` transform, and
  asserts **0 ≤ x ≤ 1000 and 0 ≤ y ≤ 700** — the bounds test immediately
  caught a FOURTH violation the manual audit missed (the rotated
  Iphone18ProArt body rect's bottom-left corner reached y=746 — clipped
  flat since the art shipped; the whole rotated group shifted 47 units up,
  pivot with it). The L-1 dead measured-price arg on the PROLED rail card
  dropped (the s29/s30 landing-arg lesson).
- `[FEAT]` **F-10 landed: the home catalog line-up expansion — the D33
  ledger's named candidate** (fresh as_loc=SG captures under
  `.scratch/s30/`; the reference's buy-home "Apple Home." shelf carries 4
  product cards — Apple HomeView NEW S$399 → Apple TV 4K NEW S$399 →
  HomePod mini 2 NEW S$199 → HomePod S$499 — + the accessories card, NO
  compare card; the clone's home catalog carried 2). The clone's home
  catalog grows 2 → 4 products in the reference's measured card order;
  every new model carries a working configurator (measured option shapes:
  mini 2 White/Pink/Blue/Green/Midnight — the reference's five colour
  finishes; HomePod White/Midnight — all delta 0), clone-own illustrative
  pricing (D6: exactly S$100 below the reference's measured From prices —
  mini 2 S$99, HomePod S$399) and its own hand-drawn SVG art (the D1
  convention; all geometry inside the 0-700 viewBox — now PINNED by the
  bounds test). Nine derived surfaces upgraded: the buy-home first shelf
  (full five-card line-up), the flyout family links (HomePod + mini 2
  re-route via the exact-name rule), the store-rail card (dead desc
  dropped), the accessories landing gallery promo CTA + rail card, the home
  accessories grid gallery card (the sibling Apple TV 4K productId
  pattern), the marketing home page's two tiles + two directory rows +
  the 2-label MARKETING_INFO_LABELS sweep.
- `[SEO]` Sitemap **597 → 598 routes / 529 → 528 info pages — NOT
  net-zero on the info split** (+2 product: homepod-mini-2, homepod; −1
  info: the homepod-mini-2 slug — all NINE of its seeding surfaces convert
  in the same change; `/info/homepod` stays seeded by the two goto surfaces
  — the refurbished shop chip + the GOTO_INFO_LABELS static entry — the
  F-9 "family label stays seeded" pattern repeating). The delta was
  measured after the change (598/528/32) and matched the derivation's
  corrected prediction exactly (the plan's first draft mis-summed 599 —
  the sentinel's measured truth governs).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **21 files / 390**
  (18 seam / 338 + 3 component / 52 — the new bounds spec 33 + the F-10
  RED blocks) · build **768.77 kB / 194.02 kB gzip** (CSS 85,796 bytes /
  1,194 rules) · e2e **129/129** (94 pins + 35 axe scans — the F-10
  line-up render-path pin + the homepod-mini-2 a11y route) · smoke
  **152/152** zero FAIL lines, zero console errors (the two F-10 probes) ·
  sitemap **598 routes / 528 info** idempotent. 96 screenshots (shots
  94-96: the five-card buy-home line-up, the HomePod mini 2 configurator,
  the converted marketing home line-up). Live verification at 1440×900
  and 390×844: the first shelf renders the full line-up (HomeView S$449 /
  TV 4K S$229 / mini 2 S$99 / HomePod S$399), the HomePod mini 2
  configurator → bag walk completes (Pink S$99), the flyout/marketing/
  store-rail/accessories links navigate to the new product pages, zero
  horizontal overflow, zero console errors; the mobile navigation standing
  focus ALL PASS (no Tailwind v4 display-toggling defect — the React-state
  mounting contract holds; menu re-open verified).

#### Revision Block — v2.18 (the session-29 cycle — the s28 audit Infos + the F-9 watch catalog line-up expansion)

- `[FIX]` **The session-29 audit: 0C/0H/0M/0L/3I** — the seventh clean
  increment in a row; zero logic findings, all machine-claims Verified. The
  three Informationals landed as the S29-1 polish: the iphone-air 1TB delta
  divergence recorded at the catalog entry (the +900 ladder mirrors the
  reference's own measured Air deltas while duo/18-pro ship +600 — each
  model keeps its measured ladder; a comment, not a data change), the F-8
  flyout locator `iPhone Air` gains `exact: true` for family uniformity with
  the 17/17e/16 locators (the s28 SKILL lesson applied evenly — no collision
  today, Playwright strict mode would fail loudly), and the capture-script
  eval redirects stay the house convention (recorded-only; the battery is
  non-gating tooling).
- `[FEAT]` **F-9 landed: the watch catalog line-up expansion — the D32
  ledger's named candidate** (fresh as_loc=SG captures; the reference's
  buy-watch "All models." shelf re-measured — the five product cards
  byte-stable vs the s28 captures — the named gap stood alone). The clone's
  watch catalog grows 1 → 5 products in the reference's measured card order
  (Apple Watch Series 12 → Apple Watch Ultra 4 → Apple Watch SE 3 → Apple
  Watch Hermès Series 12 → Apple Watch Hermès Ultra 4 — the existing Series
  12 keeps its first position); every new model carries a working
  configurator (measured option shapes: Ultra 4 Black/Natural Titanium +
  49mm fixed + four band styles, SE 3 Midnight/Starlight + 40mm/44mm + the
  three strap materials, Hermès Series 12 Silver/Radiant Gold + 42/46mm +
  six Hermès band styles, Hermès Ultra 4 Gris Titane fixed + three band
  styles), clone-own illustrative pricing (D6: one step below the
  reference's measured From prices — Ultra 4 1,099 / SE 3 249 / Hermès
  Series 12 1,899 / Hermès Ultra 4 2,049) and its own hand-drawn SVG art
  (the D1 convention; all geometry inside the 0-700 viewBox — the s28 L-1
  lesson). The derived surfaces upgrade through the established seams: the
  buy-watch first shelf reaches the full seven-card measured line-up, the
  flyout family links (Ultra 4 + SE 3 re-route; the Nike/Hermès family
  labels stay info — the reference's own family rows) / the store-rail
  "Apple Watch Ultra 4" card (its dead measured-price desc dropped on
  landing) / the marketing page's chapternav, two line-up tiles and
  closing directory all re-route from generated info pages to the new
  product pages.
- `[SEO]` Sitemap **595 → 597 routes / 531 → 529 info pages — NOT
  net-zero this time** (+4 product: apple-watch-ultra-4, apple-watch-se-3,
  apple-watch-hermes-series-12, apple-watch-hermes-ultra-4; −2 info: the
  two abandoned watch slugs — all five seeding surfaces convert in the same
  change; the two Hermès models carry no dedicated info slugs to abandon —
  their family label "Apple Watch Hermès" stays seeded by four
  non-converting surfaces). The delta was measured after the change and
  matched the derivation's prediction exactly.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **20 files / 352** ·
  build **765.02 kB / 193.26 kB gzip** (CSS 85,718 bytes / 1,192 rules —
  byte-identical CSS; the new content is data) · e2e **127/127** (93 pins
  + 34 axe scans — the F-9 line-up render-path pin + the apple-watch-se-3
  a11y route) · smoke **150/150** zero FAIL lines, zero console errors (the
  two F-9 probes) · sitemap **597 routes / 529 info** idempotent. 93
  screenshots (shots 91-93: the seven-card buy-watch line-up, the Apple
  Watch SE 3 configurator, the converted marketing watch line-up).
  Live verification at 1440×900 and 390×844: the first shelf renders the
  full line-up (Series 12 S$579 / Ultra 4 S$1,099 / SE 3 S$249 / Hermès
  Series 12 S$1,899 / Hermès Ultra 4 S$2,049), the flyout/marketing/store-rail
  links navigate to the new product pages, the Apple Watch SE 3 configurator →
  bag walk completes (Midnight · 40mm · Rubber S$249), zero horizontal
  overflow, zero console errors; the mobile navigation standing focus ALL
  PASS (no Tailwind v4 display-toggling defect — the React-state mounting
  contract holds).

#### Revision Block — v2.17 (the session-28 cycle — the s27 Lows + the F-8 iphone catalog line-up expansion)

- `[FIX]` **The session-28 audit: 0C/0H/0M/1L/3I** — the sixth clean
  increment in a row; no logic findings. The one Low was real geometry:
  `IpadMiniArt`'s body rect extended 20 SVG units past the Frame's
  0-700 viewBox floor (the shipped iPad mini art rendered a clipped flat
  bottom) — fixed to the family baseline (`y=280 h=420`, bottom = 700
  flush with Pro/Air; the inner rects shift with it). The three Infos:
  the ProductArt switch's exhaustiveness now type-enforced (`const
  _exhaustive: never = id` after the switch — a future ArtId without a
  case fails the build instead of silently rendering undefined), the
  pre-existing "iPad" catalog tagline divergence from its tile text
  (documented, left as-is — the measured tile copy differs), and the
  audit-range base-hash typo (process note). The a11y "29 routes" prose
  figure (an s26-era staleness the s27 sweep missed — 30 routes then)
  corrected to 31 in the same sweep.
- `[FEAT]` **F-8 landed: the iphone catalog line-up expansion — the D31
  ledger's named candidate** (fresh as_loc=SG captures; all six reference
  buy-pages re-measured byte-stable vs the s27 captures — the named gap
  stood alone). The clone's iphone catalog grows 2 → 6 products in the
  reference's measured "All models." card order (iPhone Duo → iPhone 18
  Pro → iPhone Air → iPhone 17 → iPhone 17e → iPhone 16 — the existing
  Duo/18 Pro keep their first two positions); every new model carries a
  working configurator (measured option shapes: Air four finishes +
  256GB/512GB/1TB, 17 five finishes + 256/512GB, 17e three finishes +
  256/512GB, 16 five finishes + 128GB only — "Storage comes with 128GB"),
  clone-own illustrative pricing (D6: one step below the reference's
  measured From prices — Air 1,649 / 17 1,349 / 17e 999 / 16 1,149) and
  its own hand-drawn SVG art (the D1 convention; all geometry inside the
  0-700 viewBox — the audit L-1 lesson). The derived surfaces upgrade
  through the established seams: the buy-iphone first shelf reaches the
  full eight-card measured line-up, the flyout family links / the
  store-rail "iPhone 17" card (its dead measured-price desc dropped on
  landing) / the marketing page's chapternav, four line-up tiles and
  closing directory all re-route from generated info pages to the new
  product pages.
- `[SEO]` Sitemap **595 → 595 routes / 535 → 531 info pages — a NET-ZERO
  total** — the four new product routes join (+4: iphone-air,
  iphone-17, iphone-17e, iphone-16) and the four abandoned iphone info
  routes de-list (−4: all five seeding surfaces — MARKETING_INFO_LABELS,
  the chapternav/tiles/directory, the flyout family row, the store-rail
  "iPhone 17" card — convert in the same change; collision-checked by
  natural-label grep: "iPhone Air MagSafe Battery" and the Tech21 case
  are longer different strings, stay seeded). The delta was measured
  after the change and matched the derivation's prediction exactly.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **20 files / 346** ·
  build **754.45 kB / 191.23 kB gzip** (CSS 85,718 bytes / 1,192 rules —
  byte-identical CSS; the new content is data) · e2e **125/125** (92 pins
  + 33 axe scans — the F-8 line-up render-path pin + the iphone-17e a11y
  route) · smoke **148/148** zero FAIL lines, zero console errors (the
  two F-8 probes) · sitemap **595 routes / 531 info** idempotent. 90
  screenshots (shots 88-90: the eight-card buy-iphone line-up, the
  iPhone 17e configurator, the converted marketing iphone line-up).
  Live verification at 1440×900 and 390×844: the first shelf renders the
  full line-up (Duo S$2,799 / 18 Pro S$1,799 / Air S$1,649 / 17
  S$1,349 / 17e S$999 / 16 S$1,149), the flyout/marketing/store-rail
  links navigate to the new product pages, the iPhone 17e configurator →
  bag walk completes (Soft Pink · 256GB S$999), zero horizontal overflow,
  zero console errors; the mobile navigation standing focus ALL PASS
  (no Tailwind v4 display-toggling defect — the React-state mounting
  contract holds).

#### Revision Block — v2.16 (the session-27 cycle — the s26 Lows + the F-7 ipad catalog line-up expansion)

- `[FIX]` **The session-27 audit: 0C/0H/0M/3L/3I** — the fifth clean
  increment in a row; no code findings. The three Lows were all
  documentation drift: PAD §8.1's inline build figures (swept to the
  measured 741.34 kB / CSS 85,718 B — then re-swept to this cycle's
  746.75 kB below), the "7 chapternav chips" prose miscount (the F-6
  conversion changed exactly 5 — corrected in the living SKILL lesson and
  the D30 dossier row; frozen logs stay as-written per convention), and
  the SKILL Appendix B per-file unit counts (swept to the live counts).
  The three Infos: the e2e comment overstating the F-6 test's coverage
  (reworded), the dormant measured-price strings at the two F-6
  store-rails call sites (dropped — the helpers discard `desc` when the
  label matches a catalog product; behavior-neutral, pinned), and the
  s26 plan-vs-landing drift on the smoke probe description (recorded in
  the remediation plan; frozen text).
- `[FEAT]` **F-7 landed: the ipad catalog line-up expansion — the D30
  ledger's named candidate** (fresh as_loc=SG captures; all six reference
  buy-pages re-measured byte-stable vs the s26 captures — the named gap
  stood alone). The clone's ipad catalog grows 1 → 4 products in the
  reference's measured "All models." card order (iPad Pro → iPad Air →
  iPad → iPad mini — the existing iPad entry moves to third position);
  every new model carries a working configurator (measured option shapes:
  Pro 11/13-inch + Space Black/Silver + 256GB-2TB, Air 11/13-inch +
  four finishes + 128GB-1TB, mini Midnight/Starlight + 128/256/512GB),
  clone-own illustrative pricing (D6: one step below the reference's
  measured From prices — Pro 1,699 / Air 1,049 / mini 899) and its own
  hand-drawn SVG art (the D1 convention). The derived surfaces upgrade
  through the established seams: the buy-ipad first shelf reaches the full
  six-card measured line-up, the flyout family links / the store-rail
  iPad mini card / the marketing page's chapternav, four line-up tiles
  and closing directory all re-route from generated info pages to the
  new product pages, and the measured NEW tag lands in PRODUCT_EYEBROWS
  for ipad-mini.
- `[SEO]` Sitemap **595 → 595 routes / 538 → 535 info pages — a NET-ZERO
  total** — the three new product routes join (+3: ipad-pro, ipad-air,
  ipad-mini) and the three abandoned ipad info routes de-list (−3: all
  three seeding surfaces — MARKETING_INFO_LABELS, the flyout family row,
  the store-rail card — convert in the same change; collision-checked by
  natural-label grep: the accessories-category labels are longer different
  strings; Apple Pencil/Keyboards stay seeded). The delta was measured
  after the change and matched the derivation's prediction exactly.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **20 files / 342** ·
  build **746.75 kB / 189.57 kB gzip** (CSS 85,718 bytes / 1,192 rules —
  byte-identical CSS; the new content is data) · e2e **123/123** (91 pins
  + 32 axe scans — the F-7 line-up render-path pin + the ipad-mini a11y
  route) · smoke **146/146** zero FAIL lines, zero console errors (the
  two F-7 probes) · sitemap **595 routes / 535 info** idempotent. 87
  screenshots (shots 85-87: the six-card buy-ipad line-up, the iPad mini
  configurator, the converted marketing ipad line-up). Live verification
  at 1440×900 and 390×844: the first shelf renders the full line-up, the
  flyout/marketing/store-rail links navigate to the new product pages,
  the iPad mini configurator → bag walk completes (Midnight · 128GB
  S$899), zero horizontal overflow, zero console errors; the mobile
  navigation standing focus ALL PASS (no Tailwind v4 display-toggling
  defect — the React-state mounting contract holds).

#### Revision Block — v2.15 (the session-26 cycle — the s25 Lows + the F-6 mac catalog line-up expansion)

- `[FIX]` **The session-26 audit: 0C/0H/0M/2L/1I** — the fourth clean
  increment in a row; both Lows were PAD §7.1 doc-count rows the F-5
  increment's own tests had made stale (store-flow 19 vs 20; the seam row
  316 vs 317 — swept, plus the same table's subsequent growth this cycle);
  the Info closed by machine-pinning the sitemap's info-page split (546 was
  doc prose only; the sentinel now guards both the 595 total and the 538
  info count). No code findings — the s25 increment landed as claimed.
- `[FEAT]` **F-6 landed: the mac catalog line-up expansion — the D29
  ledger's named candidate** (fresh as_loc=SG captures; the reference's
  buy-mac "All models." shelf carries nine models + the compare card while
  the clone's mac catalog carried two). The clone's mac catalog grows 2 → 9
  products in the reference's measured card order (MacBook Neo / Air / Pro
  M6 / Pro PROLED / iMac / Mac mini / Mac Studio / Studio Display / Studio
  Display XDR — the two existing Macs reordered M6-first to match the
  measured order); every new model carries a working configurator and its
  own hand-drawn SVG art (the D1 convention). The derived surfaces upgrade
  through the established seams: the buy-mac first shelf reaches the full
  ten-card measured line-up, the flyout family links / the store-rail
  iMac and MacBook Neo cards / the marketing page's chapternav, fourteen
  line-up tiles and closing directory all re-route from generated info
  pages to the new product pages, and the measured NEW tags land in
  PRODUCT_EYEBROWS. Prices stay the clone's illustrative demo data (D6,
  one step below the reference's measured From prices — the two existing
  Macs' documented convention).
- `[SEO]` Sitemap **596 → 595 routes / 546 → 538 info pages** — the seven
  new product routes join and the eight abandoned mac info routes de-list
  (macbook-neo, macbook-air, macbook-air-13-a-n-d-1-5, imac, mac-mini,
  mac-studio, studio-display, studio-display-xdr — collision-checked by
  natural-label grep: no other seam seeds them; the Displays family label
  stays seeded). The delta was measured after the change and matched the
  derivation's prediction exactly.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **20 files / 339** ·
  build **741.34 kB / 188.52 kB gzip** (CSS 85,718 bytes / 1,192 rules) ·
  e2e **121/121** (90 pins + 31 axe scans — the F-6 line-up render-path pin
  + the mac-mini a11y route) · smoke **144/144** zero FAIL lines, zero
  console errors (the two F-6 probes) · sitemap **595 routes / 538 info**
  idempotent. 84 screenshots (shots 82-84: the ten-card buy-mac line-up,
  the Mac mini configurator, the converted marketing mac line-up). Live
  verification at 1440×900 and 390×844: the first shelf renders the full
  line-up, the flyout/marketing/​store-rail links navigate to the new
  product pages, the Mac mini configurator → bag walk completes, zero
  horizontal overflow, zero console errors; the mobile navigation standing
  focus ALL PASS (no Tailwind v4 display-toggling defect — the
  React-state mounting contract holds).

#### Revision Block — v2.14 (the session-25 cycle — the s24 Lows + the F-5 category-shelf re-measurement)

- `[FIX]` **The session-25 audit: 0C/0H/0M/1L/2I** — the third clean
  increment in a row; the one Low and both Infos were documentation-count
  drift only, all Verified in code and swept: the PAD §7.1 test-tier table
  (the store-flow row the s24 increment itself had made stale, plus the
  service-pages/smoke/tree rows and the seam/component test split), the
  AGENTS.md smoke figure in the testing-posture note, and the SKILL.md
  dependency-table e2e row. No code findings — the s24 increment landed as
  claimed.
- `[FEAT]` **F-5 landed: the category-shelf re-measurement — the six
  buy-pages' content shelves re-measured live** (fresh as_loc=SG captures,
  DOM order verified monotonic against bounding boxes; the D28 candidate
  from the s24 ledger). The four "Only at Apple." card sets shrank to the
  reference's current 5-6 cards (the pay-in-full/set-up-specialist pair
  dropped everywhere; ipad additionally dropped its Trade-in card); the Mac
  and iPad experience shelves dropped their APPLE AT WORK cards; the watch
  picks dropped the Hermès Rocabar strap; the vision line-up shelf GAINED
  the ZEISS Optical Inserts card (FREE ENGRAVING, From S$149). The
  first-shelf product line-ups stay catalog-derived by design (D12); every
  content shelf now byte-matches the current measurement.
- `[SEO]` Sitemap **601 → 596 routes** — the five dropped sentence slugs
  de-list (the two the s24 sweep anticipated, now unseeded by the category
  shelves too, plus the AT-WORK pair and the Hermès strap); the ZEISS
  card's slug was already seeded by the accessories-category seam (no new
  route, no duplicate). The delta was measured after the change (601→596,
  byte-idempotent regeneration) and collision-checked by natural-sentence
  grep first.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **20 files / 336** ·
  build **728.64 kB / 185.81 kB gzip** (CSS 85,714 bytes / 1,192 rules —
  byte-identical CSS, the dropped cards are data) · e2e **119/119** (the
  F-5 category-shelf render-path pin) · smoke **142/142** zero FAIL lines,
  zero console errors (the F-5 shelf probes) · sitemap **596 routes**
  idempotent. 81 screenshots (shots 80-81: the re-measured Mac Only at
  Apple. shelf + the vision ZEISS card). Live verification at 1440×900 and
  390×844: the six category pages render the re-measured shelf sets, zero
  horizontal overflow, zero console errors; the mobile navigation standing
  focus ALL PASS (no Tailwind v4 display-toggling defect — the React-state
  mounting contract holds).

#### Revision Block — v2.13 (the session-24 cycle — the s23 Lows + the F-4 seasonal rail re-measurement)

- `[FIX]` **The session-24 audit: 0C/0H/0M/4L/4I** — the second clean
  increment in a row. The four Lows fixed: the scrollTarget pairing guard
  tightened to pin the renderer's hard-coded `id="service-hero"` VALUE,
  not just the hero-kind presence (L-1); the accessories curated-grid
  routing walk now covers promos — the s23 TV-promo re-route was the one
  F-2 site with no model-level pin (L-2); the F-2 constants block
  normalized (flush-left, double quotes, `routeHref.info("")` prefix
  literal, L-3); and the deep-content offer URLs deduplicated to one
  canonical exported source (`MUSIC_OFFER_HREF`/`TV_OFFER_HREF`/
  `ARCADE_OFFER_HREF` exported from the store seam, imported by the
  category seam — the RAIL_HEADER_COLOR precedent, L-4).
- `[FEAT]` **F-4 landed: the seasonal rail placement re-measurement — the
  store rails' card sets re-measured live** (fresh as_loc=SG capture, DOM
  order verified monotonic against bounding boxes). The headers/subheads
  and the RAIL_HEADER_COLOR byte-stable; the card ORDER drifted in three
  rails — Personalisation. and Home essentials. (the editorial cards now
  interleave with the accessory cards) and Holiday picks. (the ALL
  ACCESSORIES editorial moved to the rail's end) — and the Only at Apple.
  card SET shrank 9 → 7 (the reference dropped the pay-over-time and
  specialist-setup cards this season; the surviving seven's themes
  byte-stable). The F-2 service-card hrefs re-measured byte-stable.
- `[SEO]` Sitemap stays **601 routes** — the two dropped Only-at-Apple
  cards' sentence slugs stay seeded by the category pages' own "Only at
  Apple." shelves (the cross-seam collision measured after the change, not
  assumed: the planned 601→599 was corrected). The category-shelf drift
  itself (the buy-pages' "Only at Apple." now 6 cards vs the clone's 7-8;
  the savings/setup shelves differ) is **recorded as the next cycle's
  candidate** — the D28 observation in the parity dossier.
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **20 files / 335** ·
  build **729.44 kB / 185.95 kB gzip** (CSS 85,714 bytes / 1,192 rules) ·
  e2e **118/118** · smoke **140/140** zero FAIL lines, zero console errors
  (the battery gains the F-4 seasonal-placement probe). 79 screenshots
  (shots 78-79: the Personalisation. interleaved rail + the Only at Apple.
  seven-card rail).

#### Revision Block — v2.12 (the session-23 cycle — the s22 Lows + the F-2 service-card routing sweep)

- `[FIX]` **The session-23 audit: 0C/0H/0M/4L/6I — the cleanest increment in
  the cycle history** (the session-22 fidelity pass + the F-3 family landed
  without a single Medium). The four Lows fixed: the stale DEPLOYMENT e2e
  count (113→117, L-1); the SKILL's stale sub-counts (the component-spec
  cases 8→19, the Appendix B pair, L-2); the scrollTarget pairing guard (a
  unit pin walks every page with a `localnav.scrollTarget` asserting the
  page renders a hero section — the silent-dead-link latent risk closed,
  plus the `as string` cast replaced by a narrowed const, L-3); and the
  tracking-strip guard generalized to every URL-shaped string (the
  `ibooks://`/`podcasts://` scheme hrefs join the tier, L-4).
- `[FEAT]` **F-2 landed: the service-card routing sweep — 23 sites across
  the store + category + accessories seams.** The reference restructured its
  category URL family this cycle (`/sg/store/{cat}` now 404s; the family
  lives at `/sg/shop/buy-{cat}` — the D27 observation, recorded not
  mirrored). Fresh as_loc=SG captures over the buy-page family measured the
  service-editorial cards' destinations: the MUSIC/TV/ARCADE trio routes to
  the reference's own seasonal deep-content links (the Carols-Covered
  playlist, the Charlie-Brown-Christmas movie, the Sneaky-Sasquatch game —
  external, no tracking params); the ICLOUD+/Fitness+ cards route to the
  clone's own `#/icloud` and `#/apple-fitness`; the Creator-Studio pair and
  the Apple-One card route to their marketing pages (campaign strings
  stripped); the home TV card routes to the Ted-Lasso show link (stripped);
  the watch overlay card (the reference's internal `/sg/shop/browse/overlay/
  watch/music` — its body is the Apple Music offer detail) routes to
  `#/apple-music`; and the two accessories TV promos join per the s21
  Music-promo convention (`routeHref.service("apple-tv")`).
- `[SEO]` Sitemap 612 → **601 routes** (−11 info slugs — the re-routed
  sentence-slugs de-listed automatically by the href-prefix INFO_TITLES
  filter; byte-idempotent regeneration verified). The grammar: the
  `editorialCard`/`editorialVariantCard` families gained an optional
  trailing `href` override (every existing call site byte-stable); the
  guards split internal (parseHash round-trip) from external (the
  tracking-strip tier).
- Gates: lint 0 (+3 accepted) · typecheck ×2 · unit **20 files / 333** ·
  build **729.86 kB / 186.15 kB gzip** (CSS 85,714 bytes / 1,192 rules) ·
  e2e **117/117** · smoke **146/146** zero FAIL lines, zero console errors
  (the battery gains the three F-2 service-card probes). 77 screenshots
  (shots 75-77: the store service cards + the mac experience shelf + the
  mobile store rail).

#### Revision Block — v2.11 (the session-22 cycle — the s22 fidelity fixes + the F-3 localnav sweep)

- `[FIX]` **The session-22 audit (0C/0H/5M/4L/4I after the HIGH's dismissal)
  — plus the cycle's own encoded discovery: the M-11/I-3 "broken hover
  selector" lineage across s20–s22 was a PHANTOM.** The bash tool's result
  display strips the two-character sequence `[h`, so `a[href` renders as
  `aref` in every rg/sed/cat readout; byte-level verification (python byte
  counts + od byte lists, display-safe) proves the capture script has
  carried the correct `nav a[href…]` selectors in every commit — 2 correct
  at `e16a436`, 4 correct since `beb2e20`, zero `aref` bytes anywhere in
  history. A control experiment reproduces the artifact deterministically.
  The smoke battery now BYTE-verifies the hover selectors' attribute form
  (immune to any rendering layer). The three Mediums re-verified LIVE
  (fresh as_loc=SG captures under `.scratch/s22/`): the HomeKit tile's
  duplicated footnote-5 marker (the baked plain-text + the trailing sup —
  the reference carries one mid-text sup), the iCloud+ plan-table head's
  600 weight where the reference measures 56px/700 (28px/700 at 390 —
  Music's own head IS 600, so a per-page `headWeight` knob), and the Apple
  Invites tile's dropped marker-6 + truncated copy. The s22 census surfaced
  two further Mediums beyond the subagent audit: the b2 band's measured
  section intro (the "iCloud.com." paragraph + its Visit link — dropped in
  the D25 generation) and the Arcade FAQ answer's three-step list. The
  NBSP pass restored ~25 measured strings (with one encoded exception: the
  br-join heading keeps regular spaces — restoring its NBSPs created a
  578px unbreakable run and a 145px overflow at 390, caught live); the
  Lows (the sitemap de-list pin, the four "six page ids" test names, the
  dead `#/info/icloud` mock, the `!important` pair) and the family
  wordmark ink observation (rgb(0,0,0)/rgb(255,255,255) measured vs the
  family #1d1d1f/#f5f5f7 — INFO) recorded.
- `[FEAT]` **F-3 — the per-service localnav sweep: TV/Books/Arcade/Podcasts
  (completing the seven-page family's measured top anatomy)**: the pill
  union grows `"white" | "orange" | "red" | "purple"` (TV's white-gradient
  capsule with its 1px border, Books' rgb(245,99,0), Arcade's
  rgb(255,77,69), Podcasts' near-white with the rgb(169,69,227) text — the
  three sub-4.5:1 pills documented as the a11y spec's measured-reference
  exclusions), the measured NBSP wordmarks, and the Arcade pill's
  scrollTarget adaptation of the reference's `#section-tryitfree` anchor
  (the compare-link pattern: a valid route href + an intercepted
  scrollIntoView on the hero, which gains `id="service-hero"`). Zero
  sitemap delta (612/562 idempotent); F-2 (the store/category rails'
  service-card routing sweep) stays the measured next-cycle candidate.
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2
  clean · unit **20 files / 330 tests** (+17: the 6 fidelity pins + the
  M-4/M-5 pins + the 5 F-3 localnav pins + the 6 component render pins) ·
  build **729.04 kB / 185.72 kB gzip** (CSS 85,718 bytes / 1,192 rules, all
  inside `@layer components` — the layering guard's selector list grew by
  11) · e2e **117/117** (87 pins + 30 axe scans) · smoke **136/136**, zero
  FAIL lines, zero console errors (the battery gains the capture-script
  byte-verification guard + the four localnav probes + the s22 fix probes).
  74 screenshots (shots 69-74: the four localnav bands + the b2 intro +
  the Arcade FAQ steps).

#### Revision Block — v2.10 (the session-21 cycle — the S21-1 Music data debt + the D25 iCloud+ page)

- `[FIX]` **The session-21 audit (0C/0H/11M/9L/4I) — the heaviest data-integrity
  load in the cycle history: the D24 Music model was written with
  uncaptured/approximated data on 8 of 13 footnotes and four bands**. Every
  Medium re-verified LIVE before fixing (fresh as_loc=SG captures under
  `.scratch/s21/`; the live pass also surfaced four further deviations in the
  same bands — the trial-tile typography ladder, the missing Compare-plans
  link, the FAQ answer colour and the mobile dark devices head — all fixed
  with their seams open): the measured Shazam App Store id, the eight
  footnote texts + the two song-credit lines (the new `credits` field), the
  three-sentence working-with intro, the 10-name devices band with its store
  links under CarPlay/Android/PC (the new `ServiceDevice.link`), the FAQ
  second/third paragraphs + four answer links, the per-block light/dark
  alternation (the theme field + the D1 light tile with the documented WCAG
  deviation on the light copy), the 17px/600 trial-tile heads + the 28px/600
  lead/copy ladder + the near-white capsule pills + the Compare-plans
  scroll-to-plans link, the ac-localnav-dark band (the theme field + the
  600-weight pill), the 70px/600 dark devices/FAQ heads, the 34px rings
  figure, the capture script's four broken hover selectors (the never-shipped
  S20-1 I-3 claim — evidence-integrity debt), and the nine Lows + three Infos.
- `[FEAT]` **The D25 page — iCloud+, the seventh and final services chip**: the
  NEW `plans` kind (the "Find your fit." band: the 56px/700 head + the marked
  intro + the five measured chips S$1.48–S$84.98), the NEW `mosaic` kind (four
  feature bands — the reference's photo/video tiles are D1 imagery, the
  bold-lead text carries the tile with the generated-email lines and the
  Messages chat bubbles as the measured text art — plus the closing
  Family-Sharing/Privacy pair on original-art gradients), the promo panel
  variant (the "New" band), the hero's markScale "large" + subhead + compact
  blue pill, the six-column plan table in the horizontal scroll row (the
  reference's own scroll gallery, focusable per the D14 rule, with the
  bullets as footnote-parts arrays), the localnav blue pill, and the 16-site
  de-seed sweep — sitemap +1 service −1 info = 612 idempotent (info 562).
  The seven-chip family is complete.
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2
  clean · unit **20 files / 313 tests** (+17: the 8 S21-1 model pins + the 9
  D25 pins + the de-seed flips) · build **726.09 kB / 184.80 kB gzip** (CSS
  85,021 bytes / 1,181 rules, all inside `@layer components`) · e2e
  **113/113** (83 pins + 30 axe scans) · smoke **120/120**, zero console
  errors — the FAIL count is now checked explicitly, not just the PASS count
  (the fix tree shipped with two latent smoke FAILs the count-only check
  missed; both caught at the feat-tree gate and fixed). 68 screenshots
  (shots 56/60/62 re-captured + 64-68: the iCloud hero, the plans band, a
  mosaic band, the scroll row, the mobile hero). F-2 (the store/category
  rails' service-editorial card routing sweep) and F-3 (the per-service
  localnav sweep for TV/Books/Arcade/Podcasts) remain the measured
  next-cycle candidates.

#### Revision Block — v2.9 (the session-20 cycle — the S20-1 fidelity debt + the D24 Music page)

- `[FIX]` **The session-20 audit (0C/0H/4M/8L/4I) — every Medium re-verified LIVE before fixing
  (the fresh as_loc=SG captures; the s19 captures carried the region overlay, which is why the
  top-of-page anatomy went unmeasured)**: M-1 the Fitness+ ribbon's measured LIGHT strip
  (rgb(245,245,247), 14px dark copy + the 34px rings figure — original SVG art) replacing the
  color-inverted black default; M-2 the missing ac-localnav brand row — the 52px band (48px
  mobile) between the globalnav and the ribbon: the 21px/600 wordmark at the container's left
  edge + the 12px black-on-green Try-it-free* pill, sticky below the clone's globalnav with
  the measured rgb(251,251,253) scrim; M-3 the closing footnote marker moved INSIDE the pill
  (the measured innerHTML; a per-model footnoteOn field — TV/Arcade keep the heading position);
  M-4 + F-1 the closing scale family corrected (Fitness+ 32px/600 compact, TV/Arcade
  40px/700 where 48px shipped; the pill pads measured per page 8px 16px / 11px 21px at
  weight 500); L-8 the closing Learn-more link as the measured OUTLINED capsule. The Lows
  and Infos: the rail React keys index-suffixed, the standalone cta hoisted above the heading
  conditional, the featured band's aria field (TV pins "Apple Originals"), the capture
  script's four broken hover selectors, the FAQ join's triple spaces.
- `[FEAT]` **The D24 page — Apple Music, the family's sixth and first DARK page**: the new
  `canvas: "dark"` page field (the reference's theme-dark rgb(0,0,0) body), the neutral
  localnav pill, the 88px/600 statement hero (`statementScale: "xl"`), the `pricing` kind's
  own band head + the footnote-marked pills (the new ServiceMarkedLink), the new `blocks`
  kind (the six eyebrow + statement + copy text blocks — the reference's video panels and
  59-tile album parallax are D1 imagery), the new `plantable` kind (the "Choose the plan"
  three-column family: Individual S$11.98 / Family S$20.98 / Student S$6.48 with measured
  feature bullets), the 10-row FAQ and the working-with partners band — 13 footnotes (the
  family's longest). The de-seed sweep at 16 sites (the plan-validation pass caught the three
  infoLink flyout sites the initial grep missed); sitemap +1 service −1 info = 612
  idempotent (info 563). New next-cycle candidates measured: F-2 the store/category rails'
  service-editorial cards (the reference routes them to the service pages, the clone to
  sentence-slug info pages) and the per-service localnav sweep (the TV/Arcade/Books/Podcasts
  references carry localnavs too — TV's measured dark-scrim two-pill anatomy is in
  .scratch/s20/).

#### Revision Block — v2.8 (the session-19 cycle — the D22 fidelity debt + the D23 Fitness+ page)

- `[FIX]` **The audit's four Mediums — real fidelity defects in the D22 increment, all
  verified against fresh live captures before fixing (TDD: the RED pins first)**: M-1 the
  Arcade FAQ's two three-paragraph answers restored (the shipped model carried one each;
  footnotes 2/3 dangled) + the controller row's cta label out of its answer string + its
  campaign cid stripped (the strip-list test grows `cid`); M-2 the two badge-carrying
  Podcasts cards re-split into title/badge/subtitle (the generator had flattened
  "The Joe Rogan ExperienceExplicit" and lost the artist subtitle — the dark band's badge
  token flips to #86868b); M-3 the Podcasts hero ships the measured light anatomy
  (h1 17px + h2 72px — the Books family shape, not the TV 34px/64px scale); M-4 the
  rails-grouping walk now bounds each featured's rails at the next featured and flushes a
  pending standalone run before a featured consumes the walk — pinned by a new
  render-level component spec (`src/components/ServiceSections.test.tsx`, the ErrorBoundary
  act() harness) with the hostile shapes + the regression tier.
- `[FEAT]` **D23 — the Apple Fitness+ page** (`#/apple-fitness`, the lightest de-seed
  sweep at 11 sites): the plain-text ribbon (the promo grammar's footnote/cta went
  nullable), the measured #1d1d1f ink-canvas hero (theme `ink`) with the brand-green pill
  (rgb(170,255,0) — the new `green` variant), the NEW `pricing` kind (three 28px/600 grey
  statements + the two trial tiles with 14px green mini-pills; "Shop now" routes to the
  clone's store route), the two Get-Started feature tiles (the L-1 parts extension),
  three trainer marquee rails (28+14+14; D1: an ORIGINAL curated palette — this page ships
  photo key art over a uniform rgb(221,221,221) placeholder, no per-card inline hints),
  the 12-type activity rails (the rail card's `href` went nullable — non-linked tiles),
  the Instagram follow band (the art-only cards carry the new `aria` field), the 13-row
  FAQ, and the Apple Music closing cross-sell (the closing grammar gained `mark` +
  `link`). The walk's band-boundary semantic: a rail that carries its own heading opens a
  NEW standalone band (three consecutive rail bands — the fourth hostile-shape test).
- `[SWEEP]` The de-seed: 11 sites (the entertainment chapternav chip + the Fitness
  section's Learn CTA, the site-content flyout/footer rows, the marketing Watch
  chapternav + directory + the MARKETING_INFO_LABELS entry removed, the accessories
  curated-grid promo + the INFO_LABELS entry removed). The service family's chapternav
  now routes five chips; iCloud+ and Music stay info pages (next-cycle candidates).
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2 clean ·
  unit **20 files / 276 tests** (+23: the D23 model pins, the D22-fidelity restoration
  tier, the two new fidelity-guard cases (the Explicit-title class + the inline-digit
  tail), the fourth hostile-shape test, the ROUTE_RE grammar update) · build **673.12 kB
  / 171.89 kB gzip** (CSS 73,782 B / 1,030 rules — the D23 families added ~1.3 kB / 15
  rules, every rule byte-verified inside the layer span + nothing unlayered between
  components and utilities) · e2e **106/106** (78 pins + 28 axe scans) · **98/98** smoke,
  zero console errors · sitemap **612 routes (unchanged: +1 service −1 info, 564 info
  pages; idempotent)**. 59 screenshots (shots 56–59: the ink hero, the paused trainer
  rails, the activity band, the mobile hero; 51 + 54 re-captured for the M-3/L-2 fixes).

#### Revision Block — v2.7 (the session-18 D22 pair — Apple Arcade + Apple Podcasts)

- `[FIG]` The cycle's audit (read-only, web-application methodology): **0 Critical /
  0 High / 0 Medium / 4 Low / 8 Info** — the increment itself clean (the de-seed sweep
  provably complete, both CSS blocks brace-verified inside the layer, the router seam
  edge-pinned, no security surface); the findings were guardrail gaps, all landed as
  the fix commit: the shared `MarqueeRail` extraction (the two verbatim marquee state
  machines unified; each family keeps its exact aria-labels), the route-title
  service-case unit pin, the sitemap total pin at 612 (the count-lockstep sentinel
  machine-guarded — the 613-vs-612 catch was a human comparison last cycle), the
  `never`-assertion switch defaults, the footer round-trip guard (FOOTER_GROUPS +
  LEGAL_LINKS), the sitemap spec looping `SERVICE_PAGE_IDS`, the never-real-slug pin,
  the layering guard grown from 4 sampled selectors to 16 + the nothing-unlayered-between-layers
  check, and the five stale doc figures.
- `[FIG]` D22 — the per-service family grew to four: `#/apple-arcade` + `#/apple-podcasts`
  (the two lightest de-seed sweeps at four sites each, both on the established renderer
  grammar; iCloud+, Music and Fitness+ stay as documented next-cycle candidates —
  Music carries a 4.5k gallery + plan tables at 15 seed sites, Fitness+ a 113-cta
  metrics grid at 11, iCloud+ 10 sections/16.5k px + a 19-row plan table at 13).
  The seam grammar grew additively: the hero `pill` field (the measured Games red
  #ff4d45 + the Podcasts white-on-purple #a945e3 — both bumped to 19px/700, the
  measured 17px/600 pairs read 3.28:1 and 4.43:1 against AA's 4.5:1, the documented
  WCAG deviation), the intro generalised to a parts array (Books migrated
  mechanically), the featured family gained heading/intro/theme/wide (Arcade's light
  games river: the 1080×334 Sneaky Sasquatch banner + three marquee rails of 10
  category-badged game cards), standalone rails (Podcasts' Hand-picked band — the
  I-2 fix made load-bearing), the rail card's badge/subtitle/cta fields, the new
  `valueprops` kind (the six stacked 51px red-head statements) and the dark `band`
  kind (the seven 51px feature blocks, the reference's device mocks are images —
  D1 text-only, the Books experience precedent). The id/title sources unified on
  the router's `ServicePageId` + `SERVICE_PAGES` (the I-3 fix — three hand-kept
  copies collapsed). The de-seed sweep: the entertainment chapternav's two new chips
  + their Learn-more CTAs, the flyout's Explore-Entertainment rows and the footer's
  Entertainment group — all to `routeHref.service(...)`; the sitemap +2/−2 again
  (612 stays 612, 567 → 565 info pages). Two routing deviations documented: the
  Arcade hero's `#section-tryitfree` modal anchor routes to `#/info/icloud` (the
  page's own subscription model) and the Podcasts hero's `podcasts://` scheme link
  routes to the services hub (the Books `ibooks://` precedent).
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2 clean ·
  unit **19 files / 253 tests** (+14: the D22 model pins — the promo/hero/pill
  variants, the value-props, the river + rails' badge taxonomy, the Games band, the
  footnotes' marker order; + the audit guards) · build **645.67 kB / 166.42 kB gzip**
  (CSS 72,272 B / 1,011 rules — the D22 family added ~4 kB / 52 rules, every
  service-*/entertainment-* rule byte-verified inside the layer span) · e2e **101/101**
  (74 pins + 27 axe scans) · **88/88** smoke, zero console errors · sitemap **612 routes
  (unchanged: +2 service −2 info, 565 info pages; idempotent)**. 55 screenshots (shots
  51–55: the Arcade hero, the paused light-river close-up, the dark Games band, the
  Podcasts hero, the mobile Arcade hero).

#### Revision Block — v2.6 (the session-17 per-service pages cycle)

- `[FIX]` **The audit fixes landed TDD-first**: S17-1 — the session-16 entertainment CSS
  block had been appended AFTER `@layer components`'s closing brace (unlayered — the
  AGENTS.md trap-5 class, latent only); folded inside the layer, the split
  `.entertainment-learn-light` rules merged, `.accessories-chip-dark` renamed
  `.entertainment-chip-dark`, and a smoke guard now byte-checks the compiled CSS
  (four selector probes must sit inside the layer span — RED-proven on the old build);
  S17-2 — the H-1 dead-info-href pin's walk extended to the whole class it claims
  (all six marketing routes + entertainment + the accessories store); S17-3 — the
  S16-6 `aria-pressed` FAQ-chip semantics pinned (L-2); S17-4..7 — the I-1/I-2/I-5
  comment corrections + 22 raw goto literals unified on `routeHref.goto()` (the
  sweep found more than the plan's 12 — all value-identical, set-equality-proven).
- `[FEAT]` **The per-service pages (D21)**: `#/apple-tv` and `#/apple-books` — the
  reference's `/sg/apple-tv/` and `/sg/apple-books/` — the lightest, renderer-richest
  pair of the services chapternav's seven chips (the five other services stay on
  info pages as documented next-cycle candidates, the D18 mid-migration precedent).
  New seam `src/lib/service-pages.ts` (typed section-sequence model +
  `SERVICE_INFO_LABELS` — every label pre-seeded, zero new info slugs), new renderers
  `ServiceSections.tsx` + `ServicePage.tsx`, the `service-*` CSS family inside
  `@layer components` (the S17-1 lesson applied), the measured document titles, the
  router seam (`SERVICE_PAGE_IDS` + `routeHref.service()`), the routing sweep (the
  entertainment chapternav's two chips + its Apple TV Learn-more CTA, the flyout's
  Explore-Entertainment and More-from-Home rows, the footer Entertainment group, the
  Home marketing page's directory, the goto shopChip and `GOTO_INFO_LABELS` — all
  re-routed to `routeHref.service(...)`; the two info slugs left the derivation), the
  sitemap +2/−2 (612 stays 612, 569 → 567 info pages), six e2e pins + the two axe
  scans + seven smoke assertions. Two measured deviations documented: the Books
  hero CTA's reference href is an `ibooks://` scheme link (not web-navigable in the
  SPA — the pill routes to the services hub) and the TV rails' art is an original
  palette (the reference ships `<img>` key art with no inline hints, per D1).
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2 clean ·
  unit **19 files / 239 tests** (+22: the service seam spec + the router factory pins
  + the sitemap service-enumeration case) · build **609.91 kB / 158.46 kB gzip** (CSS
  68,271 B / 959 rules — the service-* family added ~7.5 kB / 100 rules) · e2e **93/93**
  (68 pins + 25 axe scans) · **65/65** smoke, zero console errors · sitemap **612 routes
  (unchanged: +2 service −2 info, 567 info pages; idempotent)**. 50 screenshots (shots
  47–50: the TV hero, the paused TV marquee close-up, the Books hero, the mobile TV
  hero).

#### Revision Block — v2.5 (the session-16 services Entertainment-family cycle)

- `[SR]` The session-16 cycle (2026-11-29, `docs/REMEDIATION_PLAN.md` session-16 section)
  re-verified the pulled tree (`c6a9ca4`) — baseline gates exactly as documented (17/205
  unit · 78/78 e2e · 47/47 smoke · 616 routes · 548.88 kB byte-equal · PG 17 already
  running and accepting connections) — plus a read-only audit (**0 CRITICAL / 1 HIGH (2
  instances) / 3 MEDIUM / 5 LOW / 5 INFO**; H-1: the session-15 footer re-routing left two
  component-local `#/info/shopping-help` hrefs pointing at a slug that had left
  INFO_TITLES — the site-wide footer "a retailer" link and the Support page's Shopping
  Help topic card both 404ed through a fully-green gate because no test followed rendered
  info hrefs; M-1: the D11 re-routing had been applied to the footer/flyouts only — the
  six marketing closing directories, the store quick link, the accessories value props
  and the Support topics still routed Trade In/Financing/Personal Setup to placeholder
  pages; M-2: no goto-route sitemap enumeration pin; M-3: four doc passages claimed
  "five labels left the info set" when only two had) and a live-parity pass that
  re-verified the mobile navigation at 390×844 (bar byte-equal, 11 rows, navigate +
  close, zero console errors — no Tailwind v4 display-toggling defect) and measured the
  `/sg/services/` Entertainment family in full (the global nav's Entertainment
  destination; `/sg/entertainment/` redirects there — 110 measured rail cards).
- `[FIX]` **The audit fixes landed TDD-first**: S16-1 — the H-1 regression pin (every
  rendered `#/info/` href on the footer-bearing surfaces navigates to a real info
  page, never the 404 — the class guard) + the two href fixes; S16-2 — the D11
  completion sweep (16 hrefs across marketing-pages, store-rails, accessories-page,
  accessories-category-pages, StaticPages + the flyout/footer "Order Status" → the
  working `#/support` lookup); S16-3 — the goto sitemap enumeration pin
  (mutation-proven); S16-9 — integer-cent refurbish math with literal pinned
  expectations; S16-10 — the separator guard extended to uppercase-left joins
  (RED-proven by injection); S16-5..8 — the aria/keys/CSS hygiene fixes (conditional
  MarketingCards labelledby, the full WAI-ARIA tabs pattern on the Personal Setup topic
  tabs with arrow-key navigation pinned, the FAQ chips re-roled to aria-pressed
  toggles, composite FAQ keys, the dead goto CSS dropped).
- `[FEAT]` **The /sg/services/ Entertainment family (D20)**: `#/entertainment`
  rebuilt from the home-grown placeholder to the reference's measured page — the 96px
  statement hero ("Meet the A-list of entertainment." + the measured intro), the dark
  Apple One banner strip, the five service sections (Apple TV/Apple Music/Apple
  Arcade/Apple Fitness+/Apple Podcasts — each the measured h2/h3 + a white-pill primary
  CTA + the ghost-pill Learn more + the marquee rail: 20/7/30/27/26 measured cards, each
  carrying the reference's own measured artwork base colour as its art per D1), the
  light Apple One section and the four measured footnotes with real `<sup>` markers.
  New seam `src/lib/entertainment-page.ts` (typed model + `ENTERTAINMENT_INFO_LABELS`),
  new renderers `EntertainmentSections.tsx` + `EntertainmentPage.tsx`, the
  `entertainment-*` CSS family in `@layer components`, the measured document title
  "Entertainment - Services", the seven-chip chapternav (all info-routed per D11), the
  marquee play/pause state machine (CSS-keyframe tracks duplicated exactly as the
  reference's own DOM duplicates them, paused by the button AND on hover/focus-within,
  `prefers-reduced-motion` starts paused — a keyboard superset over the reference's
  `tabindex="-1"` cards), six e2e pins + the axe scan keeps the route clean (the
  card-sub grey lightened to the clone's accessible secondary token — the reference's
  own rgb(134,134,139) fails WCAG AA), five smoke assertions.
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2 clean ·
  unit **18 files / 217 tests** (+12: the entertainment seam spec + the sitemap goto
  enumeration + the guard extension + the re-route pins) · build **578.72 kB / 152.10 kB
  gzip** (CSS 60,739 B / 859 rules — the entertainment-* family added ~6.9 kB / 82
  rules) · e2e **85/85** (62 pins + 23 axe scans) · **52/52** smoke, zero console
  errors · sitemap **616 → 612 routes / 573 → 569 info pages** (four re-routed labels
  left the info set: apple-trade-in, financing, personal-setup, order-status; icloud
  was already seeded by the flyout; idempotent). 46 screenshots (shots 42–46: the
  services hero, the paused marquee close-up, the Apple One section ×2, the mobile
  hero).

#### Revision Block — v2.4 (the session-15 goto marketing-family cycle)

- `[FEAT]` **The goto marketing family (D18, S15-1..S15-12)**: the reference's `/sg/shop/{...}`
  destinations the footer and the flyouts link to are now real pages instead of placeholder
  info routes — `#/trade-in` (hero + five device-type chips + the three-step bank-transfer
  process + the six-card quick-answers gallery + five value cards + the measured FAQ
  accordion: seven filter chips, six category groups, thirteen Q&A pairs with full answers
  captured by clicking every row), `#/financing` (h1 + six partner-bank cards + the
  important-information list + Ready-Set-Shop CTAs + two T&C footnotes), `#/personal-setup`
  (the Setup Focus / Feature Focus topic tabs, seven cards each + already-purchased CTAs +
  the perks band's six shop links + the support closer), `#/shopping-help` (the hub with the
  order CTA routing to the clone's working order-status lookup + the eleven-category
  directory) and `#/refurbished` (hero + six shop chips + the featured grid — three
  catalog-derived refurbished cards with 15% derived savings and product-page deep-links,
  D10/D12 — + why cards + holiday returns + the trade-in cross-sell). New seam
  `src/lib/goto-pages.ts` (typed per-page content models + `GOTO_INFO_LABELS` for the
  INFO_TITLES derivation), new renderer family `src/components/GotoSections.tsx` +
  `src/pages/GotoPage.tsx`, router `goto` route family (`GOTO_PAGE_IDS` + `routeHref.goto`),
  five measured route titles, the footer/flyout re-routing (five labels leave the info set),
  `goto-*` CSS in `@layer components`.
- `[FIX]` **The S15-4 audit fixes**: the twelve `"Headphones& Speakers"`-class br-joins in the
  accessories seam (six label+ariaLabel pairs + six INFO_LABELS mirrors — the missing space
  BEFORE "&", the inverse class the S14-9 guard regex could not see) + the guard extension
  (`[a-z]&`); **S15-9** — `aria-labelledby` only when the heading renders (the vision
  foundation statements), `aria-controls` only while the target panel is mounted (the
  GlobalNav convention); **S15-10** — the per-section-index id scheme extended to
  LineupGallery/MarketingAccordion/MarketingDirectory.
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2 clean ·
  unit **17 files / 205 tests** (+18: the goto seam spec + the router/title additions + the
  guard) · build **548.88 kB / 143.92 kB gzip** (CSS 53,824 B / 777 rules) · e2e **78/78**
  (55 pins + 23 axe scans — the five goto routes join the a11y tier) · 47/47 smoke, zero
  console errors · sitemap **590 → 616 routes / 552 → 573 info pages** (the goto seam's
  26 labels joined; idempotent — CORRECTED in session 16: only two footer labels
  actually left the info set in this cycle, shopping-help and certified-refurbished;
  three more kept seeding through the un-migrated marketing/accessories/store seams
  until the session-16 S16-2 sweep completed the migration). 41 screenshots
  (shots 35–41: the five goto pages + the FAQ close-up + the mobile Trade In).

#### Revision Block — v2.3 (the session-14 seam text-fidelity cycle)

- `[SR]` The session-14 cycle (2026-11-29, `docs/REMEDIATION_PLAN.md` session-14 section)
  re-verified the pulled tree (`0291133`) — baseline gates exactly as documented (16/181
  unit · 60/60 e2e · 45/45 smoke · 596 routes · 505.05 kB byte-equal · rootless PG 17
  re-initialized per the documented recovery) — plus a read-only audit (**0 CRITICAL +
  1 HIGH + 4 MEDIUM + 5 LOW + 5 INFO**; F1: the session-13 converter's 34/240/260-char
  caps had cut 20 strings mid-word — 3 CTA labels and 17 copy strings, some seeded into
  INFO_TITLES and the sitemap as junk page titles; F2: three constant heading ids
  collided across same-kind sections (11 sections mislabelled by `aria-labelledby`);
  F3: 11 br-join artifacts in measured text ("bestplace", "towatch" — the reference's
  own `textContent` joins its `<br>`-split words, verified live: `<span>Why Apple is the
  best<br>place to shop Mac.</span>`); F4: five routing deviations ("Shop Apple Watch" →
  info while the reference routes to the store, verified live at `/sg/shop/goto/buy_watch`);
  F5: the vision page's `section-routers` flattened into three overlapping sections, the
  `section-foundation` missing, `section-experiences` modeled as a 2-card fragment of
  its five subsections; F13: the same join class in the session-12 accessories seam —
  15 chip labels) and a live-parity pass that re-verified the mobile navigation at
  390×844 (bar byte-equal, 11 rows, navigate + close, zero console errors — no Tailwind
  v4 display-toggling defect) and re-measured every patched string against the live
  reference DOM.
- `[FIX]` **The S14-3/S14-9 text-fidelity guards** (new spec tiers, RED-proven against the
  shipped artifacts) make the class unshippable: no string ends mid-word at a converter
  cap length, no sentence/colon br-join, no separator join — plus the seam data fixed
  (20 full-text re-measurements; 11 marketing + 15 accessories label corrections; the
  Displays badges; 8 canonical slug re-maps) and the routing re-aligned (Shop Apple
  Watch/Home → the store, the five "X Accessories" directory links → the session-12
  grids, the AirTag Buy → the configurator per D12, the footer Home → `#/home`).
- `[FEAT]` **The vision page rebuilt to the measured reference structure (S14-8)**: hero →
  foundation (the three intro statements) → design → the five experiences subsections
  (Entertainment / Productivity / Photos and Videos / Connection / Apps) → visionOS →
  technology → values → the two routers (accessories + developer) — 13 statement
  sections with full-text copy, the sub-heads and CTA labels out of `paragraphs`, and
  the section ids derived per index (S14-1). New e2e pins: the vision structure, the
  unique-id invariant, the MarketingAccordion interaction, the routing families, and
  the real Mac directory pin (26 links).
- `[FIG]` Gates this cycle: lint 0 errors (3 accepted warnings) · typecheck ×2 clean ·
  unit **16 files / 187 tests** (+6: the two guard tiers + the tabs pin) · build
  **512.55 kB / 135.12 kB gzip** (CSS 49,567 B / 721 rules — unchanged: a data-only
  cycle) · e2e **64/64** (46 pins + 18 axe scans) · 45/45 smoke, zero console errors ·
  sitemap **596 → 590 routes / 558 → 552 info pages** (the re-routed labels left the
  info set; idempotent). 34 screenshots (shot 34: the vision experiences close-up).

#### Revision Block — v2.2 (the session-13 nav-main marketing-pages cycle)

- `[SR]` The session-13 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-13 section)
  re-verified the pulled tree (`5ea2703`) — baseline gates exactly as documented (15/163 unit ·
  53/53 e2e · 45/45 smoke · 559 routes · 447.68 kB byte-equal · rootless PG 17.12 initialized
  clean on the first run) — plus a read-only audit (**0 CRITICAL/HIGH + 1 MEDIUM + 4 LOW +
  6 INFO**; M-1: 11 stale current-claim counts across 4 of the 6 named docs — trap T7's own
  contract broken; L-1: the "63 index-nav links" figure was wrong (121 links / 58 distinct);
  L-2: site-content.test.ts never round-tripped hrefs through parseHash — the one seam
  without the T8 guard; L-3: storeAccessories()'s parameter type permitted the illegal
  `accessories` category; L-4: a duplicated chip interface + a mirrored findProduct matcher)
  and a live-parity pass that re-verified the mobile navigation at 390×844 (bar byte-equal,
  11 rows, navigate + close, zero console errors — no Tailwind v4 display-toggling defect),
  extracted the reference's nav-main link map with hrefs and measured **the six nav-main
  marketing pages in full** (358 items; both page generations — React MarcomSection and
  legacy chapternav — captured by one dual-generation extractor, hand-verified).
- `[FIX]` **The audit's fixes landed TDD-first** (S13-1..4): the doc count sweep restored
  lockstep everywhere; site-content.test.ts gained the seam-wide parseHash round-trip guard
  (proven RED by injecting a 153-char label — the S10-1 bug class); `DeviceCategoryId` was
  exported from catalog.ts and storeAccessories() typed against it (building the dead
  `#/store/accessories/accessories` href is now a type error); the chip interface and
  findProductId matcher deduplicated into their owning seams.
- `[FEAT]` **The six nav-main marketing pages landed** (D17): `#/mac`, `#/ipad`, `#/iphone`,
  `#/watch`, `#/vision`, `#/home` — new pure seam `src/lib/marketing-pages.ts` (1,308 lines,
  generated from the captures by `.scratch/s13/convert.mjs` with zero hand transcription)
  + `MarketingSections.tsx` (the chapternav/lineup/valueprops/cards/accordion/directory/
  statement family, the marketing-* CSS class family in @layer components) +
  `MarketingPage.tsx` (PageTitle h1 + sections + the superset "Shop X" band). The nav main
  links re-route to the marketing pages (the reference's behavior); the store pages stay
  reachable via the flyouts' "Shop X" links, the marketing chapternav chips and the store
  chip row. The D10/D12/D11 routing rules apply (see D17 in the dossier). The capture
  script's four broken flyout-hover selectors (`aref*=` — never a valid selector; the
  session-10..12 flyout shots had captured without the flyout open) were fixed and the
  screenshot family re-captured.
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit
  **16 files / 181 tests** · build **505.05 kB / 132.22 kB gzip** (CSS 49,567 B / 721
  rules) · e2e **60/60** (42 pins + 18 axe scans — `#/mac` and `#/vision` scan WCAG 2
  A+AA clean after the axe tier caught the chip-badge contrast defect) · 45/45 smoke, zero
  console errors · sitemap **596 routes / 558 info pages**. Live verification: all six
  pages render their measured sections on the dev server; the tabs switch by click and
  ArrowRight; the catalog-matched tiles derive (MacBook Pro "From S$2,299", Apple TV 4K
  "From S$229", HomeView "From S$449"); the vision hero's Buy deep-links the configurator;
  mobile 390×844 — no horizontal overflow.
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT swept in lockstep (counts 15/163 →
  16/181 unit, 53 → 60 e2e, 559 → 596 routes / 527 → 558 info pages, 447.68 → 505.05 kB,
  CSS 45,842 → 49,567 B); 33 screenshots (the standing 26 re-captured with the flyout
  selectors fixed + 27-33 the marketing family); worklog Task 125.

#### Revision Block — v2.1 (the session-12 per-category accessories-grid cycle)

- `[SR]` The session-12 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-12 section)
  re-verified the pulled tree (9bdebe8) — baseline gates exactly as documented (14/147 unit ·
  50/50 e2e · 45/45 smoke · 389 routes · 382.22 kB byte-equal · PG 17.12 re-initialized after
  the sandbox recycled the data dir again) — plus a read-only audit (**0 CRITICAL/HIGH + 1 MEDIUM +
  3 LOW + 3 INFO**; M-1: the airpods seam lacked the INFO_LABELS set-equality guard; L-1: the
  Pro 3 hero quoted a measured price while its compare column derived; L-2: a "four vs six"
  stale comment; L-3: a dead ternary in the accessories spec) and a live-parity pass that
  re-verified the mobile navigation at 390×844, re-extracted the reference's full flyout link
  map, and measured **the seven per-category accessories grid pages in full** — closing the D15
  deferral.
- `[FIX]` **The audit's fixes landed TDD-first** (S12-1..4): the airpods INFO_LABELS gained the
  set-equality pin (the drift guard, proven RED by injection), the Pro 3 hero derives its price
  from the catalog at render (D10, the compare-column rule), the stale comment and dead ternary
  fixed.
- `[FEAT]` **The per-category accessories grids (D16)**: the store route gained the accessories
  view (`#/store/{cat}/accessories` for the seven device categories), a new pure seam
  `src/lib/accessories-category-pages.ts` (1,080 lines; 226 curated cards incl. 26 promos, 41
  chips, 16 gallery cards, 25 value props, 121 index-nav links (58 distinct
  destinations) — generated from the live captures
  by the session-12 converter, hand-verified), the session-11 section components parameterized by
  an optional model prop (zero new CSS — one family, eight pages), the flyouts' "X Accessories"
  links and the all-page chapternav's device chips re-routed to the per-category grids, and the
  nine catalog-matched items derive their prices from this clone's catalog (D10 — the reference
  quotes S$399 for the Apple TV 4K card; this catalog says From S$229). Counts as landed: unit
  14/147 → **15/163**, e2e 50 → **53** (37 pins + 16 axe — the new route scans WCAG 2 A+AA
  clean), sitemap 389 → **559 routes / 527 info pages**, build 382.22 kB → **447.68 kB / 120.48
  kB gzip** (CSS 45,806 B/675 rules → 45,842 B/676 rules), screenshots 24 → 26.

#### Revision Block — v2.0 (the session-11 AirPods-marketing + Accessories-grid cycle)

- `[SR]` The session-11 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-11 section)
  re-verified the pulled tree (ca944e3) — baseline gates exactly as documented (12/130 unit ·
  45/45 e2e · 45/45 smoke · 337 routes · 349.26 kB byte-equal · PG 17.12 re-initialized after the
  sandbox recycled the data dir) — plus a read-only audit (**0 CRITICAL/HIGH + 2 MEDIUM + 1 LOW +
  4 INFO**; M-1: a dead `PRODUCT_EYEBROWS` key (the Watch card's ArtId instead of its catalog id —
  the measured "NEW" tag silently never rendered); M-2: the SKILL's §2/§7/§11 carried session-9
  counts; L-1: the Home category page quoted two prices for Apple HomeView) and a live-parity
  pass that re-verified the mobile navigation working at 390×844 and measured the reference's two
  remaining store-family pages in full — `/sg/airpods/` (the marketing page) and
  `/sg/shop/accessories/all` (the filtered grid) — closing the D13 surface.
- `[FIX]` **The audit's fixes landed TDD-first** (S11-1/S11-2): the eyebrow map is keyed by real
  catalog ids (pinned), and a catalog-named content card can no longer carry a measured price —
  the HomeView card derives its price from the catalog at render (the D10 guard, pinned).
- `[FEAT]` **The AirPods page became the reference's marketing family** (D14): `src/lib/airpods-page.ts`
  (the measured chapternav/3 heroes/compare/consider/music seam, 19 content items) +
  `AirPodsSections.tsx`; the sr-only h1 (the reference's 1px pagetitle pattern); the AirPods Pro 3
  hero + compare column Buy deep-link the working configurator (D12); the consider scroller is
  keyboard-focusable (the axe tier caught the text-only scroller — `scrollable-region-focusable`).
- `[FEAT]` **The Accessories page became the reference's filtered-grid family** (D15):
  `src/lib/accessories-page.ts` (the measured chapternav/gallery/5-tab curated grid/4 value
  props/3-group index-nav seam — 98 content items, the 53-card curated grid extracted live with a
  converter) + `AccessoriesSections.tsx` with a WAI-ARIA tabs implementation (roving tabindex,
  arrow keys); the three catalog-matched cards (AirTag 4 pack · AirPods Pro 3 · MagSafe Charger
  (1m)) derive their prices from this clone's catalog — the reference's S$149/S$59 strings are
  NOT quoted where they contradict it (D10).
- `[CHORE]` Route titles: store+airpods → "AirPods", store+accessories → "Accessories" (the two
  non-"Shop X" page families; h1-agreement holds). `INFO_TITLES` gained the two seams' info
  labels — the sitemap grew 337 → 389 routes / 364 info pages. `PRODUCT_ALIASES` gained
  "MagSafe Charger (1m)". Counts as landed: unit 12/130 → **14/147**, e2e 45 → **50** (35 pins +
  15 axe — both new pages scan WCAG 2 A+AA clean), sitemap 337 → **389**, build 349.26 kB →
  **382.22 kB / 109.12 kB gzip** (CSS 37,986 B/579 rules → 45,806 B/675 rules), screenshots
  20 → 24.

#### Revision Block — v1.9 (the session-10 category-shelves + router-cap cycle)

- `[SR]` The session-10 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-10 section)
  re-verified the pulled tree (e5bbdc2) — baseline gates exactly as documented (11/119 unit ·
  42/42 e2e · 45/45 smoke · 204 routes · 322.34 kB) — plus a read-only audit (**1 HIGH + 1
  MEDIUM + 3 LOW + 8 INFO**; the HIGH: nine session-9 rail cards linked to info slugs the
  router's 60-char cap 404'd — silent dead links every gate was green against) and a
  live-parity sweep: the clone's mobile navigation re-measured working at 390×844, all eleven
  reference flyout models re-extracted and re-diffed via a committed Vite ssrLoadModule
  harness (`scripts/flyout-diff.mjs`) — all match.
- `[FIX]` **The router's info-slug cap rose 60 → 130** (S10-1, RED first): the longest measured
  label slugifies to 126; the boundary is pinned in `router.test.ts` (126 routeable, 131
  404s) and every content seam's spec now round-trips its generated hrefs through
  `parseHash` (the M-1 drift guard — content, sitemap and router can never drift silently
  again). The editorial chevron inherits the card theme on dark cards (the session-9
  eyebrow fix, completed for the chevron).
- `[FEAT]` **The six device category pages' measured shelf models landed** (the session-9
  log's named next surface): a new pure seam `src/lib/category-rails.ts` (360 lines) —
  mac 7 shelves · ipad 7 · iphone 6 · watch 8 · vision 7 · home 5 (233 measured cards; the
  reference's 30 model cards replaced by the clone's 9 catalog products per **D12**, the
  honesty rule: a card with a price and a Buy pill must be a product the clone can
  configure and sell — measured per-product tags like "NEW 14” WITH M6" carry over) + the
  `CategoryShelves` rendering in `StoreRails.tsx` (the measured "All models." product-card
  anatomy: 400×500, name/tag at top, art mid, price bottom-left, the 56×36 #0071e3
  Buy pill bottom-right **deep-linking the working configurator** (`?buy`) — the superset
  play; the vision hero renders at the measured 646×500) + editorial-wide (480×500),
  editorial-short (313×240) and editorial-short-wide (480×240) card variants. The
  airpods/accessories pages keep their pinned structure (**D13**: their reference pages
  are different families — a marketing page and a filtered grid). `CATEGORY_RAIL_INFO_LABELS`
  joins the `INFO_TITLES` derivation — the sitemap grew 204 → 337 routes, all from the seam.
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit
  **12 files / 130 tests** · build **349.26 kB / 102.71 kB gzip** (CSS 37,986 bytes /
  579 rules) · e2e **45/45** (32 pins + 13 axe scans, incl. the new `#/store/mac` scan) ·
  smoke 45/45, zero console errors. Live verification: all six category pages render their
  shelves; the Buy pill opens the configurator focused; the reference's duplicated
  CONTINUITY card (measured, shipped twice on the reference's iPhone page) renders without
  key collisions.
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT swept in lockstep (counts 11/119 →
  12/130 unit, 42 → 45 e2e, 204 → 337 routes / 179 → 312 info pages, 322.34 → 349.26 kB,
  CSS 35,782 → 37,986 bytes); the audit's stale-doc LOWs fixed (PAD §11 line counts, the
  SKILL Appendix B session title); the 20-shot screenshot family re-captured
  (+19/+20 the category shelves); `scripts/flyout-diff.mjs` committed as the standing
  drift harness; worklog Task 122.

#### Revision Block — v1.8 (the session-9 store editorial-rails cycle)

- `[SR]` The session-9 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-9 section)
  re-verified the pulled tree (af88a0d) — baseline gates exactly as documented (10/108 unit ·
  40/40 e2e · 45/45 smoke · 156 routes · 310.71 kB) — plus a read-only audit (0
  CRITICAL/HIGH/MEDIUM; 1 LOW + 5 INFO) and a live-parity sweep: the clone's mobile navigation
  re-measured working at 390×844, **all eleven reference flyout models re-extracted from the
  live DOM and programmatically re-diffed against `flyoutSections()` — all match** (a rebuilt
  Vite ssrLoadModule harness), hero/promo/chip-row/category-h1 surfaces re-measured matching,
  and the reference's `/sg/store` measured in full for this cycle's feature.
- `[FEAT]` **The store index's seven editorial rails landed** (the session-8 log's named
  next-cycle surface): a new pure seam `src/lib/store-rails.ts` (253 lines — 7 rails × the
  measured header/subhead/card model; `railCardHref` applies the flyout `familyLink` rule —
  exact catalog-name match (plus a documented alias map for the reference's variant
  spellings/annotations) routes to product pages, everything else to info pages;
  `productPriceLabel` derives `From S$X`/`S$X` from THIS clone's catalog — deviation D10) +
  `src/components/StoreRails.tsx` (98 lines) rendering the measured rail anatomy (400×500
  white product cards with a 28px/600 name, 313×500 accessory cards, theme-coloured editorial
  cards with the reference's measured bg/fg pairs; 28px/600 burgundy `#810831` rail headers;
  20px gaps, a horizontal snap scroller, a 119px rail rhythm) + the F-14 seasonal top band + bottom Quick Links (5
  measured labels; AirPods routes to the clone's category page). The store index now follows
  the reference's measured order (h1 → quick links → chips → rails) with the superset
  product grid below ("All products." + the sort control); category pages keep their pinned
  structure. `slugify` moved to `src/lib/slug.ts` (9 lines) so the seam shares the grammar
  without a module cycle; `RAIL_INFO_LABELS` joins the `INFO_TITLES` derivation — the
  sitemap grew 156 → 204 routes, all from the seam.
- `[FEAT]` The axe tier drove a real fix on the new markup: the rail-card eyebrow's
  `#424245` (measured on the reference's white product cards) failed contrast on the dark
  editorial cards — editorial eyebrows now inherit the card theme's fg colour.
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit
  11 files / 119 tests (the 11-test `store-rails` spec, RED first) · build 322.34 kB / 97.42 kB
  gzip (CSS 35,782 bytes / 553 rules) · e2e 42/42 (30 pins + 12 axe scans; +2 rail pins) ·
  smoke 45/45, zero console errors. The rails verified live on both the dev server and the
  built artifact; mobile rails re-checked at 390×844 (no horizontal overflow — pinned).
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT swept in lockstep (counts 10/108 →
  11/119 unit, 40 → 42 e2e, 156 → 204 routes, 310.71 → 322.34 kB, CSS 33,720 → 35,782
  bytes); the audit's stale PAD §11 row fixed (ErrorBoundary 51 → 67); the 18-shot
  screenshot family re-captured (+18-desktop-store-rails.png); worklog Task 121.

#### Revision Block — v1.7 (the session-8 a11y-tier + crash-recovery cycle)

- `[SR]` The session-8 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-8 section)
  re-verified the pulled tree (1a3b13d) — baseline gates exactly as documented (10/105 unit ·
  28/28 e2e · 45/45 smoke · 156 routes) — plus a read-only audit (0 CRITICAL/HIGH; **1 MEDIUM**
  + 5 LOW + 4 INFO) and a fresh agent-browser parity sweep: the clone's mobile navigation
  re-measured working at 390×844 and **all eleven reference flyout models re-extracted from
  the live DOM and programmatically re-diffed against `flyoutSections()` — all match** (the
  Home item's flyout lives in the reference's legacy `globalnav-item-tv` container); the TV+
  gallery rail lazy-loaded into this session's headless render (9/9 titles — closing the
  session-7 environment-limited gap); hero/promo sequences, resting-bar pins, the store chip
  row and the category-page h1 all re-measured matching — zero reference drift.
- `[FIX]` Audit M-1 (the session-7 boundary's real gap): `ErrorBoundary` latched `failed`
  forever — `App.tsx` rendered it unkeyed and the class had no reset, so after one route-render
  crash every in-app navigation kept the fallback until a full reload. The boundary now owns a
  `resetKey` prop (`componentDidUpdate` clears the latch when it changes — the
  react-error-boundary `resetKeys` pattern) and `App.tsx` passes the route path; the spec
  grew the re-arm and re-latch cases (RED observed on both).
- `[FEAT]` **The axe-core e2e tier landed** (the session-7 deferred debt): `@axe-core/playwright`
  (devDependency only — nothing ships in the single-file artifact) + `tests/e2e/a11y.spec.ts`
  scanning WCAG 2 A+AA across ten routes and the mobile resting/menu-open states. Fixes it
  drove: the home page gained the sr-only `<h1>` the reference itself ships
  (`visuallyhidden` "Apple" — the clone says "Apple (Singapore)"), and the TV+ gallery track
  dropped its redundant `ul/li` shell for `div` + `role="tabpanel"` (a `li[role=tabpanel]`
  breaks axe's `list` rule via the role override; no spec pinned the track markup). Two
  measured-reference exclusions are documented in the spec header — the ribbon link
  (#2997ff, no underline, on #1d1d1f — measured live this cycle) and the dimmed inactive
  gallery cards (aria-hidden + 40% opacity by design). Router grammar hardened:
  `#/search/x`, `#/entertainment/x`, `#/support/x` now 404 like their sibling heads.
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit
  10 files / 108 tests · build 310.71 kB / 93.74 kB gzip (CSS 33,720 bytes / 519 rules) ·
  e2e 40/40 (28 pins + 12 axe scans) · smoke 45/45, zero console errors. The sr-only h1,
  the div gallery track and the boundary's resetKey verified live on both the dev server
  and the built artifact.
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT swept in lockstep (counts 10/105 →
  10/108 unit, 28 → 40 e2e, 310.4 → 310.7 kB, CSS 33,654 → 33,720 bytes); the audit's five
  stale-doc spots fixed (§1.2's dead `clsx`/Testing-Library rows, §11/SKILL §5 line counts,
  DEPLOYMENT §1 route counts, §5.3's dead `.button-neutral`, §3's component inventory); the
  17 screenshots re-captured; worklog Task 120.

#### Revision Block — v1.6 (the session-7 robustness + lockstep-integrity cycle)

- `[SR]` The session-7 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-7 section)
  re-verified the pulled tree (9ffb287) — baseline gates exactly as documented (9/102 ·
  27/27 e2e · 45/45 smoke · 156 routes) — plus a read-only audit (0 CRITICAL/HIGH/MEDIUM;
  2 LOW + 5 INFO) and a fresh agent-browser parity sweep: the clone's mobile navigation
  re-measured working at 390×844 and **all eleven reference flyout models re-extracted from
  the live DOM and programmatically re-diffed against `flyoutSections()` — all match**;
  hero and promo sequences also match (the reference's TV+ gallery rail did not lazy-load
  into this session's headless render — parity rests on the session-4/5/6 extractions
  plus the clone's own e2e gallery pins).
- `[FIX]` Audit fixes: the `README.md` Quick-start e2e count drift (26 → the live count);
  the holiday play/pause button no longer carries `aria-pressed` (the flipping label is
  the single state channel — the gallery's pattern, pinned by the extended home e2e);
  `BagSummary` moved from `pages/BagPage.tsx` to `components/BagSummary.tsx` (the
  page→page import is gone — the session-5/6 sharing pattern applied to the last
  straggler).
- `[FEAT]` `ErrorBoundary` (`src/components/ErrorBoundary.tsx`) wraps `RouteView` so a
  render throw degrades to a graceful in-shell fallback (home + reload affordances)
  instead of a blank root — the deferred debt from sessions 5+6, now landed with the
  repo's first render-level component spec (`ErrorBoundary.test.tsx`, React 19 `act` in
  jsdom — the test posture gains the component tier in §7.1). Coverage pins added: the
  ghost-product `?buy` 404 focus path (e2e), the back/forward popstate focus path
  (appended to the in-app Buy CTA e2e), and the unknown-choice-id bag-line case (unit).
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit
  10 files / 105 tests · build 310.4 kB / 93.7 kB gzip (CSS 33,654 bytes / 518 rules) ·
  e2e 28/28 · smoke 45/45, zero console errors. Live on the dev server: the holiday
  button flips labels with no `aria-pressed`; the bag + checkout ledgers render; the
  ghost `?buy` route shows not-found with focus on `<main>`.
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT swept in lockstep (counts 9/102 →
  10/105 unit, 27 → 28 e2e, 309.3 → 310.4 kB, CSS 33,212 → 33,654 bytes); the 17
  screenshots re-captured; worklog Task 119.

#### Revision Block — v1.5 (the session-6 re-verification + grammar-hygiene cycle)

- `[SR]` The session-6 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-6 section)
  re-verified the pulled tree (6a3f2be) — baseline gates exactly as documented (9 files/99
  unit → after the fixes 9/102 · 27/27 e2e · 45/45 smoke · 156 routes) — plus a read-only
  audit (0 CRITICAL/HIGH/MEDIUM; 2 LOW + 4 INFO) and a fresh agent-browser parity sweep:
  the clone's mobile navigation re-measured working at 390×844 and **all eleven reference
  flyout models re-extracted from the live DOM and programmatically re-diffed against
  `flyoutSections()` — all match** (headings + link sets, NBSP-normalized); nav order,
  hero/promo sequences and the TV+ gallery titles also match. No reference drift found.
- `[FIX]` Audit fixes: the shell's navigation focus reset no longer steals focus from the
  Configurator's heading on in-app `?buy` deep links (`App.tsx` gates the scroll+focus
  reset on `!(route.name === "product" && hasBuyParam(hash))` — a defect that was real on
  the production artifact and masked on the dev server by StrictMode's double effect
  invocation; pinned by the new store-flow e2e "in-app Buy CTA keeps the configurator
  heading focused"); the bag-line summary grammar extracted into the tested
  `bagLineSummary()` seam in `src/lib/cart.ts` (option-less products render "Qty n" with
  no stray leading "·"); the duplicated `ORDER_NO` regex deduped (exported from
  `router.ts`, imported by `StaticPages.tsx`). The holiday tile's random lazy initializer
  was accepted as-is (React's documented CSR idiom; it carries the reference's 4-colourway
  variety) — decision recorded in the remediation plan.
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit 9
  files / 102 tests · build 309.3 kB / 93.2 kB gzip (CSS 33,212 bytes / 501 rules) · e2e
  27/27 · smoke 45/45, zero console errors. Live on the dev server: the bag popover line
  for an option-less product reads "AirTag (4 Pack) / Qty 1" (no stray separator); the
  in-app Buy CTA leaves `#configure-heading` focused; the support-page order lookup
  unchanged.
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT swept in lockstep (counts 9/99 →
  9/102 unit, 26 → 27 e2e, 309.2 → 309.3 kB, CSS 33,214 → 33,212 bytes); the 17
  screenshots re-captured; worklog Task 118.

#### Revision Block — v1.4 (the session-5 verification + hygiene cycle)

- `[SR]` The session-5 cycle (2026-11-28, `docs/REMEDIATION_PLAN.md` session-5 section)
  re-verified the pulled tree (4390746) — baseline gates exactly as documented — plus a
  read-only audit (0 CRITICAL/HIGH/MEDIUM; 2 LOW + 4 INFO, 13/14 anchors PASS) and a fresh
  agent-browser parity sweep: the clone's mobile navigation re-measured working at 390×844 and
  **all eleven reference flyout models re-extracted from the live DOM and programmatically
  diffed against `flyoutSections()` — all match** (NBSP-normalized); nav order, hero/promo
  sequences and the TV+ gallery titles also match. No reference drift found this cycle.
- `[FIX]` Audit fixes: `routeTitle()` extracted from `App.tsx` into the tested
  `src/lib/route-title.ts` seam and now uses `STORE_CATEGORY_LABELS` (the tab title and the
  store h1 agree — "Shop Apple Watch"); `hasBuyParam()` in `router.ts` owns the `?buy`
  grammar exactly (URLSearchParams, not substring — `?buyfoo`/`?q=buy` are not the deep
  link); the dead `.button-neutral`/`.section-ribbon-host` CSS rules deleted; `aria-controls`
  on the nav icon buttons, desktop nav links and mobile accordion rows now exist only while
  the referenced panel is mounted; the duplicated bag-line `<li>` extracted into
  `components/BagLineRow.tsx` (BagLineRow + BagLineList) consumed by the bag popover and the
  checkout aside. The PAD §7.1 stale table (7/62, desktop 7) corrected to the live counts.
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit 9
  files / 99 tests · build 309.2 kB / 93.2 kB gzip (CSS 33.2 kB / 501 rules) · e2e 26/26 ·
  smoke 45/45, zero console errors. Live on the dev server: the watch store tab title reads
  "Shop Apple Watch - Apple (Singapore)" matching its h1; the `?buy` deep link scrolls to and
  focuses the configurator heading; aria-controls is absent while panels are closed and
  present while open.
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL swept in lockstep (counts 8/86 → 9/99 unit,
  25 → 26 e2e, 309.6 → 309.2 kB, CSS 33,322/503 → 33,214/501); the 17 screenshots
  re-captured; worklog Task 117.

#### Revision Block — v1.3 (the session-4 store-surface parity cycle)

- `[SR]` The session-4 cycle (2026-11-27 night, `docs/REMEDIATION_PLAN.md` session-4 section) ran
  the standing verification on the pulled tree (7b8a3ec) — baseline gates exactly as documented —
  plus a read-only audit (0 CRITICAL/HIGH/MEDIUM; 2 LOW + 8 INFO, 13/13 anchors PASS) and a
  fresh agent-browser sweep of all eleven reference flyouts, the mobile bar/menu, the /sg/store
  chip row and the category-page h1. Measured deltas: the live reference had RESTRUCTURED its
  Home flyout into the full three-section category model (Explore Home / Shop Home / More from
  Home, 16 links), its Explore sections list the full product family per category (Mac: MacBook
  Neo/Air/Pro/iMac/mini/Studio/Displays; iPhone: Duo/18 Pro/Air/17/17e/16; iPad: Pro/Air/iPad/
  mini/Pencil/Keyboards; Watch: Series 12/Ultra 4/SE 3/Nike/Hermès; AirPods: 5/Pro 3/Max 2), and
  its store chip row uses full-form labels in iPhone-before-iPad order with an AirTag chip;
  category pages carry full-form h1s ("Shop Apple Watch").
- `[FIX]` `flyoutSections()` re-modeled: the Home case to the measured three-section structure;
  the five device categories' Explore rows to the reference's family labels routed via a
  `familyLink()` helper (labels matching a catalog product route to its product page — MacBook Pro,
  iPad, iPhone Duo, iPhone 18 Pro, Apple Watch Series 12, AirPods Pro 3 — all others to info
  routes; **D6 revised**: catalog-only products stay reachable via the store pages, one click
  deeper). New `STORE_CHIPS` seam (order, full-form labels, AirTag chip → `#/info/airtag`);
  `StorePage` renders the seam's chips and the full-form category h1. `routeHref.productBuy()`
  factory added; `home-content.ts`/`Tile.tsx` hrefs now all factory-built with a new
  `home-content.test.ts` (the module was the only untested `src/lib` seam). Audit LOW-1 fixed:
  checkout phone normalization strips only an explicit `+65` (a bare `65`-leading 8-digit
  number survives). INFO closes: `StaticPages` uses the seam's `slugify()`; `tests/**/*.mjs`
  (the smoke battery, now JSDoc-typed) under the `typecheck:tests` gate; the cart reducer
  returns the same reference on rejected actions; the sitemap test sorts with `localeCompare`.
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit 8 files /
  86 tests · build 309.6 kB / 93.2 kB gzip (CSS 33.3 kB / 503 rules) · e2e 25/25 · smoke 45/45,
  zero console errors. Live on the dev server: the Home flyout renders the reference's 3-section
  16-link model; the Mac flyout the 10-link Explore with family rows; the mobile Home accordion
  expansion carries 16 sub-links at 39px; the store chip row matches the measured order and the
  watch-category h1 reads "Shop Apple Watch". Sitemap regenerated: 156 routes / 131 info pages.
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/reference-investigation swept in lockstep (counts
  7/71 → 8/86 unit, 128 → 156 routes); the stale §7 counts (7/62, 24 tests) this cycle's audit
  caught were corrected; 17 screenshots under `docs/screenshots/` (the standing 13 + the Home
  flyout, the Mac family rows, the mobile Home expansion, the store-watch page);
  `scripts/capture-screenshots.sh` extended; worklog Task 116.

#### Revision Block — v1.2 (the session-3 full-sweep content-model cycle)

- `[SR]` The session-3 cycle (2026-11-27 late, `docs/REMEDIATION_PLAN.md` session-3 section) ran
  the standing verification on the pulled tree (9841cb1) — baseline gates exactly as documented —
  plus a read-only audit (0 CRITICAL/HIGH; 1 MEDIUM, 3 LOW, 6 INFO) and an agent-browser
  full-sweep of **all eleven** reference flyouts (session 2 captured Store/Mac/iPhone/Support
  only). Measured deltas: the live reference had grown an Entertainment flyout (Explore
  Entertainment + Support), a single-Quick-Links Home flyout, a two-section Accessories flyout,
  a seasonal `Shop Gifts` store label, a 9-row (no Home) Explore Support, and per-category
  More-from label drift (Wallet, Pay; watchOS 27; visionOS 27; iPadOS 27; Apple Creator Studio;
  Education; Hearing Health; Apple Watch Straps; Book a Demo; Apple Vision Pro for Enterprise…).
- `[FIX]` `flyoutSections()` rewritten to the live-measured per-category structures (tests RED
  first — `site-content.test.ts` 9 → 18 tests pinning structures, label lists, the routeHref
  grammar and the no-dead-slugs invariant); `INFO_TITLES` now derives only from links that route
  to `#/info/` — the nine store-routed footer labels stop seeding orphan routes (audit LOW-2);
  `scripts/build-sitemap.mjs` resolves `VITE_SITE_URL` via Vite `loadEnv` so the documented
  `cp .env.example .env` flow stamps the base (audit MEDIUM-1 — the shell env still wins);
  dead `src/utils/cn.ts` deleted with the unused `clsx`/`tailwind-merge` deps (LOW-1); mobile
  accordion sub-links carry `py-2` touch padding (≈39px hit area, reference 33px — LOW-3).
- `[VERIFY]` Full gate green after the change: lint 0 errors · typecheck clean ×2 · unit 7 files /
  71 tests · build 307.1 kB / 92.3 kB gzip (CSS 32.1 kB / 489 rules) · e2e 25/25 · smoke 45/45,
  zero console errors. Live on the dev server: the Entertainment flyout renders the reference's
  two-section content (10 links), the Home flyout its 5-link Quick Links, all 11 mobile rows
  carry expand buttons, and the sub-links measure 39px. Sitemap regenerated: 128 routes
  (103 info pages). `.env`-file base verified by a custom-origin run
  (`https://envfile-test.example.org` stamped into both files).
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/reference-investigation/DEPLOYMENT swept in lockstep
  (counts 7/62 → 7/71 unit, 24 → 25 e2e, 123 → 128 routes); 13 screenshots under
  `docs/screenshots/` (the standing 10 + the Entertainment flyout, the iPhone flyout and the
  mobile Entertainment expansion); `scripts/capture-screenshots.sh` added (reproducible captures);
  worklog Task 115.

#### Revision Block — v1.1 (the session-2 live-parity pass)

- `[SR]` The session-2 cycle (2026-11-27 evening, `docs/REMEDIATION_PLAN.md` session-2 section)
  re-audited the remediated tree (0 CRITICAL/HIGH findings) and ran an agent-browser live-parity pass
  against `https://www.apple.com/sg/` at 1440×900 and 390×844. Measured deltas: the reference's mobile
  bar (logo flush left; Search + Bag + hamburger flush right — measured x=0/246/294/342, 48px targets),
  its two-level accordion mobile menu, and the desktop flyouts' three-section structure
  (Explore/Shop/More-from; Store: Shop/Quick Links/Special Stores; Support: Explore Support/Get
  Help/Helpful Topics). Parity confirmed for gallery autoplay (dwell ≈4.16 s) and the holiday animation.
- `[FIX]` `src/lib/site-content.ts` gained the tested `flyoutSections()` seam — the reference's
  three-section content model with informational labels joining the `INFO_TITLES` derivation; the
  sitemap route set grew 82 → 123 (derived, never hand-listed). `GlobalNav` restructured: mobile bar
  per the live measurements, accordion mobile menu (top rows navigate; expand buttons reveal the
  flyout content; independent toggles per the footer-accordion convention), desktop flyouts render
  the three sections (24px/600 links, 12px #86868b headings — reference-measured). `renderRobots()`
  joined the sitemap seam: `npm run sitemap` now writes BOTH `sitemap.xml` and `robots.txt` from one
  `VITE_SITE_URL` (the prior generator silently left the robots `Sitemap:` line at localhost while
  `.env.example` claimed otherwise — audit MEDIUM-1, fixed). Unused `@testing-library/*` devDeps
  removed; `tsconfig.tests.json` now covers `scripts/**/*.mjs` (allowJs + checkJs, verified clean);
  the gallery/duo e2e waits converted from fixed sleeps to state-based polling.
- `[VERIFY]` Full gate green after the restructure: lint 0 errors · typecheck clean ×2 · unit 7 files /
  62 tests · build 305.5 kB / 92.4 kB gzip (CSS 32.1 kB / 489 rules) · e2e 24/24 · smoke 45/45, zero
  console errors. Mobile bar geometry re-measured on the dev server at 390×844 — byte-equal to the
  live reference's button positions (logo x=0 w=48, Search x=246, Bag x=294, Menu x=342, all 48px).
- `[CHORE]` README/AGENTS/CLAUDE/PAD/SKILL/reference-investigation swept in lockstep (counts 6/50 →
  7/62 unit, 21 → 24 e2e, 82 → 123 routes); 10 screenshots re-captured under `docs/screenshots/`;
  worklog Task 114.

#### Revision Block — v1.0 (the remediation of the `sonnet 5.5 v1` code-drop)

- `[SR]` The repo's `main` carried a wholesale code replacement (commit `eb47784`,
  "sonnet 5.5 v1") that transplanted this React 19 + Vite 7 + Tailwind v4 SPA over the
  previous Next.js/ElyBeauty tree **while leaving the old app's infrastructure files in
  place**. The audit (2026-11-27, `docs/REMEDIATION_PLAN.md`) found the build and dev
  server broken by the stale `postcss.config.mjs`, the vendored `skills/` folder inside
  Vite's dependency scan and Tailwind v4's content scan (136 kB of prose-leaked CSS,
  23 MB of dead ElyBeauty imagery shipping to `dist/`), a dead Playwright config aimed
  at the old app's spec tree, no ESLint gate, no sitemap/robots/OG SEO surface, and a
  four-document set (AGENTS/CLAUDE/PAD/DEPLOYMENT) describing the previous application.
- `[FIX]` Remediation (TDD where assertable): stale configs and dead assets removed
  (`postcss.config.mjs`, `next.config.ts`, `prisma/`, `scripts/` remnant, `public/images/`,
  `tsconfig.tests.json`); `vite.config.ts` gained `optimizeDeps.entries` + watch scoping;
  `src/index.css` gained the full `@source not` exclusion set (measured: CSS 136,456 →
  31,632 bytes, rules 1,885 → 476; build 4.7 s → 1.3 s; `dist/index.html` 404.7 →
  301.5 kB after the SEO meta); ESLint 10 flat config + gate scripts landed in `package.json`; Playwright
  was re-anchored to the production build (3 spec files, 21 tests, `vite preview` on
  `127.0.0.1:4173`); the sitemap seam (`src/lib/sitemap.ts`, 6 tests) + generator
  (`scripts/build-sitemap.mjs`, 82 routes) + `robots.txt` + OG/JSON-LD landed; `.env.example`
  was rewritten to match the codebase (zero app-env reads).
- `[VERIFY]` Full gate green after remediation: `lint` 0 errors · `typecheck` clean ·
  `typecheck:tests` clean · unit 6 files / 50 tests · `build` succeeds · e2e 21/21 ·
  smoke 45/45 with zero console errors. Mobile navigation re-measured on the running
  dev server at 390×844 (menu geometry, typography, navigation, close-on-navigate all
  correct — no Tailwind v4 display-toggling defect; the menu mounts via React state).
  PostgreSQL 17 installed rootless per `docs/setup_pg_z.sh` (accepting connections at
  `postgresql://postgres:postgres@127.0.0.1:5432/app_db`).
- `[CHORE]` This document, `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/DEPLOYMENT.md`,
  `apple-storefront-clone_SKILL.md`, `docs/reference-investigation.md` (ledger refresh),
  `worklog.md` and `docs/screenshots/` rewritten/created for the remediated tree;
  `docker-compose.yml` adapted from the nordhem sample to this repo's PG contract.

---

## Table of Contents

1. [System Overview & Decisions](#1-system-overview--decisions)
2. [High-Level System Topology](#2-high-level-system-topology)
3. [Application Architecture](#3-application-architecture)
4. [Data Architecture](#4-data-architecture)
5. [Design System Reference](#5-design-system-reference)
6. [Security Architecture](#6-security-architecture)
7. [Testing Strategy](#7-testing-strategy)
8. [Build & Deployment](#8-build--deployment)
9. [Developer Handbook](#9-developer-handbook)
10. [Known Issues & Outstanding Tasks](#10-known-issues--outstanding-tasks)
11. [Key Files Reference](#11-key-files-reference)
12. [Glossary](#12-glossary)

---

## 1. System Overview & Decisions

### 1.1 Document Metadata & Purpose

This PAD is the single source of truth for the remediated `apple-storefront-clone`
codebase. Use it when onboarding, debugging, extending, auditing, or replicating
this application. New engineers: read §1–§3 first. Debugging: start at §3.3 and
AGENTS.md "Traps". Deploying: §8 plus `docs/DEPLOYMENT.md`.

### 1.2 Technology Stack Summary

| Layer | Technology | Version (pinned) | Key Rationale |
|---|---|---|---|
| UI runtime | React | 19.2.6 | Function components + hooks; the reference-parity interactions (flyouts, gallery, configurator) need no SSR |
| Language | TypeScript | 5.9.3, strict, `noUnusedLocals/Parameters` | The domain seam (`src/lib/*`) is pure and fully typed; strictness is the contract |
| Build tool | Vite | 7.3.7 | Fastest single-page toolchain; `vite-plugin-singlefile` 2.3.0 inlines the whole app into one `dist/index.html` |
| CSS engine | Tailwind CSS | 4.1.17 via `@tailwindcss/vite` | CSS-first v4: tokens in `@theme`, no JS config, Oxide-speed builds |
| Unit tests | Vitest | 4.1.12 (jsdom 29.1.1) | Same Vite pipeline and `@/` alias as the app; zero-config jsdom |
| E2E tests | Playwright | 1.65.1 (`@playwright/test`) | Chromium + iPhone 13 device emulation against the production build |
| DOM testing | React 19 `act` + `react-dom/client` directly | 19.2.6 | Component-level specs render via `createRoot`/`act` in jsdom (no Testing Library dependency — removed in session 2 as unused) |
| Lint | ESLint | 10.15.0 flat config + typescript-eslint 8.74.0 | Flat config ignoring the vendored prose folders |
| Package manager | npm | lockfile `package-lock.json` | One lockfile, one manager — the reproducibility rule |
| A11y scans | @axe-core/playwright | ^4.14.1 (devDep) | The e2e a11y tier scans WCAG 2 A+AA; nothing ships in the single-file artifact |
| Local DB (optional) | PostgreSQL | 17 (rootless) or docker `postgres:17-alpine` | The repo family's documented local environment; this SPA does not connect to it |

No backend, no ORM, no auth, no payment provider, no external services at runtime.

### 1.3 Architecture Decision Records (ADRs)

**ADR-001: Single-page React 19 app built by Vite into one self-contained HTML file.**
- **Context:** The clone must run from `file://`, any static host, and the repo's own
  tooling without a Node server (the previous tree was Next.js 16 with Prisma + SQLite).
- **Decision:** React 19 + Vite 7 + `vite-plugin-singlefile` 2.3.0; the build output is
  exactly `dist/index.html` (~306 kB, ~92 kB gzip).
- **Rationale:** Education/parity artifact, not a service; single-file keeps the
  deployment story trivial and the artifact auditable.
- **Consequences:** No SSR, no server-side metadata, no `next/*` infrastructure; SEO
  posture is bounded by ADR-007. All state is client-side.
- **Alternatives rejected:** Next.js (the prior app — deleted precisely because a
  storefront clone does not need a server); plain static HTML (no componentization).

**ADR-002: Hash-based routing.**
- **Context:** A single-file artifact with no server rewrites must handle ~156 routes.
- **Decision:** `src/lib/router.ts` parses `location.hash` (`#/store/mac`,
  `#/product/iphone-18-pro`, `#/search?q=…`); `routeHref.*` factories build every href.
- **Rationale:** Works from `file://` and any static host; no 404-handling server
  needed; hostile input degrades to a typed 404 route instead of a render throw.
- **Consequences:** Search engines collapse routes onto the entry URL (SEO tradeoff
  owned by ADR-007); `App.tsx` owns navigation side-effects (title, scroll reset, focus).
- **Alternatives rejected:** History/path routing (needs a server or rewrites; breaks
  the `file://` guarantee).

**ADR-003: Tailwind CSS v4, CSS-first, with strictly scoped source detection.**
- **Context:** v4 auto-scans every non-ignored text file for class candidates; this repo
  vendors ~50 MB of skills/docs prose full of class-shaped tokens.
- **Decision:** Tokens in `@theme` in `src/index.css` (SF Pro stacks, ink/canvas/link
  colors, custom `tablet`/`nav`/`wide` breakpoints); component CSS in
  `@layer components`; `@source not` excludes skills/, docs/ and root prose; Vite's
  scanner pinned to `index.html` via `optimizeDeps.entries`.
- **Rationale:** Measured — unscoped scanning leaked 105 kB of dead CSS (1,885 rules
  vs 476 real) and broke the dev dependency scan on `skills/**/reference.html`
  importing `three`; scoping shrank the build 4.7 s → 1.3 s.
- **Consequences:** New root-level prose files must join the `@source not` set.
- **Alternatives rejected:** JS `tailwind.config.js` (v3 pattern; unnecessary in v4);
  deleting the vendored folders (they are the operator's reference library).

**ADR-004: Pure domain seam + in-memory store; no persistence.**
- **Context:** The reference is a marketing page; the superset (store, bag, checkout)
  must stay demo-honest and testable.
- **Decision:** All logic in `src/lib/*` (catalog, cart reducer, router, money, checkout
  validation, content, sitemap); the single shared store is
  `src/context/BagContext.tsx` (React context + reducer, in-memory only).
- **Rationale:** The seam is unit-testable without rendering (105 tests, incl. the
  one render-level component spec); "no backend,
  nothing transmitted" is an explicit documented deviation, not an accident.
- **Consequences:** Bag/order state resets on reload (documented limitation).
- **Alternatives rejected:** localStorage persistence (silently changes the privacy
  story of a demo that claims it stores nothing).

**ADR-005: Original SVG art only.**
- **Context:** Apple's photography/video is proprietary.
- **Decision:** `src/components/ProductArt.tsx` ships original inline SVG art per
  product; gradients replace the TV+ gallery backdrops; links point to `tv.apple.com/sg`.
- **Rationale:** Legal posture for an unaffiliated educational clone; keeps the
  single-file build lean.
- **Consequences:** Visual fidelity of tiles is "same language", not pixel-identical
  media; the parity dossier pins tokens instead of media.

**ADR-006: Three-tier test suite against the production artifact.**
- **Context:** The dev server is not the build; parity claims must be executable.
- **Decision:** Vitest for the seam + the one render-level component spec (108 tests
  at the session-8 measurement); Playwright against
  `npm run build && vite preview --host 127.0.0.1` (40 tests: tokens,
  mobile-navigation state machine, store flow incl. hostile routes, axe-core
  WCAG 2 A+AA scans); the exhaustive
  52-assertion `file://` smoke battery as the parity net.
- **Rationale:** The token assertions ARE the parity evidence; the mobile spec pins
  the v4 display-utility trap class; hostile-route assertions pin XSS-as-text.
- **Consequences:** `npm run test:e2e` costs ~60 s (build included; the axe
  tier added ~25 s); acceptable for
  the gate.
- **Alternatives rejected:** Component-mount tests as the main tier (seam-first is
  faster and the DOM contracts are already covered by e2e).

**ADR-007: SEO posture — generated sitemap, honest hash-route caveat.**
- **Context:** Hash routes collapse to one URL for crawlers (ADR-002 consequence).
- **Decision:** `src/lib/sitemap.ts` enumerates the real route set (204 URLs at the
  session-9 measurement — the session-9 store-rail info labels joined the derivation) from the
  live catalog and footer map (tested, never hand-maintained);
  `scripts/build-sitemap.mjs` regenerates `public/sitemap.xml` against
  `VITE_SITE_URL`; `robots.txt`, OG/Twitter meta and JSON-LD ship in the entry HTML.
- **Rationale:** The route set stays tool-visible and future path-routing-ready
  without pretending the SPA has per-route SEO parity.
- **Consequences:** Deployments must point `robots.txt`'s Sitemap line and OG/canonical
  at their own origin (documented in DEPLOYMENT.md §3).

**ADR-008: Vendored `skills/` and `docs/` are out of every toolchain.**
- **Context:** The operator's standing contract: those folders are reference prose,
  excluded from checking, testing and compilation.
- **Decision:** Excluded from ESLint, TypeScript, Vitest, Playwright, Tailwind
  (`@source not`) and Vite's dep scan (`optimizeDeps.entries`). AGENTS.md owns the
  enforcement checklist.
- **Rationale:** Un-scoped, they broke the build (ADR-003 evidence) and would keep
  doing so via any config that reintroduces scanning.

---

## 2. High-Level System Topology

```text
Browser (Chromium/Firefox/Safari — headless Chromium is the verified one)
  │
  │  HTML + inlined JS + inlined CSS  (dist/index.html — one file, no network beyond itself)
  ▼
┌─────────────────────────────────────────────────────────────┐
│ React 19 SPA                                                 │
│  App.tsx ─ GlobalNav / pages / Footer                        │
│  hash router (src/lib/router.ts) ──> route switch            │
│  BagContext (in-memory)                                      │
│  pure seam: src/lib/* (catalog, cart, money, checkout, …)     │
└─────────────────────────────────────────────────────────────┘
  │  no outbound calls; no persistence; nothing transmitted

Static serving: file://, vite preview, or any static host (DEPLOYMENT.md)

Optional local environment (repo family standard, unused by the SPA):
  PostgreSQL 17 — rootless (docs/setup_pg_z.sh) or docker compose
  postgresql://postgres:postgres@127.0.0.1:5432/app_db
```

Runtime characteristics: zero network after load; all interactions are
client-side state; the only external links are the footer/store destinations
marked as external in the dossier.

---

## 3. Application Architecture

### 3.1 The Layer Model

```
Layer 0: Entry        index.html + main.tsx — mounts App under StrictMode. Rule: no logic here.
Layer 1: Composition  App.tsx (route switch + navigation side-effects), pages/* — one file per route.
                     Rule: pages compose components and the seam; they own no domain logic.
Layer 2: Components   components/* (GlobalNav, SearchPanel, Tile, EntertainmentGallery,
                     Footer, ProductArt, ProductCard, Ribbon, Icons, PageShell,
                     ErrorBoundary, BagLineRow, BagSummary). Rule: presentational +
                     local UI state (panels/flyouts); interaction effects (in-view, media) via hooks/.
Layer 3: Shared state context/BagContext.tsx — the ONE store. Rule: in-memory only.
Layer 4: Domain seam  src/lib/* — pure, typed, unit-tested. Rule: no React imports.
Layer 5: Design system src/index.css — @theme tokens + @layer components. Rule: utilities win
                     the cascade over component CSS; prose folders excluded via @source not.
```

**Golden Rule:** logic that needs a test lives in Layer 4; everything above it is
rendering and wiring. A behavior change that cannot be pinned in Layer 4 or an e2e
spec is not done.

### 3.2 Annotated Directory Structure

```text
apple-storefront-clone/
├── index.html                  ← entry HTML; SEO meta + JSON-LD live here
├── package.json                ← gate scripts (lint/typecheck/test/build/e2e/smoke/sitemap/gate)
├── vite.config.ts              ← react + @tailwindcss/vite + singlefile; dep-scan scoped to index.html
├── vitest.config.ts            ← jsdom environment, src/**/*.test.{ts,tsx}
├── playwright.config.ts        ← 2 projects (desktop 1440×900, mobile iPhone 13) over vite preview
├── eslint.config.mjs           ← ESLint 10 flat config; skills/docs ignored
├── tsconfig.json / tsconfig.tests.json ← strict app config / tests+configs+scripts config
├── docker-compose.yml          ← optional PG 17 (loopback-bound) for the local environment
├── src/
│   ├── main.tsx                ← createRoot mount
│   ├── App.tsx                 ← route switch, document.title, scroll/focus reset, skip link
│   ├── index.css               ← Tailwind v4 @theme tokens + @layer components CSS
│   ├── components/             ← GlobalNav (flyouts + mobile accordion menu), SearchPanel, Tile,
│   │                             EntertainmentGallery, Footer, ProductArt (SVG art),
│   │                             ProductCard, Ribbon, Icons, PageShell, ErrorBoundary
│   │                             (page-level render guard), BagLineRow, BagSummary,
│   │                             StoreRails (the editorial rails + F-14 top band/bottom section +
│   │                             the category shelf family), AirPodsSections (the
│   │                             marketing-page family), AccessoriesSections (the
│   │                             filtered-grid family, WAI-ARIA tabs), MarketingSections
│   │                             (the nav-main marketing family: chapternav/line-up/
│   │                             value-props/cards/accordion/directory/statement),
│   │                             GotoSections (the goto family), EntertainmentSections
│   │                             (the services family), ServiceSections (the per-service
│   │                             family: promo/hero/statements/valueprops/featured/rails/
│   │                             standalone-rails/devices/features/band/FAQ/cross-sell/
│   │                             partners/closing), MarqueeRail (the shared marquee state
│   │                             machine — the session-18 extraction used by the
│   │                             entertainment hub + all four service pages)
│   ├── pages/                  ← HomePage, StorePage, ProductPage, BagPage, CheckoutPage,
│   │                             ConfirmationPage, SearchPage, StaticPages (info/support/404),
│   │                             MarketingPage (the six nav-main marketing routes),
│   │                             GotoPage (the five goto routes), EntertainmentPage,
│   │                             ServicePage (the two per-service routes)
│   ├── context/BagContext.tsx  ← the ONE store (in-memory bag + last order)
│   ├── hooks/                  ← useRoute (useSyncExternalStore over hashchange), browser.ts
│   │                             (useMediaQuery, usePrefersReducedMotion, useInView)
│   ├── lib/                    ← THE SEAM: catalog, cart, router, money, checkout,
│   │                             home-content, site-content (+flyoutSections), sitemap,
│   │                             route-title, store-rails (the seven measured editorial
│   │                             rails + the F-14 top band/bottom section), category-rails (the six
│   │                             device pages' measured shelves), airpods-page (the
│   │                             marketing page's chapternav/heroes/compare/consider/
│   │                             music), accessories-page (the grid's chapternav/gallery/
│   │                             curated tabs/value props/index nav), marketing-pages (the
│   │                             six nav-main marketing pages' measured models),
│   │                             entertainment-page (the /sg/services/ family: hero,
│   │                             banner, the five service rails with 110 measured cards,
│   │                             the Apple One section, footnotes), service-pages (the
│   │                             per-service family: the measured Apple TV + Apple Books
│   │                             section-sequence models + SERVICE_INFO_LABELS), slug
│   │                             (each with *.test.ts except the 9-line slug module)
├── tests/
│   └── e2e/                    ← home.spec.ts, mobile-navigation.spec.ts, store-flow.spec.ts,
│   │                             marketing.spec.ts, goto.spec.ts, entertainment.spec.ts (the services family),
│   │                             service-pages.spec.ts (the per-service family),
│   │                             a11y.spec.ts (the axe-core scan tier),
│   │                             smoke.mjs (the 210-assertion file:// battery)
├── scripts/
│   └── build-sitemap.mjs       ← regenerates public/sitemap.xml + public/robots.txt from the seam
├── public/
│   ├── sitemap.xml             ← 598 routes (528 info), generated (npm run sitemap)
│   └── robots.txt              ← generated alongside the sitemap (same VITE_SITE_URL)
├── docs/                       ← reference-investigation.md (parity dossier), DEPLOYMENT.md,
│                                 REMEDIATION_PLAN.md (this cycle's audits), screenshots/,
│                                 setup_pg_z.sh + ssh wrapper runbook (operator tooling)
├── skills/                     ← vendored reference library — OUT of every toolchain (ADR-008)
├── AGENTS.md / CLAUDE.md / README.md / apple-storefront-clone_SKILL.md
└── worklog.md                  ← session log
```

### 3.3 Critical Code Patterns

**Pattern 1 — the pure seam (testability).**

```ts
// src/lib/router.ts — the route grammar, no React, fully unit-tested.
export function parseHash(hash: string): Route {
  const withoutHash = hash.replace(/^#/, "");
  const [pathPart = "", queryPart = ""] = withoutHash.split("?");
  const segments = pathPart.split("/").filter(Boolean).map((s) => safeDecode(s));
  if (segments.some((s) => s === undefined)) return NOT_FOUND; // malformed URI escape → 404, never a throw
  const [head, arg, ...rest] = segments as string[];
  if (rest.length > 0) return NOT_FOUND;                        // /a/b/c is not a route
  switch (head) { /* typed route table … */ }
}
```

*Why:* the whole navigation contract (including hostile inputs) is 147 lines of pure
TypeScript with 21 tests; components never parse locations themselves.

**Pattern 2 — conditional mounting for overlays (the Tailwind v4 display trap).**

```tsx
// src/components/GlobalNav.tsx — the mobile menu MOUNTS; nothing toggles display utilities.
{panel === "menu" ? (
  <div id="mobile-menu" className="absolute … nav:hidden">…accordion rows…</div>
) : null}
// MobileMenuRow — each accordion section body mounts per-row the same way:
{open ? <div id={`${link.id}-menu-section`}>…flyout sections…</div> : null}
```

*Why:* v4 changed display-utility generation order; JS-toggling `hidden` against
`flex` is unreliable (tailwindlabs/tailwindcss#15884). Static pairs
(`hidden nav:flex`, `nav:hidden`) resolve by cascade at ≥834px — measured and pinned
by `tests/e2e/mobile-navigation.spec.ts`.

**Pattern 3 — cascade discipline (`@layer components`).**

```css
/* src/index.css */
@source not "../skills";        /* prose never feeds the class graph (ADR-003) */
@theme { --breakpoint-nav: 834px; --color-action: #0071e3; … }
@layer components { .globalnav { … } /* utilities like nav:hidden can override these */ }
```

*Why:* an unlayered `.globalnav` rule would beat `nav:hidden` in the cascade; the
layer is the contract that lets utilities win.

**Pattern 4 — measured tokens as executable parity.**

```ts
// tests/e2e/home.spec.ts — the reference's CSS measured and asserted, not eyeballed.
expect(css).toEqual({ h: "56px", hw: "600", sub: "28px", btnR: "980px",
  btnBg: "rgb(0, 113, 227)", tileH: "692px", promoH: "580px", navH: "44px",
  promoH3: "40px", footerBg: "rgb(245, 245, 247)" });
```

*Why:* the dossier's token table is enforced on every e2e run; drift fails the gate.

---

## 4. Data Architecture

There is no database. The domain model is typed constants + in-memory state:

- **Catalog** (`src/lib/catalog.ts`): 8 `Category`s, 12 `Product`s with option
  matrices (choices with SGD deltas, colour hex swatches), an id→product index,
  and a token-substring AND-match search.
- **Cart** (`src/lib/cart.ts`): a reducer over `CartLine[]` (add / setQuantity /
  remove / clear) with `MAX_LINE_QUANTITY = 10`; `lineKey` canonicalizes
  option selections so a product+configuration is one line.
- **Money** (`src/lib/money.ts`): `Intl.NumberFormat("en-SG")`, GST (9%) derived
  inclusively from totals — Singapore retail quoting convention.
- **Checkout** (`src/lib/checkout.ts`): Singapore field validation (6-digit postal,
  8-digit local phone with `+65` stripping, email shape) + a 32-symbol order
  number from `crypto.getRandomValues`.
- **Order** (`src/context/BagContext.tsx`): `placeOrder` snapshots the bag into
  `lastOrder` and clears it — the support page's order-status lookup reads that
  snapshot in-session.
- **Store rails** (`src/lib/store-rails.ts`): the reference's seven measured editorial
  rails + the F-14 top band/bottom Quick Links as typed constants — 68 cards (eyebrow/label/desc,
  catalog matches carrying `productId`, editorial cards carrying the measured
  bg/fg theme) routed by the flyout `familyLink` rule; `RAIL_INFO_LABELS` feeds the
  `INFO_TITLES` derivation so the sitemap's routes stay derived from one source.
- **Category rails** (`src/lib/category-rails.ts`): the six device category pages'
  measured shelf models (session-10, the content sets re-measured session-25/F-5)
  — the first shelf derives from this clone's
  catalog (D12) with `PRODUCT_EYEBROWS` measured tags keyed by catalog id, the
  content shelves carry measured text; `CATEGORY_RAIL_INFO_LABELS` joins the
  derivation. The airpods/accessories lists stay empty (their pages are different
  families — see the two seams below).
- **AirPods page** (`src/lib/airpods-page.ts`, session-11): the reference's
  `/sg/airpods/` marketing model — the six-link chapternav, three product heroes
  (the AirPods Pro 3 hero is the catalog product; its Buy deep-links the
  configurator, D12), the four-column compare module, the five-card consider rail
  and the Apple Music promo; `AIRPODS_INFO_LABELS` joins the derivation.
- **Accessories page** (`src/lib/accessories-page.ts`, session-11): the reference's
  `/sg/shop/accessories/all` grid model — the nine-chip chapter nav, the eight-card
  media gallery, the five-tab curated grid (53 measured items; the three
  catalog-matched cards — AirTag 4 pack, AirPods Pro 3, MagSafe Charger (1m) —
  derive their prices from this clone's catalog, D10/D12), four value props and
  the three-group index-nav directory; `ACCESSORIES_INFO_LABELS` joins the
  derivation.
- **Marketing pages** (`src/lib/marketing-pages.ts`, session-13): the reference's six
  nav-main marketing models (`/sg/{mac,ipad,iphone,watch,vision,home}/`) — the
  chapternav chips, the line-up product galleries (tabbed on Mac), the "Why Apple is
  the best place to shop X." value props, the banner-card/accordion/essentials content
  sections and the closing links directories; the vision page is hero-led (statement
  sections). 358 measured items across both of the reference's page generations
  (React MarcomSection and legacy chapternav — one dual-generation extractor); tiles
  naming clone catalog products derive their prices (D10) and deep-link the
  configurator (D12, incl. the vision hero's Buy); `MARKETING_INFO_LABELS` (95
  labels, 31 net-new after slug dedup) joins the derivation. The nav main links route
  here (the reference's behavior); the store pages stay one click away via the
  flyouts' "Shop X" links and the marketing chapternav chips.

Optional local PostgreSQL 17: installed for the repo family's standard environment
(rootless via `docs/setup_pg_z.sh`, or `docker compose up -d`); connection
`postgresql://postgres:postgres@127.0.0.1:5432/app_db`. This application never
connects to it — see `docs/DEPLOYMENT.md` §4.

---

## 5. Design System Reference

### 5.1 Typographic System

| Token | Value | Usage |
|---|---|---|
| `--font-display` | "SF Pro Display", SF Pro Icons, -apple-system, BlinkMacSystemFont, Helvetica Neue, Arial | Headlines, tiles, nav large text |
| `--font-text` | "SF Pro Text", same fallbacks | Body, buttons, footer |
| Tile headline | 56 / 48 / 32 px, weight 600, reference-measured | `.typography-tile-headline` |
| Tile subhead | 28 / 24 / 19 px, weight 400 | `.typography-tile-subhead` |
| Promo headline | 40 / 32 px | `.section-promo` override |
| Body base | 17 px / 1.47059, tracking −0.022em | `body` |
| Nav | 12 px / 1, tracking −0.01em | `.globalnav` |

### 5.2 Color Tokens

| Token | Value | Usage |
|---|---|---|
| `--color-ink` | `#1d1d1f` | Primary text |
| `--color-ink-muted` | `#6e6e73` | Secondary text |
| `--color-canvas` | `#f5f5f7` | Footer/background washes |
| `--color-link` | `#0066cc` | Links/CTAs (light surfaces) |
| `--color-link-dark` | `#2997ff` | Links on dark surfaces |
| `--color-action` | `#0071e3` | Primary button (hover `#0077ed`, active `#006edb`) |
| `--color-hairline` | `#d2d2d7` | Hairline borders |

### 5.3 Component Primitives

Buttons (`.button` 980px-radius pill, `button-secondary`, `button-block`), the `.link-cta` chevron link, `.globalnav` translucency
(`rgba(22,22,23,.8)` + `backdrop-filter: saturate(180%) blur(20px)`), tile grid
(12px gaps, `--tile-h` 692/650/580 per breakpoint; promos 580/570/500), the
gallery card (1250/668 aspect, 28px radius), the dotnav progress-fill dots.

### 5.4 Motion

Ribbon blue→charcoal (0.8 s, 1.6 s delay); flyout-in (0.24 s); duo subhead reveal
(0.9 s cubic-bezier); PROLED sweep (1.6 s); gallery dwell 4.16 s; `art-float`
(6/7.5/5 s alternating). **Reduced motion:** a global `@media
(prefers-reduced-motion: reduce)` block pins every animation/transition to ~0 ms.

---

## 6. Security Architecture

### 6.1 Security Rules

| Rule | Enforcement |
|---|---|
| All external input (hash, query) validated by the router grammar | `parseHash` whitelists routes; malformed → typed 404; unit tests + hostile-route e2e |
| XSS payloads render as text | React escaping (no `dangerouslySetInnerHTML` anywhere — verified); e2e pins `<script>` payload as visible text, not DOM |
| No secrets, no keys, no PII at rest | The app stores/transmits nothing; `.env.example` documents zero app-env reads; no credentials in repo (the old app's keys never carried over) |
| Dependency posture | `npm ls` clean tree; no network calls at runtime → minimal surface |

### 6.2 Threat Model Notes

An educational client-only demo: the realistic classes are DOM-XSS via hostile
route fragments (mitigated above and pinned by tests) and supply-chain risk in
dependencies (npm-audit clean at remediation time; no runtime outbound calls
reduce exploitability). There is no auth surface because there are no
credentials.

---

## 7. Testing Strategy

### 7.1 Test Distribution

| Category | Files | Tests | Location | Framework |
|---|---|---|---|---|
| Unit (seam) | 20 | 404 | `src/lib/*.test.ts` | Vitest 4 + jsdom (the s39 F-19 per-product name-form pins in product-display.test.ts — the buy-h1/shelf-label/title-override corpus + the anti-typo guards; the s40 F-20 corpus pins + the s41 F-21 closing-directory corpus pins in marketing-pages.test.ts — the chapternav/h1/section-head/tile/row/accordion forms + the 3-group shapes with the per-item big/sep flags + the vision-absence pin; the s42 F-22 home-chapternav corpus pin; the s43 F-23 top-structure corpus pin with the per-page aria forms + the top/gap variant assignments + the coupling guards; the s44 F-24 chip-family corpus pin — the per-page icon corpus + the watch 2-line label forms + the badge text forms + the home overview family + the iphone 66px icon family; the s45 F-25 header corpus pin (the gap variant + the shared SPECIALIST_CTAS right-section) + the per-category gap variants + the vision NBSP re-byte + the 41-chip icon corpus (the s44 audit's L-4); the s46 F-26 valueprops card corpus pins — the headingLines anatomies (the five <br> forms), the titles-in-order + the two-sentence corpus with the footnote marks + the headCta presence matrix (the s45 audit's L-2 INFO_LABELS byte pin lives in accessories-category-pages.test.ts); the s37-hardened tripwire walks 3178 labels incl. the s39–s45 seams) |
| Unit (component) | 5 | 75 | `src/components/{ErrorBoundary,ServiceSections,ProductArt,ChapterIcon,ValuePropArt}.test.tsx` | Vitest 4 + jsdom (React `act`; the ProductArt bounds spec — 45 cases incl. the coverage pin + the 6 stroke-extent cases; the s44 ChapterIcon glyph spec — 3 cases: the render contract, the exact-sampling bounds, the two-tone palette; the s46 ValuePropArt scene spec — 3 cases: the same grammar at the shared viewBox + the slice anchoring, the scene tones) |
| E2E — desktop | 1 | 10 | `tests/e2e/home.spec.ts` | Playwright (1440×900; the (RED) ribbon pin, F-16c) |
| E2E — mobile nav | 1 | 11 | `tests/e2e/mobile-navigation.spec.ts` | Playwright (iPhone 13 viewport, touch) |
| E2E — store flow | 1 | 31 | `tests/e2e/store-flow.spec.ts` | Playwright (1440×900; the F-14 top band + bottom Quick Links pins; the F-24 re-family chip anatomy; the F-25 top-structure tests — the all-page's marcom header + the per-category gap matrices + the vision tight variant, and the s44-audit M-1 band-escape pin; the s45-audit pays — the M-1 tablet-aside pin (beside at 834), the L-1 textContent NBSP read, the L-5 direct 37px row pitch, the I-1 mobile band width) |
| E2E — marketing | 1 | 16 | `tests/e2e/marketing.spec.ts` | Playwright (1440×900; the F-21 grouped-shapes test with byte-exact NBSP pins; the F-22 home chapternav test + the vision no-nav pin; the F-23 top-structure test (the order on all five pages + the per-page aria forms) + the h1 type-family test at the three breakpoints; the s44 F-24 chip-family tests — the column-chip anatomy (mac/iphone/watch: the icon 64/66 above the 14px/600 label, the badge below at 10px rgb(182,68,0), the 40px gap, the single-row scroll at 390, the watch 2-line labels) + the home overview family (116px centered chips, the badge inside the label at 12px); the s46 F-26 card-gallery test — the h2 <br> anatomy + type family at the three breakpoints, the CTA placement, the scroll-snap gallery geometry, the two-sentence card anatomy, the paddlenav arrows + the click scroll, the ipad no-CTA + the watch NBSP bytes) |
| E2E — goto | 1 | 9 | `tests/e2e/goto.spec.ts` | Playwright (1440×900 + 390×844) |
| E2E — entertainment | 1 | 6 | `tests/e2e/entertainment.spec.ts` | Playwright (1440×900; the services family pins + the marquee state machine) |
| E2E — service pages | 1 | 25 | `tests/e2e/service-pages.spec.ts` | Playwright (1440×900; the per-service family pins + the rail state machine, sessions 17–21 blocks) |
| E2E — a11y scans | 1 | 38 | `tests/e2e/a11y.spec.ts` | Playwright + @axe-core/playwright (WCAG 2 A+AA) |
| File:// smoke battery | 1 | 220 assertions | `tests/e2e/smoke.mjs` | Playwright library |

### 7.2 Test Patterns

- **Seam-first:** every `src/lib` module has adjacent tests for grammar/validation
  edge cases (malformed URI escapes, invalid quantities, hostile slugs).
- **Production-artifact e2e:** the suite boots `npm run build` + `vite preview`
  (127.0.0.1:4173) — never the dev server (the dev server is not the build).
- **Console-zero contract:** both the e2e projects and the smoke battery fail on
  any console error/warning or pageerror.
- **Count lockstep:** counts above must be swept across README/AGENTS/CLAUDE/PAD/SKILL/DEPLOYMENT
  in the same commit they change (`rg "<old number>"`).

### 7.3 Pre-PR / Pre-Push Checklist

- [ ] `npm run lint` exit 0
- [ ] `npm run typecheck` && `npm run typecheck:tests` clean
- [ ] `npm run test` — 25 files / 479 tests
- [ ] `npm run build` — single-file `dist/index.html` (829.29 kB / 206.17 kB gzip)
- [ ] `npm run test:e2e` — 145 passed (108 pins + 38 axe scans)
- [ ] `npm run test:smoke` — 220 assertions, zero FAIL lines, zero console errors
- [ ] Docs touched in the same commit; counts in lockstep

---

## 8. Build & Deployment

### 8.1 Production Build

`npm run build` → `vite build` with `react()`, `@tailwindcss/vite`, and
`viteSingleFile()` → **one artifact: `dist/index.html`** (measured 829.29 kB /
206.17 kB gzip this cycle — the F-26 growth over the s45 tree's 813.20 kB is
the valueprops card-gallery family's markup (the scroll-snap region + the 32
cards' head/body/footnote corpus + the 9 art scenes) + the two iphone
sections' second corpus; CSS 96,948 characters (96,954 UTF-8 bytes) / 1,355
rules, measured as the inlined <style> block — the F-26 growth over the s45
tree's 93,561 characters is the card-gallery family's ~45-rule CSS (the band
head + the h2 three-breakpoint family + the snapport insets + the card
anatomy with the measured rhythm + the per-card --art-h art region with the
tablet/mobile scales + the paddlenav arrows). No
server bundle, no image pipeline, no external requests.

### 8.2 Environment Variables

| Variable | Required | Read by | Default |
|---|---|---|---|
| `VITE_SITE_URL` | no | `scripts/build-sitemap.mjs` only | `http://localhost:5173/` |

The SPA itself reads no environment variables (verified).

### 8.3 Deployment

The artifact runs from `file://`, `vite preview`, or any static host. Full runbook
with the deployment checklist, the optional rootless PostgreSQL 17 / docker-compose
local environment, and origin-specific SEO steps: **`docs/DEPLOYMENT.md`**.

### 8.4 CI/CD

None hosted — the local gate (`npm run gate`) is the only gate, enforced before
every push (AGENTS.md contract).

---

## 9. Developer Handbook

### 9.1 Local Setup

```bash
git clone https://github.com/nordeim/apple-storefront-clone.git
cd apple-storefront-clone && npm install
npm run dev                    # http://localhost:5173
# optional local PostgreSQL 17 (the family standard): bash docs/setup_pg_z.sh
```

### 9.2 Common Commands

See the table in `README.md` / `AGENTS.md` (identical contract; `npm run gate`
chains the full order).

### 9.3 Code Style Rules

TypeScript strict + ESLint 10 flat config (typescript-eslint recommended +
react-hooks flat recommended). No `any`; no `console.log` in `src/`; prose
folders never enter a toolchain.

### 9.4 Git Workflow

`main` only, atomic Conventional Commits, push via the SSH wrapper runbook
(`docs/how-to-git-push-using-ssh-wrapper_SKILL.md` — the wrapper's default remote
is the previous project; pass `--remote
git@github.com:nordeim/apple-storefront-clone.git`).

---

## 10. Known Issues & Outstanding Tasks

| Priority | Issue | Impact | Status |
|---|---|---|---|
| INFO | Bag/order state is in-memory and resets on reload | Demo-honest by design (ADR-004) | Documented deviation |
| INFO | Safari/WebKit + Firefox + real-device touch + screen readers unverified | Parity evidence is Chromium-only | Open (environment) |
| INFO | Hash routing limits per-route SEO | Crawlers collapse routes onto the entry URL | Documented (ADR-007) |
| INFO | Fonts fall back to Arial/DejaVu without SF Pro | Wider rendering on such machines | Documented limitation |
| LOW | OG/canonical/robots-Sitemap origin is a placeholder | Real deploys must point SEO tags at their origin (DEPLOYMENT.md §3) | Open by design |
| LOW | `react-refresh/only-export-components` warnings (3 files) | Cosmetic dev-tooling warnings on intentional dual exports | Accepted |

The full remediation history of this cycle: `docs/REMEDIATION_PLAN.md`.

---

## 11. Key Files Reference

| File | Lines (as of v2.33) | Purpose |
|---|---|---|
| `src/lib/router.ts` | 195 | The hash-route grammar; every href factory + `hasBuyParam` + the per-category accessories view + the six marketing routes (D16/D17) |
| `src/lib/route-title.ts` | 129 | The tab-title seam (full-form store labels, matching the h1; airpods/accessories + the seven accessories views + the six marketing pages carry their reference's own titles — D14/D15/D16/D17) |
| `src/lib/catalog.ts` | 1054 | The typed catalog: 8 categories, 35 products, option matrices, search, the exported `DeviceCategoryId` |
| `src/lib/cart.ts` | 103 | The bag reducer + price/line-key seam (`bagLineSummary`) |
| `src/lib/checkout.ts` | 49 | Singapore checkout validation + order numbers |
| `src/lib/sitemap.ts` | 90 | Route-set enumeration + sitemap.xml/robots.txt rendering (590 URLs — 4 bare + 16 store incl. the 7 accessories views + 6 marketing + 5 goto + 7 service + 35 product + 517 info) |
| `src/lib/site-content.ts` | 574 | Nav links (the device categories route to the marketing pages), the per-category flyout content model, footer directory, info-page map |
| `src/index.css` | 1420 | Tailwind v4 tokens + all component CSS (incl. the marketing-* family with the F-21 grouped directory family + the F-23 top band) + source scoping |
| `src/components/GlobalNav.tsx` | 253 | Desktop flyouts, mobile accordion menu, bag popover, search trigger |
| `src/components/ProductArt.tsx` | 1,420 | The original SVG art library (38 ArtId cases — type-enforced exhaustive) |
| `src/components/ChapterIcon.tsx` | 254 | The chapternav chip glyph set — 28 original two-tone silhouettes, exact-sampling grammar |
| `src/lib/chapter-icons.ts` | 82 | The ChapterIconId union + the intrinsic-size inventory (the measured icon aspects) |
| `src/components/EntertainmentGallery.tsx` | 153 | The TV+ gallery state machine (dwell, pause, keys) |
| `src/components/BagLineRow.tsx` | 31 | The shared bag-line summary row (popover + checkout aside) |
| `src/components/ErrorBoundary.tsx` | 67 | Page-level render guard: graceful fallback, nav/bag state survive; `resetKey` re-arm |
| `src/components/BagSummary.tsx` | 25 | The shared Subtotal/Delivery/GST/Total ledger (bag page + checkout) |
| `src/lib/store-rails.ts` | 591 | The store index's seven measured editorial rails + the F-14 seasonal top band + bottom Quick Links (the rail content model, `railCardHref`, `productPriceLabel`, the exported `PRODUCT_ALIASES` + `findProductId`) |
| `src/lib/category-rails.ts` | 433 | The six device category pages' measured shelf models (the D12 product cards, the F-5 re-measured content shelves, `CATEGORY_RAIL_INFO_LABELS`; airpods/accessories empty — their own seams below) |
| `src/lib/airpods-page.ts` | 207 | The AirPods marketing page's measured model (chapternav, 3 heroes with the D10-derived Pro 3 price, compare, consider, music; `AIRPODS_INFO_LABELS` set-equality-pinned) |
| `src/lib/accessories-page.ts` | 388 | The Accessories grid page's measured model (chapternav, 8-card gallery, 5-tab/53-item curated grid, value props, index nav; `ACCESSORIES_INFO_LABELS`) |
| `src/lib/accessories-category-pages.ts` | 1,080 | The seven per-category accessories grids' measured models (D16 — 226 curated cards incl. 26 promos, chips, galleries, value props, index navs; `ACCESSORIES_CATEGORY_INFO_LABELS`; generated from the live captures by the session-12 converter) |
| `src/components/AirPodsSections.tsx` | 165 | The marketing-page family rendering (the keyboard-focusable consider scroller) |
| `src/components/AccessoriesSections.tsx` | 279 | The grid-page family rendering (the WAI-ARIA tabs over the curated grid; parameterized by an optional model prop — the all-page constants default, the per-category models render the same family, D16) |
| `src/lib/marketing-pages.ts` | 1,554 | The six nav-main marketing pages' measured models (D17 — chapternavs, line-up galleries, value props, cards/accordion/directory sections, the vision statement family rebuilt to the measured structure in session 14; `MARKETING_INFO_LABELS`; hand-maintained measured data — the scratch converter expired, every patch re-measured against the live reference) |
| `src/components/MarketingSections.tsx` | 423 | The nav-main marketing family rendering (chapternav, the tabbed/plain line-up gallery, value props, banner cards, accordion, directory, statement sections; per-section-index heading ids since session 14) |
| `src/pages/MarketingPage.tsx` | 52 | The marketing route page (the F-23 measured top band — h1 first, the chapternav below, the variant matrices — + sections + the superset "Shop X" band to the store; the vision page keeps its legacy top) |
| `src/lib/slug.ts` | 9 | The one label→slug grammar (extracted session 9 to keep the module graph acyclic) |
| `src/components/StoreRails.tsx` | 352 | The rail + F-14 top band/bottom section rendering (measured card anatomy, theme-coloured editorial cards) + the category shelf family (CategoryShelves, the D12 product card with its Buy deep link) |
| `src/pages/StorePage.tsx` | 188 | Store index (h1 → quick links → chips → rails → grid), the six device pages (h1 → chips → shelves → grid), the AirPods marketing page, the Accessories grid page and the seven per-category accessories grids (their measured sections → superset grid) |
| `src/App.tsx` | 115 | Route switch, navigation side-effects, the page-level ErrorBoundary |
| `tests/e2e/mobile-navigation.spec.ts` | 182 | The mobile-menu contract (bar layout, accordion, the v4 display trap) |
| `tests/e2e/marketing.spec.ts` | 422 | The nav-main marketing pins (the Mac model + the D10 Apple TV 4K derivation + the vision statement family + the F-22 home chapternav + the F-23 top-structure/h1-family tests + the F-24 chip-family anatomy tests) |
| `tests/e2e/smoke.mjs` | 784 | The exhaustive file:// parity battery (220 assertions + the capture-script selector byte-guard) |
| `scripts/flyout-diff.mjs` | 73 | The standing flyout drift harness (Vite ssrLoadModule vs a saved reference extraction) |
| `vite.config.ts` | 30 | Build pipeline + dep-scan scoping (ADR-003) |
| `playwright.config.ts` | 47 | The two-project e2e harness over `vite preview` |

---

## 12. Glossary

- **Seam** — the pure, unit-tested logic layer in `src/lib/*` (term of art from the
  ely-beauty family).
- **Dossier** — `docs/reference-investigation.md`: the measured evidence of the
  reference site (tokens, deviations D1–D8, verification ledger).
- **Dwell** — the TV+ gallery auto-advance interval (4.16 s, measured).
- **Single-file build** — `dist/index.html` with inlined JS/CSS via
  `vite-plugin-singlefile`.
- **Token** — a measured reference value (type size, color, radius, height)
  reproduced in the clone's CSS and pinned by tests.
- **v4 display trap** — the Tailwind v4 class of bugs where JS toggles display
  utilities against conflicting static classes; avoided by conditional mounting.
