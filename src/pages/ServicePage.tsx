import { ServiceSections } from "@/components/ServiceSections";
import type { ServicePageId } from "@/lib/router";
import { SERVICE_PAGES } from "@/lib/service-pages";

/** A per-service marketing page (session-17 D21, grown since): the reference's
 * /sg/{service}/ destinations — the measured section sequence + footnotes,
 * keyed on the id the router factory mints. The dark-canvas pages (Music, D24)
 * wrap the family in the measured black page background — the reference's own
 * theme-dark body (rgb(0,0,0)) under its transparent sections. */
export function ServicePage({ page }: { page: ServicePageId }) {
  const data = SERVICE_PAGES[page];
  return (
    <div className={data.canvas === "dark" ? "service-page-dark" : undefined}>
      <ServiceSections page={data} />
    </div>
  );
}
