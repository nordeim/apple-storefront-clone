import { useMemo, useState } from "react";
import { AccessoriesCategoryPageSections, AccessoriesHeader, AccessoriesPageSections } from "@/components/AccessoriesSections";
import { AirPodsPageSections } from "@/components/AirPodsSections";
import { PageShell, PageTitle } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { CategoryShelves, StoreFootnotes, StorePageQuickLinks, StoreRails, StoreTopBand } from "@/components/StoreRails";
import { PRODUCTS, getCategory, productsByCategory, type CategoryId, type Product } from "@/lib/catalog";
import { ACCESSORIES_CATEGORY_PAGES } from "@/lib/accessories-category-pages";
import { ACCESSORIES_HEADER } from "@/lib/accessories-page";
import { STORE_CATEGORY_LABELS, STORE_CHIPS } from "@/lib/site-content";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const SORTERS: Record<SortKey, (a: Product, b: Product) => number> = {
  featured: () => 0,
  "price-asc": (a, b) => a.basePrice - b.basePrice,
  "price-desc": (a, b) => b.basePrice - a.basePrice,
  name: (a, b) => a.name.localeCompare(b.name),
};

const SORT_KEYS: readonly SortKey[] = ["featured", "price-asc", "price-desc", "name"];
const isSortKey = (v: string): v is SortKey => SORT_KEYS.some((k) => k === v);

function SortSelect({ sort, onChange }: { sort: SortKey; onChange: (v: SortKey) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm text-[#6e6e73]">
      Sort by
      <select
        value={sort}
        onChange={(e) => isSortKey(e.target.value) && onChange(e.target.value)}
        className="rounded-lg border border-[#d2d2d7] bg-white px-3 py-1.5 text-sm text-[#1d1d1f]"
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="name">Name</option>
      </select>
    </label>
  );
}

function ProductGrid({ products }: { products: readonly Product[] }) {
  if (products.length === 0) {
    return <p className="text-[#6e6e73]">No products in this category yet.</p>;
  }
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-12 p-0 tablet:grid-cols-2 wide:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </ul>
  );
}

/** The two categories whose reference pages are different families (session-11
 * D14/D15): airpods is the /sg/airpods/ marketing page, accessories is the
 * /sg/shop/accessories/all filtered grid — neither renders the "Shop X" h1. */
const isAirPods = (category: CategoryId): boolean => category === "airpods";
const isAccessories = (category: CategoryId): boolean => category === "accessories";

export function StorePage({ category, view }: { category?: CategoryId; view?: "accessories" }) {
  const [sort, setSort] = useState<SortKey>("featured");
  const current = category ? getCategory(category) : undefined;
  // the airpods MARKETING family renders only on the plain category route —
  // the accessories view (#/store/airpods/accessories, D16) is the grid family
  const airpods = category !== undefined && isAirPods(category) && view !== "accessories";
  const accessories = category !== undefined && isAccessories(category);
  // The per-category accessories view (session-12 D16): the reference's
  // /sg/shop/{cat}/accessories grid — the measured family on top, the clone's
  // accessory catalog below (the #/store/accessories superset play).
  const accessoriesView = view === "accessories" && category !== undefined && category !== "accessories";
  const categoryAccessories = accessoriesView && category ? ACCESSORIES_CATEGORY_PAGES[category] : undefined;

  const products = useMemo(() => {
    // an accessories page (all or per-category) shows the accessory catalog;
    // every other page shows its own category (or everything on the index)
    const base =
      accessories || accessoriesView ? productsByCategory("accessories") : category ? productsByCategory(category) : PRODUCTS;
    return [...base].sort(SORTERS[sort]);
  }, [accessories, accessoriesView, category, sort]);

  return (
    <>
      {/* F-25 (live census 2026-12-01/02): the store accessories TOP structure
          — the reference's marcom-band header renders OUTSIDE the 1024 shell
          (the full-width section carries the top matrix + the 1260/730/341
          band). The all-page ships the right-section (the two specialist
          links); the per-category pages ship the h1 alone with their own gap
          variants (category 60/60/46, vision tight 51/51/37). */}
      {accessories && (
        <AccessoriesHeader h1={ACCESSORIES_HEADER.h1} gap={ACCESSORIES_HEADER.gap} rightSection={ACCESSORIES_HEADER.rightSection} />
      )}
      {accessoriesView && categoryAccessories ? (
        <AccessoriesHeader h1={categoryAccessories.h1} gap={categoryAccessories.topGap} />
      ) : null}
      <PageShell flushTop={accessories || accessoriesView}>
      {/* The AirPods page is the reference's marketing family: an sr-only h1
          (the reference's 1px pagetitle pattern — the same family as the home
          page's h1) over the measured chapternav → heroes → compare →
          consider → music sequence (D14). */}
      {airpods && <h1 className="sr-only">AirPods</h1>}
      {/* The Accessories page is the reference's grid family: the h1 (now
          modeled in ACCESSORIES_HEADER — the s45 audit's I-4a) carries the
          reference's exact "Accessories" (not "Shop Accessories") (D15) and
          renders in the AccessoriesHeader band above the shell, not from
          this spot. The per-category accessories views carry their measured
          h1s ("Mac Accessories", D16). */}
      {/* The store index follows the reference's measured order (F-14, s34):
          the h1 with the seasonal top band right-aligned beside it → the
          chip row → the editorial rails → the bottom Quick Links section;
          the clone's superset product grid follows below (session-9). The six
          device category pages carry their measured shelves (session-10);
          the airpods/accessories pages carry their own measured page families
          (session-11). */}
      {!airpods && !accessories && !accessoriesView && (
        <div className={current ? "" : "flex flex-wrap items-start justify-between gap-4"}>
          <PageTitle sub={current?.blurb ?? "The best way to buy the products you love."}>
            {current ? `Shop ${STORE_CATEGORY_LABELS[current.id]}` : "Store"}
          </PageTitle>
          {/* F-14 (s34): the seasonal top band sits right-aligned beside the
              h1 on the store index (the reference's measured layout); the
              flex-wrap stacks it under the h1 on narrow viewports (the
              reference's own mobile band overflows — the clone's no-overflow
              contract stays authoritative). */}
          {!current && !accessories && <StoreTopBand />}
        </div>
      )}

      {airpods && <AirPodsPageSections />}
      {accessories && <AccessoriesPageSections />}
      {categoryAccessories && <AccessoriesCategoryPageSections page={categoryAccessories} />}

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Product categories">
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {STORE_CHIPS.map((chip) => {
              const active = chip.category === category;
              return (
                <li key={chip.label}>
                  <a
                    href={chip.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-block rounded-full border px-4 py-1.5 text-sm no-underline transition-colors ${
                      active ? "border-[#1d1d1f] bg-[#1d1d1f] text-white" : "border-[#d2d2d7] text-[#1d1d1f] hover:bg-[#f5f5f7]"
                    }`}
                  >
                    {chip.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <SortSelect sort={sort} onChange={setSort} />
      </div>

      {current && !accessoriesView ? (
        <>
          {/* The six device category pages' measured shelf model (session-10)
              with the clone's working store below: the "All models." shelf
              derives from this catalog (D12), the content shelves carry the
              reference's measured text. Airpods/accessories render their own
              page families above instead (session-11); the per-category
              accessories views render their grid family (session-12). */}
          <CategoryShelves category={current.id} />
          <section aria-labelledby="store-all-products" className="mt-16">
            <h2 id="store-all-products" className="m-0 mb-8 font-display text-[28px] leading-tight font-semibold tracking-[-0.012em]">
              All products.
            </h2>
            <ProductGrid products={products} />
          </section>
        </>
      ) : (
        <>
          <StoreRails />
          {/* F-14 (s34): the reference's bottom Quick Links section — after
              the rails, before the superset grid (the standing "superset
              below" convention). */}
          <StorePageQuickLinks />
          {/* F-18i (s38): the reference's own store-page footnotes block — the
              destination of the rail cards' inline footnote markers
              (∆ ± § † ‡ ※ #), rendered on every route that renders the
              rails — the store index + the seven per-category accessories
              views (this else branch; the plain airpods/accessories routes
              take the if branch and render their own page families, no
              rails). */}
          <StoreFootnotes />
          <section aria-labelledby="store-all-products" className="mt-16">
            <h2 id="store-all-products" className="m-0 mb-8 font-display text-[28px] leading-tight font-semibold tracking-[-0.012em]">
              All products.
            </h2>
            <ProductGrid products={products} />
          </section>
        </>
      )}
      </PageShell>
    </>
  );
}
