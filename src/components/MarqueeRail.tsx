import { useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/browser";

/**
 * The shared marquee rail state machine (the session-18 L-3 extraction —
 * ServiceSections.tsx and EntertainmentSections.tsx carried two verbatim
 * copies that had to evolve together).
 *
 * The track is the reference's own seamless-loop shape: the card list
 * duplicated once, animated by a CSS keyframe whose duration scales with the
 * card count. Pausable by the button, on hover and on focus-within (the
 * superset affordance); the reduced-motion preference starts it paused.
 *
 * Under `prefers-reduced-motion: reduce` the Play button is a silent no-op by
 * design: the index.css reduce block kills the track's `animation` outright,
 * so un-pausing never restarts motion — the reduced-motion preference must
 * win over the user toggle.
 *
 * The aria-labels are passed by the callers verbatim (each family's own
 * naming convention — the entertainment rails name the service, the service
 * rails are positional; the e2e pins rely on both staying byte-equal).
 */
// Not memoized: React.memo's type strips generics, and the parents
// (ServiceRail / ServicePageRail) are themselves memoized with stable props.
export function MarqueeRail<T>({
  items,
  ariaPlay,
  ariaPause,
  renderCard,
  className = "entertainment-marquee",
}: {
  items: readonly T[];
  ariaPlay: string;
  ariaPause: string;
  renderCard: (item: T, index: number) => ReactNode;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [pausedByUser, setPausedByUser] = useState<boolean | null>(null);
  const paused = pausedByUser ?? reducedMotion;
  return (
    <div className={className} data-paused={paused ? "true" : "false"}>
      <button
        type="button"
        className="entertainment-marquee-toggle"
        aria-label={paused ? ariaPlay : ariaPause}
        onClick={() => setPausedByUser(!paused)}
      />
      <div className="entertainment-marquee-clip">
        <ul
          role="list"
          className="entertainment-marquee-track"
          style={{ animationDuration: `${items.length * 4}s` }}
        >
          {[...items, ...items].map((item, i) => renderCard(item, i))}
        </ul>
      </div>
    </div>
  );
}
