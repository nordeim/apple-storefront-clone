import { FinancingView, PersonalSetupView, RefurbishedView, ShoppingHelpView, TradeInView } from "@/components/GotoSections";
import { GOTO_PAGES, type GotoPageData } from "@/lib/goto-pages";
import type { GotoPageId } from "@/lib/router";

/** A goto marketing page (session-15 D18) — the reference's /sg/shop/{...}
 * family the footer and the flyouts link to. Each page renders its measured
 * section sequence; the models live in the tested `src/lib/goto-pages.ts`
 * seam and this component stays a thin dispatcher. */
export function GotoPage({ page: pageId }: { page: GotoPageId }) {
  const page: GotoPageData | undefined = GOTO_PAGES[pageId];
  if (!page) return null;
  switch (page.id) {
    case "trade-in":
      return <TradeInView page={page} />;
    case "financing":
      return <FinancingView page={page} />;
    case "personal-setup":
      return <PersonalSetupView page={page} />;
    case "shopping-help":
      return <ShoppingHelpView page={page} />;
    case "refurbished":
      return <RefurbishedView page={page} />;
  }
}
