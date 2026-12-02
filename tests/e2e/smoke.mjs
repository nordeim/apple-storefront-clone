// Browser smoke test. Needs: npm run build, plus 'npm i --no-save playwright' and 'npx playwright install chromium'.
// Run from the repo root: node tests/e2e/smoke.mjs  (exits non-zero on any FAIL).
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const url = `file://${process.cwd()}/dist/index.html`;
const b = await chromium.launch();
/** @type {string[]} */
const results = [];
/** @type {string[]} */
const errors = [];
/** @param {string} name @param {boolean} cond @param {string} [extra] */
const ok = (name, cond, extra='') => { results.push(`${cond ? 'PASS' : 'FAIL'} ${name} ${extra}`); };
/** @param {import('playwright').Page} p @param {() => Promise<boolean>} fn @param {number} [timeout] */
const waitForState = async (p, fn, timeout = 12000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await fn()) return true;
    await p.waitForTimeout(400);
  }
  return false;
};
/** @param {import('playwright').ViewportSize} [vp] @param {Record<string, unknown>} [opts] */
async function page(vp, opts={}) {
  const ctx = await b.newContext({ viewport: vp, ...opts });
  const p = await ctx.newPage();
  p.on('console', m => { if (['error','warning'].includes(m.type())) errors.push(m.text()); });
  p.on('pageerror', e => errors.push('pageerror ' + e.message));
  return p;
}
// ---------- desktop
let p = await page({width:1440,height:900});
await p.goto(url); await p.waitForTimeout(500);
ok('title home', (await p.title()) === 'Apple (Singapore)', await p.title());
ok('hamburger hidden on desktop', !(await p.locator('button[aria-label="Menu"]').isVisible()));
ok('3 hero + 6 promo tiles', (await p.locator('.section-hero .tile').count())===3 && (await p.locator('.section-promo .tile').count())===6);
// flyout
await p.locator('a.globalnav-link', {hasText:'iPhone'}).hover();
ok('flyout opens on hover', await p.locator('#flyout-iphone').isVisible());
ok('flyout lists iPhone 18 Pro', await p.locator('#flyout-iphone a', {hasText:'iPhone 18 Pro'}).isVisible());
await p.mouse.move(700,850); await p.waitForTimeout(100);
ok('flyout closes on leave', (await p.locator('#flyout-iphone').count())===0);
// search
await p.getByRole('button',{name:'Search apple.com'}).click();
await p.locator('#site-search').fill('macbook');
ok('search live results', (await p.locator('#search-panel a', {hasText:'MacBook Pro'}).count())>=2);
await p.locator('#site-search').press('Enter'); await p.waitForTimeout(200);
ok('search route', p.url().includes('#/search?q=macbook'));
ok('search page cards', (await p.locator('main ul > li').count())>=2);
await p.keyboard.press('Escape');
// product -> bag
await p.goto(url+'#/product/iphone-18-pro?buy'); await p.reload(); await p.waitForTimeout(300);
await p.locator('label', {hasText:'512GB'}).click();
ok('price updates to 2,099', await p.getByText('S$2,099').first().isVisible());
await p.getByRole('button',{name:'Add to Bag'}).click();
ok('added status', await p.getByRole('status').filter({hasText:'Added iPhone 18 Pro'}).isVisible());
ok('bag badge 1', (await p.locator('.globalnav-badge').textContent())==='1');
await p.getByRole('button',{name:/Shopping Bag/}).click();
ok('bag popover shows item', await p.locator('#bag-popover', {hasText:'iPhone 18 Pro'}).isVisible());
await p.getByRole('link',{name:'Review Bag'}).first().click(); await p.waitForTimeout(200);
ok('bag page', p.url().endsWith('#/bag'));
await p.locator('select[id^="qty-"]').selectOption('2');
ok('subtotal 4,198', await p.getByText('S$4,198').first().isVisible());
ok('GST line', await p.getByText('Includes GST (9%)').isVisible());
await p.getByRole('link',{name:'Check Out'}).click(); await p.waitForTimeout(200);
await p.getByRole('button',{name:'Place Order'}).click();
ok('validation errors shown', (await p.locator('[role=alert]').count())===5);
ok('focus moves to first invalid', await p.evaluate(()=>document.activeElement?.getAttribute('name'))==='fullName');
await p.fill('[name=fullName]','Tan Wei Ming'); await p.fill('[name=email]','w@example.com');
await p.fill('[name=phone]','91234567'); await p.fill('[name=address]','1 Raffles Place'); await p.fill('[name=postalCode]','12345');
await p.getByRole('button',{name:'Place Order'}).click();
ok('bad postal code rejected', await p.getByText('Postal codes in Singapore have 6 digits.').isVisible());
await p.fill('[name=postalCode]','048616');
await p.getByRole('button',{name:'Place Order'}).click(); await p.waitForTimeout(300);
ok('confirmation route', /#\/confirmation\/EL-[A-Z0-9]{8}$/.test(p.url()), p.url().split('#')[1] ?? '');
ok('order number shown', /^EL-/.test((await p.getByTestId('order-number').textContent()) ?? ''));
ok('bag emptied', (await p.locator('.globalnav-badge').count())===0);
// support lookup
const orderNo = (await p.getByTestId('order-number').textContent()) ?? '';
await p.goto(url+'#/support'); await p.fill('#order-lookup', orderNo); await p.getByRole('button',{name:'Check'}).click();
ok('order status lookup', await p.getByText(`Order ${orderNo} is confirmed`).isVisible());
// session-23 F-2: the store + category service cards route to the measured
// destinations (fresh as_loc=SG captures over the buy-page family)
await p.goto(url+'#/store'); await p.reload(); await p.waitForTimeout(400);
ok('store rail service cards (F-2)', (await p.locator('.rail-scroller').nth(4).locator('a', {hasText:'Get 3 months of Apple Music free.'}).getAttribute('href'))==='https://music.apple.com/sg/playlist/carols-covered/pl.bf978d2a2be54842a241d8dc5b0332fe' && (await p.locator('.rail-scroller').nth(4).locator('a', {hasText:'Get 3 months of Apple TV free'}).getAttribute('href'))==='https://tv.apple.com/sg/movie/a-charlie-brown-christmas/umc.cmc.mbxalimrwrtq72wj4h601pyf' && (await p.locator('.rail-scroller').nth(4).locator('a', {hasText:'Get 3 months of Apple Arcade free.'}).getAttribute('href'))==='https://apps.apple.com/sg/app/sneaky-sasquatch/id1098342019');
// session-24 F-4: the seasonal rail placement re-measured — the
// Personalisation. editorial cards interleave and Only at Apple. carries
// the reference's current seven cards
// s34 F-14: the reference re-added the pay-over-time/specialist-setup
// destinations as second headline links on the trade-in/returns cards —
// the absence check flipped to the presence + goto-href checks
// s35 F-15: the (RED). rail renders in slot 2 (five "New"-badged product
// cards + the editorial promo) and Personalisation. moved to rail index 2
// (pushed down by one — its ten-card set and the accessory interleaving
// unchanged)
ok('store rail (RED) seasonal placement (F-15)', (await p.locator('.rail-scroller').nth(1).locator('li').count())===6 && ((await p.locator('.rail-scroller').nth(1).locator('li').first().textContent()) ?? '').includes('HomePod mini 2 (RED)') && (await p.locator('.rail-scroller').nth(1).locator('a', {hasText:'AirTag with AirTag FineWoven Key Ring (RED)'}).getAttribute('href'))==='#/info/airtag-with-airtag-finewoven-key-ring-red-new' && (await p.locator('.rail-scroller').nth(1).locator('a', {hasText:'Join us in the fight to end AIDS.'}).getAttribute('href'))==='#/info/join-us-in-the-fight-to-end-aids');
ok('store rail seasonal placement (F-4)', (await p.locator('.rail-scroller').nth(2).locator('li').count())===10 && ((await p.locator('.rail-scroller').nth(2).locator('li').nth(1).textContent()) ?? '').includes('AirPods Pro 3') && (await p.locator('.rail-scroller').nth(5).locator('li').count())===7);
ok('store rail two-link cards (F-14)', (await p.locator('.rail-scroller').nth(5).locator('a', {hasText:'Pay in full or pay over time. Your choice.'}).getAttribute('href'))==='#/financing' && (await p.locator('.rail-scroller').nth(5).locator('a', {hasText:'Set up your new device with help from a Specialist.'}).getAttribute('href'))==='#/personal-setup' && (await p.locator('.rail-scroller').nth(5).locator('a', {hasText:'Trade in your device, get credit towards a new one.'}).getAttribute('href'))==='#/trade-in');
// s38 F-18a/b/c/d: the rail product-name NBSP corpus — BYTE-EXACT (raw
// textContent equality; hasText normalizes NBSP→space on both sides, so
// it cannot pin the bytes) + the Green/Orange cards' product re-routing
// (the measured reference hrefs) + the "MacBook Pro" title stays REGULAR
// on the rail (measured, per-surface)
{
  const first = await p.locator('.rail-scroller').first().locator('li .rail-card-name').allTextContents();
  ok('store rail NBSP product-name corpus (F-18a)', JSON.stringify(first)===JSON.stringify(['iPhone\u00A018\u00A0Pro','Apple\u00A0Watch Series\u00A012','MacBook Pro','Apple\u00A0HomeView','iPad mini','iPhone\u00A0Duo','Apple Watch Ultra\u00A04','MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display','Apple TV 4K','AirPods\u00A05','HomePod mini 2','iMac']));
  const m6Eyebrow = await p.locator('.rail-scroller').first().locator('li .rail-card-eyebrow').nth(2).textContent();
  ok('store rail M6 eyebrow NBSP (F-18a)', m6Eyebrow==='NEW 14\u201d WITH\u00A0M6');
  const holidayNames = await p.locator('.rail-scroller').nth(3).locator('li .rail-card-name').allTextContents();
  ok('store rail Holiday picks NBSP labels (F-18c)', JSON.stringify(holidayNames)===JSON.stringify(['Everything\u2019s better together.','iPhone\u00A018\u00A0Pro - New','Tech21 FlexPulse Fauxven Art Case for iPhone\u00A017 (MagSafe compatible)','iPhone\u00A017','MOFT Snap Field MagSafe Wallet Stand - Only at Apple','Powerbeats Pro 2 \u2013 High-Performance Earbuds \u2013 Quick Sand','AirTag FineWoven Key Ring \u2013 Dark Olive - New','ShiftCam SnapPocket Light\u00A02 Magnetic LED Ring Light - New','mophie Knit Air Folio Case for 11\u2011inch iPad\u00A0Air - Only at Apple','Smart\u00A0Folio for iPad\u00A0mini (A20\u00A0Pro) - Taupe - New','Rains 14\u201d Utility Sleeve for MacBook and iPad - Only at Apple','Make their joy full.']));
  const greenH = await p.locator('.rail-scroller').nth(4).locator('a', {hasText:'HomePod mini 2 - Green'}).getAttribute('href');
  const orangeH = await p.locator('.rail-scroller').nth(4).locator('a', {hasText:'AirPods Max 2 - Orange'}).getAttribute('href');
  ok('store rail Green/Orange re-route to products (F-18d)', greenH==='#/product/homepod-mini-2' && orangeH==='#/product/airpods-max-2');
}
// s38 F-18e/f/g/h/i: the footnote-marker corpus + the GST-approximation
// lines (render prices derive from THIS clone's catalog, D10) + the store
// footnotes section (the markers' destination — raw textContent pins)
{
  const tradeIn = await p.locator('.rail-scroller').nth(5).locator('li', {hasText:'Trade in your device, get credit towards a new one.'}).locator('.rail-card-main-link').textContent();
  ok('store rail trade-in ‡ marker (F-18e)', tradeIn==='Trade in your device, get credit towards a new one.\u2021');
  const edu = await p.locator('.rail-scroller').nth(6).locator('li', {hasText:'education pricing'}).locator('.rail-card-name').textContent();
  ok('store rail education ※/# markers (F-18f)', edu==='Save on a new Mac, iPad, and Apple\u00A0Watch\u203B with education pricing.#');
  const camp = await p.locator('.rail-scroller').nth(5).locator('li', {hasText:'Join the fun at Apple Camp'}).locator('.rail-card-name').textContent();
  ok('store rail Apple Camp NBSP (F-18e)', camp==='Join the fun at Apple\u00A0Camp');
  const neo = await p.locator('.rail-scroller').nth(2).locator('li', {hasText:'MacBook Neo'}).locator('.rail-card-desc').nth(1).textContent();
  ok('store rail GST approximation line (F-18g)', neo==='Includes GST of approx. S$74.23.\u2206');
  const musicDesc = await p.locator('.rail-scroller').nth(4).locator('li', {hasText:'3 months of Apple Music'}).locator('.rail-card-desc').textContent();
  ok('store rail Music ± marker (F-18h)', musicDesc==='Included with the purchase of selected Apple devices.\u00B1');
  const footCount = await p.locator('.store-footnotes .store-footnote').count();
  const firstFoot = await p.locator('.store-footnotes .store-footnote').first().textContent();
  const diamondFoot = 'From now until 4\u00A0December\u00A02026, Apple will donate US$5 for every purchase made with Apple\u00A0Pay at an Apple Store, in the Apple Store app or on apple.com. Donations are limited to a maximum of three million US dollars (US$3,000,000). The donation goes to Fund for the Global Fund, a US charity, to fight AIDS and help fund critical health\u00A0programmes.';
  ok('store footnotes section renders (F-18i)', footCount===8 && firstFoot==='\u25C8 '+diamondFoot);
}
// s39 F-19a: the product-page h1 corpus — BYTE-EXACT (raw textContent
// equality; getByRole normalizes NBSP→space on both sides, so the byte
// guarantee cannot live there). The measured per-product forms + the two
// title exceptions ("Shop iPhone 18 Pro and iPhone 18 Pro Max" / "Buy
// MacBook Pro with Liquid Retina XDR" — regular titles vs NBSP h1s, the
// reference's own byte split)
{
  await p.goto(url+'#/product/iphone-18-pro'); await p.reload(); await p.waitForTimeout(400);
  const h1 = await p.locator('h1').textContent();
  ok('product h1 Buy iPhone 18 Pro NBSP (F-19a)', h1==='Buy iPhone\u00A018\u00A0Pro');
  ok('product title regular + combined (F-19a)', (await p.title())==='Shop iPhone 18 Pro and iPhone 18 Pro Max - Apple (Singapore)');
  await p.goto(url+'#/product/apple-vision-pro'); await p.reload(); await p.waitForTimeout(400);
  const vh1 = await p.locator('h1').textContent();
  ok('product h1 Buy Apple Vision Pro NBSP (F-19a)', vh1==='Buy Apple\u00A0Vision\u00A0Pro');
  await p.goto(url+'#/product/macbook-neo'); await p.reload(); await p.waitForTimeout(400);
  const nh1 = await p.locator('h1').textContent();
  ok('product h1 Buy MacBook Neo regular (F-19a)', nh1==='Buy MacBook Neo' && (await p.title())==='Buy MacBook Neo - Apple (Singapore)');
  await p.goto(url+'#/product/apple-homeview'); await p.reload(); await p.waitForTimeout(400);
  const hh1 = await p.locator('h1').textContent();
  ok('product h1 Buy Apple HomeView regular (F-19a)', hh1==='Buy Apple HomeView');
  await p.goto(url+'#/product/macbook-pro-proled'); await p.reload(); await p.waitForTimeout(400);
  const ph1 = await p.locator('h1').textContent();
  ok('product h1 PROLED with-form regular (F-19a)', ph1==='Buy MacBook Pro with PROLED XDR Display' && (await p.title())==='Buy MacBook Pro with PROLED XDR Display - Apple (Singapore)');
}
// s39 F-19b: the buy-shelf product-name corpus — BYTE-EXACT (the marketing
// pages' first-shelf labels carry the reference's own NBSP forms; the ipad
// shelf stays ALL regular — zero drift there, measured)
{
  await p.goto(url+'#/store/mac'); await p.reload(); await p.waitForTimeout(400);
  const mac = await p.locator('.rail-scroller').first().locator('li .rail-card-name').allTextContents();
  ok('mac shelf NBSP + no-with forms (F-19b)', JSON.stringify(mac)===JSON.stringify(['MacBook Neo','MacBook Air','MacBook Pro','MacBook\u00A0Pro PROLED\u00A0XDR\u00A0Display','iMac','Mac mini','Mac Studio','Studio Display','Studio\u00A0Display XDR','Which Mac is right for you?']));
  await p.goto(url+'#/store/iphone'); await p.reload(); await p.waitForTimeout(400);
  const iph = await p.locator('.rail-scroller').first().locator('li .rail-card-name').allTextContents();
  ok('iphone shelf NBSP + combined-18-Pro forms (F-19b)', JSON.stringify(iph)===JSON.stringify(['iPhone\u00A0Duo','iPhone\u00A018\u00A0Pro & iPhone\u00A018\u00A0Pro Max','iPhone Air','iPhone\u00A017','iPhone\u00A017e','iPhone\u00A016','Which iPhone is right for you?','Explore iPhone accessories.']));
  await p.goto(url+'#/store/watch'); await p.reload(); await p.waitForTimeout(400);
  const wch = await p.locator('.rail-scroller').first().locator('li .rail-card-name').allTextContents();
  ok('watch shelf Series 12 NBSP (F-19b)', JSON.stringify(wch)===JSON.stringify(['Apple\u00A0Watch Series\u00A012','Apple Watch Ultra 4','Apple Watch SE 3','Apple Watch Herm\u00E8s Series 12','Apple Watch Herm\u00E8s Ultra 4','Which Apple Watch is right for you?','Explore all Apple Watch accessories.']));
  await p.goto(url+'#/store/vision'); await p.reload(); await p.waitForTimeout(400);
  const vis = await p.locator('.rail-scroller').first().locator('li .rail-card-name').allTextContents();
  ok('vision shelf Vision-regular Pro-NBSP (F-19b)', JSON.stringify(vis)===JSON.stringify(['Apple Vision\u00A0Pro','ZEISS Optical Inserts','Explore all Apple Vision Pro accessories.']));
  await p.goto(url+'#/store/home'); await p.reload(); await p.waitForTimeout(400);
  const hm = await p.locator('.rail-scroller').first().locator('li .rail-card-name').allTextContents();
  ok('home shelf HomeView NBSP (F-19b)', JSON.stringify(hm)===JSON.stringify(['Apple\u00A0HomeView','Apple TV 4K','HomePod mini 2','HomePod','Explore all smart home accessories.']));
  await p.goto(url+'#/store/ipad'); await p.reload(); await p.waitForTimeout(400);
  const ipd = await p.locator('.rail-scroller').first().locator('li .rail-card-name').allTextContents();
  ok('ipad shelf all-regular (F-19b)', JSON.stringify(ipd)===JSON.stringify(['iPad Pro','iPad Air','iPad','iPad mini','Which iPad is right for you?','Explore all iPad accessories.']));

// s40 F-20a/F-20b: the marketing + goto/entertainment name-form corpus —
// BYTE-EXACT (the chapternav labels, the h1s, the section heads, the tile
// names + the trade-in hero's inline sup anatomy; JS-escape byte pins)
{
  await p.goto(url+'#/iphone'); await p.reload(); await p.waitForTimeout(400);
  // the chips carry a "New" badge span — read the label's own text node
  const ch = await p.evaluate(() => [...document.querySelectorAll('nav.marketing-chapternav .chapternav-chip')].map((a) => a.querySelector('.chapternav-label')?.childNodes[0].textContent ?? ''));
  ok('iphone chapternav NBSP labels (F-20a)', JSON.stringify(ch)===JSON.stringify(['iPhone\u00A0Duo','iPhone\u00A018\u00A0Pro','iPhone\u00A0Air','iPhone\u00A017','iPhone\u00A017e','iPhone\u00A016','Compare','Accessories','Shop\u00A0iPhone','iOS\u00A027']));
  await p.goto(url+'#/watch'); await p.reload(); await p.waitForTimeout(400);
  // getByRole name matching normalizes NBSP, so these pins read the raw
  // textContent bytes instead (the h2s' exact forms — the F-26 valueprops h2s
  // carry the reference's <br> line anatomy, so the br joins read as the
  // rendered single space, not the DOM's byte-level "bestplace" join)
  const wheads = await p.evaluate(() => [...document.querySelectorAll('h2')].map((h) => [...h.childNodes].map((n) => n.nodeName === 'BR' ? ' ' : n.textContent).join('')));
  ok('watch h1 NBSP + heads (F-20a)', (await p.locator('h1').textContent())==='Apple\u00A0Watch' && wheads.includes('Apple\u00A0Watch essentials.') && wheads.includes('Made for each\u00A0other.') && wheads.some((t)=>t.startsWith('Why Apple is the best place to buy Apple\u00A0Watch.')) && !wheads.some((t)=>t.startsWith('Why Apple is the best place to buy Apple Watch.')));
  await p.goto(url+'#/vision'); await p.reload(); await p.waitForTimeout(400);
  const vheads = await p.evaluate(() => [...document.querySelectorAll('h2, h3')].map((h) => h.textContent));
  ok('vision h1 + M5 chip head NBSP (F-20a)', (await p.locator('h1').textContent())==='Apple\u00A0Vision\u00A0Pro' && vheads.includes('New powerful M5\u00A0chip and comfortable\u00A0Dual\u00A0Knit\u00A0Band.') && vheads.includes('Take a closer\u00A0look.') && vheads.includes('Explore Apple\u00A0Vision\u00A0Pro accessories.') && !vheads.includes('New powerful M5 chip and comfortable Dual Knit Band.'));
  await p.goto(url+'#/home'); await p.reload(); await p.waitForTimeout(400);
  const hnames = await p.locator('.marketing-lineup h3, .marketing-tile-name').allTextContents();
  ok('home lineup tile NBSP forms (F-20a)', hnames.some((t)=>t==='Apple\u00A0HomeView') && hnames.some((t)=>t==='Apple\u00A0TV\u00A04K') && hnames.some((t)=>t==='HomePod\u00A0mini\u00A02'));
  await p.goto(url+'#/trade-in'); await p.reload(); await p.waitForTimeout(400);
  ok('trade-in inline Footnote sup (F-20b)', ((await p.locator('.goto-hero-sup .sr-only').textContent()) ?? '')==='\u00A0Footnote\u00A0' && ((await p.locator('.goto-hero-sup').textContent()) ?? '')==='\u00A0Footnote\u00A0\u25CA');
  await p.goto(url+'#/entertainment'); await p.reload(); await p.waitForTimeout(400);
  const enames = await p.locator('.entertainment-service h2').allTextContents();
  ok('entertainment Fitness+ NBSP + hero bytes (F-20b)', JSON.stringify(enames)===JSON.stringify(['Apple\u00a0TV','Apple Music','Apple Arcade','Apple\u00a0Fitness+','Apple Podcasts']) && ((await p.locator('.entertainment-hero-intro, .entertainment-hero p').first().textContent()) ?? '').includes('Spatial\u00a0Audio'));
}
// s41 F-21: the closing-directory corpus — BYTE-EXACT (the reference's
// grouped, large-type strip: the visible h2, the three h3-headed groups,
// the full per-group link arrays, and the re-byted NBSP join forms; the
// iPhone inverse — every link regular, the NBSP only in the group heading)
{
  await p.goto(url+'#/mac'); await p.reload(); await p.waitForTimeout(400);
  const mheads = await p.locator('.marketing-directory-group-heading').allTextContents();
  const mlinks = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group')].map((g) => [...g.querySelectorAll('a')].map((a) => a.textContent)));
  ok('mac directory groups NBSP + full arrays (F-21)', JSON.stringify(mheads)===JSON.stringify(['Explore Mac','Shop Mac','More from Mac']) && JSON.stringify(mlinks)===JSON.stringify([['Explore All Mac','MacBook Neo','MacBook\u00A0Air','MacBook\u00A0Pro','iMac','Mac\u00A0mini','Mac\u00A0Studio','Displays','Compare Mac','Switch from PC to Mac'],['Shop Mac','Mac Accessories','Apple Trade In','Financing','Personal Setup'],['Mac Support','AppleCare','macOS 27','Apple Intelligence and Siri','Apps by Apple','Apple Creator Studio','Better with iPhone','iCloud+','Mac for Business','Education','Apple at Work']]));
  await p.goto(url+'#/ipad'); await p.reload(); await p.waitForTimeout(400);
  const ilinks = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group')].map((g) => [...g.querySelectorAll('a')].map((a) => a.textContent)));
  ok('ipad directory groups NBSP + full arrays (F-21)', JSON.stringify(ilinks)===JSON.stringify([['Explore All iPad','iPad\u00A0Pro','iPad\u00A0Air','iPad','iPad\u00A0mini','Apple\u00A0Pencil','Keyboards','Compare\u00A0iPad'],['Shop iPad','iPad Accessories','Apple Trade In','Financing','Personal Setup'],['iPad Support','AppleCare','iPadOS 27','Apple Intelligence and Siri','Apps by Apple','Apple Creator Studio','iCloud+','Education','Apple at Work']]));
  await p.goto(url+'#/iphone'); await p.reload(); await p.waitForTimeout(400);
  const ph = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group-heading')].map((h) => h.textContent));
  const plinks = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group')].map((g) => [...g.querySelectorAll('a')].map((a) => a.textContent)));
  ok('iphone directory heading NBSP + all-regular links (F-21)', JSON.stringify(ph)===JSON.stringify(['Explore\u00A0iPhone','Shop iPhone','More from iPhone']) && JSON.stringify(plinks)===JSON.stringify([['Explore All iPhone','iPhone Duo','iPhone 18 Pro','iPhone Air','iPhone 17','iPhone 17e','iPhone 16','Compare iPhone','Switch from Android'],['Shop iPhone','iPhone Accessories','Apple Trade In','Financing','Personal Setup'],['iPhone Support','AppleCare','iOS 27','Apple Intelligence and Siri','Apps by Apple','iPhone Privacy','Better with Mac','iCloud+','Wallet, Pay','Apple at Work']]));
  await p.goto(url+'#/watch'); await p.reload(); await p.waitForTimeout(400);
  const wh2 = await p.locator('.marketing-directory-header').textContent();
  const wh3 = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group-heading')].map((h) => h.textContent));
  const wfit = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group a')].find((a) => a.textContent==='Apple Fitness+')?.getAttribute('href'));
  // L-1 (the s41-cycle audit): the watch directory's FULL link corpus joins
  // the byte-exact pin class the other four pages already carry (the commit's
  // own "five full group arrays" claim, made true) — a model+pin co-drift on
  // the watch rows (incl. the six NBSP forms) now has a DOM-level net.
  const wlinks = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group')].map((g) => [...g.querySelectorAll('a')].map((a) => a.textContent)));
  ok('watch directory h2 NBSP + Fitness+ row (F-21)', wh2==='Apple\u00A0Watch' && JSON.stringify(wh3)===JSON.stringify(['Explore Watch','Shop Watch','More from Watch']) && wfit==='#/apple-fitness');
  ok('watch directory full group arrays (F-21 + the s41-cycle audit L-1)', JSON.stringify(wlinks)===JSON.stringify([['Explore All Apple\u00A0Watch','Apple Watch Series 12','Apple Watch Ultra 4','Apple Watch SE 3','Apple\u00A0Watch\u00A0Nike','Apple\u00A0Watch\u00A0Hermès','Compare Watch','Why Apple\u00A0Watch'],['Shop Apple\u00A0Watch','Apple Watch Straps','Apple Watch Accessories','Apple Trade In','Financing','Personal Setup'],['Apple\u00A0Watch Support','AppleCare','watchOS 27','Apple Watch For Your Kids','Apps by Apple','Apple Fitness+','Education']]));
  await p.goto(url+'#/home'); await p.reload(); await p.waitForTimeout(400);
  const hvariant = await p.evaluate(() => document.querySelector('.marketing-directory')?.className ?? '');
  const hlinks = await p.evaluate(() => [...document.querySelectorAll('.marketing-directory-group')].map((g) => [...g.querySelectorAll('a')].map((a) => a.textContent)));
  ok('home directory compact variants + groups (F-21)', hvariant==='marketing-directory marketing-directory-pad-compact marketing-directory-gap-compact' && JSON.stringify(hlinks)===JSON.stringify([['Explore Home','Apple HomeView','Apple\u00A0TV\u00A04K','HomePod','HomePod mini 2'],['Shop Home','Shop Home Accessories','Personal Setup'],['Home Support','AppleCare for Apple TV','AppleCare for HomePod','Apple\u00A0TV app','Apple TV','Home app','Apple Music','AirPlay']]));
  // the vision page ships NO closing directory (the reference's own shape)
  await p.goto(url+'#/vision'); await p.reload(); await p.waitForTimeout(400);
  ok('vision has no closing directory (F-21)', (await p.locator('.marketing-directory').count())===0);
  // F-22 (s42): the reference's home page NOW ships a 7-chip chapternav
  // (nav[aria-label="Home family"], measured live 2026-12-01) — the first
  // three chips carry New badges, "Home app" ships a REGULAR space, and
  // every href maps to the clone's existing home family routes. The vision
  // page ships NO chapternav nav at all (verified live: no family nav on
  // /sg/vision/ — the renderer must not ship an empty nav either).
  {
    await p.goto(url+'#/home'); await p.reload(); await p.waitForTimeout(400);
    const chips = await p.evaluate(() => [...document.querySelectorAll('nav.marketing-chapternav a.chapternav-chip')].map((a) => a.querySelector('.chapternav-label')?.childNodes[0].textContent ?? ''));
    const hrefs = await p.evaluate(() => [...document.querySelectorAll('nav.marketing-chapternav a.chapternav-chip')].map((a) => a.getAttribute('href')));
    const badges = await p.evaluate(() => [...document.querySelectorAll('nav.marketing-chapternav a.chapternav-chip')].map((a) => a.querySelector('.chapternav-badge-overview')?.textContent ?? ''));
    const homeAria = await p.evaluate(() => document.querySelector('nav.marketing-chapternav')?.getAttribute('aria-label') ?? '');
    ok('home chapternav 7 chips, byte-exact (F-22)', JSON.stringify(chips)===JSON.stringify(['Apple\u00A0HomeView','Apple\u00A0TV\u00A04K','HomePod\u00A0mini\u00A02','HomePod','Accessories','Shop\u00A0Home','Home app']) && JSON.stringify(hrefs)===JSON.stringify(['#/product/apple-homeview','#/product/apple-tv-4k','#/product/homepod-mini-2','#/product/homepod','#/store/home/accessories','#/store/home','#/info/home-app']) && JSON.stringify(badges)===JSON.stringify(['New','New','New','','','','']) && homeAria==='Home family');
    await p.goto(url+'#/vision'); await p.reload(); await p.waitForTimeout(400);
    ok('vision ships NO chapternav nav (F-22)', (await p.locator('nav.marketing-chapternav').count())===0);
    await p.goto(url+'#/mac'); await p.reload(); await p.waitForTimeout(400);
    ok('mac chapternav still 11 chips (F-22)', (await p.locator('nav.marketing-chapternav a').count())===11);
  }
  // the measured item-level typography split (the second census pass): the
  // BIG "itemElevated" product rows (28px) vs the SMALL rows (17px) + the
  // separator gap above the Compare row (30px; iphone's own 31px tall form)
  await p.goto(url+'#/mac'); await p.reload(); await p.waitForTimeout(400);
  const mt = await p.evaluate(() => {
    const sec = document.querySelector('.marketing-directory');
    const big = sec?.querySelector('.marketing-directory-item-big a');
    const small = sec?.querySelector('.marketing-directory-item:not(.marketing-directory-item-big) a');
    const sep = sec?.querySelector('.marketing-directory-item-sep');
    const bigLi = big?.closest('li');
    const smallLi = small?.closest('li');
    const sepPrev = sep?.previousElementSibling;
    return {
      bigFs: big ? getComputedStyle(big).fontSize : null,
      smallFs: small ? getComputedStyle(small).fontSize : null,
      bigLiMb: bigLi ? getComputedStyle(bigLi).marginBottom : null,
      smallLiMb: smallLi ? getComputedStyle(smallLi).marginBottom : null,
      sepGap: sep && sepPrev ? Math.round(sep.getBoundingClientRect().top - sepPrev.getBoundingClientRect().bottom) : null,
      h3mbs: [...(sec?.querySelectorAll('.marketing-directory-group-heading') ?? [])].map((h) => getComputedStyle(h).marginBottom),
    };
  });
  ok('mac directory big/small split + separator (F-21)', mt.bigFs==='28px' && mt.smallFs==='17px' && mt.bigLiMb==='11px' && mt.smallLiMb==='14px' && mt.sepGap===30 && JSON.stringify(mt.h3mbs)===JSON.stringify(['14px','15px','15px']));
  await p.goto(url+'#/iphone'); await p.reload(); await p.waitForTimeout(400);
  const pt = await p.evaluate(() => {
    const sep = document.querySelector('.marketing-directory-item-sep-tall');
    const prev = sep?.previousElementSibling;
    return sep && prev ? Math.round(sep.getBoundingClientRect().top - prev.getBoundingClientRect().bottom) : null;
  });
  ok('iphone directory tall 31px separator (F-21)', pt===31);
}
// s42 L-2 (the s41-cycle audit, the full measurement): the directory
// header-gap matrix, measured box-to-box (h2.bottom → first-h3.top — the
// clone's own margin convention) on the reference at all three breakpoints:
// DEFAULT (mac/ipad/watch) 48/40/32px — the s41 values 48/40 were right but
// the mobile rule was modeled from the COMPACT observation (2px text-gap
// written as the default's box margin); COMPACT (iphone/home) 14/6/−2px —
// the s41 18/10 values were text-to-text measurements written as box
// margins (a +4px systematic error) and the mobile value was left
// inheriting the tablet 10px (the reference ships the FLUSH −2px form).
{
  /** @param {import('playwright').ViewportSize} vp @param {string} route */
  const gapAt = async (vp, route) => {
    const c = await page(vp);
    await c.goto(url+route); await c.reload(); await c.waitForTimeout(400);
    const g = await c.evaluate(() => {
      const h2 = document.querySelector('.marketing-directory-header');
      const h3 = document.querySelector('.marketing-directory-group-heading');
      return h2 && h3 ? Math.round(h3.getBoundingClientRect().top - h2.getBoundingClientRect().bottom) : null;
    });
    await c.close();
    return g;
  };
  const macD = await gapAt({width:1440,height:900}, '#/mac');
  const homeD = await gapAt({width:1440,height:900}, '#/home');
  const macT = await gapAt({width:834,height:1216}, '#/mac');
  const homeT = await gapAt({width:834,height:1216}, '#/home');
  const macM = await gapAt({width:390,height:844}, '#/mac');
  const homeM = await gapAt({width:390,height:844}, '#/home');
  ok('directory header-gap matrix desktop (L-2 fix)', macD===48 && homeD===14, `mac=${macD} home=${homeD}`);
  ok('directory header-gap matrix tablet (L-2 fix)', macT===40 && homeT===6, `mac=${macT} home=${homeT}`);
  ok('directory header-gap matrix mobile (L-2 fix)', macM===32 && homeM===-2, `mac=${macM} home=${homeM}`);
}
// s43 F-23: the marketing top structure — the ORDER (h1 first, the
// chapternav below it — the clone's former inversion corrected), the
// per-page aria-label forms (the reference's own byte forms, not a uniform
// "{h1} family"), the top matrix (gnav-bottom→h1-top box gap: default
// 148/124/92 · tall 148/144/132 · flush 112/112/132) and the gap matrix
// (h1-bottom→chapternav-top box gap: default 52/36/28 · tall 73/57/49 ·
// flush 0/0/0) — CSS-level pins at all three breakpoints, per the L-1
// lesson (model pins don't catch CSS wiring drift)
{
  /** @param {import('playwright').ViewportSize} vp @param {string} route */
  const topAt = async (vp, route) => {
    const c = await page(vp);
    await c.goto(url+route); await c.reload(); await c.waitForTimeout(400);
    const m = await c.evaluate(() => {
      const gnav = document.querySelector('nav.globalnav-bar, [aria-label="Global"]');
      const h1 = document.querySelector('main h1');
      const nav = document.querySelector('nav.marketing-chapternav');
      if (!gnav || !h1 || !nav) return null;
      return {
        aria: nav.getAttribute('aria-label') ?? '',
        order: h1.getBoundingClientRect().bottom <= nav.getBoundingClientRect().top + 1,
        topGap: Math.round(h1.getBoundingClientRect().top - gnav.getBoundingClientRect().bottom),
        navGap: Math.round(nav.getBoundingClientRect().top - h1.getBoundingClientRect().bottom),
      };
    });
    await c.close();
    // the fail-shaped sentinel (empty/−1) — a missing element fails every pin
    return m ?? { aria: '', order: false, topGap: -1, navGap: -1 };
  };
  const D = {width:1440,height:900}, T = {width:834,height:1216}, M = {width:390,height:844};
  const macD = await topAt(D, '#/mac'),    iphD = await topAt(D, '#/iphone'), hmD = await topAt(D, '#/home');
  const macT = await topAt(T, '#/mac'),    iphT = await topAt(T, '#/iphone'), hmT = await topAt(T, '#/home');
  const macM = await topAt(M, '#/mac'),    iphM = await topAt(M, '#/iphone'), hmM = await topAt(M, '#/home');
  ok('top structure order + aria forms (F-23)',
    [macD,iphD,hmD,macT,iphT,hmT,macM,iphM,hmM].every(m => m && m.order) &&
    macD.aria==='Mac Family of products' && iphD.aria==='iPhone family' && hmD.aria==='Home family',
    JSON.stringify({mac:macD?.aria, iph:iphD?.aria, home:hmD?.aria}));
  ok('top matrix: gnav→h1 box gap (F-23)',
    macD.topGap===148 && iphD.topGap===148 && hmD.topGap===112 &&
    macT.topGap===124 && iphT.topGap===144 && hmT.topGap===112 &&
    macM.topGap===92  && iphM.topGap===132 && hmM.topGap===132,
    `mac=${macD?.topGap}/${macT?.topGap}/${macM?.topGap} iph=${iphD?.topGap}/${iphT?.topGap}/${iphM?.topGap} home=${hmD?.topGap}/${hmT?.topGap}/${hmM?.topGap}`);
  ok('gap matrix: h1→chapternav box gap (F-23)',
    macD.navGap===52 && iphD.navGap===73 && hmD.navGap===0 &&
    macT.navGap===36 && iphT.navGap===57 && hmT.navGap===0 &&
    macM.navGap===28 && iphM.navGap===49 && hmM.navGap===0,
    `mac=${macD?.navGap}/${macT?.navGap}/${macM?.navGap} iph=${iphD?.navGap}/${iphT?.navGap}/${iphM?.navGap} home=${hmD?.navGap}/${hmT?.navGap}/${hmM?.navGap}`);
}
// s43 F-23: the h1 type family — the 80/64px desktop/tablet family the
// clone never shipped (measured live: 80px/600 LH 84px LS -1.2px ≥1069,
// 64px/600 LH 68px LS -0.576px tablet, the mobile 40px default form and
// the 48px/52.008px/-0.144px tall-gap form)
{
  /** @param {import('playwright').ViewportSize} vp @param {string} route */
  const h1At = async (vp, route) => {
    const c = await page(vp);
    await c.goto(url+route); await c.reload(); await c.waitForTimeout(400);
    const cs = await c.evaluate(() => {
      const h1 = document.querySelector('main h1');
      if (!h1) return null;
      const s = getComputedStyle(h1);
      return { size: s.fontSize, lh: s.lineHeight, ls: s.letterSpacing, weight: s.fontWeight };
    });
    await c.close();
    // the fail-shaped sentinel (empty strings) — a missing h1 fails every pin
    return cs ?? { size: '', lh: '', ls: '', weight: '' };
  };
  const macD = await h1At({width:1440,height:900}, '#/mac');
  const macT = await h1At({width:834,height:1216}, '#/mac');
  const macM = await h1At({width:390,height:844}, '#/mac');
  const iphM = await h1At({width:390,height:844}, '#/iphone');
  ok('marketing h1 type family (F-23)',
    macD && macD.size==='80px' && macD.lh==='84px' && macD.ls==='-1.2px' && macD.weight==='600' &&
    macT && macT.size==='64px' && macT.lh==='68px' && macT.ls==='-0.576px' &&
    macM && macM.size==='40px' && macM.lh==='44px' && macM.ls==='normal' &&
    iphM && iphM.size==='48px' && iphM.lh==='52.008px' && iphM.ls==='-0.144px',
    JSON.stringify({macD, macT, macM, iphM}));
}
// s44 F-24: the chapternav chip VISUAL family — the reference's column chips
// (the icon h 64/66 above the 14px/600 ls -0.224px label, the New badge
// BELOW the label at 10px rgb(182,68,0), the a-to-a gap 40, single-row
// scroll at every breakpoint, the 4px ul optical bleed), the home overview
// family (116/100px centered chips, the badge INSIDE the label at 12px)
// and the store re-family (grid chips, h 92/100, the inner scroll
// container) — CSS-level pins, per the L-1 lesson
{
  const SENT = { aDisp: '', aPad: '', iconH: '', labelFont: '', labelMT: '', badgeFont: '', chipH: -1, badgedH: -1, rows: -1, overflowX: '', wrap: '', scrollable: false, bleed: 0, hasBr: false, w: '' };
  /** @param {import('playwright').ViewportSize} vp @param {string} route */
  const chipAt = async (vp, route) => {
    const c = await page(vp);
    await c.goto(url+route); await c.reload(); await c.waitForTimeout(400);
    const m = await c.evaluate(() => {
      const nav = document.querySelector('nav.marketing-chapternav');
      if (!nav) return null;
      const ul = nav.querySelector('ul');
      const a = nav.querySelector('a.chapternav-chip');
      if (!ul || !a) return null;
      const icon = a.querySelector('.chapternav-icon');
      const label = a.querySelector('.chapternav-label');
      const badged = [...nav.querySelectorAll('a.chapternav-chip')].find((el) => el.querySelector('.chapternav-new'));
      const rows = new Set();
      for (const el of nav.querySelectorAll('a')) rows.add(Math.round(el.getBoundingClientRect().y));
      const cs = getComputedStyle(a);
      const ics = icon ? getComputedStyle(icon) : null;
      const lcs = label ? getComputedStyle(label) : null;
      const bnew = badged ? badged.querySelector('.chapternav-new') : null;
      const bcs = bnew ? getComputedStyle(bnew) : null;
      return {
        aDisp: cs.display, aPad: cs.padding, iconH: ics ? ics.height : '',
        labelFont: lcs ? lcs.fontSize+'/'+lcs.fontWeight+'/'+lcs.letterSpacing+'/'+lcs.color : '',
        labelMT: lcs ? lcs.marginTop : '',
        badgeFont: bcs ? bcs.fontSize+'/'+bcs.color : '',
        chipH: Math.round(a.getBoundingClientRect().height),
        badgedH: badged ? Math.round(badged.getBoundingClientRect().height) : -1,
        rows: rows.size, overflowX: getComputedStyle(ul).overflowX, wrap: getComputedStyle(ul).flexWrap,
        scrollable: ul.scrollWidth > ul.clientWidth + 2,
        bleed: (() => {
          const content = nav.closest('.marketing-top-content');
          if (!content) return 0;
          const cr = content.getBoundingClientRect();
          const cs2 = getComputedStyle(content);
          const padL = Number.parseFloat(cs2.paddingLeft) || 0;
          return Math.round(ul.getBoundingClientRect().x - (cr.x + padL));
        })(),
        hasBr: !!(label && label.querySelector('br')),
        w: cs.width,
      };
    });
    await c.close();
    return m ?? SENT;
  };
  const D = {width:1440,height:900}, T = {width:834,height:1216}, M = {width:390,height:844};
  const macD = await chipAt(D, '#/mac'), macT = await chipAt(T, '#/mac'), macM = await chipAt(M, '#/mac');
  const iphD = await chipAt(D, '#/iphone'), watD = await chipAt(D, '#/watch');
  ok('marketing chip family A anatomy + scroll (F-24)',
    macD.aDisp==='block' && macD.aPad==='0px' && macD.iconH==='64px' &&
    macD.labelFont==='14px/600/-0.224px/rgba(0, 0, 0, 0.8)' && macD.labelMT==='10px' &&
    macD.badgeFont==='10px/rgb(182, 68, 0)' && macD.chipH===92 && macD.badgedH===108 &&
    macD.rows===1 && macD.overflowX==='auto' && macD.wrap==='nowrap' && macD.scrollable===true && macD.bleed===-4 &&
    macT.iconH==='64px' && macT.chipH===92 && macT.rows===1 && macT.scrollable===true &&
    macM.iconH==='64px' && macM.chipH===92 && macM.rows===1 && macM.scrollable===true && macM.bleed===-4,
    JSON.stringify({macD, macT, macM}));
  ok('the iphone 66px icon + the watch 2-line labels (F-24)',
    iphD.iconH==='66px' && iphD.chipH===110 && iphD.badgedH===110 && iphD.rows===1 &&
    watD.iconH==='64px' && watD.chipH===126 && watD.hasBr===true && watD.rows===1 && watD.scrollable===true,
    JSON.stringify({iphD, watD}));
  // the home overview family (the badge INSIDE the label, 12px)
  /** @param {import('playwright').ViewportSize} vp */
  const homeChipAt = async (vp) => {
    const c = await page(vp);
    await c.goto(url+'#/home'); await c.reload(); await c.waitForTimeout(400);
    const m = await c.evaluate(() => {
      const nav = document.querySelector('nav.marketing-chapternav');
      const a = nav ? nav.querySelector('a.chapternav-chip-overview') : null;
      if (!a) return null;
      const cs = getComputedStyle(a);
      const badge = a.querySelector('.chapternav-label .chapternav-badge-overview');
      const bcs = badge ? getComputedStyle(badge) : null;
      const ul = nav ? nav.querySelector('ul') : null;
      const rows = new Set();
      for (const el of (nav ? nav.querySelectorAll('a') : [])) rows.add(Math.round(el.getBoundingClientRect().y));
      return {
        disp: cs.display, fd: cs.flexDirection, ai: cs.alignItems, w: cs.width,
        h: Math.round(a.getBoundingClientRect().height), pb: cs.paddingBottom,
        badge: bcs ? bcs.fontSize+'/'+bcs.color : '',
        rows: rows.size,
        scrollable: !!(ul && ul.scrollWidth > ul.clientWidth + 2),
      };
    });
    await c.close();
    return m ?? { disp: '', fd: '', ai: '', w: '', h: -1, pb: '', badge: '', rows: -1, scrollable: false };
  };
  const hmD = await homeChipAt(D), hmM = await homeChipAt(M);
  ok('the home overview chip family B (F-24)',
    hmD.disp==='flex' && hmD.fd==='column' && hmD.ai==='center' && hmD.w==='116px' && hmD.h===109 && hmD.pb==='15px' &&
    hmD.badge==='12px/rgb(182, 68, 0)' && hmD.rows===1 &&
    hmM.w==='100px' && hmM.h===103 && hmM.rows===1 && hmM.scrollable===true,
    JSON.stringify({hmD, hmM}));
  // the store re-family (grid chips + the inner scroll container)
  /** @param {import('playwright').ViewportSize} vp */
  const storeChipAt = async (vp) => {
    const c = await page(vp);
    await c.goto(url+'#/store/accessories'); await c.reload(); await c.waitForTimeout(400);
    const m = await c.evaluate(() => {
      const nav = document.querySelector('nav.accessories-chapternav');
      const items = nav ? nav.querySelector('.accessories-chapternav-items') : null;
      const a = nav ? nav.querySelector('a.chapternav-chip-store') : null;
      if (!items || !a) return null;
      const cs = getComputedStyle(a);
      const icon = a.querySelector('.chapternav-icon');
      const rows = new Set();
      for (const el of items.querySelectorAll('a')) rows.add(Math.round(el.getBoundingClientRect().y));
      return {
        disp: cs.display, pad: cs.padding,
        iconH: icon ? getComputedStyle(icon).height : '',
        h: Math.round(a.getBoundingClientRect().height),
        gap: items.querySelectorAll('a').length > 1 ? Math.round(items.querySelectorAll('a')[1].getBoundingClientRect().x - (items.querySelectorAll('a')[0].getBoundingClientRect().x + items.querySelectorAll('a')[0].getBoundingClientRect().width)) : -1,
        rows: rows.size,
        scrollable: items.scrollWidth > items.clientWidth + 2,
        overflowX: getComputedStyle(items).overflowX,
      };
    });
    await c.close();
    return m ?? { disp: '', pad: '', iconH: '', h: -1, gap: -1, rows: -1, scrollable: false, overflowX: '' };
  };
  // F-25 (live census 2026-12-01/02): the store accessories TOP structure — the
  // h1 in the reference's 80/64/48px family at the marcom band edge, the top
  // matrix 80/80/56, the right-section beside the h1 at ≥735 / stacked below at
  // mobile, the composed gap to the chapternav strip 65/65/53, and the band's
  // own width matrix 1260/730/341. CSS-level pins at all three breakpoints.
  /** @param {import('playwright').ViewportSize} vp @param {string} hash */
  const storeTopAt = async (vp, hash) => {
    const c = await page(vp);
    await c.goto(url + hash); await c.reload(); await c.waitForTimeout(400);
    const m = await c.evaluate(() => {
      const top = document.querySelector('.accessories-top');
      const h1 = document.querySelector('.accessories-h1');
      const aside = document.querySelector('.accessories-header-aside');
      const nav = document.querySelector('nav.accessories-chapternav');
      if (!top || !h1 || !nav) return null;
      const cs = getComputedStyle(h1);
      const band = h1.parentElement;
      const bandBox = band ? band.getBoundingClientRect() : null;
      const chip = nav.querySelector('a.chapternav-chip-store');
      const h1r = h1.getBoundingClientRect();
      const asideBox = aside ? aside.getBoundingClientRect() : null;
      return {
        fs: cs.fontSize, lh: cs.lineHeight, ls: cs.letterSpacing, fw: cs.fontWeight,
        hx: Math.round(h1r.x), hy: Math.round(h1r.y),
        bandX: bandBox ? Math.round(bandBox.x) : -1, bandW: bandBox ? Math.round(bandBox.width) : -1,
        navX: Math.round(nav.getBoundingClientRect().x), navW: Math.round(nav.getBoundingClientRect().width),
        asideCount: aside ? aside.querySelectorAll('a').length : 0,
        gapFromH1: chip ? Math.round(chip.getBoundingClientRect().y - h1r.bottom) : -1,
        gapFromAside: asideBox && chip ? Math.round(chip.getBoundingClientRect().y - asideBox.bottom) : -1,
      };
    });
    await c.close();
    return m ?? { fs: '', lh: '', ls: '', fw: '', hx: -1, hy: -1, bandX: -1, bandW: -1, navX: -1, navW: -1, asideCount: -1, gapFromH1: -1, gapFromAside: -1 };
  };
  const accD = await storeTopAt(D, '#/store/accessories');
  const accT = await storeTopAt(T, '#/store/accessories');
  const accM = await storeTopAt(M, '#/store/accessories');
  ok('the store accessories top structure (F-25, D/T/M)',
    accD.fs==='80px' && accD.lh==='84px' && accD.ls==='-1.2px' && accD.fw==='600' &&
    accD.bandX===90 && accD.bandW===1260 && accD.hx===90 && accD.hy===124 &&
    accD.asideCount===2 && accD.gapFromH1===65 &&
    accT.fs==='64px' && accT.lh==='68px' && accT.ls==='-0.576px' &&
    accT.bandX===52 && accT.bandW===730 && accT.navX===52 && accT.navW===730 && accT.gapFromH1===65 &&
    accM.fs==='48px' && accM.lh==='52.0077px' && accM.ls==='-0.144px' &&
    accM.hx===24 && accM.navX===24 && accM.asideCount===2 && accM.gapFromAside===53,
    JSON.stringify({accD, accT, accM}));
  // the per-category variant (mac 60/60/46) + the vision tight variant (51/51/37)
  const accMacD = await storeTopAt(D, '#/store/mac/accessories');
  const accMacM = await storeTopAt(M, '#/store/mac/accessories');
  const accVisD = await storeTopAt(D, '#/store/vision/accessories');
  const accVisM = await storeTopAt(M, '#/store/vision/accessories');
  ok('the per-category top gaps + the vision tight variant (F-25)',
    accMacD.gapFromH1===60 && accMacD.asideCount===0 && accMacD.fs==='80px' &&
    accMacM.gapFromH1===46 && accMacM.hy===104 &&
    accVisD.gapFromH1===51 && accVisM.gapFromH1===37,
    JSON.stringify({accMacD, accMacM, accVisD, accVisM}));
  // the M-1 audit pin: the ≥1300 band escape's runtime behavior
  {
    const c = await page({ width: 1440, height: 900 });
    await c.goto(url+'#/store/accessories'); await c.reload(); await c.waitForTimeout(400);
    const m = await c.evaluate(() => {
      const nav = document.querySelector('nav.accessories-chapternav');
      if (!nav) return null;
      const cs = getComputedStyle(nav);
      const r = nav.getBoundingClientRect();
      return { ml: cs.marginLeft, x: Math.round(r.x), w: Math.round(r.width) };
    });
    await c.close();
    const m1 = m ?? { ml: '', x: -1, w: -1 };
    const c2 = await page({ width: 1299, height: 900 });
    await c2.goto(url+'#/store/accessories'); await c2.reload(); await c2.waitForTimeout(400);
    const off = await c2.evaluate(() => {
      const nav = document.querySelector('nav.accessories-chapternav');
      if (!nav) return null;
      return { ml: getComputedStyle(nav).marginLeft, w: Math.round(nav.getBoundingClientRect().width) };
    });
    await c2.close();
    const m2 = off ?? { ml: '', w: -1 };
    ok('the store band escape on at 1440, OFF at 1299 (the s44 audit M-1)',
      m1.ml==='-140px' && m1.x===90 && m1.w===1260 && m2.ml==='0px' && m2.w<1000,
      JSON.stringify({m1, m2}));
  }
  // the L-5 audit pin: the home overview chip band at tablet (family B)
  {
    const c = await page({ width: 834, height: 1216 });
    await c.goto(url+'#/home'); await c.reload(); await c.waitForTimeout(400);
    const hm = await c.evaluate(() => {
      const ul = document.querySelector('.marketing-chapternav-list-overview');
      if (!ul) return null;
      const cs = getComputedStyle(ul);
      return { gap: cs.gap, padTop: cs.paddingTop, disp: cs.display };
    });
    await c.close();
    const hT = hm ?? { gap: '', padTop: '', disp: '' };
    ok('the home overview chip band at tablet (the s44 audit L-5)',
      hT.disp==='flex' && hT.gap==='10px' && hT.padTop==='40px', JSON.stringify(hT));
  }
  // the s45-audit M-1 pay at the smoke tier: the tablet aside stays BESIDE
  // the h1 at 834 (re-measured live 2026-12-02 — the reference ships it
  // beside at 735 AND 834; the stacked form is the mobile breakpoint's own)
  {
    const c = await page({ width: 834, height: 1216 });
    await c.goto(url+'#/store/accessories'); await c.reload(); await c.waitForTimeout(400);
    const tm = await c.evaluate(() => {
      const h1 = document.querySelector('.accessories-h1');
      const aside = document.querySelector('.accessories-header-aside');
      if (!h1 || !aside) return null;
      const hr = h1.getBoundingClientRect();
      const link = aside.querySelector('a');
      if (!link) return null;
      const lr = link.getBoundingClientRect();
      return { hx: Math.round(hr.x), ax: Math.round(lr.x), dy: Math.round(lr.y - hr.y), beside: lr.x > hr.x + 300 && lr.y < hr.y + hr.height };
    });
    await c.close();
    const tT = tm ?? { hx: -1, ax: -1, dy: -1, beside: false };
    ok('the tablet right-section BESIDE the h1 at 834 (the s45 audit M-1)',
      tT.beside && tT.dy===5, JSON.stringify(tT));
  }
  // F-26 (live census 2026-12-02): the valueprops card-gallery re-model — the
  // h2 in the 48/40/32px band family with the measured <br> anatomy, the 17px
  // #06c head CTA (top-right at the band edge on the h2's row; 14px below at
  // mobile), the single-row scroll-snap gallery (cards 372/344/260 @ gap 20),
  // the two-sentence card anatomy, and the 36px paddlenav arrows.
  {
    /** @param {import('playwright').ViewportSize} vp @param {string} hash */
    const vpAt = async (vp, hash) => {
      const c = await page(vp);
      await c.goto(url + hash); await c.reload(); await c.waitForTimeout(400);
      const m = await c.evaluate(() => {
        const sec = document.querySelector('section.marketing-valueprops');
        if (!sec) return null;
        const h2 = sec.querySelector('h2');
        const scroll = sec.querySelector('.marketing-valueprops-scroll');
        const list = sec.querySelector('.marketing-valueprops-list');
        const card = sec.querySelector('.marketing-valueprop');
        const cta = sec.querySelector('.marketing-valueprops-cta');
        if (!h2 || !scroll || !list || !card) return null;
        const hcs = getComputedStyle(h2);
        const title = card.querySelector('.marketing-valueprop-title');
        const head = card.querySelector('.marketing-valueprop-head');
        const body = card.querySelector('.marketing-valueprop-body');
        const scs = getComputedStyle(scroll);
        const lcs = getComputedStyle(list);
        const hr = h2.getBoundingClientRect();
        const cr = card.getBoundingClientRect();
        const tcs = title ? getComputedStyle(title) : null;
        const hcs2 = head ? getComputedStyle(head) : null;
        const bcs = body ? getComputedStyle(body) : null;
        const tr = title ? title.getBoundingClientRect() : null;
        return {
          fs: hcs.fontSize, lh: hcs.lineHeight, ls: hcs.letterSpacing, hx: Math.round(hr.x), brs: h2.querySelectorAll('br').length,
          ofx: scs.overflowX, snap: scs.scrollSnapType, gap: lcs.columnGap, cw: Math.round(cr.width), cx: Math.round(cr.x),
          tfs: tcs ? tcs.fontSize : '', tlh: tcs ? tcs.lineHeight : '', tls: tcs ? tcs.letterSpacing : '',
          hfs: hcs2 ? hcs2.fontSize : '', hlh: hcs2 ? hcs2.lineHeight : '',
          bfs: bcs ? bcs.fontSize : '', blh: bcs ? bcs.lineHeight : '',
          tIndent: tr ? Math.round(tr.x - cr.x) : -1,
          cardCount: sec.querySelectorAll('.marketing-valueprop').length,
          arrowCount: sec.querySelectorAll('.marketing-valueprops-arrow').length,
          cta: cta ? { fs: getComputedStyle(cta).fontSize, text: cta.textContent } : /** @type {null} */ (null),
        };
      });
      await c.close();
      return m;
    };
    const d = await vpAt(D, '#/mac');
    const t = await vpAt(T, '#/mac');
    const mo = await vpAt(M, '#/mac');
    const ipadD = await vpAt(D, '#/ipad');
    const base = { fs: '', lh: '', ls: '', hx: -1, brs: -1, ofx: '', snap: '', gap: '', cw: -1, cx: -1, tfs: '', tlh: '', tls: '', hfs: '', hlh: '', bfs: '', blh: '', tIndent: -1, cardCount: -1, arrowCount: -1, cta: null };
    const dm = d ?? base, tm2 = t ?? base, mm = mo ?? base, im = ipadD ?? base;
    ok('the valueprops card-gallery family (F-26, D/T/M)',
      Boolean(      dm.fs==='48px' && dm.lh==='52.0077px' && dm.ls==='-0.144px' && dm.hx===90 && dm.brs===1 &&
      dm.ofx==='scroll' && dm.snap==='x mandatory' && dm.gap==='20px' && dm.cw===372 && dm.cx===90 &&
      dm.tfs==='17px' && dm.tlh==='21.0012px' && dm.tls==='-0.374px' && dm.tIndent===0 &&
      dm.hfs==='28px' && dm.hlh==='32px' && dm.bfs==='17px' && dm.blh==='21.0012px' &&
      dm.cardCount===7 && dm.arrowCount===2 && dm.cta && dm.cta.fs==='17px' && dm.cta.text==='Shop Mac' &&
      tm2.fs==='40px' && tm2.lh==='44px' && tm2.ls==='normal' && tm2.hx===52 && tm2.cw===344 &&
      tm2.hfs==='24px' && tm2.hlh==='28px' && tm2.tfs==='17px' &&
      mm.fs==='32px' && mm.lh==='36px' && mm.ls==='0.128px' && mm.hx===24 && mm.cw===260 && mm.cx===24 &&
      mm.hfs==='21px' && mm.hlh==='25px' && mm.tfs==='14px' && mm.tlh==='18.0008px' && mm.bfs==='14px' &&
      mm.cta && mm.cta.fs==='14px' &&
      im.cardCount===8 && im.cta===null,
      ),
      JSON.stringify({d: dm, t: tm2, m: mm, ipad: im}));
  }
  const stD = await storeChipAt(D), stM = await storeChipAt(M);
  ok('the store re-chapternav family C (F-24)',
    stD.disp==='grid' && stD.pad==='0px' && stD.iconH==='64px' && stD.h===92 && stD.gap===40 && stD.rows===1 &&
    stM.iconH==='72px' && stM.h===100 && stM.rows===1 && stM.scrollable===true && stM.overflowX==='auto',
    JSON.stringify({stD, stM}));
}
  // back to the store page — the following F-14 block probes the store
  // page's top band in the flow position (no goto of its own)
  await p.goto(url+'#/store'); await p.reload(); await p.waitForTimeout(400);
}
// s34 F-14: the seasonal top band (the old five-label quick-links strip
// replaced by the reference's right-aligned subhead + two CTAs) and the
// bottom Quick Links section — NBSP pinned via raw textContent
{
  const subhead = await p.locator('.store-top-band-subhead').textContent();
  ok('store top band (F-14)', subhead==='Find gifts they\u2019ll love this\u00A0holiday.' && (await p.locator('.store-top-band a').count())===2 && (await p.locator('.store-top-band a', {hasText:'Connect with a Specialist'}).getAttribute('href'))==='#/info/connect-with-a-specialist' && (await p.locator('.store-top-band a', {hasText:'Find an Apple Store'}).getAttribute('href'))==='#/info/find-an-apple-store' && (await p.locator('.store-quick-links').count())===0);
  ok('store bottom quick links (F-14)', (await p.locator('.store-page-quick-links a').count())===5 && (await p.locator('.store-page-quick-links a', {hasText:'Order Status'}).getAttribute('href'))==='#/support' && (await p.locator('.store-page-quick-links a', {hasText:'Shopping Help'}).getAttribute('href'))==='#/shopping-help' && (await p.locator('.store-page-quick-links a', {hasText:'Your Saves'}).getAttribute('href'))==='#/info/your-saves');
}
await p.goto(url+'#/store/mac'); await p.reload(); await p.waitForTimeout(400);
ok('mac shelf service cards (F-2)', (await p.locator('.rail-scroller').nth(5).locator('a', {hasText:'All the storage you need.'}).getAttribute('href'))==='#/icloud' && (await p.locator('.rail-scroller').nth(5).locator('a', {hasText:'Get 3 months free when you buy a Mac.'}).getAttribute('href'))==='https://www.apple.com/sg/apple-creator-studio/');
// session-25 F-5: the category shelves' seasonal card sets re-measured — the
// mac Only at Apple. carries the reference's current six cards, the Mac
// experience dropped APPLE AT WORK, and the vision line-up gained the ZEISS
// Optical Inserts card
ok('mac seasonal shelf card set (F-5)', (await p.locator('.rail-scroller').nth(3).locator('li').count())===6 && (await p.locator('.rail-scroller').nth(3).locator('li').filter({hasText:'Customise their Mac.'}).count())===1 && !(await p.locator('.rail-scroller').nth(3).locator('li').filter({hasText:'Pay in full or pay over time'}).count()) && (await p.locator('.rail-scroller').nth(5).locator('li').count())===10 && !(await p.locator('.rail-scroller').nth(5).locator('li').filter({hasText:'Power your workplace'}).count()));
await p.goto(url+'#/store/vision'); await p.reload(); await p.waitForTimeout(400);
ok('vision seasonal shelf card set (F-5)', (await p.locator('.rail-scroller').first().locator('li').count())===3 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'ZEISS Optical Inserts'}).count())===1);
// session-26 F-6: the mac catalog line-up expansion — the buy-mac first
// shelf carries the reference's full ten-card line-up, a new-model Buy pill
// deep-links the working configurator, and the flyout family links re-route
await p.goto(url+'#/store/mac'); await p.reload(); await p.waitForTimeout(400);
ok('mac first shelf full line-up (F-6)', (await p.locator('.rail-scroller').first().locator('li').count())===10 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'MacBook Neo'}).count())===1 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'Studio Display XDR'}).count())===1);
await p.goto(url+'#/product/mac-mini'); await p.reload(); await p.waitForTimeout(400);
ok('new mac-mini product route renders (F-6)', await p.getByRole('heading', {name:'Buy Mac mini', exact:true}).isVisible());
// session-27 F-7: the ipad catalog line-up expansion — the buy-ipad first
// shelf carries the reference's full six-card line-up, and the new-model
// product route renders its configurator
await p.goto(url+'#/store/ipad'); await p.reload(); await p.waitForTimeout(400);
ok('ipad first shelf full line-up (F-7)', (await p.locator('.rail-scroller').first().locator('li').count())===6 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'iPad Pro'}).count())===1 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'iPad mini'}).count())===1);
await p.goto(url+'#/product/ipad-mini'); await p.reload(); await p.waitForTimeout(400);
ok('new ipad-mini product route renders (F-7)', await p.getByRole('heading', {name:'Buy iPad mini', exact:true}).isVisible());
// session-28 F-8: the iphone catalog line-up expansion — the buy-iphone first
// shelf carries the reference's full eight-card line-up, and the new-model
// product route renders its configurator
await p.goto(url+'#/store/iphone'); await p.reload(); await p.waitForTimeout(400);
ok('iphone first shelf full line-up (F-8)', (await p.locator('.rail-scroller').first().locator('li').count())===8 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'iPhone Air'}).count())===1 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'iPhone 17e'}).count())===1 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'iPhone 16'}).count())===1);
await p.goto(url+'#/product/iphone-17e'); await p.reload(); await p.waitForTimeout(400);
ok('new iphone-17e product route renders (F-8)', await p.getByRole('heading', {name:'Buy iPhone 17e', exact:true}).isVisible());
// session-29 F-9: the watch catalog line-up expansion — the buy-watch first
// shelf carries the reference's full seven-card line-up, and the new-model
// product route renders its configurator
await p.goto(url+'#/store/watch'); await p.reload(); await p.waitForTimeout(400);
ok('watch first shelf full line-up (F-9)', (await p.locator('.rail-scroller').first().locator('li').count())===7 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'Apple Watch Ultra 4'}).count())===1 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'Apple Watch SE 3'}).count())===1 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'Apple Watch Hermès Series 12'}).count())===1);
await p.goto(url+'#/product/apple-watch-se-3'); await p.reload(); await p.waitForTimeout(400);
ok('new apple-watch-se-3 product route renders (F-9)', await p.getByRole('heading', {name:'Buy Apple Watch SE 3', exact:true}).isVisible());
// session-30 F-10: the home catalog line-up expansion — the buy-home first
// shelf carries the reference's full five-card line-up, and the new-model
// product route renders its configurator
await p.goto(url+'#/store/home'); await p.reload(); await p.waitForTimeout(400);
ok('home first shelf full line-up (F-10)', (await p.locator('.rail-scroller').first().locator('li').count())===5 && (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'HomePod mini 2'}).count())===1 && ((await p.locator('.rail-scroller').first().locator('li').filter({hasText:'HomePod'}).count()) - (await p.locator('.rail-scroller').first().locator('li').filter({hasText:'HomePod mini 2'}).count()))===1);
await p.goto(url+'#/product/homepod-mini-2'); await p.reload(); await p.waitForTimeout(400);
ok('new homepod-mini-2 product route renders (F-10)', await p.getByRole('heading', {name:'Buy HomePod mini 2', exact:true}).isVisible());
// session-31 F-11: the airpods catalog line-up expansion — the marketing
// page's heroes carry the catalog-derived prices with product Buy hrefs, and
// the three new-model product routes render their configurators
await p.goto(url+'#/store/airpods'); await p.reload(); await p.waitForTimeout(400);
ok('airpods heroes convert to product configurators (F-11)', (await p.locator('.airpods-hero a[aria-label="Buy AirPods 5"]').getAttribute('href'))==='#/product/airpods-5?buy' && (await p.locator('.airpods-hero a[aria-label="Buy AirPods Max 2"]').getAttribute('href'))==='#/product/airpods-max-2?buy' && (await p.locator('.airpods-hero').filter({hasText:'From S$649'}).count())===1);
ok('airpods compare columns convert (F-11)', (await p.locator('.airpods-compare-column a[aria-label="Buy AirPods 5"]').getAttribute('href'))==='#/product/airpods-5?buy' && (await p.locator('.airpods-compare-column a[aria-label="Buy AirPods 5 Wireless Charging Case"]').getAttribute('href'))==='#/product/airpods-5-with-wireless-charging-case?buy');
await p.goto(url+'#/product/airpods-5'); await p.reload(); await p.waitForTimeout(400);
ok('new airpods-5 product route renders (F-11)', await p.getByRole('heading', {name:'Buy AirPods 5', exact:true}).isVisible());
await p.goto(url+'#/product/airpods-5-with-wireless-charging-case'); await p.reload(); await p.waitForTimeout(400);
ok('new airpods-5-with-wireless-charging-case product route renders (F-11)', await p.getByRole('heading', {name:'Buy AirPods 5 with Wireless Charging Case', exact:true}).isVisible());
await p.goto(url+'#/product/airpods-max-2'); await p.reload(); await p.waitForTimeout(400);
ok('new airpods-max-2 product route renders (F-11)', await p.getByRole('heading', {name:'Buy AirPods Max 2', exact:true}).isVisible() && (await p.locator('label').filter({hasText:'Purple'}).count())===1 && (await p.locator('label').filter({hasText:'Orange'}).count())===1);
await p.goto(url+'#/store/watch'); await p.reload(); await p.waitForTimeout(400);
ok('watch shelf service cards (F-2)', (await p.locator('a', {hasText:'Get three months of Apple Fitness+ free'}).first().getAttribute('href'))==='#/apple-fitness' && (await p.locator('a', {hasText:'Get 3 months of Apple Music free with your Apple Watch.'}).first().getAttribute('href'))==='#/apple-music');
// 404 / hostile routes
await p.goto(url+'#/product/<img src=x onerror=alert(1)>'); await p.reload();
ok('hostile product route -> 404', await p.getByText('We couldn’t find that page.').isVisible());
await p.goto(url+'#/search?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E'); await p.reload();
ok('XSS query rendered as text', (await p.locator('script', {hasText:'alert(1)'}).count())===0 && await p.getByText('<script>alert(1)</script>').first().isVisible());
await p.goto(url+'#/info/privacy'); await p.reload();
ok('info page title', (await p.title()).startsWith('Privacy'));
// gallery
await p.goto(url+'#/'); await p.reload();
await p.locator('.gallery').scrollIntoViewIfNeeded();
const firstDot = await p.locator('.dotnav-dot[aria-selected=true]').getAttribute('id');
ok('gallery autoplays', await waitForState(p, async () => (await p.locator('.dotnav-dot[aria-selected=true]').getAttribute('id')) !== firstDot));
await p.getByRole('button',{name:'Pause Apple TV+ gallery'}).click();
const s1 = await p.locator('.dotnav-dot[aria-selected=true]').getAttribute('id'); await p.waitForTimeout(4600);
ok('gallery pause holds', s1 === await p.locator('.dotnav-dot[aria-selected=true]').getAttribute('id'));
await p.locator('.dotnav-dot[aria-selected=true]').focus(); await p.keyboard.press('ArrowRight');
ok('gallery arrow key', (await p.locator('.dotnav-dot[aria-selected=true]').getAttribute('id')) !== s1);
// holiday play/pause
await p.evaluate(()=>window.scrollTo(0,0));
await p.getByRole('button',{name:'Pause Holiday 2026 animation'}).click();
ok('holiday paused', (await p.locator('[data-tile-id=holiday-2026]').getAttribute('data-playing'))==='false');
// s35 F-15: the (RED) Collection hero tile + the merged iPhone tile (the
// iPhone Duo reveal went with the removed tile — its subhead is plain now;
// the NBSP/U+2060 subheads pinned via raw textContent).
// s36 F-16a/b: all three hero subheads carry the reference's own NBSP
// typography ("holiday\u00A0season", "up\u00A0ever" — the clone had shipped
// regular spaces there).
{
  const holSub = await p.locator('[data-tile-id=holiday-2026] .tile-subhead').textContent();
  const redSub = await p.locator('[data-tile-id=red-collection] .tile-subhead').textContent();
  const ipSub = await p.locator('[data-tile-id=iphone] .tile-subhead').textContent();
  ok('home hero (RED) + merged iPhone tiles (F-15)', redSub==='Join us in the fight to end\u00A0AIDS.1' && (await p.locator('[data-tile-id=red-collection] a', {hasText:'Learn more'}).getAttribute('href'))==='#/info/join-us-in-the-fight-to-end-aids' && (await p.locator('[data-tile-id=red-collection] a', {hasText:'Shop'}).getAttribute('href'))==='#/store' && ipSub==='Meet the most powerful iPhone line\u2060-\u2060up\u00A0ever.' && holSub==='Find their perfect match this holiday\u00A0season.' && (await p.locator('[data-tile-id=iphone] a', {hasText:'Learn more'}).getAttribute('href'))==='#/iphone' && (await p.locator('[data-tile-id=iphone] a', {hasText:'Shop iPhone'}).getAttribute('href'))==='#/store/iphone' && (await p.locator('[data-tile-id=iphone-duo]').count())===0 && (await p.locator('[data-tile-id=iphone-18-pro]').count())===0);
}
// s36 F-16c: the (RED) Apple Pay donation ribbon — the measured sentence
// (the reference's own NBSPs/U+2019s, raw textContent), the "*" footnote
// marker and the Shop CTA
{
  const rib = (await p.locator('.ribbon-inner').textContent()) ?? '';
  ok('(RED) Apple Pay donation ribbon (F-16c)', rib.includes('For every purchase made with Apple\u00A0Pay at\u00A0Apple, we\u2019re making a donation to the Global Fund\u2019s fight to end\u00A0AIDS. Until\u00A04\u00A0December.*') && (await p.locator('.ribbon a.ribbon-link').getAttribute('href'))==='#/store' && (await p.getByRole('button', {name:'Footnote * symbol'}).count())===1 && (await p.locator('#home-footnotes').count())===1);
}
// s36 F-16d: the search overlay's measured Quick Links (the initial build's
// set was never measured — the five measured labels + the D-rule routings)
{
  await p.getByRole('button', {name:'Search apple.com'}).click();
  const ql = await p.locator('#search-panel ul a').allTextContents();
  const apH = await p.locator('#search-panel ul a', {hasText:'AirPods'}).getAttribute('href');
  // F-17c: the label carries the reference's own NBSP join. The hasText
  // lookup is a REACHABILITY finder (hasText normalizes NBSP→space on both
  // sides, the s38 audit's L-2); the byte guarantee is the JSON.stringify
  // equality below (allTextContents returns raw textContent).
  const tiH = await p.locator('#search-panel ul a', {hasText:'Apple Trade\u00A0In'}).getAttribute('href');
  await p.keyboard.press('Escape');
  ok('search overlay Quick Links (F-16d/F-17c)', JSON.stringify(ql)===JSON.stringify(['Shop Gifts','Find a Store','AirPods','Apple Intelligence','Apple Trade\u00A0In']) && apH==='#/store/airpods' && tiH==='#/trade-in');
}
// computed styles vs reference tokens
const css = await p.evaluate(()=>{ const g=(/** @type {string} */ s,/** @type {string} */ pr)=>{ const el=document.querySelector(s); return el ? getComputedStyle(el)[/** @type {keyof CSSStyleDeclaration} */ (pr)] : ''; };
  return { h:g('.section-hero h2','fontSize'), hw:g('.section-hero h2','fontWeight'), sub:g('.section-hero .tile-subhead','fontSize'), btnR:g('.tile .button','borderTopLeftRadius'), btnBg:g('.tile .button','backgroundColor'), tileH:g('.section-hero .tile','minHeight'), promoH:g('.section-promo .tile','minHeight'), navH:g('.globalnav','height'), promoH3:g('.section-promo h3','fontSize'), ribbon:g('.ribbon','fontSize'), footerBg:g('.footer','backgroundColor')}; });
console.log(JSON.stringify(css));
ok('tokens', css.h==='56px'&&css.hw==='600'&&css.sub==='28px'&&css.btnR==='980px'&&css.btnBg==='rgb(0, 113, 227)'&&css.tileH==='692px'&&css.promoH==='580px'&&css.navH==='44px'&&css.promoH3==='40px'&&css.footerBg==='rgb(245, 245, 247)');
// session-15 D18: the goto marketing family — the footer links land on the
// five real pages (desktop).
await p.goto(url+'#/trade-in'); await p.reload(); await p.waitForTimeout(400);
ok('goto trade-in renders (s40 NBSP title + inline sup)', (await p.locator('.goto-hero-headline').count())===1 && (await p.title())==='Apple\u00A0Trade\u00A0In - Apple (Singapore)' && (await p.locator('.goto-hero-intro').count())===2 && (await p.locator('.goto-hero-sup').textContent())==='\u00A0Footnote\u00A0\u25CA');
await p.goto(url+'#/refurbished'); await p.reload(); await p.waitForTimeout(400);
ok('goto refurbished featured grid', (await p.locator('.goto-featured-card').count())===3);
// session-16 D20: the /sg/services/ family — the measured model + the
// marquee rails (the reference's own duplicated tracks) + the pause button
await p.goto(url+'#/entertainment'); await p.reload(); await p.waitForTimeout(400);
ok('entertainment title', (await p.title())==='Entertainment - Services - Apple (Singapore)', await p.title());
ok('entertainment hero', (await p.locator('h1').textContent()==='Meet the A-list of entertainment.'));
ok('entertainment chapternav', (await p.locator('.entertainment-chapternav a').count())===7 && (await p.locator('.entertainment-chapternav a').first().textContent())==='iCloud+');
ok('entertainment five rails', (await p.locator('.entertainment-service').count())===5 && (await p.locator('.entertainment-service').first().locator('.entertainment-card').count())===40 && (await p.locator('.entertainment-service').nth(3).locator('.entertainment-card').count())===54);
await p.locator('.entertainment-marquee-toggle').first().click();
ok('entertainment marquee pauses', (await p.locator('.entertainment-service').first().locator('.entertainment-marquee').getAttribute('data-paused'))==='true');
// session-17: the two per-service pages (D21)
await p.goto(url+'#/apple-tv'); await p.reload(); await p.waitForTimeout(400);
ok('apple-tv title', (await p.title())==='Apple TV - Apple (Singapore)', await p.title());
ok('apple-tv hero', (await p.locator('h1').textContent())==='Apple TV' && (await p.locator('.service-hero-statement').textContent())==='All Apple Originals. Streaming only on Apple TV.');
ok('apple-tv sections', (await p.locator('.service-featured-card').count())===7 && (await p.locator('.service-rail').count())===2 && (await p.locator('.service-device').count())===16 && (await p.locator('.service-faq-row').count())===11);
await p.locator('.service-rail .entertainment-marquee-toggle').first().click();
ok('apple-tv marquee pauses', (await p.locator('.service-rail').first().getAttribute('data-paused'))==='true');
ok('apple-tv closing', (await p.locator('.service-closing-pill').getAttribute('href'))==='#/icloud');
ok('apple-tv localnav (F-3)', (await p.locator('nav.service-localnav').count())===1 && ((await p.locator('nav.service-localnav').getAttribute('class'))||'').includes('service-localnav-dark') && (await p.locator('.service-localnav-title').textContent())==='Apple TV' && (await p.locator('.service-ln-pill-white').textContent())==='Stream now' && (await p.locator('.service-ln-pill-white').getAttribute('href'))==='https://tv.apple.com/sg/channel/tvs.sbd.4000');
await p.goto(url+'#/apple-books'); await p.reload(); await p.waitForTimeout(400);
ok('apple-books title', (await p.title())==='Apple Books - Apple (Singapore)', await p.title());
ok('apple-books sections', (await p.locator('h1').textContent())==='Apple Books' && (await p.locator('.service-feature').count())===2 && (await p.locator('.service-device').count())===6 && (await p.locator('.service-faq-row').count())===3 && (await p.locator('.service-partner').count())===2);
ok('apple-books localnav (F-3)', (await p.locator('nav.service-localnav').count())===1 && !((await p.locator('nav.service-localnav').getAttribute('class'))||'').includes('dark') && (await p.locator('.service-localnav-title').textContent())==='Apple Books' && (await p.locator('.service-ln-pill-orange').textContent())==='Open the app' && (await p.locator('.service-ln-pill-orange').getAttribute('href'))==='ibooks://');
// ---------- the session-18 D22 pair (Arcade + Podcasts)
await p.goto(url+'#/apple-arcade'); await p.reload(); await p.waitForTimeout(400);
ok('apple-arcade title', (await p.title())==='Apple Arcade - Apple (Singapore)', await p.title());
ok('apple-arcade hero', (await p.locator('h1').textContent())==='Apple Arcade' && (await p.locator('.service-hero-statement').textContent())==='Apple Arcade is open' && (await p.locator('.service-pill-red').count())===1 && (await p.locator('.service-pill-red').getAttribute('href'))==='#/icloud');
ok('apple-arcade sections', (await p.locator('.service-valueprop').count())===6 && (await p.locator('.service-featured-wide').count())===1 && (await p.locator('.service-rail').count())===3 && (await p.locator('.service-feature').count())===3 && (await p.locator('.service-device').count())===5 && (await p.locator('.service-faq-row').count())===9 && (await p.locator('.service-footnote').count())===4);
ok('apple-arcade rails cards', (await p.locator('.service-rail').first().locator('.entertainment-card').count())===20 && (await p.locator('.service-rail').first().locator('.service-rail-badge').first().textContent())==='Sports');
ok('apple-arcade localnav (F-3)', (await p.locator('nav.service-localnav').count())===1 && (await p.locator('.service-localnav-title').textContent())==='Apple Arcade' && (await p.locator('.service-ln-pill-red').textContent())==='Get started' && (await p.locator('.service-ln-pill-red').getAttribute('href'))==='#/apple-arcade' && (await p.locator('#service-hero').count())===1);
await p.goto(url+'#/apple-podcasts'); await p.reload(); await p.waitForTimeout(400);
ok('apple-podcasts title', (await p.title())==='Apple Podcasts - Apple (Singapore)', await p.title());
ok('apple-podcasts hero', (await p.locator('h1').textContent())==='Apple Podcasts' && (await p.locator('.service-hero-statement').textContent())==='Listen, watch or read. Now we\u2019re talking.' && (await p.locator('.service-pill-purple').getAttribute('href'))==='#/entertainment');
ok('apple-podcasts sections', (await p.locator('.service-rail').count())===2 && (await p.locator('.service-band-head').count())===7 && (await p.locator('.service-device').count())===8 && (await p.locator('.service-faq-row').count())===11 && (await p.locator('.service-footnote').count())===7 && (await p.locator('.service-device-links-head').textContent())==='More places to listen.');
ok('apple-podcasts rail cards', (await p.locator('.service-rail').first().locator('.entertainment-card').count())===24 && (await p.locator('.service-rail').first().locator('.service-rail-title').first().textContent())==='Global News Podcast' && (await p.locator('.service-rail').first().locator('.service-rail-sub').first().textContent())==='BBC World Service');
ok('apple-podcasts localnav (F-3)', (await p.locator('nav.service-localnav').count())===1 && (await p.locator('.service-localnav-title').textContent())==='Apple Podcasts' && (await p.locator('.service-ln-pill-purple').textContent())==='Open the app' && (await p.locator('.service-ln-pill-purple').getAttribute('href'))==='podcasts://');
// ---------- the session-19 D23 page (Apple Fitness+)
await p.goto(url+'#/apple-fitness'); await p.reload(); await p.waitForTimeout(400);
ok('apple-fitness title', (await p.title())==='Apple Fitness+ - Apple (Singapore)', await p.title());
ok('apple-fitness hero', (await p.locator('h1').textContent())==='Apple Fitness+' && (await p.locator('.service-hero-statement').textContent())==='Gets you moving. Keeps you going.' && (await p.locator('.service-pill-green').getAttribute('href'))==='https://fitness.apple.com/sg/subscribe');
ok('apple-fitness ribbon + pricing', (await p.locator('.service-promo').textContent())==='Find it in the Fitness app.' && (await p.locator('.service-pricing-statement').count())===3 && (await p.locator('.service-pricing-tile').count())===4 && (await p.locator('.service-pricing-pill').first().getAttribute('href'))==='#/store');
ok('apple-fitness sections', (await p.locator('.service-feature').count())===2 && (await p.locator('.service-rail').count())===6 && (await p.locator('.service-rails-head').count())===3 && (await p.locator('.service-device').count())===4 && (await p.locator('.service-faq-row').count())===13 && (await p.locator('.service-footnote').count())===5);
ok('apple-fitness rails cards', (await p.locator('.service-rail').nth(0).locator('.entertainment-card').count())===56 && (await p.locator('.service-rail').nth(0).locator('.service-rail-title').first().textContent())==='LaShawn Jones' && (await p.locator('.service-rail').nth(3).locator('.entertainment-card').count())===12 && (await p.locator('.service-rail').nth(5).locator('.entertainment-card').count())===28);
ok('apple-fitness closing', (await p.locator('.service-closing-mark').textContent())==='Apple Music' && (await p.locator('.service-closing-pill').getAttribute('href'))==='https://music.apple.com/sg/subscribe' && (await p.locator('.service-closing-link').getAttribute('href'))==='#/apple-music');
// ---------- the D24 Apple Music page
p = await page({width:1440,height:900});
await p.goto(url+'#/apple-music'); await p.waitForTimeout(600);
ok('apple-music localnav + ribbon', (await p.locator('.service-localnav-title').textContent())==='Apple Music' && (await p.locator('.service-localnav-cta').getAttribute('href'))==='https://music.apple.com/sg/home' && (await p.locator('.service-promo').textContent())==='Find live shows in your area with Concerts Near You. Learn more');
ok('apple-music hero + pricing', (await p.locator('.service-hero-statement').textContent())==='All access. No ads. Sounds incredible.' && (await p.locator('.service-pill-light').getAttribute('href'))==='https://music.apple.com/sg/home' && (await p.locator('.service-pricing-band-head').textContent())==='Start listening for free.' && (await p.locator('.service-pricing-tile').count())===4);
ok('apple-music blocks + plantable', (await p.locator('.service-block').count())===6 && (await p.locator('.service-block-statement').first().textContent())==='Music at its most immersive.' && (await p.locator('.service-plan-column').count())===3 && (await p.locator('.service-plan-bullets li').count())===10);
ok('apple-music devices + faq + working', (await p.locator('.service-device').count())===10 && (await p.locator('.service-device-store-link a').count())===3 && (await p.locator('.service-faq-row').count())===10 && (await p.locator('.service-partner').count())===2 && (await p.locator('.service-footnote').count())===15 && (await p.locator('.service-footnote-credit').count())===2);
// ---------- the D25 iCloud+ page
p = await page({width:1440,height:900});
await p.goto(url+'#/icloud'); await p.waitForTimeout(600);
ok('icloud localnav + hero', (await p.locator('.service-localnav-title').textContent())==='iCloud+' && (await p.locator('.service-ln-pill-blue').textContent())==='Get started' && (await p.locator('.service-hero-statement').textContent())==='All the storage you need. And then fun.' && (await p.locator('.service-hero-subhead').textContent())==='Subscribers get Apple TV and Apple Arcade included.*' && (await p.locator('.service-pill-blue').textContent())==='Get started');
ok('icloud plans band', (await p.locator('.service-plans-head').textContent())==='Find your fit.' && (await p.locator('.service-plans-chip').count())===5 && (await p.locator('.service-plans-name').first().textContent())==='50GB' && (await p.locator('.service-plans-price').nth(4).textContent())==='S$84.98/month per month');
ok('icloud promo panel + mosaics', (await p.locator('.service-promo-eyebrow').textContent())==='New' && (await p.locator('section.service-mosaic').count())===5 && (await p.locator('.service-mosaic-tile').count())===19 && (await p.locator('.service-mosaic-head').first().textContent())==='Everything that matters. Saved and sound.' && (await p.locator('.service-mosaic-email-line').count())===3 && (await p.locator('.service-mosaic-bubble').count())===2);
ok('icloud b2 intro + the M-3/M-1 markers (s22)', ((await p.locator('.service-mosaic-intro .service-mosaic-copy').textContent())||'').includes('Easily view, manage, edit and share') && (await p.locator('.service-mosaic-intro-link').getAttribute('href'))==='https://www.icloud.com' && (await p.locator('.service-mosaic-copy strong').filter({hasText:'Apple'}).last().textContent())==='Apple Invites.6 ' && (await p.locator('.service-mosaic-tile').filter({hasText:'HomeKit Secure Video'}).locator('sup').count())===1);
ok('icloud plantable scroll row + faq + footnotes', (await p.locator('.service-plans-scroll').count())===1 && (await p.locator('.service-plans-scroll .service-plan-column').count())===6 && (await p.locator('.service-plans-scroll .service-plan-pill').count())===5 && (await p.locator('.service-faq-row').count())===6 && (await p.locator('.service-footnote').count())===7);
// the s22 M-2 head-700 class + the M-5 steps (the Arcade row opens to its three-step list)
ok('icloud plantable head-700 (M-2)', ((await p.locator('.service-plantable-head').getAttribute('class'))||'').includes('service-plantable-head-700'));
await p.locator('.service-faq-row', {hasText:'Apple Arcade'}).click(); await p.waitForTimeout(500);
ok('icloud arcade faq steps (M-5)', (await p.locator('ul.service-faq-steps li').count())===3 && ((await p.locator('ul.service-faq-steps li').first().textContent())||'').includes('On your iPhone or iPad:'));
// ---------- mobile
p = await page({width:390,height:844}, {hasTouch:true});
await p.goto(url); await p.waitForTimeout(500);
ok("no horizontal overflow (mobile)", await p.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth), String(await p.evaluate(()=>document.documentElement.scrollWidth)));
ok('desktop links hidden on mobile', !(await p.locator('a.globalnav-link', {hasText:'Entertainment'}).isVisible()));
await p.getByRole('button',{name:'Menu'}).click();
ok('mobile menu opens', await p.locator('#mobile-menu').isVisible());
await p.locator('#mobile-menu a', {hasText:'Mac'}).click(); await p.waitForTimeout(300);
// session-13 D17: the nav-main Mac destination is the marketing page (#/mac,
// the reference's /sg/mac/); the store page stays one flyout deeper.
ok('mobile nav navigates + closes', p.url().endsWith('#/mac') && (await p.locator('#mobile-menu').count())===0);
ok('mobile tile headline 32px', await (async()=>{await p.goto(url);await p.reload();return (await p.evaluate(()=>{ const el=document.querySelector('.section-hero h2'); return el ? getComputedStyle(el).fontSize : ''; }))==='32px'})());
ok('mobile promo single column', (await p.evaluate(()=>{ const el=document.querySelector('.section-promo'); return el ? getComputedStyle(el).gridTemplateColumns.split(' ').length : 0; }))===1);
await p.locator('.footer').scrollIntoViewIfNeeded();
const acc = p.locator('.footer button[aria-expanded]').first();
await acc.click();
ok('footer accordion expands', (await acc.getAttribute('aria-expanded'))==='true');
for (const r of ['#/store','#/bag','#/checkout','#/entertainment','#/support','#/product/macbook-pro-m6','#/apple-tv','#/apple-books','#/apple-arcade','#/apple-podcasts']) {
  await p.goto(url+r); await p.reload(); await p.waitForTimeout(150);
  ok('mobile no overflow '+r, await p.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth));
}
// ---------- build hygiene (session-17, M-1): every custom component rule must
// ship INSIDE @layer components — an unlayered rule silently wins the cascade
// over the layered utilities (AGENTS.md trap 5). Byte-check the single-file build.
const html = readFileSync('dist/index.html', 'utf8');
const lstart = html.indexOf('@layer components{');
let ldepth = 0, lend = -1;
for (let i = lstart; i < html.length; i++) {
  if (html[i] === '{') ldepth++;
  else if (html[i] === '}') { ldepth--; if (ldepth === 0) { lend = i; break; } }
}
for (const sel of ['.entertainment-hero{', '.entertainment-chapternav{', '.service-hero{', '.service-promo{', '.service-statements{', '.service-faq{', '.service-rails{', '.entertainment-card{', '.entertainment-marquee{', '.service-pill-red{', '.service-pill-purple{', '.service-valueprops{', '.service-band{', '.service-rails-light{', '.service-features-dark{', '.service-device-links-head{', '.service-hero-ink{', '.service-pill-green{', '.service-pricing{', '.service-closing-mark{', '.service-promo-light{', '.service-localnav{', '.service-localnav-title{', '.service-closing-compact .service-closing-head{', '.service-blocks{', '.service-plantable{', '.service-pill-light{', '.service-localnav-dark{', '.service-pricing-lead{', '.service-pricing-compare{', '.service-block-light{', '.service-device-store-link{', '.service-footnote-credit{', '.service-ln-pill-blue{', '.service-ln-pill-white{', '.service-ln-pill-orange{', '.service-ln-pill-red{', '.service-ln-pill-purple{', '.service-plantable-head-700{', '.service-mosaic-intro{', '.service-faq-steps{']) {
  const at = html.indexOf(sel);
  ok('component css layered '+sel.slice(1, -1), lstart >= 0 && at > lstart && at < lend, 'at '+at+', layer '+lstart+'..'+lend);
}
// session-18 I-8: the guard sampled 4 selectors — a rule APPENDED after the
// layer's closing brace (index.css appends are the M-1 defect class) would
// pass unless a probed selector moved. The compiled sheet emits @layer
// utilities right after components; assert NOTHING unlayered sits between
// the two blocks — an appended-after-the-layer rule would surface here.
const ustart = html.indexOf('@layer utilities{', lend);
const between = html.slice(lend + 1, ustart).trim();
ok('nothing unlayered after the components layer (before utilities)', ustart > lend && between === '', `between=${JSON.stringify(between.slice(0, 60))}`);
// ---------- capture-script hover selectors (the session-22 phantom lesson):
// three cycles of audits read this script's `nav a[href…` selectors as
// `nav aref…` because the bash tool's result display strips the sequence
// "[h" — the rendered form lies. This guard BYTE-verifies the selectors
// (immune to any rendering layer): every hover-nav selector must carry the
// attribute form, and the malformed bare-word form must not exist.
const captureScript = readFileSync('scripts/capture-screenshots.sh', 'utf8');
const hoverNavLines = captureScript.split('\n').filter((l) => l.includes("hover 'nav "));
const attrForm = "a" + String.fromCharCode(91) + "href";
ok('capture script hover selectors carry the attribute form', hoverNavLines.length === 4 && hoverNavLines.every((l) => l.includes(attrForm)), `lines=${hoverNavLines.length}`);
ok('capture script carries no malformed hover selector', !captureScript.includes("aref"));
console.log(results.join('\n'));
console.log('console errors/warnings:', errors.length ? errors.join(' | ') : 'none');
await b.close();
if (results.some((r) => r.startsWith('FAIL')) || errors.length) process.exit(1);
