import { memo, useState } from "react";
import { PageShell } from "./PageShell";
import { usePrefersReducedMotion } from "@/hooks/browser";
import {
  ENTERTAINMENT_PAGE,
  type EntertainmentService,
  type EntertainmentServiceCard,
} from "@/lib/entertainment-page";

/**
 * The /sg/services/ Entertainment family renderers (session-16 D20) — the
 * reference's per-service page: the 96px statement hero, the dark Apple One
 * banner, the five service sections with their auto-scrolling marquee rails
 * (each play/pausable, paused by default under prefers-reduced-motion), the
 * light Apple One section and the legal footnotes.
 *
 * D1: Apple's artwork is not copied — each marquee card carries the
 * reference's own measured inline artwork base colour plus the card's title
 * typography; the service brand marks render as original typographic marks.
 * The marquee is a CSS-keyframe track over the reference's own duplicated
 * card list (its DOM duplicates every rail for the seamless loop) — a
 * superset affordance pauses it on hover AND on keyboard focus-within (the
 * reference's cards carry tabindex="-1", unreachable by keyboard).
 */

/** One service's typographic brand mark (original art, D1 — the glyph only,
 * the visible name is the h2 itself, as on the reference). */
const ServiceMarkGlyph = memo(function ServiceMarkGlyph({ id }: { id: string }) {
  return <span aria-hidden="true" className="entertainment-mark-glyph" data-service={id} />;
});

/** A marquee rail: the card list duplicated once (the seamless loop), paused
 * by the button, on hover and on focus-within; the reduced-motion preference
 * starts it paused (the home gallery's convention). The clip wrapper carries
 * the overflow so the pause button can sit above the band (the reference's
 * own placement — inside the dark head region's bottom-right corner).
 *
 * Under `prefers-reduced-motion: reduce` the Play button is a silent no-op by
 * design: the index.css reduce block kills the track's `animation` outright,
 * so un-pausing never restarts motion — the reduced-motion preference must
 * win over the user toggle. */
const ServiceRail = memo(function ServiceRail({ service }: { service: EntertainmentService }) {
  const reducedMotion = usePrefersReducedMotion();
  const [pausedByUser, setPausedByUser] = useState<boolean | null>(null);
  const paused = pausedByUser ?? reducedMotion;
  return (
    <div className="entertainment-marquee" data-paused={paused ? "true" : "false"}>
      <button
        type="button"
        className="entertainment-marquee-toggle"
        aria-label={paused ? `Play ${service.name} gallery` : `Pause ${service.name} video and gallery`}
        onClick={() => setPausedByUser(!paused)}
      />
      <div className="entertainment-marquee-clip">
        <ul
          role="list"
          className="entertainment-marquee-track"
          style={{ animationDuration: `${service.cards.length * 4}s` }}
        >
          {[...service.cards, ...service.cards].map((card, i) => (
            <MarqueeCard key={`${card.href}-${i}`} card={card} cta={service.cardCta} />
          ))}
        </ul>
      </div>
    </div>
  );
});

const MarqueeCard = memo(function MarqueeCard({ card, cta }: { card: EntertainmentServiceCard; cta: string }) {
  return (
    <li className="entertainment-card">
      <a href={card.href}>
        <div className="entertainment-card-art" style={{ background: card.art }}>
          <span className="entertainment-card-cta">{cta}</span>
        </div>
        <p className="entertainment-card-title">{card.title}</p>
        <p className="entertainment-card-sub">{card.subtitle}</p>
      </a>
    </li>
  );
});

/** One service section: the measured anatomy — a dark promo head (mark +
 * h2 + h3 + CTAs) over a light marquee band (the reference's own layout:
 * rgb(0,0,0) top region, white rail band, dark-ink card copy). The podcasts
 * section is the reference's light variant (white head, dark ink, dark pill). */
const ServiceSection = memo(function ServiceSection({ service, id }: { service: EntertainmentService; id: number }) {
  const light = service.id === "apple-podcasts";
  return (
    <section
      className="entertainment-service"
      data-theme={light ? "light" : "dark"}
      aria-labelledby={`entertainment-service-${id}`}
    >
      <div className="entertainment-service-head">
        <div className="entertainment-service-head-inner">
        <ServiceMarkGlyph id={service.id} />
        <h2 id={`entertainment-service-${id}`} className="entertainment-service-name">
          {service.name}
        </h2>
        <h3 className="entertainment-service-subhead">
          {service.subhead}
          {service.subheadFootnote ? <sup className="entertainment-fn">{service.subheadFootnote}</sup> : null}
          {service.subheadAfter ?? null}
        </h3>
        <p className="entertainment-service-ctas">
          <a href={service.primaryCta.href} className={light ? "entertainment-pill entertainment-pill-dark" : "entertainment-pill"}>
            {service.primaryCta.label}
            {service.primaryCta.footnote ? <sup className="entertainment-fn">{service.primaryCta.footnote}</sup> : null}
          </a>
          <a href={service.learnCta.href} className={light ? "entertainment-learn-light" : "entertainment-pill-ghost"}>
            {service.learnCta.label}
          </a>
        </p>
        </div>
      </div>
      <ServiceRail service={service} />
    </section>
  );
});

/** The whole page family. */
export const EntertainmentSections = memo(function EntertainmentSections() {
  const page = ENTERTAINMENT_PAGE;
  return (
    <>
      <nav aria-label="Entertainment" className="entertainment-chapternav">
        <ul role="list" className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0">
          {page.chapternav.map((chip) => (
            <li key={chip.label} className="m-0 list-none">
              <a href={chip.href} className="entertainment-chip-dark">
                {chip.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <section className="entertainment-hero">
        <PageShell>
          <h1 className="entertainment-hero-headline">{page.h1}</h1>
          <p className="entertainment-hero-intro">{page.intro}</p>
        </PageShell>
      </section>
      <section className="entertainment-banner">
        <PageShell>
          <ul role="list" className="entertainment-banner-marks" aria-hidden="true">
            {page.services.map((s) => (
              <li key={s.id} data-service={s.id} />
            ))}
          </ul>
          <p className="entertainment-banner-copy">
            {page.banner.copy}
            <sup className="entertainment-fn">{page.banner.footnote}</sup>{" "}
            <a href={page.banner.cta.href}>{page.banner.cta.label}</a>
          </p>
        </PageShell>
      </section>
      {page.services.map((service, i) => (
        <ServiceSection key={service.id} service={service} id={i + 1} />
      ))}
      <section className="entertainment-one">
        <PageShell>
          <ul role="list" className="entertainment-one-marks" aria-hidden="true">
            {page.services.map((s) => (
              <li key={s.id} data-service={s.id} />
            ))}
          </ul>
          <h2 className="entertainment-one-heading">
            {page.appleOne.heading}
            <sup className="entertainment-fn">{page.appleOne.footnote}</sup>
          </h2>
          <p>
            <a href={page.appleOne.cta.href} className="entertainment-one-cta">
              {page.appleOne.cta.label}
            </a>
          </p>
        </PageShell>
      </section>
      <section className="entertainment-footnotes">
        <PageShell>
          <ul role="list" className="m-0 list-none p-0">
            {page.footnotes.map((f) => (
              <li key={f.marker} className="entertainment-footnote">
                {f.marker} {f.text}
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
    </>
  );
});
