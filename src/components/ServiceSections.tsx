import { memo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { MarqueeRail } from "@/components/MarqueeRail";
import type { ServiceLink, ServicePageData, ServiceSection, ServiceTextPart } from "@/lib/service-pages";

/**
 * The per-service page family's renderers (session-17 D21) — the measured
 * anatomy of the reference's /sg/apple-tv/ and /sg/apple-books/ pages: the
 * promo strip, the typographic hero, the statement band, the featured-card
 * family, the marquee rails, the device grid, the FAQ accordion, the
 * cross-sell pair, the partners band and the closing band.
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

/** The promo strip: the reference's small white band above the hero. */
const ServicePromo = memo(function ServicePromo({ section }: { section: Extract<ServiceSection, { kind: "promo" }> }) {
  return (
    <section className="service-promo">
      <p className="m-0">
        {section.copy}
        <Footnote marker={section.footnote} />{" "}
        <a href={section.cta.href}>{section.cta.label}</a>
      </p>
    </section>
  );
});

/** The hero: the 34px typographic mark + the statement h2 + the brand pill.
 * The dark theme (TV/Arcade/Podcasts) is the black band; the light theme
 * (Books) the white one. The pill is per-service (the model's `pill` field):
 * TV white, Books blue gradient, Arcade the Games red, Podcasts the
 * white pill with the Podcasts purple text. */
const ServiceHero = memo(function ServiceHero({ section }: { section: Extract<ServiceSection, { kind: "hero" }> }) {
  const light = section.theme === "light";
  const pillClass =
    section.pill === "blue"
      ? "service-pill-blue"
      : section.pill === "red"
        ? "service-pill-red"
        : section.pill === "purple"
          ? "service-pill-purple"
          : "service-pill";
  return (
    <section className={`service-hero${light ? " service-hero-blue" : ""}`}>
      <PageShell>
        <h1 className="service-hero-mark">{section.h1}</h1>
        <h2 className="service-hero-statement">{section.statement}</h2>
        {section.intro ? (
          <p className="service-hero-intro">
            <TextParts parts={section.intro} />
          </p>
        ) : null}
        {section.ctas.length > 0 ? (
          <p className="service-hero-pills">
            {section.ctas.map((cta) => (
              <a key={cta.label} href={cta.href} className={pillClass}>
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
        {section.items.map((item, i) => (
          <p key={item.copy} className="service-valueprop">
            {item.head ? <strong className="service-valueprop-head">{item.head}</strong> : null}
            {item.head ? <br /> : null}
            {item.copy}
            {item.footnote ? <Footnote marker={item.footnote} /> : null}
            {i < section.items.length - 1 ? <span aria-hidden="true" className="service-valueprop-gap" /> : null}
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
 * Podcasts' the artist subtitle + "Listen now"). */
const ServiceRailCard = memo(function ServiceRailCard({ card }: { card: Extract<ServiceSection, { kind: "rail" }>["cards"][number] }) {
  return (
    <li className="entertainment-card service-rail-card">
      <a href={card.href}>
        <div className="entertainment-card-art service-rail-art" style={{ background: card.art }} />
        {card.badge ? <p className="service-rail-badge">{card.badge}</p> : null}
        <p className="entertainment-card-title service-rail-title">{card.title}</p>
        {card.subtitle ? <p className="entertainment-card-sub service-rail-sub">{card.subtitle}</p> : null}
        {card.cta ? <p className="service-rail-cta-text">{card.cta}</p> : null}
      </a>
    </li>
  );
});

/** The marquee rail: the shared MarqueeRail state machine (the L-3
 * extraction) with this family's positional aria-labels, scoped `service-`
 * extra classes on the card. */
const ServicePageRail = memo(function ServicePageRail({ cards, id }: { cards: Extract<ServiceSection, { kind: "rail" }>["cards"]; id: number }) {
  return (
    <MarqueeRail
      items={cards}
      className="entertainment-marquee service-rail"
      ariaPlay={`Play gallery ${id}`}
      ariaPause={`Pause gallery ${id}`}
      renderCard={(card, i) => <ServiceRailCard key={`${card.href}-${i}`} card={card} />}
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
    <section className={`service-rails${light ? " service-rails-light" : ""}`} aria-label={featured.heading ?? "Apple Originals"}>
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
        <ServicePageRail key={rail.cards[0]?.href ?? `rail-${i}`} cards={rail.cards} id={i + 1} />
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
 * wrapper renders its own heading + intro (the I-2 fix made load-bearing —
 * the first rail of a group carries the head, the rest follow bare). */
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
      {rails.map((rail, i) => (
        <ServicePageRail key={rail.cards[0]?.href ?? `rail-${i}`} cards={rail.cards} id={i + 1} />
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

/** The device grid: heading + intro + the cells (divider + note aware). */
const ServiceDevices = memo(function ServiceDevices({ section }: { section: Extract<ServiceSection, { kind: "devices" }> }) {
  return (
    <section className="service-devices">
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
              <p className="service-feature-copy">{item.copy}</p>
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
    <section className="service-faq">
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
    <section className="service-partners">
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

/** The closing band: the reference's iCloud+ strip with the dark pill. */
const ServiceClosing = memo(function ServiceClosing({ section }: { section: Extract<ServiceSection, { kind: "closing" }> }) {
  return (
    <section className="service-closing">
      <PageShell>
        <h2 className="service-closing-head">
          {section.heading}
          <Footnote marker={section.footnote} />
        </h2>
        <p className="m-0">
          <a href={section.cta.href} className="service-closing-pill">
            {section.cta.label}
          </a>
        </p>
      </PageShell>
    </section>
  );
});

/** The footnotes block (the family's own markers list). */
const ServiceFootnotes = memo(function ServiceFootnotes({ footnotes }: { footnotes: ServicePageData["footnotes"] }) {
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
      </PageShell>
    </section>
  );
});

/** The whole page family — the measured section sequence. Featured sections
 * render with the marquee rails that FOLLOW them in the model (the grouped
 * rails section, TV/Arcade); a rail group with no preceding featured renders
 * standalone under its own heading (Podcasts — the I-2 fix made
 * load-bearing). The grouping walks the sequence once: consecutive rails
 * after a featured belong to it, every other run of rails is standalone. */
export const ServiceSections = memo(function ServiceSections({ page }: { page: ServicePageData }) {
  const railsAfterFeatured = new Set<number>();
  const standaloneRails = new Map<number, number[]>(); // first rail index -> rail indices
  let pendingFeatured = -1;
  let pendingStandalone: number[] = [];
  page.sections.forEach((section, i) => {
    if (section.kind === "featured") {
      pendingFeatured = i;
      pendingStandalone = [];
    } else if (section.kind === "rail") {
      if (pendingFeatured >= 0) railsAfterFeatured.add(i);
      else if (pendingStandalone.length === 0) pendingStandalone = [i];
      else pendingStandalone.push(i);
    } else {
      if (pendingStandalone.length > 0) standaloneRails.set(pendingStandalone[0], pendingStandalone);
      pendingStandalone = [];
      pendingFeatured = -1;
    }
  });
  if (pendingStandalone.length > 0) standaloneRails.set(pendingStandalone[0], pendingStandalone);

  return (
    <>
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
                  (s, j): s is Extract<ServiceSection, { kind: "rail" }> => s.kind === "rail" && railsAfterFeatured.has(j),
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
      <ServiceFootnotes footnotes={page.footnotes} />
    </>
  );
});
