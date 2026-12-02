import { Fragment, memo, useRef, useState, type CSSProperties } from "react";
import { getProduct } from "@/lib/catalog";
import { productPriceLabel } from "@/lib/store-rails";
import type { MarketingLineupTile, MarketingPage, MarketingSection } from "@/lib/marketing-pages";
import { ChapterIcon } from "./ChapterIcon";
import { ValuePropArt } from "./ValuePropArt";

/** The nav-main marketing pages' section family (session-13 D17; measured off
 * apple.com/sg/{mac,ipad,iphone,watch,apple-vision-pro,home}). Every section
 * renders its measured content model; product tiles naming clone catalog
 * products derive their prices at render (D10) and their Buy CTAs deep-link
 * the working configurator (D12). The reference's photography drops (D1) —
 * the measured text and the clone's own SVG art carry the pages. */

const derivedPrice = (tile: { productId: string | null; measuredPrice: string | null }): string | null => {
  if (tile.productId) {
    const product = getProduct(tile.productId);
    return product ? productPriceLabel(product) : null;
  }
  return tile.measuredPrice;
};

/** The reference's chapter nav (F-23 + F-24, live censuses 2026-12-01/02):
 * the column-chip family BELOW the h1 — every chip carries an ICON (the
 * reference ships one on every chip: h 64, iphone 66) above the 14px/600
 * label, with the "New" badge below the label (10px rgb(182,68,0)); the
 * watch page's five product chips ship the reference's own 2-line label
 * family ("Apple Watch<br>Series 12"); the chips sit LEFT-aligned at the
 * container's edge (the ul's own 4px optical bleed) in a SINGLE row that
 * scrolls horizontally (re-measured live: the reference scrolls at every
 * breakpoint — the s43-era wrap record was wrong). The home page ships the
 * reference's own OVERVIEW family instead (family B — the centered 116px
 * chips with the badge INSIDE the label at 12px). */
export const MarketingChapterNav = memo(function MarketingChapterNav({
  chips,
  navLabel,
  family = "chapter",
  iconHeight = 64,
}: {
  chips: MarketingPage["chapternav"];
  navLabel: string;
  family?: NonNullable<MarketingPage["chapternavFamily"]>;
  iconHeight?: NonNullable<MarketingPage["chapternavIconHeight"]>;
}) {
  const overview = family === "overview";
  return (
    <nav aria-label={navLabel} className="marketing-chapternav">
      <ul
        role="list"
        className={`marketing-chapternav-list${overview ? " marketing-chapternav-list-overview" : ""}${
          iconHeight === 66 ? " marketing-chapternav-icon-66" : ""
        }`}
      >
        {chips.map((chip) => (
          <li key={chip.label} className="m-0 list-none">
            {overview ? (
              <a href={chip.href} className="chapternav-chip chapternav-chip-overview">
                <span className="chapternav-icon chapternav-icon-overview" aria-hidden="true">
                  <ChapterIcon id={chip.icon} />
                </span>
                <span className="chapternav-label chapternav-label-overview">
                  {chip.label}
                  {chip.isNew ? <span className="chapternav-badge-overview">{chip.badgeText ?? "New"}</span> : null}
                </span>
              </a>
            ) : (
              <a href={chip.href} className="chapternav-chip">
                <span className="chapternav-icon" aria-hidden="true">
                  <ChapterIcon id={chip.icon} />
                </span>
                <span className="chapternav-label">
                  {chip.labelLines ? (
                    <>
                      <span>{chip.labelLines[0]}</span>
                      <br />
                      <span>{chip.labelLines[1]}</span>
                    </>
                  ) : (
                    chip.label
                  )}
                </span>
                {chip.isNew ? <span className="chapternav-new">{chip.badgeText ?? "New"}</span> : null}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
});

const LineupTile = memo(function LineupTile({ tile }: { tile: MarketingLineupTile }) {
  const price = derivedPrice(tile);
  return (
    <li className="marketing-tile">
      <div className="marketing-tile-head">
        {tile.badge ? <p className="marketing-eyebrow">{tile.badge}</p> : null}
        <h3 className="marketing-tile-name">{tile.name}</h3>
      </div>
      {tile.tagline ? <p className="marketing-tile-tagline">{tile.tagline}</p> : null}
      {price ? <p className="marketing-tile-price">{price}</p> : null}
      <p className="marketing-tile-ctas">
        <a href={tile.learnHref} className="link-cta">
          Learn more
        </a>
        <a href={tile.buyHref} className="marketing-buy-pill">
          Buy
        </a>
      </p>
    </li>
  );
});

/** The "Explore the line-up." gallery — a tabbed filter gallery on Mac (the
 * WAI-ARIA tabs pattern the accessories family uses), a plain grid elsewhere. */
export const LineupGallery = memo(function LineupGallery({
  section,
  id,
}: {
  section: Extract<MarketingSection, { kind: "lineup" }>;
  id: number;
}) {
  const [active, setActive] = useState(0);
  const multiTab = section.tabs.length > 1;
  const headingId = `marketing-lineup-heading-${id}`;
  return (
    <section aria-labelledby={headingId} className="marketing-section">
      <div className="mx-auto max-w-[1024px] px-[22px]">
        <h2 id={headingId} className="marketing-section-header">
          {section.heading}
        </h2>
        {multiTab ? (
          <div role="tablist" aria-label="Product filter" className="marketing-tabs">
            {section.tabs.map((tab, i) => (
              <button
                key={tab.chip}
                type="button"
                role="tab"
                id={`marketing-tab-${id}-${i}`}
                aria-selected={i === active}
                // aria-controls only while the target panel is mounted (the
                // GlobalNav convention — a dangling idref is a WCAG 4.1.2
                // authoring error axe cannot see, S15-9)
                aria-controls={i === active ? `marketing-panel-${id}-${i}` : undefined}
                tabIndex={i === active ? 0 : -1}
                className={`marketing-tab${i === active ? " marketing-tab-active" : ""}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    const next = (i + 1) % section.tabs.length;
                    setActive(next);
                    document.getElementById(`marketing-tab-${id}-${next}`)?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prev = (i - 1 + section.tabs.length) % section.tabs.length;
                    setActive(prev);
                    document.getElementById(`marketing-tab-${id}-${prev}`)?.focus();
                  }
                }}
              >
                {tab.chip}
              </button>
            ))}
          </div>
        ) : null}
        {multiTab ? (
          <div
            key={active}
            role="tabpanel"
            id={`marketing-panel-${id}-${active}`}
            aria-labelledby={`marketing-tab-${id}-${active}`}
            className="marketing-lineup"
          >
            <ul role="list" className="m-0 grid list-none gap-5 p-0">
              {section.tabs[active].tiles.map((tile) => (
                <LineupTile key={tile.name} tile={tile} />
              ))}
            </ul>
          </div>
        ) : (
          <ul role="list" className="m-0 grid list-none gap-5 p-0">
            {(section.tabs[0]?.tiles ?? []).map((tile) => (
              <LineupTile key={tile.name} tile={tile} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
});

/** The "Why Apple is the best place to shop X." card gallery (F-26, live
 * census 2026-12-02). The reference ships a horizontal scroll-snap image
 * card gallery: the h2 in the 48/40/32px band family with the measured
 * <br>-separated line anatomy, the 17px #06c head CTA right-aligned at the
 * band edge on the h2's row (stacked below the h2 at mobile), the
 * single-row scroller (cards 372/344/260 @ gap 20) with the two-sentence
 * card anatomy (title 17px/600 flush at the card edge; head 28px/600 and
 * body 17px/400 indented +32; the footnote sups), the bottom-anchored
 * original scene art (ValuePropArt — the standing imagery deviation), and
 * the two 36px paddlenav arrows at the band edge. The heading id derives
 * from the page-level section index — a page can carry two valueprops
 * sections (iphone) and a constant id would collide (S14-1). */
export const ValueProps = memo(function ValueProps({
  section,
  id,
}: {
  section: Extract<MarketingSection, { kind: "valueprops" }>;
  id: number;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const scrollBy = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    // reduced-motion: the smooth scroll falls back to the instant jump
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * Math.round(el.clientWidth * 0.75), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <section
      aria-labelledby={`marketing-valueprops-heading-${id}`}
      className={`marketing-section marketing-valueprops${section.cardFamily === "feature" ? " marketing-valueprops-feature" : ""}`}
    >
      <div className="marketing-valueprops-head">
        <h2 id={`marketing-valueprops-heading-${id}`} className="marketing-valueprops-heading">
          {section.headingLines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 ? <br /> : null}
              {line}
            </Fragment>
          ))}
        </h2>
        {section.headCta ? (
          <a href={section.headCta.href} className="marketing-valueprops-cta">
            {section.headCta.label}
          </a>
        ) : null}
      </div>
      {/* the scrollable region carries keyboard access (tabIndex) + its own
          name — the a11y contract the clone's other scrollers ship (the
          AirPods rail + the service plans region) */}
      <div ref={scroller} className="marketing-valueprops-scroll" role="region" aria-label="Why Apple gallery" tabIndex={0}>
        <ul role="list" className="marketing-valueprops-list">
          {section.cards.map((card) => (
            <li key={card.title} className="marketing-valueprop">
              <h3 className="marketing-valueprop-title">{card.title}</h3>
              <p className="marketing-valueprop-head">
                {card.head}
                {card.footnotes.head.map((mark) => (
                  <sup key={mark} className="marketing-valueprop-footnote">
                    {mark}
                  </sup>
                ))}
              </p>
              <p className="marketing-valueprop-body">
                {card.body}
                {card.footnotes.body.map((mark) => (
                  <sup key={mark} className="marketing-valueprop-footnote">
                    {mark}
                  </sup>
                ))}
              </p>
              <div className="marketing-valueprop-art" style={{ "--art-h": `${card.artHeight}px` } as CSSProperties}>
                <ValuePropArt id={card.artId} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="marketing-valueprops-arrows">
        <button type="button" className="marketing-valueprops-arrow" aria-label="Previous item in Why Apple gallery" onClick={() => scrollBy(-1)}>
          <svg viewBox="0 0 36 36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
            <path d="M21,8 L10,18 L21,28" fill="none" stroke="#1d1d1f" strokeWidth="1.5" />
          </svg>
        </button>
        <button type="button" className="marketing-valueprops-arrow" aria-label="Next item in Why Apple gallery" onClick={() => scrollBy(1)}>
          <svg viewBox="0 0 36 36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
            <path d="M15,8 L26,18 L15,28" fill="none" stroke="#1d1d1f" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
    </section>
  );
});

/** The banner-card / hero-card families (Switch to Mac, essentials, the
 * iPhone Duo hero, the vision Entertainment cards). The heading id derives
 * from the page-level section index — mac alone carries three cards
 * sections and a constant id would collide (S14-1). */
export const MarketingCards = memo(function MarketingCards({
  section,
  id,
}: {
  section: Extract<MarketingSection, { kind: "cards" }>;
  id: number;
}) {
  return (
    <section
      // aria-labelledby only when the heading actually renders (the S15-9
      // convention — a heading-less cards section must not ship a dangling
      // idref)
      aria-labelledby={section.heading ? `marketing-cards-heading-${id}` : undefined}
      className="marketing-section"
    >
      <div className="mx-auto max-w-[1024px] px-[22px]">
        {section.heading ? (
          <h2 id={`marketing-cards-heading-${id}`} className="marketing-section-header">
            {section.heading}
          </h2>
        ) : null}
        <ul role="list" className="m-0 grid list-none gap-5 p-0 tablet:grid-cols-2">
          {section.tiles.map((tile, i) => {
            const price = derivedPrice(tile);
            return (
              <li key={tile.headline ?? `card-${i}`} className="marketing-card">
                {tile.eyebrow ? <p className="marketing-eyebrow">{tile.eyebrow}</p> : null}
                {tile.headline ? <h3 className="marketing-card-headline">{tile.headline}</h3> : null}
                {tile.copy ? <p className="marketing-card-copy">{tile.copy}</p> : null}
                {price ? <p className="marketing-tile-price">{price}</p> : null}
                {tile.ctas.length ? (
                  <p className="marketing-tile-ctas">
                    {tile.ctas.map((cta) => (
                      <a key={`${cta.label}-${cta.href}`} href={cta.href} className={cta.label === "Buy" ? "marketing-buy-pill" : "link-cta"}>
                        {cta.label}
                      </a>
                    ))}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
});

/** The continuity accordion ("Unlock the world of Apple", "Significant
 * others") — the clone's footer-accordion conventions: independent toggles,
 * conditional mounting (never JS-toggled display utilities — the v4 trap). */
export const MarketingAccordion = memo(function MarketingAccordion({
  section,
  id,
}: {
  section: Extract<MarketingSection, { kind: "accordion" }>;
  id: number;
}) {
  const [open, setOpen] = useState(0);
  const headingId = `marketing-accordion-heading-${id}`;
  return (
    <section aria-labelledby={headingId} className="marketing-section">
      <div className="mx-auto max-w-[1024px] px-[22px]">
        <h2 id={headingId} className="marketing-section-header">
          {section.heading}
        </h2>
        <ul role="list" className="m-0 list-none p-0">
          {section.items.map((item, i) => {
            const expanded = open === i;
            return (
              <li key={item.headline} className="marketing-accordion-item">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    // aria-controls only while the panel is mounted (S15-9 —
                    // the GlobalNav convention)
                    aria-controls={expanded ? `marketing-acc-panel-${id}-${i}` : undefined}
                    id={`marketing-acc-row-${id}-${i}`}
                    className="marketing-accordion-row"
                    onClick={() => setOpen(expanded ? -1 : i)}
                  >
                    {item.headline}
                    <span aria-hidden="true" className="marketing-accordion-chevron">
                      {expanded ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                {expanded ? (
                  <div id={`marketing-acc-panel-${id}-${i}`} role="region" aria-labelledby={`marketing-acc-row-${id}-${i}`} className="marketing-accordion-panel">
                    {item.copy ? <p className="marketing-card-copy">{item.copy}</p> : null}
                    {item.ctas.map((cta) => (
                      <a key={cta.href} href={cta.href} className="link-cta">
                        {cta.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
});

/** The closing links directory — the reference's grouped, large-type
 * "Index" strip (F-21, live census 2026-12-01): a VISIBLE 48px h2 + three
 * h3-headed group columns of big 28px links, laid out by the measured
 * breakpoints (3 columns ≥1069px · group 1 full row + groups 2/3 side by
 * side at 735–1068px · stacked ≤734px — the variant classes carry the
 * measured per-page compact forms). */
export const MarketingDirectory = memo(function MarketingDirectory({
  section,
  id,
}: {
  section: Extract<MarketingSection, { kind: "directory" }>;
  id: number;
}) {
  const headingId = `marketing-directory-heading-${id}`;
  const variant = [
    section.pad === "compact" ? " marketing-directory-pad-compact" : "",
    section.gap === "compact" ? " marketing-directory-gap-compact" : "",
  ].join("");
  return (
    <section aria-labelledby={headingId} className={`marketing-directory${variant}`}>
      <div className="mx-auto max-w-[1260px] px-[22px]">
        <h2 id={headingId} className="marketing-directory-header">
          {section.heading}
        </h2>
        <div className="marketing-directory-groups">
          {section.groups.map((group, index) => (
            <div key={`${group.heading ?? "group"}-${index}`} className="marketing-directory-group">
              {group.heading ? <h3 className="marketing-directory-group-heading">{group.heading}</h3> : null}
              <ul role="list" className="marketing-directory-group-list">
                {group.links.map((link) => (
                  <li
                    key={`${link.label}-${link.href}`}
                    className={[
                      "marketing-directory-item",
                      link.big ? "marketing-directory-item-big" : "",
                      link.sep ? `marketing-directory-item-sep${link.sep === "tall" ? "-tall" : ""}` : "",
                    ].filter(Boolean).join(" ")}
                  >
                    <a href={link.href} className={`marketing-directory-link${link.big ? " marketing-directory-link-big" : ""}`}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

/** The vision page's hero-led statement sections: measured headline + copy
 * + CTAs (the reference's imagery drops, D1). The heading id derives from
 * the page-level section index — vision carries eight statements and a
 * constant id would collide (S14-1). */
export const StatementSection = memo(function StatementSection({
  section,
  id,
}: {
  section: Extract<MarketingSection, { kind: "statement" }>;
  id: number;
}) {
  return (
    <section
      // aria-labelledby only when the heading actually renders — a null
      // heading (the vision foundation statements) must not ship a dangling
      // idref (S15-9)
      aria-labelledby={section.heading ? `marketing-statement-heading-${id}` : undefined}
      className="marketing-section marketing-statement"
    >
      <div className="mx-auto max-w-[820px] px-[22px] text-center">
        {section.heading ? (
          <h2 id={`marketing-statement-heading-${id}`} className="marketing-statement-headline">
            {section.heading}
          </h2>
        ) : null}
        {section.paragraphs.map((para, i) => (
          <p key={i} className="marketing-statement-copy">
            {para}
          </p>
        ))}
        {section.ctas.length ? (
          <p className="marketing-tile-ctas marketing-statement-ctas">
            {section.ctas.map((cta) => (
              <a key={`${cta.label}-${cta.href}`} href={cta.href} className={cta.label === "Buy" ? "marketing-buy-pill" : "link-cta"}>
                {cta.label}
              </a>
            ))}
          </p>
        ) : null}
      </div>
    </section>
  );
});

/** Composes a marketing page's measured sections in order. */
export function MarketingPageSections({ page }: { page: MarketingPage }) {
  return (
    <>
      {page.sections.map((section, i) => {
        switch (section.kind) {
          case "lineup":
            return <LineupGallery key={i} id={i} section={section} />;
          case "valueprops":
            return <ValueProps key={i} id={i} section={section} />;
          case "cards":
            return <MarketingCards key={i} id={i} section={section} />;
          case "accordion":
            return <MarketingAccordion key={i} id={i} section={section} />;
          case "directory":
            return <MarketingDirectory key={i} id={i} section={section} />;
          case "statement":
            return <StatementSection key={i} id={i} section={section} />;
        }
      })}
    </>
  );
}
