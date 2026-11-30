#!/usr/bin/env bash
# Capture the docs/screenshots/ family on the running dev server (port 5173).
# Usage: bash scripts/capture-screenshots.sh
# Shots 1-10 are the standing family; 11-13 pin the session-3 flyout
# remediation (the new Entertainment flyout, the iPhone three-section content,
# and the mobile accordion expansion). Shots 14-17 pin the session-4 parity
# work (the Home flyout restructure, the Mac family rows, the mobile Home
# expansion, the store chip row + full-form category h1).
# NOTE: agent-browser keeps the session viewport across `open` calls — the
# `--viewport` flag on open does not reset it — so every capture explicitly
# `set viewport` after navigation.
set -euo pipefail
DIR="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$DIR/docs/screenshots"
mkdir -p "$OUT"
BASE="http://localhost:5173"

capture_desktop() { # name, route
  agent-browser open "$BASE$2" >/dev/null 2>&1
  agent-browser set viewport 1440 900 >/dev/null 2>&1
  sleep 2
  agent-browser screenshot "$OUT/$1.png" >/dev/null 2>&1
  echo "captured $1"
}

capture_mobile() { # name, route
  agent-browser open "$BASE$2" >/dev/null 2>&1
  agent-browser set viewport 390 844 >/dev/null 2>&1
  sleep 2
  agent-browser screenshot "$OUT/$1.png" >/dev/null 2>&1
  echo "captured $1"
}

capture_desktop 01-desktop-home ""
capture_desktop 02-desktop-store "#/store"
capture_desktop 03-desktop-product "#/product/iphone-18-pro"
capture_desktop 04-desktop-bag "#/bag"
capture_desktop 05-desktop-checkout "#/checkout"
capture_desktop 06-desktop-entertainment "#/entertainment"

# 11 — the session-3 Entertainment flyout (hover, then shoot)
agent-browser open "$BASE" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser hover 'nav a[href*="entertainment"]' >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/11-desktop-flyout-entertainment.png" >/dev/null 2>&1
echo "captured 11-desktop-flyout-entertainment"

# 12 — iPhone flyout (the reference-exact three-section content)
agent-browser open "$BASE" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser hover 'nav a[href="#/iphone"]' >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/12-desktop-flyout-iphone.png" >/dev/null 2>&1
echo "captured 12-desktop-flyout-iphone"

# 18 — the session-9 store editorial rails (scroll to the rails region)
agent-browser open "$BASE/#/store" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.store-rails').scrollIntoView({ block: 'start' }); 'scrolled'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/18-desktop-store-rails.png" >/dev/null 2>&1
echo "captured 18-desktop-store-rails"

# 19 — the session-10 Mac category shelves ("All models." + the measured rails)
agent-browser open "$BASE/#/store/mac" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/19-desktop-category-mac.png" >/dev/null 2>&1
echo "captured 19-desktop-category-mac"

# 20 — the session-10 Mac "All models." product cards close-up (Buy pills)
agent-browser eval "document.querySelector('.rail-scroller').scrollIntoView({ block: 'center' }); 'scrolled'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/20-desktop-category-mac-all-models.png" >/dev/null 2>&1
echo "captured 20-desktop-category-mac-all-models"

# 21 — the session-11 AirPods marketing page (chapternav + the dark first hero)
agent-browser open "$BASE/#/store/airpods" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/21-desktop-airpods-marketing.png" >/dev/null 2>&1
echo "captured 21-desktop-airpods-marketing"

# 22 — the session-11 AirPods compare module close-up
agent-browser eval "document.querySelector('.airpods-compare').scrollIntoView({ block: 'start' }); 'scrolled'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/22-desktop-airpods-compare.png" >/dev/null 2>&1
echo "captured 22-desktop-airpods-compare"

# 23 — the session-11 Accessories grid page (h1 + chapternav + gallery)
agent-browser open "$BASE/#/store/accessories" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/23-desktop-accessories-grid.png" >/dev/null 2>&1
echo "captured 23-desktop-accessories-grid"

# 24 — the session-11 Accessories curated tab grid close-up
agent-browser eval "document.querySelector('.accessories-curated').scrollIntoView({ block: 'start' }); 'scrolled'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/24-desktop-accessories-curated.png" >/dev/null 2>&1
echo "captured 24-desktop-accessories-curated"

# 25 — the session-12 per-category Mac accessories grid (h1 + chips + gallery)
agent-browser open "$BASE/#/store/mac/accessories" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/25-desktop-mac-accessories.png" >/dev/null 2>&1
echo "captured 25-desktop-mac-accessories"

# 26 — the session-12 iPhone accessories curated grid close-up (the 5-tab family)
agent-browser open "$BASE/#/store/iphone/accessories" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.accessories-curated').scrollIntoView({ block: 'start' }); 'scrolled'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/26-desktop-iphone-accessories-curated.png" >/dev/null 2>&1
echo "captured 26-desktop-iphone-accessories-curated"

capture_mobile 07-mobile-home ""
capture_mobile 09-mobile-store "#/store"
capture_mobile 10-mobile-product "#/product/iphone-18-pro"

# 08 — mobile menu open (the accordion)
agent-browser open "$BASE" >/dev/null 2>&1
agent-browser set viewport 390 844 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('nav button[aria-label=\"Menu\"]').click(); 'opened'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/08-mobile-menu-open.png" >/dev/null 2>&1
echo "captured 08-mobile-menu-open"

# 13 — mobile accordion with Entertainment expanded (session-3)
agent-browser eval "document.querySelector('#mobile-menu button[aria-label=\"Entertainment menu\"]').click(); 'expanded'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/13-mobile-menu-entertainment.png" >/dev/null 2>&1
echo "captured 13-mobile-menu-entertainment"

# 14 — desktop Home flyout (session-4: the reference's restructured three-section model)
agent-browser open "$BASE" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser hover 'nav a[href="#/home"]' >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/14-desktop-flyout-home.png" >/dev/null 2>&1
echo "captured 14-desktop-flyout-home"

# 15 — desktop Mac flyout (session-4: the reference's full product-family rows)
agent-browser open "$BASE" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser hover 'nav a[href="#/mac"]' >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/15-desktop-flyout-mac.png" >/dev/null 2>&1
echo "captured 15-desktop-flyout-mac"

# 16 — mobile accordion with Home expanded (session-4: the new three-section content)
agent-browser open "$BASE" >/dev/null 2>&1
agent-browser set viewport 390 844 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('nav button[aria-label=\"Menu\"]').click(); 'opened'" >/dev/null 2>&1
sleep 1
agent-browser eval "document.querySelector('#mobile-menu button[aria-label=\"Home menu\"]').click(); 'expanded'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/16-mobile-menu-home.png" >/dev/null 2>&1
echo "captured 16-mobile-menu-home"

# 17 — the store category page (session-4: chip row + full-form h1)
capture_desktop 17-desktop-store-watch "#/store/watch"

# validate every file is a non-blank PNG
python3 - "$OUT" << 'PY'
import struct, sys, pathlib
out = pathlib.Path(sys.argv[1])
files = sorted(out.glob("*.png"))
bad = []
for f in files:
    data = f.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        bad.append(f"{f.name}: not a PNG")
        continue
    w, h = struct.unpack(">II", data[16:24])
    if w < 100 or h < 100:
        bad.append(f"{f.name}: too small {w}x{h}")
print(f"{len(files)} PNGs validated" + (f"; BAD: {bad}" if bad else " — all signature+dimension valid"))
sys.exit(1 if bad else 0)
PY

# ---------- session-13: the nav-main marketing pages (D17) ----------
# Shots 27-32 pin the six #/{x} marketing pages; 33 the mobile chapternav.
capture_desktop "27-desktop-marketing-mac" "/#/mac"
capture_desktop "28-desktop-marketing-mac-lineup" "/#/mac"
capture_desktop "29-desktop-marketing-iphone" "/#/iphone"
capture_desktop "30-desktop-marketing-watch" "/#/watch"
capture_desktop "31-desktop-marketing-vision" "/#/vision"
capture_desktop "32-desktop-marketing-home" "/#/home"
capture_mobile "33-mobile-marketing-mac" "/#/mac"

# ---------- session-14: the seam text-fidelity cycle ----------
# Shot 34 pins the S14-8 vision rebuild: the five experiences subsections
# (Entertainment first) over the corrected measured copy.
agent-browser open "$BASE/#/vision" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('section.marketing-statement h2').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
agent-browser eval "window.scrollBy(0, 500); 'scrolled'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/34-desktop-vision-experiences.png" >/dev/null 2>&1
echo "captured 34-desktop-vision-experiences"

# ---------- session-15: the goto marketing family (D18) ----------
# Shots 35-40 pin the five goto pages; 41 the mobile Trade In (the FAQ chips).
capture_desktop "35-desktop-goto-trade-in" "/#/trade-in"
# 36 — the FAQ family (scrolled to the accordion: filter chips + groups)
agent-browser open "$BASE/#/trade-in" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('#goto-faq').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
agent-browser eval "window.scrollBy(0, 90); 'scrolled'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/36-desktop-goto-trade-in-faq.png" >/dev/null 2>&1
echo "captured 36-desktop-goto-trade-in-faq"
capture_desktop "37-desktop-goto-financing" "/#/financing"
capture_desktop "38-desktop-goto-personal-setup" "/#/personal-setup"
capture_desktop "39-desktop-goto-shopping-help" "/#/shopping-help"
capture_desktop "40-desktop-goto-refurbished" "/#/refurbished"
capture_mobile "41-mobile-goto-trade-in" "/#/trade-in"

# ---------- session-16: the /sg/services/ Entertainment family (D20) ----------
# Shots 42-45 pin the rebuilt #/entertainment: the statement hero (42), the
# Apple TV marquee close-up (43, paused so the cards are stable), the Apple
# One section (44) and its light-band close-up (45). Shot 46 pins the mobile
# entertainment hero.
capture_desktop "42-desktop-entertainment-hero" "/#/entertainment"
# 43 — the Apple TV marquee close-up (paused + scrolled to the rail)
agent-browser open "$BASE/#/entertainment" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.entertainment-marquee-toggle')[0].click(); 'paused'" >/dev/null 2>&1
agent-browser eval "document.querySelector('.entertainment-marquee').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/43-desktop-entertainment-marquee.png" >/dev/null 2>&1
echo "captured 43-desktop-entertainment-marquee"
capture_desktop "44-desktop-entertainment-one" "/#/entertainment"
# 45 — the Apple One section close-up (scrolled to the light band)
agent-browser open "$BASE/#/entertainment" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.entertainment-one').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/45-desktop-entertainment-one-closeup.png" >/dev/null 2>&1
echo "captured 45-desktop-entertainment-one-closeup"
capture_mobile "46-mobile-entertainment-hero" "/#/entertainment"

# ---------- session-17: the per-service pages (D21) ----------
# Shots 47-50 pin the two new service pages: the TV dark hero with its white
# pills (47), the TV marquee close-up (48, paused so the cards are stable),
# the Books light hero (49) and the mobile TV hero (50).
capture_desktop "47-desktop-apple-tv-hero" "/#/apple-tv"
# 48 — the TV marquee close-up (paused + scrolled to the first rail)
agent-browser open "$BASE/#/apple-tv" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.service-rail .entertainment-marquee-toggle')[0].click(); 'paused'" >/dev/null 2>&1
agent-browser eval "document.querySelector('.service-rail').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/48-desktop-apple-tv-marquee.png" >/dev/null 2>&1
echo "captured 48-desktop-apple-tv-marquee"
capture_desktop "49-desktop-apple-books-hero" "/#/apple-books"
capture_mobile "50-mobile-apple-tv-hero" "/#/apple-tv"

# ---------- session-18: the D22 service pair (Apple Arcade + Apple Podcasts) ----------
# Shots 51-55 pin the two new pages: the Arcade red-pill hero with the value
# props below (51), the light games river close-up (52, paused + scrolled to
# the first rail), the dark Games-app band (53), the Podcasts purple-pill hero
# with its standalone rails (54) and the mobile Arcade hero (55).
capture_desktop "51-desktop-apple-arcade-hero" "/#/apple-arcade"
# 52 — the light games river close-up (paused + scrolled to the first rail)
agent-browser open "$BASE/#/apple-arcade" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.service-rail .entertainment-marquee-toggle')[0].click(); 'paused'" >/dev/null 2>&1
agent-browser eval "document.querySelector('.service-rail').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/52-desktop-apple-arcade-river.png" >/dev/null 2>&1
echo "captured 52-desktop-apple-arcade-river"
# 53 — the dark Games-app band (scrolled to the 90px head)
agent-browser open "$BASE/#/apple-arcade" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.service-features-dark').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/53-desktop-apple-arcade-games-band.png" >/dev/null 2>&1
echo "captured 53-desktop-apple-arcade-games-band"
# 54 — the Podcasts purple-pill hero with the standalone rails band below
capture_desktop "54-desktop-apple-podcasts-hero" "/#/apple-podcasts"
capture_mobile "55-mobile-apple-arcade-hero" "/#/apple-arcade"

# ---------- session-19: the D23 service page (Apple Fitness+) ----------
# Shots 56-59 pin the new page: the ink-canvas hero with the green pill and
# the pricing band below (56), the trainer-rails close-up (57, paused +
# scrolled to the metrics band), the activity band (58, the 12 non-linked
# tiles) and the mobile Fitness hero (59).
capture_desktop "56-desktop-apple-fitness-hero" "/#/apple-fitness"
# 57 — the trainer rails close-up (paused + scrolled to the metrics band)
agent-browser open "$BASE/#/apple-fitness" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.service-rail .entertainment-marquee-toggle')[0].click(); 'paused'" >/dev/null 2>&1
agent-browser eval "document.querySelector('.service-rail').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/57-desktop-apple-fitness-trainer-rails.png" >/dev/null 2>&1
echo "captured 57-desktop-apple-fitness-trainer-rails"
# 58 — the activity band (the 12 non-linked tiles + its head)
agent-browser open "$BASE/#/apple-fitness" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.service-rails-head')[1].scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/58-desktop-apple-fitness-activities.png" >/dev/null 2>&1
echo "captured 58-desktop-apple-fitness-activities"
# 59 — the mobile Fitness hero (the ink canvas + green pill at 390px)
capture_mobile "59-mobile-apple-fitness-hero" "/#/apple-fitness"
# 60 — the D24 Apple Music hero (the black canvas + 88px statement + light pill)
capture_desktop "60-desktop-apple-music-hero" "/#/apple-music"
# 61 — the Music plan table (the three measured columns + their footnote-marked pills)
agent-browser open "$BASE/#/apple-music" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.service-plantable').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/61-desktop-apple-music-plan-table.png" >/dev/null 2>&1
echo "captured 61-desktop-apple-music-plan-table"
# 62 — the Music six-block band (the Listening Experience block)
agent-browser open "$BASE/#/apple-music" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.service-block').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/62-desktop-apple-music-blocks.png" >/dev/null 2>&1
echo "captured 62-desktop-apple-music-blocks"
# 63 — the mobile Music hero (the localnav + dark canvas at 390px)
capture_mobile "63-mobile-apple-music-hero" "/#/apple-music"

# ---------- session-21: the S21-1 Music fixes + the D25 iCloud+ page ----------
# Shots 56/60/62 re-capture after the S21-1 fixes (the 34px rings figure, the
# dark localnav + the lead/copy trial-tile ladder, the alternating blocks).
# Shots 64-68 pin the D25 page: the light hero with the large mark + subhead +
# compact blue pill (64), the "Find your fit." plan-chips band (65), a mosaic
# band close-up (66), the six-column scroll row (67) and the mobile hero (68).
capture_desktop "56-desktop-apple-fitness-hero" "/#/apple-fitness"
capture_desktop "60-desktop-apple-music-hero" "/#/apple-music"
# 62 — the alternating blocks (the light Music Discovery tile re-shot)
agent-browser open "$BASE/#/apple-music" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.service-block')[1].scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/62-desktop-apple-music-blocks.png" >/dev/null 2>&1
echo "captured 62-desktop-apple-music-blocks"
# 64 — the D25 iCloud+ hero (the 28px/600 mark + 72px/700 statement + subhead + blue pill)
capture_desktop "64-desktop-icloud-hero" "/#/icloud"
# 65 — the "Find your fit." plan-chips band (the five measured chips)
agent-browser open "$BASE/#/icloud" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.service-plans').scrollIntoView({ block: 'center' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/65-desktop-icloud-plans.png" >/dev/null 2>&1
echo "captured 65-desktop-icloud-plans"
# 66 — the first mosaic band (the bold-lead tiles)
agent-browser open "$BASE/#/icloud" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.service-mosaic').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/66-desktop-icloud-mosaic.png" >/dev/null 2>&1
echo "captured 66-desktop-icloud-mosaic"
# 67 — the six-column scroll row (scrolled one column over)
agent-browser open "$BASE/#/icloud" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.service-plans-scroll').scrollIntoView({ block: 'center' }); document.querySelector('.service-plans-scroll').scrollLeft = 300; 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/67-desktop-icloud-scroll-row.png" >/dev/null 2>&1
echo "captured 67-desktop-icloud-scroll-row"
# 68 — the mobile iCloud+ hero (the 24px mark + 40px statement at 390px)
capture_mobile "68-mobile-icloud-hero" "/#/icloud"

# ---------- session-22: the F-3 localnav sweep + the s22 iCloud+ fidelity fixes ----------
# Shots 69-72 pin the four measured localnavs (F-3): TV's dark band + the
# white-gradient Stream-now capsule, Books' light band + the orange pill,
# Arcade's dark band + the red pill (the in-page Get-started scroll), and
# Podcasts' dark band + the purple-on-white pill. Shots 73-74 pin the s22
# fidelity fixes on the iCloud+ page: the b2 band's restored section intro
# (M-4, the "iCloud.com." paragraph + its Visit link) and the Arcade FAQ
# row's restored three-step list (M-5, expanded).
capture_desktop "69-desktop-apple-tv-localnav" "/#/apple-tv"
capture_desktop "70-desktop-apple-books-localnav" "/#/apple-books"
capture_desktop "71-desktop-apple-arcade-localnav" "/#/apple-arcade"
capture_desktop "72-desktop-apple-podcasts-localnav" "/#/apple-podcasts"
# 73 — the b2 band's section intro (the M-4 restoration: "iCloud.com." + the Visit link)
agent-browser open "$BASE/#/icloud" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.service-mosaic')[1].scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/73-desktop-icloud-b2-intro.png" >/dev/null 2>&1
echo "captured 73-desktop-icloud-b2-intro"
# 74 — the Arcade FAQ row expanded to its three-step list (the M-5 restoration)
agent-browser open "$BASE/#/icloud" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('button.service-faq-row')[5].scrollIntoView({ block: 'center' }); document.querySelectorAll('button.service-faq-row')[5].click(); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/74-desktop-icloud-arcade-faq-steps.png" >/dev/null 2>&1
echo "captured 74-desktop-icloud-arcade-faq-steps"

# ---------- session-23: the F-2 service-card routing sweep ----------
# Shots 75-77 pin the re-routed service-editorial cards: the store's
# "Home essentials." rail (the MUSIC/TV/ARCADE trio routing to the reference's
# measured deep-content destinations — the seasonal playlist/movie/game), the
# mac page's "The Mac experience." shelf (the trio + the ICLOUD+ card routing
# to the clone's #/icloud + the CREATOR STUDIO card), and the mobile store
# rail at 390px (the same cards in the touch scroller).
agent-browser open "$BASE/#/store" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.store-rail')[4].scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/75-desktop-store-service-cards.png" >/dev/null 2>&1
echo "captured 75-desktop-store-service-cards"
agent-browser open "$BASE/#/store/mac" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.store-rail')[5].scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/76-desktop-mac-experience-service-cards.png" >/dev/null 2>&1
echo "captured 76-desktop-mac-experience-service-cards"
capture_mobile "77-mobile-store-service-cards" "#/store"

# ---------- session-24: the F-4 seasonal rail re-measurement ----------
# Shot 78 pins the re-measured rail family: the Personalisation. rail's
# interleaved card order (the engraving card, then the accessory cards, then
# the editorial pair interleaved — the reference's seasonal placement), with
# the Only at Apple. rail close-up carrying the reference's current seven
# cards (the pay-over-time and specialist-setup cards dropped this season).
agent-browser open "$BASE/#/store" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.store-rail')[1].scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/78-desktop-store-personalisation-interleaved.png" >/dev/null 2>&1
echo "captured 78-desktop-store-personalisation-interleaved"
agent-browser eval "document.querySelectorAll('.store-rail')[5].scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/79-desktop-store-only-at-apple-seven.png" >/dev/null 2>&1
echo "captured 79-desktop-store-only-at-apple-seven"

# ---------- session-25: the F-5 category-shelf re-measurement ----------
# Shot 80 pins the re-measured Mac "Only at Apple." shelf (the reference's
# current six cards — the pay-over-time and specialist-setup cards dropped
# this season, the Customise-their-Mac. card second), with shot 81 pinning
# the vision line-up shelf's new ZEISS Optical Inserts card (FREE ENGRAVING,
# From S$149 — the reference's newly-added accessory card).
agent-browser open "$BASE/#/store/mac" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelectorAll('.store-rail')[3].scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/80-desktop-category-mac-only-at-apple.png" >/dev/null 2>&1
echo "captured 80-desktop-category-mac-only-at-apple"
agent-browser open "$BASE/#/store/vision" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.store-rail').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/81-desktop-vision-zeiss-inserts.png" >/dev/null 2>&1
echo "captured 81-desktop-vision-zeiss-inserts"

# ---------- session-26: the F-6 mac catalog line-up expansion ----------
# Shot 82 pins the buy-mac first shelf's full ten-card line-up (the
# reference's measured order: MacBook Neo → Air → Pro M6 → Pro PROLED →
# iMac → Mac mini → Mac Studio → Studio Display → Studio Display XDR →
# the compare card — every card now a working configurator). Shot 83 pins
# a new-model configurator page (Mac mini — the Buy deep-link target), and
# shot 84 pins the marketing mac page's converted line-up gallery (the
# nine productId tiles with the clone-priced cards + Buy pills).
agent-browser open "$BASE/#/store/mac" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.store-rail').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/82-desktop-buymac-full-lineup.png" >/dev/null 2>&1
echo "captured 82-desktop-buymac-full-lineup"
agent-browser open "$BASE/#/product/mac-mini?buy" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/83-desktop-mac-mini-configurator.png" >/dev/null 2>&1
echo "captured 83-desktop-mac-mini-configurator"
agent-browser open "$BASE/#/mac" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.marketing-tile') ? 'ok' : document.querySelector('[class*=marketing]').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/84-desktop-marketing-mac-lineup.png" >/dev/null 2>&1
echo "captured 84-desktop-marketing-mac-lineup"

# ---------- session-27: the F-7 ipad catalog line-up expansion ----------
# Shot 85 pins the buy-ipad first shelf's full six-card line-up (the
# reference's measured order: iPad Pro → iPad Air → iPad → iPad mini NEW →
# the compare card → the accessories card — every product card now a working
# configurator). Shot 86 pins a new-model configurator page (iPad mini —
# the Buy deep-link target), and shot 87 pins the marketing ipad page's
# converted line-up gallery (the four productId tiles with the
# clone-priced cards + Buy pills).
agent-browser open "$BASE/#/store/ipad" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.store-rail').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/85-desktop-buyipad-full-lineup.png" >/dev/null 2>&1
echo "captured 85-desktop-buyipad-full-lineup"
agent-browser open "$BASE/#/product/ipad-mini?buy" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/86-desktop-ipad-mini-configurator.png" >/dev/null 2>&1
echo "captured 86-desktop-ipad-mini-configurator"
agent-browser open "$BASE/#/ipad" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.marketing-tile') ? 'ok' : document.querySelector('[class*=marketing]').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/87-desktop-marketing-ipad-lineup.png" >/dev/null 2>&1
echo "captured 87-desktop-marketing-ipad-lineup"

# ---------- session-28: the F-8 iphone catalog line-up expansion ----------
# Shot 88 pins the buy-iphone first shelf's full eight-card line-up (the
# reference's measured order: iPhone Duo NEW → iPhone 18 Pro NEW → iPhone
# Air → iPhone 17 → iPhone 17e → iPhone 16 → the compare card → the
# accessories card — every product card now a working configurator).
# Shot 89 pins a new-model configurator page (iPhone 17e — the Buy
# deep-link target), and shot 90 pins the marketing iphone page's converted
# line-up gallery (the six productId tiles with the clone-priced cards +
# Buy pills).
agent-browser open "$BASE/#/store/iphone" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.store-rail').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/88-desktop-buyiphone-full-lineup.png" >/dev/null 2>&1
echo "captured 88-desktop-buyiphone-full-lineup"
agent-browser open "$BASE/#/product/iphone-17e?buy" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/89-desktop-iphone17e-configurator.png" >/dev/null 2>&1
echo "captured 89-desktop-iphone17e-configurator"
agent-browser open "$BASE/#/iphone" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.marketing-tile') ? 'ok' : document.querySelector('[class*=marketing]').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/90-desktop-marketing-iphone-lineup.png" >/dev/null 2>&1
echo "captured 90-desktop-marketing-iphone-lineup"

# 91 — the F-9 buy-watch full line-up (the reference's seven-card "All models." shelf)
agent-browser open "$BASE/#/store/watch" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.rail-scroller').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/91-desktop-buywatch-full-lineup.png" >/dev/null 2>&1
echo "captured 91-desktop-buywatch-full-lineup"

# 92 — the F-9 Apple Watch SE 3 configurator (the measured Finish/Case size/Strap panel)
agent-browser open "$BASE/#/product/apple-watch-se-3?buy" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/92-desktop-watchse3-configurator.png" >/dev/null 2>&1
echo "captured 92-desktop-watchse3-configurator"

# 93 — the F-9 marketing watch line-up (the three converted tiles)
agent-browser open "$BASE/#/watch" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.marketing-tile').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/93-desktop-marketing-watch-lineup.png" >/dev/null 2>&1
echo "captured 93-desktop-marketing-watch-lineup"

# ---------- session-30: the F-10 home catalog line-up expansion ----------
# Shot 94 pins the buy-home first shelf's full five-card line-up (the
# reference's measured order: Apple HomeView NEW → Apple TV 4K NEW →
# HomePod mini 2 NEW → HomePod → the accessories card — no compare card on
# the reference's home shelf — every product card now a working configurator).
# Shot 95 pins a new-model configurator page (HomePod mini 2 — the Buy
# deep-link target with the reference's measured five-colour panel), and
# shot 96 pins the marketing home page's converted line-up gallery (the
# four productId tiles with the clone-priced cards + Buy pills).
agent-browser open "$BASE/#/store/home" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.rail-scroller').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/94-desktop-buyhome-full-lineup.png" >/dev/null 2>&1
echo "captured 94-desktop-buyhome-full-lineup"
agent-browser open "$BASE/#/product/homepod-mini-2?buy" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/95-desktop-homepodmini2-configurator.png" >/dev/null 2>&1
echo "captured 95-desktop-homepodmini2-configurator"
agent-browser open "$BASE/#/home" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('.marketing-tile').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/96-desktop-marketing-home-lineup.png" >/dev/null 2>&1
echo "captured 96-desktop-marketing-home-lineup"

# ---------- session-31: the F-11 airpods catalog line-up expansion ----------
# Shot 97 pins the airpods marketing page's converted hero line-up (the
# three productId heroes with the catalog-derived prices — the reference's
# measured "Starting at S$199"/"S$749" strings dropped for the clone-honest
# S$99 / From S$649 — and the product Buy CTAs), shot 98 pins the AirPods
# Max 2 configurator (the Buy deep-link target with the reference's measured
# five-colour panel), and shot 99 pins the store page's superset product grid
# (the LAST category closed: the four-model airpods line-up — every product
# card a working configurator).
agent-browser open "$BASE/#/store/airpods" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/97-desktop-airpods-heroes.png" >/dev/null 2>&1
echo "captured 97-desktop-airpods-heroes"
agent-browser open "$BASE/#/product/airpods-max-2?buy" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser screenshot "$OUT/98-desktop-airpodsmax2-configurator.png" >/dev/null 2>&1
echo "captured 98-desktop-airpodsmax2-configurator"
agent-browser open "$BASE/#/store/airpods" >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('#store-all-products').scrollIntoView({ block: 'start' }); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser screenshot "$OUT/99-desktop-airpods-superset-grid.png" >/dev/null 2>&1
echo "captured 99-desktop-airpods-superset-grid"
