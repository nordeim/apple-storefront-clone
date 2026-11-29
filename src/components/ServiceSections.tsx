import { memo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { MarqueeRail } from "@/components/MarqueeRail";
import type { ServiceLink, ServiceLocalNav, ServicePageData, ServiceSection, ServiceTextPart } from "@/lib/service-pages";
import { routeHref } from "@/lib/router";

/**
 * The per-service page family's renderers (session-17 D21 through
 * session-20 D24) — the measured anatomy of the reference's /sg/apple-tv/,
 * /sg/apple-books/, /sg/apple-arcade/, /sg/apple-podcasts/,
 * /sg/apple-fitness-plus/ and /sg/apple-music/ pages: the promo strip, the
 * typographic hero, the statement band, the featured-card family, the
 * marquee rails, the trial-offer pricing band, the six-block text band, the
 * plan table, the device grid, the FAQ accordion, the cross-sell pair, the
 * partners band and the closing band, under the optional page-local nav.
 *
 * Conventions reused from the established families: the marquee rails keep
 * the entertainment seam's DOM contracts (`.entertainment-marquee` +
 * `data-paused` + the toggle aria-labels — the v4-safe mount/state pattern),
 * the FAQ reuses the goto accordion's `marketing-accordion-*` classes with
 * rows keyed on the question, and the pills reuse the family's 980px radius.
 * The TV rails' pause button is a silent no-op under prefers-reduced-motion
 * by design (the index.css reduce block kills the animation outright — the
 * same documented behavior as the entertainment seam's rails).
 */

const Footnote = memo(function Footnote({ marker }: { marker: string }) {
  return <sup className="service-fn">{marker}</sup>;
});

/** Running text with inline footnote markers (the parts array): strings
 * render verbatim, `{ footnote }` objects render as real <sup> markers. */
const TextParts = memo(function TextParts({ parts }: { parts: readonly ServiceTextPart[] }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : (
          <Footnote key={i} marker={part.footnote} />
        ),
      )}
    </>
  );
});

/** The promo strip: the reference's small band above the hero — Arcade's own
 * ink strip, the Fitness+ light ribbon with its rings figure. The footnote
 * and cta render only when the model carries them (the Fitness+ ribbon is
 * plain text). */
const ServiceRingsIcon = memo(function ServiceRingsIcon() {
  // the measured 34×34 figure (the S21-1 M-10 fix: the reference's ribbon icon)
  return (
    <svg className="service-promo-rings" viewBox="0 0 20 20" width={34} height={34} aria-hidden="true" focusable="false" fill="none">
      <circle cx="10" cy="10" r="8.4" stroke="#fa2496" strokeWidth="2.6" strokeDasharray="42 11" strokeLinecap="round" transform="rotate(-90 10 10)" />
      <circle cx="10" cy="10" r="5.6" stroke="#a9fa00" strokeWidth="2.6" strokeDasharray="29 7" strokeLinecap="round" transform="rotate(-90 10 10)" />
      <circle cx="10" cy="10" r="2.9" stroke="#00c8be" strokeWidth="2.6" strokeDasharray="14 5" strokeLinecap="round" transform="rotate(-90 10 10)" />
    </svg>
  );
});

const ServicePromo = memo(function ServicePromo({ section }: { section: Extract<ServiceSection, { kind: "promo" }> }) {
  const ink = section.theme === "ink";
  const light = section.theme === "light";
  const panel = section.variant === "panel";
  if (panel) {
    return (
      <section className="service-promo-panel">
        <PageShell>
          {section.eyebrow ? <p className="service-promo-eyebrow">{section.eyebrow}</p> : null}
          <p className="m-0 service-promo-copy">
            {section.lead ? <strong>{section.lead} </strong> : null}
            {section.copy}
            {section.footnote ? <Footnote marker={section.footnote} /> : null}
          </p>
        </PageShell>
      </section>
    );
  }
  return (
    <section className={`service-promo${ink ? " service-promo-ink" : ""}${light ? " service-promo-light" : ""}`}>
      <p className="m-0">
        {section.icon === "rings" ? <ServiceRingsIcon /> : null}
        {section.copy}
        {section.footnote ? <Footnote marker={section.footnote} /> : null}
        {section.cta ? (
          <>
            {" "}
            <a href={section.cta.href}>{section.cta.label}</a>
          </>
        ) : null}
      </p>
    </section>
  );
});

/** The hero: the 34px typographic mark + the statement h2 + the brand pill.
 * The dark theme (TV/Arcade) is the black band; the light theme (Books/
 * Podcasts) the white one; the ink theme (Fitness+) the measured #1d1d1f
 * canvas. The pill is per-service (the model's `pill` field): TV white, Books
 * blue gradient, Arcade the Games red, Podcasts the white pill with the
 * Podcasts purple text, Fitness+ the brand green on dark ink. */
const ServiceHero = memo(function ServiceHero({ section }: { section: Extract<ServiceSection, { kind: "hero" }> }) {
  const light = section.theme === "light";
  const ink = section.theme === "ink";
  const xl = section.statementScale === "xl";
  const pillClass =
    section.pill === "blue"
      ? "service-pill-blue"
      : section.pill === "red"
        ? "service-pill-red"
        : section.pill === "purple"
          ? "service-pill-purple"
          : section.pill === "green"
            ? "service-pill-green"
            : section.pill === "light"
              ? "service-pill-light"
              : "service-pill";
  return (
    <section id="service-hero" className={`service-hero${light ? " service-hero-blue" : ""}${ink ? " service-hero-ink" : ""}${xl ? " service-hero-xl" : ""}${section.markScale === "large" ? " service-hero-mark-large" : ""}`}>
      <PageShell>
        <h1 className="service-hero-mark">{section.h1}</h1>
        <h2 className="service-hero-statement">{section.statement}</h2>
        {section.subhead ? (
          <p className="service-hero-subhead">
            <TextParts parts={section.subhead} />
          </p>
        ) : null}
        {section.intro ? (
          <p className="service-hero-intro">
            <TextParts parts={section.intro} />
          </p>
        ) : null}
        {section.ctas.length > 0 ? (
          <p className="service-hero-pills">
            {section.ctas.map((cta) => (
              <a key={cta.label} href={cta.href} className={`${pillClass}${section.pillSize === "compact" ? " service-pill-compact" : ""}`}>
                {cta.label}
              </a>
            ))}
          </p>
        ) : null}
      </PageShell>
    </section>
  );
});

/** The five-statement band (the reference's centered light column). */
const ServiceStatements = memo(function ServiceStatements({ section }: { section: Extract<ServiceSection, { kind: "statements" }> }) {
  return (
    <section className="service-statements">
      <PageShell narrow>
        {section.items.map((item) => (
          <p key={item.copy} className="service-statement">
            {item.copy}
            {item.footnote ? <Footnote marker={item.footnote} /> : null}
          </p>
        ))}
      </PageShell>
    </section>
  );
});

/** The stacked value-props band (Arcade s1): full-width two-line statements —
 * the 51px red head line then the 51px dark continuation, per the measured
 * `<strong>`+`<br>` anatomy on the reference's light band. */
const ServiceValueProps = memo(function ServiceValueProps({ section }: { section: Extract<ServiceSection, { kind: "valueprops" }> }) {
  return (
    <section className="service-valueprops">
      <PageShell narrow>
        {section.items.map((item) => (
          <p key={item.copy} className="service-valueprop">
            {item.head ? <strong className="service-valueprop-head">{item.head}</strong> : null}
            {item.head ? <br /> : null}
            {item.copy}
            {item.footnote ? <Footnote marker={item.footnote} /> : null}
          </p>
        ))}
      </PageShell>
    </section>
  );
});

/** The dark feature band (Podcasts s2): repeated 51px h2 blocks with 21px
 * running copy + inline markers. The reference's device mocks are images
 * (D1 — text-only blocks, the Books experience precedent). */
const ServiceBand = memo(function ServiceBand({ section }: { section: Extract<ServiceSection, { kind: "band" }> }) {
  return (
    <section className="service-band">
      {section.items.map((item) => (
        <div key={item.h2} className="service-band-block">
          <PageShell narrow>
            <h2 className="service-band-head">{item.h2}</h2>
            <p className="service-band-copy">
              <TextParts parts={item.parts} />
            </p>
          </PageShell>
        </div>
      ))}
    </section>
  );
});

/** One featured card. The default (TV) shape: the 16:10 art tile + hover CTA +
 * title + genre · tagline. The wide shape (Arcade's games river): the
 * 1080×334 banner with the genre line, the title and the visible white
 * "Get started" pill over the art. */
const FeaturedCard = memo(function FeaturedCard({ card, wide }: { card: Extract<ServiceSection, { kind: "featured" }>["cards"][number]; wide: boolean }) {
  if (wide) {
    return (
      <li className="service-featured-card service-featured-wide">
        <a href={card.href}>
          <div className="service-featured-art" style={{ background: card.art }}>
            <p className="service-featured-genre">{card.genre}</p>
          </div>
          <div className="service-featured-wide-body">
            <h3 className="service-featured-title">{card.title}</h3>
            <span className="service-featured-pill">{card.ctaLabel}</span>
          </div>
        </a>
      </li>
    );
  }
  return (
    <li className="service-featured-card">
      <a href={card.href}>
        <div className="service-featured-art" style={{ background: card.art }}>
          {card.badge ? <span className="service-featured-badge">{card.badge}</span> : null}
          <span className="service-featured-cta">{card.ctaLabel}</span>
        </div>
        <p className="service-featured-title">{card.title}</p>
        {card.tagline ? <p className="service-featured-meta">{card.genre} · {card.tagline}</p> : <p className="service-featured-meta">{card.genre}</p>}
      </a>
    </li>
  );
});

/** One marquee-rail card (the entertainment DOM contract: art tile + title;
 * Arcade's cards carry the category badge + the "Get started" CTA text,
 * Podcasts' the artist subtitle + "Listen now"). Two Fitness+ classes:
 * activity tiles are not links (a plain tile renders — `href: null`), and
 * Instagram tiles are art-only (`title: null` — the link needs `aria`). */
const ServiceRailCard = memo(function ServiceRailCard({ card }: { card: Extract<ServiceSection, { kind: "rail" }>["cards"][number] }) {
  const content = (
    <>
      <div className="entertainment-card-art service-rail-art" style={{ background: card.art }} />
      {card.badge ? <p className="service-rail-badge">{card.badge}</p> : null}
      {card.title ? <p className="entertainment-card-title service-rail-title">{card.title}</p> : null}
      {card.subtitle ? <p className="entertainment-card-sub service-rail-sub">{card.subtitle}</p> : null}
      {card.cta ? <p className="service-rail-cta-text">{card.cta}</p> : null}
    </>
  );
  if (card.href === null) {
    return <li className="entertainment-card service-rail-card">{content}</li>;
  }
  return (
    <li className="entertainment-card service-rail-card">
      <a href={card.href} aria-label={card.title ? undefined : card.aria}>
        {content}
      </a>
    </li>
  );
});

/** The marquee rail: the shared MarqueeRail state machine (the L-3
 * extraction) with this family's positional aria-labels, scoped `service-`
 * extra classes on the card. Portrait rails (Podcasts' 195×244 cards) carry
 * the art-size variant class. */
const ServicePageRail = memo(function ServicePageRail({ cards, id, artSize }: { cards: Extract<ServiceSection, { kind: "rail" }>["cards"]; id: number; artSize: "landscape" | "portrait" }) {
  return (
    <MarqueeRail
      items={cards}
      className={`entertainment-marquee service-rail${artSize === "portrait" ? " service-rail-portrait" : ""}`}
      ariaPlay={`Play gallery ${id}`}
      ariaPause={`Pause gallery ${id}`}
      renderCard={(card, i) => <ServiceRailCard key={`${card.href ?? card.title ?? "tile"}-${i}`} card={card} />}
    />
  );
});

/** The rails section: TV's black featured band + marquee rails, or Arcade's
 * light games river (the wide banner + 3 category rails under its own head).
 * The CTA paragraph renders only when the rails carry one (the I-2 fix). */
const ServiceRails = memo(function ServiceRails({ featured, rails }: { featured: Extract<ServiceSection, { kind: "featured" }>; rails: readonly Extract<ServiceSection, { kind: "rail" }>[] }) {
  const cta = rails.find((rail) => rail.cta)?.cta;
  const light = featured.theme === "light";
  return (
    <section className={`service-rails${light ? " service-rails-light" : ""}`} aria-label={featured.heading ?? featured.aria ?? "Gallery"}>
      <PageShell>
        {featured.heading ? <h2 className="service-rails-head">{featured.heading}</h2> : null}
        {featured.intro ? (
          <p className="service-rails-intro">
            <TextParts parts={featured.intro} />
          </p>
        ) : null}
        <ul
          role="list"
          className={`m-0 grid list-none gap-6 p-0 ${featured.wide ? "grid-cols-1" : "grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4"}`}
        >
          {featured.cards.map((card) => (
            <FeaturedCard key={card.href} card={card} wide={featured.wide} />
          ))}
        </ul>
      </PageShell>
      {rails.map((rail, i) => (
        <ServicePageRail key={`rail-${i}`} cards={rail.cards} id={i + 1} artSize={rail.artSize ?? "landscape"} />
      ))}
      {cta ? (
        <PageShell>
          <p className="m-0 text-center">
            <a href={cta.href} className="service-rail-cta">
              {cta.label}
            </a>
          </p>
        </PageShell>
      ) : null}
    </section>
  );
});

/** The standalone rails band (Podcasts s1): a rail group WITHOUT a featured
 * wrapper renders its own heading + intro + optional cta pill (the measured
 * position: the Fitness+ follow pill sits above the rail) — the I-2 fix made
 * load-bearing: the first rail of a group carries the head, the rest follow
 * bare. The cta renders even when the first rail carries no heading (the
 * S20-1 L-7 fix — the cta lives on the group, not the head). */
const ServiceStandaloneRails = memo(function ServiceStandaloneRails({ rails }: { rails: readonly Extract<ServiceSection, { kind: "rail" }>[] }) {
  const head = rails[0];
  const light = head.theme === "light";
  const cta = rails.find((rail) => rail.cta)?.cta;
  return (
    <section className={`service-rails${light ? " service-rails-light" : ""}`} aria-label={head.heading ?? "Gallery"}>
      {head.heading ? (
        <PageShell>
          <h2 className="service-rails-head">{head.heading}</h2>
          {head.intro ? (
            <p className="service-rails-intro">
              <TextParts parts={head.intro} />
            </p>
          ) : null}
        </PageShell>
      ) : null}
      {cta ? (
        <PageShell>
          <p className="m-0 text-center">
            <a href={cta.href} className="service-rail-cta">
              {cta.label}
            </a>
          </p>
        </PageShell>
      ) : null}
      {rails.map((rail, i) => (
        <ServicePageRail key={`rail-${i}`} cards={rail.cards} id={i + 1} artSize={rail.artSize ?? "landscape"} />
      ))}
    </section>
  );
});

/** The Fitness+ hero-pricing band: the 28px/600 grey statements (strong
 * heads + tails) above the two-column trial tiles (21px/600 dark head,
 * 17px grey copy, the small green mini-pill). */
const ServicePricing = memo(function ServicePricing({ section }: { section: Extract<ServiceSection, { kind: "pricing" }> }) {
  const dark = section.theme === "dark";
  const scrollToPlans = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // the reference's "Compare plans" anchors to #plans on its own page; the
    // hash router owns the hash, so the pill scrolls to the plan table instead
    e.preventDefault();
    document.getElementById("service-plan-table")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className={`service-pricing${dark ? " service-pricing-dark" : ""}`}>
      <PageShell narrow>
        {section.heading ? (
          <div className={section.compare ? "service-pricing-band-head-row" : ""}>
            <h2 className="service-pricing-band-head">{section.heading}</h2>
            {section.compare ? (
              <a href={section.compare.href} className="service-pricing-compare" onClick={scrollToPlans}>
                {section.compare.label}
              </a>
            ) : null}
          </div>
        ) : null}
        {section.statements ? (
          <div className="service-pricing-statements">
            {section.statements.map((statement: readonly ServiceTextPart[], i: number) => (
              <p key={i} className="service-pricing-statement">
                <TextParts parts={statement} />
              </p>
            ))}
          </div>
        ) : null}
        <div className="grid gap-8 tablet:grid-cols-2">
          {section.tiles.map((tile) => (
            <div key={tile.head} className="service-pricing-tile">
              <h3 className="service-pricing-head">{tile.head}</h3>
              {tile.lead ? <p className="service-pricing-lead">{tile.lead}</p> : null}
              <p className="service-pricing-copy">
                <TextParts parts={tile.copyParts} />
              </p>
              <p className="m-0">
                <a href={tile.cta.href} className="service-pricing-pill">
                  {tile.cta.label}
                  {tile.cta.footnote ? <Footnote marker={tile.cta.footnote} /> : null}
                </a>
              </p>
            </div>
          ))}
        </div>
      </PageShell>
    </section>
  );
});

/** The six-block feature band (Music's cards family, D24): the eyebrow +
 * statement pairs with the footnote-marked copy + the measured inline
 * links (the reference's video panels + the 59-tile album parallax are
 * D1 imagery — the text blocks carry the band). */
const ServiceBlocks = memo(function ServiceBlocks({ section }: { section: Extract<ServiceSection, { kind: "blocks" }> }) {
  const dark = section.theme === "dark";
  return (
    <section className={`service-blocks${dark ? " service-blocks-dark" : ""}`}>
      <PageShell>
        {section.items.map((item) => (
          <div key={item.eyebrow} className={`service-block${item.theme === "light" ? " service-block-light" : ""}`}>
            <h3 className="service-block-eyebrow">{item.eyebrow}</h3>
            <h4 className="service-block-statement">{item.statement}</h4>
            <p className="service-block-copy">
              <TextParts parts={item.copy} />
            </p>
            {item.links.length > 0 ? (
              <p className="m-0">
                {item.links.map((link) => (
                  <a key={link.href} href={link.href} className="service-block-link">
                    {link.label}
                    {link.footnote ? <Footnote marker={link.footnote} /> : null}
                  </a>
                ))}
              </p>
            ) : null}
          </div>
        ))}
      </PageShell>
    </section>
  );
});

/** The plan-chips band (iCloud+'s "Find your fit." family, D25): the
 * measured 56px/700 head + the 24px/600 intro with its inline markers + the
 * five chips (the 28px/600 name + price, the 17px copy, the blue
 * Get-started pill). */
const ServicePlans = memo(function ServicePlans({ section }: { section: Extract<ServiceSection, { kind: "plans" }> }) {
  return (
    <section className="service-plans">
      <PageShell>
        <h2 className="service-plans-head">{section.heading}</h2>
        <p className="service-plans-intro">
          <TextParts parts={section.intro} />
        </p>
        <ul role="list" className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-10 p-0 desktop:grid-cols-5">
          {section.chips.map((chip) => (
            <li key={chip.name} className="service-plans-chip">
              <h3 className="service-plans-name">{chip.name}</h3>
              <p className="m-0">
                <span className="service-plans-price">{chip.price}</span>
              </p>
              <p className="service-plans-copy">{chip.copy}</p>
              <p className="m-0">
                <a href={chip.cta.href} className="service-plans-pill">
                  {chip.cta.label}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </PageShell>
    </section>
  );
});

/** The mosaic band (iCloud+'s four feature bands + the closing pair, D25):
 * the 80px/700 head + the bold-lead tiles — the reference's photo/video
 * tiles are D1 imagery, so the text carries the tile; the generated-email
 * lines and the Messages chat bubbles are the measured text art (decorative,
 * aria-hidden). */
const ServiceMosaic = memo(function ServiceMosaic({ section }: { section: Extract<ServiceSection, { kind: "mosaic" }> }) {
  const light = section.theme === "light";
  return (
    <section className={`service-mosaic${light ? " service-mosaic-light" : ""}`}>
      <PageShell>
        {section.heading ? <h2 className="service-mosaic-head">{section.heading}</h2> : null}
        {section.intro ? (
          // the reference's intro-copy div (b2 — the s22 M-4 restoration):
          // the bold-lead paragraph + its Visit link above the tiles
          <div className="service-mosaic-intro">
            <p className="service-mosaic-copy">
              <strong>{section.intro.lead} </strong>
              <TextParts parts={section.intro.copy} />
            </p>
            {section.intro.link ? (
              <a href={section.intro.link.href} className="service-mosaic-intro-link">
                {section.intro.link.label}
              </a>
            ) : null}
          </div>
        ) : null}
        <div className="service-mosaic-grid">
          {section.tiles.map((tile, idx) => (
            <div
              key={(tile.head ?? tile.lead) + idx}
              className={`service-mosaic-tile${tile.wide ? " service-mosaic-tile-wide" : ""}${tile.artTile ? ` service-mosaic-art-${tile.artTile}` : ""}`}
            >
              {tile.head ? <h3 className="service-mosaic-tile-head">{tile.head}</h3> : null}
              {tile.art?.kind === "emails" ? (
                <p className="service-mosaic-emails" aria-hidden="true">
                  {tile.art.lines.map((line) => (
                    <span key={line} className="service-mosaic-email-line">
                      Generated email: {line}
                    </span>
                  ))}
                </p>
              ) : null}
              {tile.lead || tile.copy.length > 0 ? (
                <p className="service-mosaic-copy">
                  {/* the measured Apple Invites marker rides INSIDE the strong
                      lead (the s22 M-3 restoration) */}
                  {tile.lead ? (
                    <strong>
                      {tile.lead}
                      {tile.leadFootnote ? <Footnote marker={tile.leadFootnote} /> : null}{" "}
                    </strong>
                  ) : null}
                  <TextParts parts={tile.copy} />
                </p>
              ) : null}
              {tile.art?.kind === "chat" ? (
                <p className="service-mosaic-chat" aria-hidden="true">
                  {tile.art.bubbles.map((bubble) => (
                    <span key={bubble.text} className={`service-mosaic-bubble${bubble.dark ? " service-mosaic-bubble-dark" : ""}`}>
                      Text message reading: {bubble.text}
                    </span>
                  ))}
                </p>
              ) : null}
              {tile.extra
                ? tile.extra.map((block) => (
                    <p key={block.lead} className="service-mosaic-copy">
                      <strong>{block.lead} </strong>
                      <TextParts parts={block.copy} />
                    </p>
                  ))
                : null}
              {tile.links && tile.links.length > 0 ? (
                <p className="m-0">
                  {tile.links.map((link) => (
                    <a key={link.href} href={link.href} className="service-mosaic-link">
                      {link.label}
                    </a>
                  ))}
                </p>
              ) : null}
              {tile.link ? (
                <p className="m-0">
                  <a href={tile.link.href} className="service-mosaic-tile-link">
                    {tile.link.label}
                  </a>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </PageShell>
    </section>
  );
});

/** The plan table (Music's "Choose the plan" family, D24): the 56px/600 head
 * + the lead statement + the three measured columns (name, price, feature
 * bullets, the footnote-marked trial pill). */
const ServicePlanTable = memo(function ServicePlanTable({ section }: { section: Extract<ServiceSection, { kind: "plantable" }> }) {
  return (
    <section id="service-plan-table" className="service-plantable">
      <PageShell>
        <h2 className={`service-plantable-head${section.headWeight === 700 ? " service-plantable-head-700" : ""}`}>{section.heading}</h2>
        <p className="service-plantable-lead">{section.lead}</p>
        {section.layout === "scroll" ? (
          // the reference's own scroll gallery (D25): six columns in a
          // horizontal row — a text-only scroller needs focus (the D14 rule)
          <div className="service-plans-scroll" role="region" aria-label="Storage plans" tabIndex={0}>
            {section.columns.map((col) => (
              <div key={col.name} className="service-plan-column">
                <h3 className="service-plan-name">{col.name}</h3>
                <p className="service-plan-price">{col.price}</p>
                <ul className="service-plan-bullets">
                  {col.bullets.map((bullet, b) => (
                    <li key={b}>
                      <TextParts parts={bullet} />
                    </li>
                  ))}
                </ul>
                {col.cta ? (
                  <p className="m-0">
                    <a href={col.cta.href} className="service-plan-pill">
                      {col.cta.label}
                      {col.cta.footnote ? <Footnote marker={col.cta.footnote} /> : null}
                    </a>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 tablet:grid-cols-3">
            {section.columns.map((col) => (
              <div key={col.name} className="service-plan-column">
                <h3 className="service-plan-name">{col.name}</h3>
                <p className="service-plan-price">{col.price}</p>
                <ul className="service-plan-bullets">
                  {col.bullets.map((bullet, b) => (
                    <li key={b}>
                      <TextParts parts={bullet} />
                    </li>
                  ))}
                </ul>
                {col.cta ? (
                  <p className="m-0">
                    <a href={col.cta.href} className="service-plan-pill">
                      {col.cta.label}
                      {col.cta.footnote ? <Footnote marker={col.cta.footnote} /> : null}
                    </a>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </PageShell>
    </section>
  );
});

/** The device grid: heading + intro + the cells (divider + note aware). */
const ServiceDevices = memo(function ServiceDevices({ section }: { section: Extract<ServiceSection, { kind: "devices" }> }) {
  return (
    <section className={`service-devices${section.theme === "dark" ? " service-devices-dark" : ""}`}>
      <PageShell>
        <h2 className="service-devices-head">{section.heading}</h2>
        {section.intro ? <p className="service-devices-intro">{section.intro}</p> : null}
        <ul role="list" className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-10 p-0 tablet:grid-cols-3 desktop:grid-cols-4">
          {section.devices.map((device) => (
            <li key={device.name} className="service-device">
              {device.divider ? (
                <p className="service-device-divider">
                  {device.divider.copy}
                  <Footnote marker={device.divider.footnote} />
                </p>
              ) : null}
              <span aria-hidden="true" className="service-device-mark" />
              <h3 className="service-device-name">{device.name}</h3>
              {device.note ? <p className="service-device-note">{device.note}</p> : null}
              {device.link ? (
                <p className="service-device-store-link">
                  <a href={device.link.href}>{device.link.label}</a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        {section.links.length > 0 ? (
          <>
            {section.linksHead ? <h3 className="service-device-links-head">{section.linksHead}</h3> : null}
            <ul role="list" className="m-0 mt-8 list-none p-0 text-center">
              {section.links.map((link) => (
                <li key={link.label + link.href} className="service-device-link">
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </PageShell>
    </section>
  );
});

/** The feature-pair family: Books' light experience pair, or Arcade's dark
 * Games-app band (the 90px head, the 24px intro, the 3-column inline-strong
 * bullets, the external Learn-more pill). */
const ServiceFeatures = memo(function ServiceFeatures({ section }: { section: Extract<ServiceSection, { kind: "features" }> }) {
  const dark = section.theme === "dark";
  return (
    <section className={`service-features${dark ? " service-features-dark" : ""}`}>
      <PageShell>
        <h2 className="service-features-head">{section.heading}</h2>
        {section.intro ? (
          <p className="service-features-intro">
            <TextParts parts={section.intro} />
          </p>
        ) : null}
        <div className={`grid gap-10 ${dark ? "tablet:grid-cols-3" : "tablet:grid-cols-2"}`}>
          {section.items.map((item) => (
            <div key={item.h3} className="service-feature">
              <h3 className="service-feature-head">{item.h3}</h3>
              <p className="service-feature-copy">
                <TextParts parts={item.parts} />
              </p>
            </div>
          ))}
        </div>
        {section.cta ? (
          <p className="m-0 mt-10 text-center">
            <a href={section.cta.href} className="service-features-cta-pill">
              {section.cta.label}
            </a>
          </p>
        ) : null}
      </PageShell>
    </section>
  );
});

/** The FAQ accordion: the goto pattern (mount/unmount via React state, rows
 * keyed on the question — unique per page, verified in the captures) without
 * the filter chips (the service pages' reference carries none). */
const ServiceFaq = memo(function ServiceFaq({ section }: { section: Extract<ServiceSection, { kind: "faq" }> }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className={`service-faq${section.theme === "dark" ? " service-faq-dark" : ""}`}>
      <PageShell>
        <h2 className="service-faq-head">{section.heading}</h2>
        <ul role="list" className="m-0 list-none p-0">
          {section.rows.map((row) => {
            const expanded = open === row.q;
            const panelId = `service-faq-panel-${row.q}`.replace(/\s+/g, "-");
            return (
              <li key={row.q} className="marketing-accordion-item">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={expanded ? panelId : undefined}
                    className="marketing-accordion-row service-faq-row"
                    onClick={() => setOpen(expanded ? null : row.q)}
                  >
                    {row.q}
                    <span aria-hidden="true" className="marketing-accordion-chevron">
                      {expanded ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                {expanded ? (
                  <div id={panelId} role="region" className="marketing-accordion-panel service-faq-panel">
                    <p className="marketing-card-copy">
                      {row.a}
                      {row.footnote ? <Footnote marker={row.footnote} /> : null}
                    </p>
                    {/* the measured step list under the answer (iCloud+'s Arcade
                        row — the s22 M-5 restoration) */}
                    {row.steps ? (
                      <ul className="service-faq-steps">
                        {row.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    ) : null}
                    {row.ctas.length > 0 ? (
                      <p className="m-0">
                        {row.ctas.map((cta: ServiceLink) => (
                          <a key={cta.label + cta.href} href={cta.href} className="service-faq-link">
                            {cta.label}
                          </a>
                        ))}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </PageShell>
    </section>
  );
});

/** The TV cross-sell pair. */
const ServiceCrossSell = memo(function ServiceCrossSell({ section }: { section: Extract<ServiceSection, { kind: "crosssell" }> }) {
  return (
    <section className="service-crosssell">
      <PageShell>
        <div className="grid gap-6 tablet:grid-cols-2">
          {section.cards.map((card) => (
            <div key={card.h3} className="service-crosssell-card">
              <h3 className="service-crosssell-head">{card.h3}</h3>
              <p className="service-crosssell-copy">{card.copy}</p>
              <p className="m-0">
                {card.buy ? (
                  <a href={card.buy.href} className="service-buy-pill">
                    {card.buy.label}
                  </a>
                ) : null}
                <a href={card.learn.href} className="service-learn-link">
                  {card.learn.label}
                </a>
              </p>
            </div>
          ))}
        </div>
      </PageShell>
    </section>
  );
});

/** The Books partners band. */
const ServicePartners = memo(function ServicePartners({ section }: { section: Extract<ServiceSection, { kind: "partners" }> }) {
  return (
    <section className={`service-partners${section.theme === "dark" ? " service-partners-dark" : ""}`}>
      <PageShell>
        <h2 className="service-partners-head">{section.heading}</h2>
        <p className="service-partners-intro">{section.intro}</p>
        <ul role="list" className="m-0 list-none p-0">
          {section.partners.map((partner) => (
            <li key={partner.href} className="service-partner">
              <a href={partner.href}>{partner.label}</a>
            </li>
          ))}
        </ul>
      </PageShell>
    </section>
  );
});

/** The closing band: the reference's cross-sell strip with the dark pill.
 * The Fitness+ closing carries the Apple Music wordmark line above its
 * heading, the footnote marker inside the pill and a secondary outlined
 * capsule beside it; the TV/Arcade closings keep the marker on the heading
 * (the S20-1 M-3/M-4/F-1/L-8 measured family). */
const ServiceClosing = memo(function ServiceClosing({ section }: { section: Extract<ServiceSection, { kind: "closing" }> }) {
  const compact = section.scale === "compact";
  const markerOnCta = section.footnoteOn === "cta";
  return (
    <section className={`service-closing${compact ? " service-closing-compact" : ""}`}>
      <PageShell>
        {section.mark ? <p className="service-closing-mark">{section.mark}</p> : null}
        <h2 className="service-closing-head">
          {section.heading}
          {markerOnCta ? null : <Footnote marker={section.footnote} />}
        </h2>
        <p className="m-0">
          <a href={section.cta.href} className={`service-closing-pill${section.pillSize === "small" ? " service-closing-pill-sm" : ""}`}>
            {section.cta.label}
            {markerOnCta ? <Footnote marker={section.footnote} /> : null}
          </a>
          {section.link ? (
            <a href={section.link.href} className="service-closing-link">
              {section.link.label}
            </a>
          ) : null}
        </p>
      </PageShell>
    </section>
  );
});

/** The footnotes block (the family's own markers list + the unmarked
 * song-credit lines under them, S21-1 M-2). */
const ServiceFootnotes = memo(function ServiceFootnotes({ footnotes, credits }: { footnotes: ServicePageData["footnotes"]; credits?: ServicePageData["credits"] }) {
  return (
    <section className="service-footnotes">
      <PageShell>
        <ul role="list" className="m-0 list-none p-0">
          {footnotes.map((f) => (
            <li key={f.marker} className="service-footnote">
              {f.marker} {f.text}
            </li>
          ))}
        </ul>
        {credits && credits.length > 0 ? (
          <ul role="list" className="m-0 list-none p-0">
            {credits.map((credit) => (
              <li key={credit} className="service-footnote service-footnote-credit">
                {credit}
              </li>
            ))}
          </ul>
        ) : null}
      </PageShell>
    </section>
  );
});

/** The page-local nav below the globalnav (the reference's ac-localnav —
 * the S20-1 M-2 fix): the small wordmark at the container's left edge
 * routing to the page's own service route, the 12px brand pill at the
 * right edge, sticky below the clone's globalnav with the near-white
 * scrim the reference paints in its sticking state. */
const ServiceLocalNav = memo(function ServiceLocalNav({ page, localnav }: { page: ServicePageData; localnav: ServiceLocalNav }) {
  // the measured in-page anchor (Arcade's #section-tryitfree) adapted per the
  // compare-link pattern: a valid route href + an intercepted scroll to the
  // hero band (F-3) — the hash router owns the hash either way
  // the captured const keeps its narrowing inside the closure (the s23 L-3
  // cleanup — the `as string` cast bypassed narrowing for no gain)
  const scrollTarget = localnav.scrollTarget;
  const scrollToTarget = scrollTarget
    ? (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth" });
      }
    : undefined;
  const pillClass =
    localnav.pill === "green"
      ? " service-ln-pill-green"
      : localnav.pill === "neutral"
        ? " service-ln-pill-neutral"
        : localnav.pill === "blue"
          ? " service-ln-pill-blue"
          : localnav.pill === "white"
            ? " service-ln-pill-white"
            : localnav.pill === "orange"
              ? " service-ln-pill-orange"
              : localnav.pill === "red"
                ? " service-ln-pill-red"
                : localnav.pill === "purple"
                  ? " service-ln-pill-purple"
                  : "";
  return (
    <nav className={`service-localnav${localnav.theme === "dark" ? " service-localnav-dark" : ""}`} aria-label="Local">
      <div className="service-localnav-shell">
        <a className="service-localnav-title" href={routeHref.service(page.id)}>
          {localnav.wordmark}
        </a>
        <a className={`service-localnav-cta${pillClass}`} href={localnav.cta.href} onClick={scrollToTarget}>
          {localnav.cta.label}
        </a>
      </div>
    </nav>
  );
});

/** The whole page family — the measured section sequence. Featured sections
 * render with the marquee rails that FOLLOW them in the model (the grouped
 * rails section, TV/Arcade); a rail group with no preceding featured renders
 * standalone under its own heading (Podcasts — the I-2 fix made
 * load-bearing). The grouping walks the sequence once: consecutive rails
 * after a featured belong to it (bounded at the next featured — the M-4 fix),
 * every other run of rails is standalone (flushed before a featured consumes
 * the walk — the M-4 fix). The optional localnav (the S20-1 M-2 fix) renders
 * above the sections, below the globalnav. */
export const ServiceSections = memo(function ServiceSections({ page }: { page: ServicePageData }) {
  // featured section index -> its following rail indices (bounded at the next featured)
  const railsForFeatured = new Map<number, number[]>();
  // first rail index -> the standalone run's rail indices
  const standaloneRails = new Map<number, number[]>();
  let pendingFeatured = -1;
  let pendingStandalone: number[] = [];
  const flushStandalone = () => {
    if (pendingStandalone.length > 0) {
      standaloneRails.set(pendingStandalone[0], pendingStandalone);
      pendingStandalone = [];
    }
  };
  page.sections.forEach((section, i) => {
    if (section.kind === "featured") {
      // a leading standalone run renders before this featured consumes the walk
      flushStandalone();
      pendingFeatured = i;
    } else if (section.kind === "rail") {
      // a rail that carries its own heading opens a NEW band: the headed rail
      // starts a fresh standalone group (Fitness+ models three consecutive
      // rail bands — metrics, activities, instagram — with nothing between
      // them; the heading is the only band boundary).
      if (section.heading !== null) {
        flushStandalone();
        pendingFeatured = -1;
      }
      if (pendingFeatured >= 0) {
        const list = railsForFeatured.get(pendingFeatured) ?? [];
        list.push(i);
        railsForFeatured.set(pendingFeatured, list);
      } else if (pendingStandalone.length === 0) {
        pendingStandalone = [i];
      } else {
        pendingStandalone.push(i);
      }
    } else {
      flushStandalone();
      pendingFeatured = -1;
    }
  });
  flushStandalone();

  return (
    <>
      {page.localnav ? <ServiceLocalNav page={page} localnav={page.localnav} /> : null}
      {page.sections.map((section, i) => {
        switch (section.kind) {
          case "promo":
            return <ServicePromo key={`promo-${i}`} section={section} />;
          case "hero":
            return <ServiceHero key={`hero-${i}`} section={section} />;
          case "statements":
            return <ServiceStatements key={`statements-${i}`} section={section} />;
          case "valueprops":
            return <ServiceValueProps key={`valueprops-${i}`} section={section} />;
          case "band":
            return <ServiceBand key={`band-${i}`} section={section} />;
          case "featured":
            return (
              <ServiceRails
                key={`rails-${i}`}
                featured={section}
                rails={page.sections.filter(
                  (s, j): s is Extract<ServiceSection, { kind: "rail" }> => s.kind === "rail" && (railsForFeatured.get(i) ?? []).includes(j),
                )}
              />
            );
          case "rail":
            // consumed by the featured wrapper; a standalone group renders at its first rail
            return standaloneRails.get(i) ? (
              <ServiceStandaloneRails
                key={`standalone-${i}`}
                rails={page.sections.filter(
                  (s, j): s is Extract<ServiceSection, { kind: "rail" }> => s.kind === "rail" && (standaloneRails.get(i) ?? []).includes(j),
                )}
              />
            ) : null;
          case "pricing":
            return <ServicePricing key={`pricing-${i}`} section={section} />;
          case "blocks":
            return <ServiceBlocks key={`blocks-${i}`} section={section} />;
          case "plantable":
            return <ServicePlanTable key={`plantable-${i}`} section={section} />;
          case "plans":
            return <ServicePlans key={`plans-${i}`} section={section} />;
          case "mosaic":
            return <ServiceMosaic key={`mosaic-${i}`} section={section} />;
          case "devices":
            return <ServiceDevices key={`devices-${i}`} section={section} />;
          case "features":
            return <ServiceFeatures key={`features-${i}`} section={section} />;
          case "faq":
            return <ServiceFaq key={`faq-${i}`} section={section} />;
          case "crosssell":
            return <ServiceCrossSell key={`crosssell-${i}`} section={section} />;
          case "partners":
            return <ServicePartners key={`partners-${i}`} section={section} />;
          case "closing":
            return <ServiceClosing key={`closing-${i}`} section={section} />;
          default: {
            // the I-1 compile-time exhaustiveness guard: a new section kind
            // added to the model without a renderer branch fails HERE at
            // typecheck instead of rendering nothing silently.
            const _exhaustive: never = section;
            return _exhaustive;
          }
        }
      })}
      <ServiceFootnotes footnotes={page.footnotes} credits={page.credits} />
    </>
  );
});
