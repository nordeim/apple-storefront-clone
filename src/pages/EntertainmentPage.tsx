import { EntertainmentSections } from "@/components/EntertainmentSections";

/** The reference's /sg/services/ page (session-16 D20) — the global nav's
 * Entertainment destination (the reference's /sg/entertainment/ redirects
 * there). The measured model: the statement hero, the Apple One banner, the
 * five service sections with their marquee rails, the Apple One section and
 * the legal footnotes (all content from the tested seam). */
export function EntertainmentPage() {
  return <EntertainmentSections />;
}
