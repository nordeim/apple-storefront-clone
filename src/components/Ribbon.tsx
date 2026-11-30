import { RIBBON } from "@/lib/home-content";

/**
 * F-16c (s36, live capture 2026-12-01): the (RED) Apple Pay donation ribbon —
 * the measured sentence (the reference's own NBSPs/U+2019s), the "*"
 * footnote marker and the "Shop" CTA. The reference's "*" is an in-page
 * anchor link (href="#footnote-asterisk-1"); the hash router owns this
 * clone's URL (trap #6 — a raw "#..." href would 404 the route), so the
 * marker is a same-page scroll control that jumps to the home footnotes
 * (id="home-footnotes" on the footer's legal-notes block) — the superset
 * behavior honoring both the reference's intent and the router contract.
 */
export function Ribbon() {
  return (
    <section className="ribbon" aria-label="Apple Pay donation">
      <div className="ribbon-inner">
        {RIBBON.sentence}
        <sup className="ribbon-footnote">
          <button
            type="button"
            aria-label="Footnote * symbol"
            onClick={() => document.getElementById("home-footnotes")?.scrollIntoView({ behavior: "smooth" })}
          >
            {RIBBON.footnoteMarker}
          </button>
        </sup>{" "}
        <a className="ribbon-link" href={RIBBON.shopHref} aria-label="Shop, Red">
          {RIBBON.shopLabel}
          {/* The bare span stays: it is the flex item the .ribbon-link gap
              spaces the chevron against (the s36 audit's L-3 dropped the
              dead `ribbon-chevron` class — no such rule ever shipped). */}
          <span aria-hidden="true">
            <Chevron />
          </span>
        </a>
      </div>
    </section>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 8 12" width="7" height="10" fill="none" aria-hidden="true">
      <path d="M1.5 1L6.5 6L1.5 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
