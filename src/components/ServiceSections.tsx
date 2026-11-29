import { memo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { usePrefersReducedMotion } from "@/hooks/browser";
import type { ServiceLink, ServicePageData, ServiceSection } from "@/lib/service-pages";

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

/** The hero: the 34px typographic mark + the statement h2 + the pills. The
 * dark theme (TV) ships the white pills; the light theme (Books) the blue. */
const ServiceHero = memo(function ServiceHero({ section }: { section: Extract<ServiceSection, { kind: "hero" }> }) {
  const light = section.theme === "light";
  return (
    <section className={`service-hero${light ? " service-hero-blue" : ""}`}>
      <PageShell>
        <h1 className="service-hero-mark">{section.h1}</h1>
        <h2 className="service-hero-statement">{section.statement}</h2>
        {section.intro ? (
          <p className="service-hero-intro">
            {section.intro.pre}
            <Footnote marker={section.intro.footnote} /> {section.intro.post}
          </p>
        ) : null}
        {section.ctas.length > 0 ? (
          <p className="service-hero-pills">
            {section.ctas.map((cta) => (
              <a key={cta.label} href={cta.href} className={light ? "service-pill-blue" : "service-pill"}>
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

/** One featured card: the art tile + badge + title + genre · tagline + CTA. */
const FeaturedCard = memo(function FeaturedCard({ card }: { card: Extract<ServiceSection, { kind: "featured" }>["cards"][number] }) {
  return (
    <li className="service-featured-card">
      <a href={card.href}>
        <div className="service-featured-art" style={{ background: card.art }}>
          {card.badge ? <span className="service-featured-badge">{card.badge}</span> : null}
          <span className="service-featured-cta">Stream now</span>
        </div>
        <p className="service-featured-title">{card.title}</p>
        <p className="service-featured-meta">
          {card.genre} · {card.tagline}
        </p>
      </a>
    </li>
  );
});

/** One marquee-rail card (the entertainment DOM contract: title + art tile). */
const ServiceRailCard = memo(function ServiceRailCard({ card }: { card: Extract<ServiceSection, { kind: "rail" }>["cards"][number] }) {
  return (
    <li className="entertainment-card service-rail-card">
      <a href={card.href}>
        <div className="entertainment-card-art service-rail-art" style={{ background: card.art }} />
        <p className="entertainment-card-title service-rail-title">{card.title}</p>
      </a>
    </li>
  );
});

/** The marquee rail: the entertainment seam's track/pause state machine,
 * verbatim (duplicated titles, hover/focus-within pause, reduced-motion
 * start-paused) — same DOM contracts, scoped `service-` extra classes. */
const ServicePageRail = memo(function ServicePageRail({ cards, id }: { cards: Extract<ServiceSection, { kind: "rail" }>["cards"]; id: number }) {
  const reducedMotion = usePrefersReducedMotion();
  const [pausedByUser, setPausedByUser] = useState<boolean | null>(null);
  const paused = pausedByUser ?? reducedMotion;
  return (
    <div className="entertainment-marquee service-rail" data-paused={paused ? "true" : "false"}>
      <button
        type="button"
        className="entertainment-marquee-toggle"
        aria-label={paused ? `Play gallery ${id}` : `Pause gallery ${id}`}
        onClick={() => setPausedByUser(!paused)}
      />
      <div className="entertainment-marquee-clip">
        <ul
          role="list"
          className="entertainment-marquee-track"
          style={{ animationDuration: `${cards.length * 4}s` }}
        >
          {[...cards, ...cards].map((card, i) => (
            <ServiceRailCard key={`${card.href}-${i}`} card={card} />
          ))}
        </ul>
      </div>
    </div>
  );
});

/** The black rails section: the featured family + both marquee rails. */
const ServiceRails = memo(function ServiceRails({ featured, rails }: { featured: Extract<ServiceSection, { kind: "featured" }>; rails: readonly Extract<ServiceSection, { kind: "rail" }>[] }) {
  return (
    <section className="service-rails" aria-label="Apple Originals">
      <PageShell>
        <ul role="list" className="m-0 grid list-none grid-cols-2 gap-6 p-0 tablet:grid-cols-3 desktop:grid-cols-4">
          {featured.cards.map((card) => (
            <FeaturedCard key={card.href} card={card} />
          ))}
        </ul>
      </PageShell>
      {rails.map((rail, i) => (
        <ServicePageRail key={rail.cta.href + i} cards={rail.cards} id={i + 1} />
      ))}
      <PageShell>
        <p className="m-0 text-center">
          <a href={rails[0]?.cta.href ?? "#"} className="service-rail-cta">
            {rails[0]?.cta.label}
          </a>
        </p>
      </PageShell>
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
          <ul role="list" className="m-0 mt-8 list-none p-0 text-center">
            {section.links.map((link) => (
              <li key={link.label + link.href} className="service-device-link">
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        ) : null}
      </PageShell>
    </section>
  );
});

/** The Books experience feature pair. */
const ServiceFeatures = memo(function ServiceFeatures({ section }: { section: Extract<ServiceSection, { kind: "features" }> }) {
  return (
    <section className="service-features">
      <PageShell>
        <h2 className="service-features-head">{section.heading}</h2>
        <div className="grid gap-10 tablet:grid-cols-2">
          {section.items.map((item) => (
            <div key={item.h3} className="service-feature">
              <h3 className="service-feature-head">{item.h3}</h3>
              <p className="service-feature-copy">{item.copy}</p>
            </div>
          ))}
        </div>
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

/** The whole page family — the measured section sequence. The featured
 * section renders with the marquee rails that follow it in the model (the
 * reference's one black rails section); the rail entries themselves are
 * consumed by that wrapper and render nothing on their own. */
export const ServiceSections = memo(function ServiceSections({ page }: { page: ServicePageData }) {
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
          case "featured":
            return (
              <ServiceRails
                key={`rails-${i}`}
                featured={section}
                rails={page.sections.filter(
                  (s): s is Extract<ServiceSection, { kind: "rail" }> => s.kind === "rail",
                )}
              />
            );
          case "rail":
            return null; // consumed by the featured wrapper above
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
        }
      })}
      <ServiceFootnotes footnotes={page.footnotes} />
    </>
  );
});
