import { ServiceSections } from "@/components/ServiceSections";
import type { ServicePageId } from "@/lib/router";
import { SERVICE_PAGES } from "@/lib/service-pages";

/** A per-service marketing page (session-17 D21): the reference's
 * /sg/apple-tv/ and /sg/apple-books/ destinations — the measured section
 * sequence + footnotes, keyed on the id the router factory mints. */
export function ServicePage({ page }: { page: ServicePageId }) {
  return <ServiceSections page={SERVICE_PAGES[page]} />;
}
