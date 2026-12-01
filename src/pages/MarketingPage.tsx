import { MarketingChapterNav, MarketingPageSections } from "@/components/MarketingSections";
import { PageShell, PageTitle } from "@/components/PageShell";
import { routeHref, type MarketingCategoryId } from "@/lib/router";
import { MARKETING_PAGES } from "@/lib/marketing-pages";
import { STORE_CATEGORY_LABELS } from "@/lib/site-content";

/** A nav-main marketing page (session-13 D17): the reference's /sg/{x}/
 * family — the measured top structure (F-23, live census 2026-12-01: the h1
 * FIRST with the chapternav BELOW it, the 80/64/40|48px h1 family, the
 * measured top/gap matrices), the measured section sequence — closed by the
 * clone's superset affordance: a "Shop X" band routing to the working store
 * category page (the measured parity surface on top, the working store one
 * click below). The vision page keeps its legacy top (no chapternav ships
 * there — F-22; its 34px hero h1 family is a recorded next-cycle arc). */
export function MarketingPage({ category }: { category: MarketingCategoryId }) {
  const page = MARKETING_PAGES[category];
  const storeLabel = STORE_CATEGORY_LABELS[category];
  // F-22 + F-23: the chapternav mounts only when chips exist AND the
  // measured label is present (the vision page ships neither); the
  // re-modelled top band rides the same coupling — a page without chips
  // keeps the legacy PageTitle top, a page with them ships the measured
  // band (top/gap variant matrices, pinned in the model spec).
  const chapternavLabel = page.chapternavLabel;
  return (
    <>
      {page.chapternav.length > 0 && chapternavLabel !== null && page.top !== undefined && page.gap !== undefined ? (
        <section
          className={`marketing-top marketing-top-pad-${page.top} marketing-top-gap-${page.gap}`}
        >
          <div className="marketing-top-content">
            <h1 className="marketing-h1">{page.h1}</h1>
            <MarketingChapterNav
              chips={page.chapternav}
              navLabel={chapternavLabel}
              family={page.chapternavFamily}
              iconHeight={page.chapternavIconHeight}
            />
          </div>
        </section>
      ) : (
        <PageShell>
          <PageTitle>{page.h1}</PageTitle>
        </PageShell>
      )}
      <MarketingPageSections page={page} />
      <PageShell>
        <div className="marketing-shop-band">
          <h2 className="marketing-shop-band-headline">Shop {storeLabel}.</h2>
          <p className="marketing-shop-band-copy">Browse the full line-up, compare models and configure your own.</p>
          <a href={routeHref.store(category)} className="marketing-buy-pill marketing-shop-band-cta">
            Shop {storeLabel}
          </a>
        </div>
      </PageShell>
    </>
  );
}
