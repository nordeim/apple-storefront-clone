# Apple (Singapore) storefront clone

React 19 · TypeScript (strict) · Tailwind CSS v4 (CSS-first) · Vite 7 · Vitest · Playwright

A React 19 + TypeScript (strict) + Tailwind CSS v4 + Vite 7 single-page storefront that reproduces the
structure and visual language of `https://www.apple.com/sg/` and extends it with a working store.
It was built using the conventions of the `ely-beauty` reference repo (CSS-first Tailwind tokens, pure
domain seams in `src/lib/`, unit-tested logic, a browser smoke test, a written evidence dossier).

Educational clone — unaffiliated with Apple. Prices, specs and imagery are illustrative original SVG art;
Apple's proprietary assets were deliberately not copied or hot-linked.

## Commands

| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` |
| Lint | `npm run lint` (ESLint 10 flat config — must exit 0) |
| Typecheck (app) | `npm run typecheck` |
| Typecheck (tests + configs) | `npm run typecheck:tests` |
| Unit tests | `npm run test` (Vitest, jsdom — 25 files / 479 tests) |
| Production build (single file → `dist/index.html`) | `npm run build` |
| E2E suite (builds + serves `dist/` via `vite preview`) | `npm run test:e2e` (Playwright — 146 tests: 108 pins + 38 axe-core a11y scans) |
| File-protocol smoke battery | `npm run test:smoke` (220 assertions over `dist/index.html`) |
| Regenerate `public/sitemap.xml` (590 routes) | `npm run sitemap` |
| Clean gate order | `npm run lint && npm run typecheck && npm run typecheck:tests && npm run test && npm run build && npm run test:e2e && npm run test:smoke` |

The Playwright E2E suite boots the production build (`npm run build` then `vite preview --host 127.0.0.1 --port 4173`),
so it exercises the same artifact that ships. `vite preview` binds to `127.0.0.1` explicitly — the
default `localhost` bind resolves to `::1` on some hosts and never answers the `127.0.0.1` readiness probe.

## Quick start

```bash
git clone https://github.com/nordeim/apple-storefront-clone.git
cd apple-storefront-clone
npm install
npm run dev          # → http://localhost:5173
```

**Verify setup** (all must pass):

```bash
npm run typecheck    # clean, no output
npm run test         # 25 files / 479 tests passed
npm run build        # dist/index.html (~829.29 kB single file)
npm run test:e2e     # 145 passed (108 pins + 38 axe a11y scans)
```

Node.js ≥ 20 (verified on Node 24); npm is the package manager and `package-lock.json` is the lockfile.

## What is in it

**Parity with the reference home page:** the (RED) Apple Pay donation ribbon (F-16c, s36: the measured
"Until 4 December.*" sentence with the reference's own NBSP typography, the "*" footnote marker that
jumps to the home footnotes, and the Shop link → the store index; F-17e, s37: the home footnotes carry
the reference's own NBSP joins — "4 December 2026", "Apple Pay", "August 2026",
"visit apple.com/HRAccuracy", "Apple TV", "all languages"), translucent global nav with hover flyouts (the
reference's measured per-category content model — Mac/iPad/iPhone/Watch/AirPods/Vision carry the
Explore/Shop/More-from structure with the reference's full product-family rows in Explore; Home carries
the reference's restructured Explore/Shop/More-from model; Entertainment and Accessories carry
two-section flyouts; Store and Support carry their captured three-section models; F-17a, s37: the label
corpus carries the reference's own NBSP no-wrap joins — byte-measured per surface, e.g.
"MacBook Air"/"Mac mini" in the Mac rows, "Apple Watch Nike" in the Watch rows, the iphone flyout's
"Explore iPhone" heading, the entertainment flyout's "Apple Music" while its own "Apple TV" and
"Apple Fitness+" stay regular), 3 hero tiles +
6 promo tiles (2-column grid ≥735px; F-15, s35: the (RED) Collection seasonal tile with its NBSP
subhead and footnote marker + the MERGED "iPhone" line-up tile with the reference's own U+2060 word-joiner
subhead — the iPhone Duo "Hello, hello." reveal went with the tile it named; F-16a/b, s36: all three
hero subheads carry the reference's own NBSP typography — "holiday\u00A0season", "up\u00A0ever"), the PROLED subhead light sweep,
the colour-cycling holiday tile with play/pause, the 9-title Apple TV+ gallery (auto-advance 4.16 s,
dot navigation, pause, swipe, arrow keys), the legal footnotes and the full footer directory (accordion
on ≤734px). Type scale, button geometry (980px pill), tile heights and breakpoints (734 / 1068) are taken
from the reference's CSS — `docs/reference-investigation.md` holds the measured token table and the
deviations ledger. The mobile navigation matches the reference's measured bar layout (logo flush left;
Search, Bag and the hamburger flush right) and its two-level accordion menu (every one of the 11 rows
carries an expand button; expansions reveal the same flyout content the desktop shows). The store page
carries the reference's measured seasonal top band (F-14, s34: the burgundy NBSP subhead "Find gifts
they'll love this holiday." with the two Specialist/Apple-Store CTAs right-aligned beside the h1 —
the s9 quick-links strip was replaced by the reference's seasonal state), the measured chip row
(full-form labels, iPhone before iPad, AirTag
chip) and the reference's seven measured editorial rails — "The latest." /
"(RED)." / "Personalisation." / "Holiday picks." / "Home essentials." / "Only at Apple." / "Savings and
offers." — as a horizontal-scroller card family (measured headers, subheads, eyebrows, labels,
prices and card themes; F-15, s35: the "(RED)." World AIDS Day rail replaced the s24 "Colourful
finds." rail in the measured slot 2 — its four product-naming (RED) labels route to working
configurators via the alias map with catalog-derived prices (D10), the AirTag-with-key-ring card
carries the measured S$89.00 and the editorial promo routes to the one (RED) info page the home
tile's Learn more also routes to (F-17f, s37: the fifth card's title carries the reference's own
NBSP no-wrap join, "AirPods Pro 3 with Wrist Strap (RED)"; F-18, s38: the rails' product-name corpus
carries the reference's own NBSP no-wrap joins, byte-measured per card — "The latest." seven titles
incl. "iPhone 18 Pro"/"Apple Watch Series 12"/"MacBook Pro PROLED XDR Display" + the NBSP eyebrow
"NEW 14” WITH M6" (the buy-mac shelf card measures the same form), "MacBook Neo" on
Personalisation., the six NBSP-joined Holiday picks labels incl. "iPhone 17" and the three-NBSP
"Smart Folio for iPad mini (A20 Pro) - Taupe - New", the HomePod mini 2 Green and AirPods Max 2
Orange cards on Home essentials. — both of which RE-ROUTE to working configurators (the reference's
own cards route to product pages — measured); the rails carry the reference's footnote-marker
system: the trade-in card's ‡, the trial-offer ± / § / † markers on the Music/TV/Arcade editorial
cards, the education card's mid-text ※ + trailing # (the label renders as parts so the routing slug
is untouched), the "one-year" refurb card's measured soft hyphens, and the "Includes GST of approx.
S$X.∆" lines on exactly four cards (the amounts derive from this clone's catalog — D10); the
store family closes with the reference's own eight-text footnotes section — ◊ ∆ § ± † ‡ ※ # —
after the bottom Quick Links, on every route that renders the rails); the seasonal card placement re-measured live per the session-24 F-4 sweep —
the editorial cards interleave with the accessory cards in Personalisation./Home essentials., the
ALL ACCESSORIES card closes Holiday picks., and Only at Apple. carries the reference's current seven
cards; catalog-matched cards route to the clone's product pages, the service-editorial
cards carry the reference's measured destinations per the session-23 F-2 sweep — the MUSIC/TV/ARCADE
trio routes to the reference's own seasonal deep-content links (the playlist/movie/game captured live),
the ICLOUD+/Fitness+ cards route to this clone's service pages, and the Creator-Studio/Apple-One cards
to their marketing pages — everything else to generated info pages) with the clone's superset product
grid below ("All products."). The category
pages carry the reference's full-form h1 ("Shop Apple Watch") and their measured shelf models
(session-10: mac 7 shelves · ipad 7 · iphone 6 · watch 8 · vision 7 · home 5 — the "All models."
shelf renders the clone's catalog products in the reference's card anatomy with working Buy deep
links into the configurator, and the content shelves carry the reference's measured editorial,
F-19 (s39): the shelf card labels carry the reference's own per-product forms via the
product-display seam — "MacBook Pro PROLED XDR Display" drops the product page's "with"
and joins with NBSPs, the iphone shelf ships the reference's own COMBINED "iPhone 18 Pro &
iPhone 18 Pro Max" card, and every product page's h1 now carries the reference's own
"Buy <name>" form ("Buy iPhone 18 Pro" with NBSP joins, "Buy MacBook Neo" regular,
"Buy Apple HomeView" regular — the inverse of its rail/shelf NBSP form) while the tab
titles stay regular ("Shop iPhone 18 Pro and iPhone 18 Pro Max" / "Buy MacBook Pro with
Liquid Retina XDR" — the two measured title exceptions), and the
accessory and service cards — the seasonal content sets re-measured live per the session-25 F-5
sweep: the four "Only at Apple." card sets carry the reference's current 5-6 cards (the
pay-over-time and specialist-setup cards dropped this season), the Mac/iPad experience shelves
dropped their APPLE AT WORK cards, the watch picks dropped the Hermès Rocabar strap, and the
vision line-up shelf gained the ZEISS Optical Inserts card; the session-26 F-6 sweep expanded the
mac catalog to the reference's full nine-model line-up — MacBook Neo/Air/Pro M6/Pro PROLED/iMac/
Mac mini/Mac Studio/Studio Display/Studio Display XDR in the reference's measured card order, so
the buy-mac first shelf carries all ten measured cards and every new model's Buy pill opens a
working configurator (the flyout family links, the marketing page's chapternav/tiles/directory and
the store-rail cards re-route from generated info pages to the new product pages automatically);
the session-27 F-7 sweep expanded the ipad catalog to the reference's full four-model line-up —
iPad Pro/Air/iPad/iPad mini in the reference's measured card order, so the buy-ipad first shelf
carries all six measured cards (the ipad marketing page's chapternav/tiles/directory and the
flyout/store-rail cards convert the same way); the session-28 F-8 sweep expanded the iphone
catalog to the reference's full six-model line-up — iPhone Duo/18 Pro/Air/17/17e/16 in the
reference's measured card order, so the buy-iphone first shelf carries all eight measured cards
(the iphone marketing page's chapternav/tiles/directory and the flyout/store-rail cards convert
the same way); the session-29 F-9 sweep expanded the watch
catalog to the reference's full five-model line-up — Apple Watch Series 12/Ultra 4/SE 3/Hermès
Series 12/Hermès Ultra 4 in the reference's measured card order, so the buy-watch first shelf
carries all seven measured cards (the watch marketing page's chapternav/tiles/directory and the
flyout/store-rail cards convert the same way — Ultra 4 and SE 3 to product routes, the
Nike/Hermès family labels staying info);
the session-30 F-10 sweep expanded the home
catalog to the reference's full four-model line-up — Apple HomeView/Apple TV 4K/HomePod mini 2/
HomePod in the reference's measured card order, so the buy-home first shelf carries all five
measured cards (the home marketing page's tiles/directory, the flyout family links and the
store-rail/accessories cards convert the same way — every product a working configurator with
the reference's measured colour options);
the session-31 F-11 sweep closed the LAST
category gap: the airpods catalog expanded to the reference's full four-model line-up —
AirPods 5/AirPods 5 with Wireless Charging Case/AirPods Pro 3/AirPods Max 2 in the measured
compare order, so the marketing page's heroes, compare columns and chapternav chips all
deep-link working configurators (the Max 2 carrying the reference's measured five colour
finishes; seven info slugs de-list for the new product routes);
the superset product grid follows below). The AirPods destination is
the reference's marketing page family (session-11: the six-link chapternav, the sr-only h1, three
product heroes with the AirPods Pro 3 Buy deep-linking the working configurator, the four-column
compare module, the five-card consider rail and the Apple Music promo — then the superset store
below), and the Accessories destination is the reference's filtered-grid family (session-11: the
nine-chip chapter nav, the eight-card media gallery, the five-tab curated grid over 53 measured
cards where the three catalog-matched cards derive their prices from this clone's catalog, the
four value props and the three-group index-nav directory — then the superset store below). The
flyouts' "X Accessories" destinations are the reference's seven per-category accessories grids
(session-12: `#/store/{mac,ipad,iphone,watch,vision,airpods,home}/accessories` each render their
measured h1, per-category chapter-nav chips, media gallery, curated tabbed grid (2–5 tabs, 226
cards + 26 promos total), value props and index-nav directory — the nine catalog-matched items
derive their prices from this clone's catalog where the reference's strings contradict it, the
one video promo is modeled as a text promo with its caption — then the superset store below).
The store accessories family's TOP structure (F-25, s45 — the D49 primary, live census 2026-12-01/02
on the all-page plus all seven per-category pages): every accessories h1 now ships the reference's
marcom-band header — the full-width top section carrying the measured top matrix (gnav bottom →
h1 top 80/80/56) and the band content at the marcom width matrix (1260 @ x 90 / 730 @ x 52 /
341 @ x 24), the h1 left-aligned at the band edge in the 80/64/48px family the marketing top ships
(LH 84/68/52.0077 LS −1.2/−0.576/−0.144), the all-page's right-section (the two 17px/400 #06c
specialist links — "Connect with a Specialist"/"Find an Apple Store", the shared SPECIALIST_CTAS
constant that also feeds the store top band) beside the h1 at ≥735 (re-measured 2026-12-02: the
reference ships it beside at 735 AND 834 — the s45-audit M-1's premise was the
D49 record's imprecise wording) and stacked below at mobile,
and the measured h1→chapternav-strip gap matrices composed with the band's own top pad — the
all-page's 65/65/53, the six per-category pages' 60/60/46, the vision page's own tighter
51/51/37 (its h1 also wrapping at tablet); the vision h1 carries the reference's own NBSP join
("Apple Vision\u00A0Pro Accessories" — the ariaLabels + info labels re-byted with it), and the
chapternav bands' tablet/mobile widths joined the marcom matrix (730 @ x 52 / 341 @ x 24 —
formerly the 1024 shell's full span). The s44-cycle audit findings paid with the arc: the store
band escape's runtime pin (M-1 — the −140px escape on at ≥1300, off at 1299), the home overview
chip band's tablet probe (L-5), the per-category 41-chip icon corpus pin (L-4), the overview
branch honoring badgeText (L-2), the family-B side padding on the chip where it belongs (L-3),
and the stale-comment corrections (L-1/I-1/I-3 — the ul's 4px optical bleed re-verified live on
all four sides).
The marketing valueprops card-gallery re-model (F-26, s46 — the D50 primary, live census
2026-12-02 on all five pages, both reference and clone at 1440/834/390): the reference's "Why
Apple is the best place to shop X." family is a horizontal scroll-snap image-card gallery, not
the static icon-row grid the clone shipped. Every valueprops h2 now ships the reference's own
`<br>` line anatomy (the five measured forms, byte-exact — watch's "Apple Watch" and home's
"Apple Home" NBSP joins included) in the 48/40/32px band family at the band edge; the 17px
#06c head CTA ("Shop Mac"/"Shop iPhone"/"Shop Apple Watch"/"Shop Apple Home" — the ipad page
ships none: its "Shop iPad" link lives in the next section) right-aligns on the h2's row and
drops below it at mobile (14px); the single-row scroller ships scroll-snap x mandatory with the
scrollbar hidden (cards 372/344/260 @ gap 20 at the measured snapport insets) and two 36px
paddlenav arrows 28px under the gallery at the band edge; the cards carry the reference's
two-sentence corpus (title 17/17/14 600 flush at the card edge — the iphone/home family-B cards
indent it — head 28/24/21 600 and body 17/17/14 400 at +32/+28/+24, the footnote sup marks per
sentence: ** on Financing's body, * on both Education sentences, watch Education's numbered 2 +
***), with the bottom-anchored original SVG scene art (ValuePropArt — 9 parameterized scenes,
the standing no-Apple-assets imagery deviation) filling the measured per-card art heights; the
iphone page keeps BOTH sections (the second ships its own measured Android trade-in corpus).
The s45-cycle audit findings paid with the arc: the tablet right-section re-measured BESIDE at
834 (M-1 — the D49 record's "≥835" wording was imprecise; the clone's ≤734 stacking was already
correct, now pinned at both tiers) + the comment rewords, the vision INFO_LABELS NBSP byte pin
(L-2), the e2e NBSP pin's normalizeWhitespace fix (L-1 — the byte pin now reads textContent
directly), the dead tablet max-width cascade relocation (L-3), the misattached ACCESSORIES_GALLERY
comment re-attached (L-4), the 37px row-pitch direct pin (L-5), the mobile band-width pin (I-1)
and the all-page h1 modeled in ACCESSORIES_HEADER (I-4a). Known deviation (documented): the
cards run 535/467/449 vs the reference's 503/466/419 — the clone's font stack renders the 28px
head sentences wider (2–3 lines where SF Pro fits 1–2), the tallest card driving the uniform
height; the internal anatomy (the head/body positions 69/145/208) byte-matches the reference.
The six marketing pages' name-form corpus (F-20, s40) carries the reference's own per-surface
NBSP joins, byte-measured live: the watch/vision h1s ship "Apple\u00A0Watch"/"Apple\u00A0Vision\u00A0Pro"
while their tab titles stay regular (the measured title/h1 split), the chapternav chips join with
NBSPs ("iPhone\u00A0Duo", "MacBook\u00A0Neo", "iPad\u00A0Pro", "Shop\u00A0iPhone", "iOS\u00A027",
"Apple\u00A0Fitness+", "Golden\u00A0Gate" — 22 chips across the four chapternav-bearing pages; the
watch family chips stay regular, the iphone closing directory stays ALL regular — the reference's
own inverses), the line-up tiles join per family ("Apple\u00A0Watch Series 12" with regular model
words, "Apple\u00A0HomeView", "HomePod\u00A0mini\u00A02"), the section heads carry the reference's
own forms ("Unlock the world of\u00A0Apple.", "Upgrade to\u00A0iPhone.", "Made for each\u00A0other.",
"New powerful M5\u00A0chip and comfortable\u00A0Dual\u00A0Knit\u00A0Band.", "Take a closer\u00A0look.",
"Get to know Apple\u00A0Home." and the trailing product-name joins), the iphone valueprops rows ship
"Apple\u00A0Trade\u00A0In"/"Apple\u00A0Store App" (the inverse of watch/ipad/mac's regular rows) and
the continuity accordion heads join the product names — every surface pinned byte-exact, the
titles stay regular, no label feeds a slug (sitemap verified idempotent, zero delta).

The six marketing pages' closing directories (F-21, s41 — the D45 caution note paid with the
full-directory census) ship the reference's own grouped, large-type strip the earlier sessions
modeled as a flat small-type list: a VISIBLE 48/40/32px h2 (formerly sr-only) + three h3-headed
group columns ("Explore X" / "Shop X" / "More from X" — mac 10/5/11, ipad 8/5/9, iphone 9/5/10,
watch 8/6/7, home 5/3/8 links) on the reference's own #fafafc contiguous band, laid out by the
measured breakpoints (3 columns ≥1069px · group 1 full row + groups 2/3 side by side at
735–1068px · stacked ≤734px), with the reference's per-item typography split (the Explore
group's product rows ship the big 28/24/21px "itemElevated" form, every other row the small
17/17/14px form, the Compare rows carry the measured separator gap — the iphone page's own
31px tall desktop form), the per-page variant fields (home's compact section padding, the
iphone/home compact header gap), and 17 re-byted NBSP link forms (mac
"MacBook\u00A0Air"/"MacBook\u00A0Pro"/"Mac\u00A0mini"/"Mac\u00A0Studio"; ipad "iPad\u00A0Pro"…/
"Compare\u00A0iPad"; watch "Explore All Apple\u00A0Watch"/"Apple\u00A0Watch\u00A0Nike"…; home
"Apple\u00A0TV\u00A04K"/"Apple\u00A0TV app") + the iphone group heading "Explore\u00A0iPhone"
(the reference's own inverse — every iphone link stays regular); the watch directory's
missing 21st row "Apple Fitness+" added (the reference's own list — it routes to the service
page the watch chapternav already routes); the vision page ships NO closing directory (the
reference's own shape, verified live and pinned). F-22 (s42) corrected the directory
header-gap matrix to the reference's full box-to-box measurement (the audit's L-2 paid):
the DEFAULT pages' 48/40/32px gaps track the h2's own font size at every breakpoint (the
former mobile 2px was the compact observation's text gap written into the default rule), and
the COMPACT pages' gaps are 14/6/−2px — the s41 18/10 values were text-to-text measurements
written as box margins (a +4px systematic error), and the mobile compact form is the
reference's FLUSH −2px (the h2's text bottom touches the first group heading).

The home page's chapternav (F-22, s42 — the D46 candidate, measured live): the reference's
/sg/home/ now ships `nav[aria-label="Home family"]` with 7 chips (the D17-era "home carries
none" record was stale) — "Apple\u00A0HomeView"/"Apple\u00A0TV\u00A04K"/"HomePod\u00A0mini\u00A02"
each carrying the reference's New badge, then "HomePod"/"Accessories"/"Shop\u00A0Home"/"Home
app" ("Home app" ships a REGULAR space — the reference's own inverse), every href mapping to
the clone's existing home family routes (three product configurators, the home accessories
grid, the home store page, and the already-seeded "Home app" info page — no new route); the
vision page ships NO chapternav at all (re-verified live — the renderer mounts the
chapternav only when chips exist, no empty nav element).

The marketing pages' top structure (F-23, s43 — the D47 candidate, measured live at
1440/834/390 on all five chapternav-bearing pages): the reference's order is the h1 FIRST
with the chapternav BELOW it (the clone's former chapternav-above-h1 inversion is
corrected); the h1 ships the 80/64/40|48px family the clone never had — 80px/600 LH 84px
LS −1.2px desktop, 64px LH 68px LS −0.576px tablet, and at mobile the gap-default pages
(mac/ipad/watch) ship the 40px form while the tall/flush pages (iphone/home) ship the
48px LH 52.008px LS −0.144px form (the reference's own coupling: the mobile h1 family
tracks the gap variant); the measured matrices are pinned at all three breakpoints — the
top matrix (gnav-bottom→h1-top: default 148/124/92 · tall 148/144/132 · flush 112/112/132)
and the gap matrix (h1-bottom→chapternav-top: default 52/36/28 · tall 73/57/49 · flush
0/0/0); the chapternav aria-labels are the reference's own per-page forms ("Mac Family of
products" with the capital F, "iPad family of products", "iPhone family", "Apple Watch
family of products", "Home family"); and the chapternav chips are LEFT-aligned in the
band. The vision page keeps its legacy top — its 34px hero h1 family is the recorded
next-cycle arc.

The chapternav chip VISUAL family (F-24, s44 — the D48 primary, measured live at
1440/834/390 on all six chapternav surfaces): the reference ships an ICON on every chip
in three distinct families, and the clone now carries all three — the marketing
chapternavs ship the reference's column chips (an original SVG silhouette at the
measured icon aspects — h 64, the iphone page's own uniform 66 — above the 14px/600
ls −0.224px label, the "New" badge BELOW the label at 10px rgb(182,68,0), a-to-a gap
40, in a single row that scrolls horizontally at every breakpoint with the ul's 4px
optical bleed; the watch page's five product chips ship the reference's own 2-line
"Apple Watch<br>Series 12" labels and its Nike/Straps chips ship the "New Colours"
badge form); the home chapternav ships the reference's own overview family (centered
116px chips — 100px at mobile — with the badge INSIDE the label at 12px); and the store
accessories chapternavs ship the reference's re-family (grid chips with the 64px icon
— 72px at mobile — in an inner scroll container, left-aligned at the container edge,
the band at the marcom 1260px width). 28 original two-tone glyphs carry the icon set.

The goto marketing family (session-15, D18) renders the reference's `/sg/shop/{...}` destinations
the footer and the flyouts link to: `#/trade-in` (the Apple Trade In page — hero + the five
device-type chips + the three-step bank-transfer process + the six-card quick-answers gallery +
the five value cards incl. the two environment cards + the measured FAQ accordion: seven filter
chips, six category groups, thirteen Q&A pairs with full answers — F-20b, s40: the hero's second
paragraph carries the reference's own INLINE Footnote sup anatomy ("Simply start with a visit …
estimate." + a real <sup> with the sr-only "\u00A0Footnote\u00A0" label + the \u25CA marker + the
continuation, one paragraph — not a separate footnote block) and the tab title ships the NBSP
"Apple\u00A0Trade\u00A0In - Apple (Singapore)", the inverse of the regular-title pattern), `#/financing` (h1 "Get 0%
instalments for up to 24 months." + the six partner-bank cards + the important-information list
+ the Ready-Set-Shop CTAs + the two T&C footnotes), `#/personal-setup` (the two session-topic
tabs — Setup Focus and Feature Focus, seven cards each + the already-purchased CTAs + the perks
band's six shop links + the support closer), `#/shopping-help` (the "How can we help?" hub with
the order-status CTA routing to the clone's working lookup + the eleven-category directory) and
`#/refurbished` (the "Designed for an encore." hero + the six shop chips + the featured grid —
three catalog-derived refurbished cards with 15% savings and product-page deep-links, the D10/D12
superset play — + the why-refurbished cards + the holiday-returns note + the trade-in cross-sell).

The `#/entertainment` page is the reference's `/sg/services/` Entertainment family (session-16,
D20 — the global nav's Entertainment destination; `/sg/entertainment/` redirects there): the measured
96px statement hero ("Meet the A-list of entertainment." + the measured intro), the dark Apple One
banner strip, the five service sections (Apple TV, Apple Music, Apple Arcade, Apple Fitness+, Apple
Podcasts — each with its measured h3 statement, a white-pill primary CTA and the ghost-pill
Learn more) each carrying its auto-scrolling marquee rail of measured cards (20 TV shows with genres,
7 Apple Music playlists, 30 Arcade games, 27 Fitness+ workouts, 26 podcasts incl. the four
Chinese-language shows — 110 cards, each carrying the reference's own measured artwork base colour as
its art), the light Apple One section and the four measured footnotes with real superscript markers —
F-20b, s40: the intro carries the reference's three measured NBSP joins ("Spatial\u00A0Audio",
"here\u00A0\u2014", "on\u00A0Apple"), the section names join "Apple\u00A0TV"/"Apple\u00A0Fitness+"
(Music/Arcade/Podcasts stay regular) and the TV/arcade/music subheads join
"Apple\u00A0Originals"/"Apple\u00A0Games app"/"Zero\u00A0ads.".
Every rail is a CSS-keyframe marquee over the reference's own duplicated track, play/pausable per
section (and on hover/keyboard focus — a superset affordance over the reference's `tabindex="-1"`
cards), honouring `prefers-reduced-motion`; the document title is the reference's measured
"Entertainment - Services". Its chapternav chips and the flyout/footer/marketing/goto
seeds that link the seven measured services all route to the per-service pages
below (session-17 D21 through session-21 D25) instead of the old info
placeholders.

The per-service pages `#/apple-tv`, `#/apple-books`, `#/apple-arcade`,
`#/apple-podcasts`, `#/apple-fitness`, `#/apple-music` and `#/icloud` are the
reference's measured per-service destinations (session-17 D21 landed the TV +
Books pair; session-18 D22 added Arcade + Podcasts; session-19 D23 added
Fitness+; session-20 D24 added Music; session-21 D25 added iCloud+ — together
the seven-chip family is complete, every de-seed sweep landed): Apple TV
carries the iCloud+ promo strip, the 34px
typographic mark + 64px/700 statement hero with white Stream now / Try it free
pills, the five-statement band, the seven featured cards (badges + genre ·
tagline), two auto-scrolling marquee rails (10 unique titles each, the same
play/pause state machine as the entertainment rails), the 16-device grid with its
smart-TV divider and platform links, the 11-row FAQ accordion, the Apple TV 4K /
AirPlay cross-sell pair and the closing iCloud+ band; Apple Books carries the light
72px/700 hero with its mid-paragraph footnote and the blue Open-the-app pill, the two
reading-experience features, the six-device grid, the three-row FAQ and the authors
partners band; Apple Arcade carries the red Get-started pill hero, the six stacked
51px value props (red heads + dark tails), the light games river (the wide Sneaky
Sasquatch banner + three marquee rails of 10 category-badged game cards), the dark
Apple Games band with its 90px head and external Learn-more pill, the five-device
grid, the 9-row FAQ and the closing iCloud+ band; Apple Podcasts carries the purple
Open-the-app pill hero with its three-marker intro, the standalone Hand-picked rails
(two marquee rails of 12 show cards with artist subtitles), the seven-block feature
band (video / transcripts / audio controls / CarPlay / subscriptions / discovery /
creators), the eight-device grid with its More-places-to-listen links head, the
11-row FAQ and the measured 1–7 footnotes; Apple Fitness+ carries the plain-text
ribbon, the ink-canvas hero with the brand-green Try-it-free pill, the
hero-pricing band (three grey statements + the two trial tiles with their green
mini-pills), the two Get-Started feature tiles, the three trainer marquee rails
(28 + 14 + 14 cards), the 12-type activity rails (non-linked tiles), the
Instagram follow band with its art-only rail, the four-device grid, the 13-row
FAQ and the Apple Music closing cross-sell; Apple Music is the family's DARK
page (the measured rgb(0,0,0) canvas) — the neutral localnav with its
near-white 12px pill, the dark ribbon with its Learn-more cta, the 88px/600
statement hero with the light pill (the statement's own xl scale), the four
trial-offer tiles with their footnote-marked pills, the six text blocks (the
reference's video panels and 59-tile album parallax are D1 imagery), the
devices band, the three-column plan table (Individual S$11.98 / Family
S$20.98 / Student S$6.48 with their measured feature bullets), the 10-row FAQ
and the working-with partners band, with 13 footnotes and the two song-credit
lines. iCloud+ (session-21 D25) is the family's all-light finale — the light
localnav with its blue Get-started pill (no ribbon), the light hero with the
28px/600 mark above the 72px/700 statement and its marked 28px/600 subhead,
the compact blue pill, the "Find your fit." plan-chips band (five measured
storage plans from S$1.48 to S$84.98), the "New" promo panel, four mosaic
feature bands (the reference's photo/video tiles are D1 imagery — the
bold-lead text carries the tile, with the generated-email lines and the
Messages chat bubbles as the measured text art), the six-column plan table
in a horizontal scroll row (the reference's own scroll gallery, focusable per
the accessibility rule), the 6-row FAQ and the closing Family-Sharing/Privacy
tile pair on original-art gradients, with 7 footnotes. All carry their
measured footnotes with real superscript markers, and the marquee state machine
lives in one shared component (the session-18 extraction) used by the
entertainment hub and the rail-carrying service pages. Every page of the
seven-chip family now carries its measured localnav (session 22, F-3: the
TV dark band with its white-gradient Stream-now capsule, the Books light band
with its orange pill, the Arcade dark band with its red pill scrolling to the
hero, the Podcasts dark band with its purple-on-white pill — the three
sub-4.5:1 pills join the a11y spec's documented measured-reference
exclusions), and the session-22 fidelity sweep restored the measured NBSP
ladder on the iCloud+ page (the one br-join heading excepted — its line breaks
are structural, not textual), the single mid-text HomeKit footnote marker, the
Apple Invites marker + full copy, the b2 band's section intro with its Visit
link, and the Arcade FAQ answer's three-step list.

The nav-main marketing pages are the reference's `/sg/{x}/` family (session-13: `#/mac`,
`#/ipad`, `#/iphone`, `#/watch`, `#/vision`, `#/home` each render their measured chapternav
chips, the visible 80px-family h1, the "Explore the line-up." product gallery (tabbed on
Mac with the WAI-ARIA tabs pattern), the "Why Apple is the best place to shop X." value
props, the measured content sections (banner cards, continuity accordions, essentials)
and the closing links directory; the vision page is hero-led — statement sections with
the M5-chip hero whose Buy deep-links the working configurator. The line-up tiles naming
clone catalog products (the two MacBook Pro display-size variants via alias, iPhone Duo,
iPhone 18 Pro, iPad, Apple Watch Series 12, Apple HomeView, Apple TV 4K) derive their
prices from this clone's catalog where the reference's strings contradict it and their
Buy CTAs deep-link the configurator; every page closes with the superset "Shop X" band
routing to the working store category page).

**Superset:** store with category filters and sorting, product pages with a configurator (options change
price), an in-memory bag with a nav popover, GST-inclusive totals (9%), validated Singapore checkout
(6-digit postal code, 8-digit +65 numbers), order confirmation, order-status lookup, live search
(overlay + results page; the empty-query overlay carries the reference's measured five-label Quick
Links set, F-16d — Shop Gifts / Find a Store / AirPods / Apple Intelligence / Apple Trade In, modeled
in the site-content seam so the labels join the sitemap derivation; F-17c, s37: the "Apple Trade In"
label carries the reference's own one-NBSP join), entertainment and support pages,
404 handling, skip link, focus management on
navigation, `prefers-reduced-motion` support, a page-level error boundary that keeps the shell usable after
a render crash (and recovers on the next navigation), and an axe-core WCAG 2 A+AA e2e scan tier.

## Architecture

```
src/lib/        pure, tested logic: catalog, cart reducer, router (hash), money, checkout validation,
                marketing-pages (the six nav-main marketing pages' measured content model —
                the line-up galleries, value props, content sections and directories; feeds
                the marketing page markup and the sitemap info routes),
                goto-pages (the five goto marketing pages' measured content models — Trade In,
                Financing, Personal Setup, Shopping Help, Certified Refurbished; the
                refurbished featured grid derives from the catalog; feeds the goto page
                markup and the sitemap info routes),
                content + the flyout content model (per-category structures measured off the live
                reference; feeds nav flyouts, the mobile accordion menu and the sitemap route
                enumeration), store-rails (the store index's seven measured editorial rails + the
                top band + bottom Quick Links section; feeds the rail markup and the sitemap info routes),
                category-rails (the six device category pages' measured shelf models — the
                "All models." product cards derive from this catalog with working Buy deep
                links, the content shelves carry the reference's measured text; feeds the
                category shelf markup and the sitemap info routes),
                sitemap route enumeration (feeds public/sitemap.xml)
src/hooks/      useRoute (hashchange), media-query / in-view hooks
src/context/    BagContext (in-memory only)
src/components/ GlobalNav (desktop flyouts + mobile accordion menu), SearchPanel, Tile, EntertainmentGallery,
                MarketingSections (the marketing pages' chapternav/line-up/value-props/
                cards/accordion/directory/statement family),
                GotoSections (the goto pages' hero/chips/steps/quick-answers/value-cards/
                FAQ-accordion/bank-grid/topic-tabs/directory/featured family),
                Footer, ProductArt (original SVG art), ErrorBoundary (page-level render guard),
                BagLineRow + BagSummary (shared bag-line/summary rows),
                StoreRails + StoreQuickLinks (the store index's measured editorial rails),
                CategoryShelves (the category pages' measured shelf family, in StoreRails.tsx)
src/pages/      one file per route
tests/e2e/      Playwright suite (home, mobile-navigation, store-flow, marketing, goto) + the file:// smoke battery
scripts/        build-sitemap.mjs (generates public/sitemap.xml from the tested seam), capture-screenshots.sh
docs/           reference-investigation.md (evidence + deviations ledger), DEPLOYMENT.md, screenshots/
```

Routing is hash-based (`#/store/mac`, `#/product/iphone-18-pro`) so the single-file build works from
`file://` and any static host. Component CSS lives in `@layer components` so Tailwind utilities can
override it (an unlayered rule would silently beat `nav:hidden`).

Tailwind v4 is CSS-first: the design tokens (SF Pro stacks, ink/canvas/link colors, the custom
`tablet`/`nav`/`wide` breakpoints) live in the `@theme` block of `src/index.css` — there is no
`tailwind.config.js` and none should be added. The vendored `skills/` and `docs/` prose is kept out of
Tailwind's auto-content-detection with `@source not` exclusions (and out of Vite's dependency scan via
`optimizeDeps.entries`) — without them, class-shaped tokens in the prose leak into the shipped CSS.

## Environment variables

The app reads **no** environment variables. One optional variable drives the sitemap generator only
(see `.env.example`):

| Variable | Read by | Default |
|---|---|---|
| `VITE_SITE_URL` | `scripts/build-sitemap.mjs` (base URL written into `public/sitemap.xml` / `robots.txt`) | `http://localhost:5173/` |

## SEO

`public/sitemap.xml` (590 routes) is generated from the tested `src/lib/sitemap.ts` seam — never a
hand-maintained list. `public/robots.txt` and `index.html` (OG/Twitter meta, JSON-LD WebSite+Organization)
are part of the same deliverable — one `VITE_SITE_URL` value stamps both the sitemap's base and the
robots.txt `Sitemap:` directive. Honest limitation: hash routing means search engines collapse every
route onto the entry URL; the sitemap enumerates the full route set for tooling and a future move to
path routing.

## Local database (optional)

The repo family's documented local PostgreSQL 17 (rootless install or Docker) is set up by
`docs/setup_pg_z.sh`; this SPA does not connect to it. See `docs/DEPLOYMENT.md` §4 for both install
paths and the connection contract (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`).

## Known limitations

- **Demo data.** Prices, specs and product copy for the catalog are illustrative, not Apple's.
- **Imagery is original SVG art**, not Apple's photography or video; Apple's assets are proprietary and
  were deliberately not copied or hot-linked. The reference's hero videos are not reproduced.
- **No backend.** The bag and last order live in memory and reset on reload; checkout takes no payment and
  sends nothing anywhere. Footer destinations other than the store/support/entertainment pages resolve to
  a placeholder page that says so.
- **Fonts.** The stack is SF Pro → system fonts, as on the reference; machines without SF Pro / Helvetica
  fall back to Arial/DejaVu and will look wider.
- **Not verified:** Safari/WebKit and Firefox (only headless Chromium was run); real-device touch; real
  screen-reader output such as VoiceOver/NVDA (semantics and ARIA are present, and the axe-core WCAG 2
  A+AA e2e tier passes with two documented parity-bound exclusions — the reference's own ribbon link
  contrast and its dimmed inactive gallery cards); pixel-diff against the live site (computed-style token
  checks were used instead).
- The Apple name, logo and product names are trademarks of Apple Inc. This is an unaffiliated educational clone.

## Deployment

`npm run build` emits a self-contained `dist/index.html` that runs from `file://`, any static host, or
`vite preview`. Full guide (including the optional local PostgreSQL 17 rootless/Docker setup and the
deployment checklist): [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
