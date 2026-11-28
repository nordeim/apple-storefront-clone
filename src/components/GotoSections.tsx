import { memo, useState } from "react";
import type {
  FinancingPage,
  GotoQuickAnswer,
  GotoValueCard,
  PersonalSetupPage,
  RefurbishedCard,
  RefurbishedPage,
  ShoppingHelpPage,
  TradeInPage,
} from "@/lib/goto-pages";
import { PageShell } from "@/components/PageShell";

/**
 * The goto marketing family's section renderers (session-15 D18) — the
 * reference's /sg/shop/{...} destinations. All interactive surfaces mount and
 * unmount via React state (the pinned Tailwind v4 contract — never a
 * JS-toggled display utility); component CSS lives in `@layer components` in
 * `src/index.css` so utilities keep winning the cascade.
 */

/* ---------------------------------- Trade In --------------------------------- */

const GotoHero = memo(function GotoHero({ headline, intro, footnote }: { headline: string; intro: string; footnote: string | null }) {
  return (
    <section className="goto-hero">
      <PageShell>
        <h1 className="goto-hero-headline">{headline}</h1>
        <p className="goto-hero-intro">{intro}</p>
        {footnote ? <p className="goto-footnote">{footnote}</p> : null}
      </PageShell>
    </section>
  );
});

const DeviceChips = memo(function DeviceChips({ heading, chips }: { heading: string; chips: readonly { label: string; href: string }[] }) {
  return (
    <section className="goto-section">
      <PageShell>
        <h2 className="goto-subhead">{heading}</h2>
        <ul role="list" className="m-0 grid list-none gap-3 p-0 tablet:grid-cols-3 wide:grid-cols-5">
          {chips.map((chip) => (
            <li key={chip.label}>
              <a href={chip.href} className="goto-device-chip">
                {chip.label}
              </a>
            </li>
          ))}
        </ul>
      </PageShell>
    </section>
  );
});

const Steps = memo(function Steps({ heading, intro, steps }: { heading: string; intro: string; steps: readonly { eyebrow: string; title: string; copy: string }[] }) {
  return (
    <section className="goto-section goto-plate">
      <PageShell>
        <h2 className="goto-section-head">{heading}</h2>
        <p className="goto-section-intro">{intro}</p>
        <ol className="m-0 grid list-none gap-8 p-0 tablet:grid-cols-3">
          {steps.map((step) => (
            <li key={step.eyebrow} className="goto-step">
              <p className="goto-step-eyebrow">{step.eyebrow}</p>
              <h3 className="goto-step-title">{step.title}</h3>
              <p className="goto-step-copy">{step.copy}</p>
            </li>
          ))}
        </ol>
      </PageShell>
    </section>
  );
});

const QuickAnswers = memo(function QuickAnswers({ heading, answers }: { heading: string; answers: readonly GotoQuickAnswer[] }) {
  return (
    <section className="goto-section">
      <PageShell>
        <h2 className="goto-section-head">{heading}</h2>
        <ul role="list" className="m-0 grid list-none gap-5 p-0 tablet:grid-cols-2 wide:grid-cols-3">
          {answers.map((answer) => (
            <li key={answer.question} className="goto-answer-card">
              <h3 className="goto-answer-question">{answer.question}</h3>
              <p className="goto-answer-copy">{answer.answer}</p>
            </li>
          ))}
        </ul>
      </PageShell>
    </section>
  );
});

const ValueCards = memo(function ValueCards({ heading, cards }: { heading: string; cards: readonly GotoValueCard[] }) {
  return (
    <section className="goto-section goto-plate">
      <PageShell>
        <h2 className="goto-section-head">{heading}</h2>
        <ul role="list" className="m-0 grid list-none gap-5 p-0 tablet:grid-cols-3">
          {cards.map((card, i) => (
            <li key={card.title ?? `card-${i}`} className="goto-value-card">
              {card.title ? <h3 className="goto-value-title">{card.title}</h3> : null}
              <p className="goto-value-copy">{card.copy}</p>
              {card.cta ? (
                <a href={card.cta.href} className="link-cta">
                  {card.cta.label}
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </PageShell>
    </section>
  );
});

const FaqAccordion = memo(function FaqAccordion({
  heading,
  chips,
  groups,
}: {
  heading: string;
  chips: readonly string[];
  groups: readonly { category: string; items: readonly { question: string; answer: string }[] }[];
}) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const visibleGroups = filter === "All" ? groups : groups.filter((g) => g.category === filter);
  return (
    <section className="goto-section" id="goto-faq">
      <PageShell>
        <h2 className="goto-section-head">{heading}</h2>
        <div role="tablist" aria-label="FAQ categories" className="marketing-tabs goto-faq-tabs">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              role="tab"
              aria-selected={chip === filter}
              className={`marketing-tab${chip === filter ? " marketing-tab-active" : ""}`}
              onClick={() => {
                setFilter(chip);
                setOpen(null);
              }}
            >
              {chip}
            </button>
          ))}
        </div>
        {visibleGroups.map((group) => (
          <div key={group.category} className="goto-faq-group">
            <h3 className="goto-faq-category">{group.category}</h3>
            <ul role="list" className="m-0 list-none p-0">
              {group.items.map((item) => {
                const expanded = open === item.question;
                return (
                  <li key={item.question} className="marketing-accordion-item">
                    <h4 className="m-0">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={expanded ? `goto-faq-panel-${item.question.length}-${group.items.indexOf(item)}` : undefined}
                        className="marketing-accordion-row goto-faq-row"
                        onClick={() => setOpen(expanded ? null : item.question)}
                      >
                        {item.question}
                        <span aria-hidden="true" className="marketing-accordion-chevron">
                          {expanded ? "−" : "+"}
                        </span>
                      </button>
                    </h4>
                    {expanded ? (
                      <div
                        id={`goto-faq-panel-${item.question.length}-${group.items.indexOf(item)}`}
                        role="region"
                        className="marketing-accordion-panel goto-faq-panel"
                      >
                        <p className="marketing-card-copy">{item.answer}</p>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </PageShell>
    </section>
  );
});

export const TradeInView = memo(function TradeInView({ page }: { page: TradeInPage }) {
  return (
    <>
      <GotoHero headline={page.headline} intro={page.intro} footnote={page.footnote} />
      <DeviceChips heading={page.deviceChipsHeading} chips={page.deviceChips} />
      <Steps heading={page.stepsHeading} intro={page.stepsIntro} steps={page.steps} />
      <QuickAnswers heading={page.quickAnswersHeading} answers={page.quickAnswers} />
      <ValueCards heading={page.valuesHeading} cards={page.values} />
      <FaqAccordion heading={page.faqHeading} chips={page.faqChips} groups={page.faqGroups} />
    </>
  );
});

/* --------------------------------- Financing --------------------------------- */

export const FinancingView = memo(function FinancingView({ page }: { page: FinancingPage }) {
  return (
    <>
      <GotoHero headline={page.headline} intro={page.intro} footnote={null} />
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-section-head">{page.banksHeading}</h2>
          <p className="goto-section-intro">{page.banksIntro}</p>
          <ul role="list" className="m-0 grid list-none gap-5 p-0 tablet:grid-cols-2 wide:grid-cols-3">
            {page.banks.map((bank) => (
              <li key={bank.name} className="goto-bank-card">
                <h3 className="goto-bank-name">{bank.name}</h3>
                <p className="goto-bank-offer">{bank.offer}</p>
                <p className="goto-bank-min">{bank.minSpend}</p>
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
      <section className="goto-section goto-plate">
        <PageShell>
          <h2 className="goto-section-head">{page.infoHeading}</h2>
          <ul role="list" className="goto-info-list">
            {page.infoBullets.map((bullet) => (
              <li key={bullet} className="goto-info-item">
                {bullet}
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-section-head">{page.readyHeading}</h2>
          <p className="goto-section-intro">{page.readyCopy}</p>
          <p className="goto-cta-row">
            {page.readyCtas.map((cta) => (
              <a key={cta.label} href={cta.href} className="goto-text-cta">
                {cta.label}
              </a>
            ))}
          </p>
        </PageShell>
      </section>
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-section-head">{page.helpHeading}</h2>
          <p className="goto-section-intro">
            {page.helpCopy} <a href={page.helpCta.href} className="link-cta">{page.helpCta.label}</a>
          </p>
        </PageShell>
      </section>
      <section className="goto-footnotes">
        <PageShell>
          {page.footnotes.map((footnote) => (
            <div key={footnote.marker} className="goto-footnote-block">
              <h3 className="goto-footnote-title">
                {footnote.marker} {footnote.title}
              </h3>
              <p className="goto-footnote-copy">{footnote.body}</p>
            </div>
          ))}
        </PageShell>
      </section>
    </>
  );
});

/* ------------------------------- Personal Setup ------------------------------- */

export const PersonalSetupView = memo(function PersonalSetupView({ page }: { page: PersonalSetupPage }) {
  const [active, setActive] = useState(0);
  const tab = page.tabs[active];
  if (!tab) return null;
  return (
    <>
      <section className="goto-hero">
        <PageShell>
          <h1 className="goto-hero-headline">{page.headline}</h1>
          <p className="goto-hero-intro">{page.intro}</p>
          <p className="goto-hero-explore">{page.exploreLabel}</p>
          <div role="tablist" aria-label="Session topics" className="marketing-tabs">
            {page.tabs.map((t, i) => (
              <button
                key={t.chip}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`marketing-tab${i === active ? " marketing-tab-active" : ""}`}
                onClick={() => setActive(i)}
              >
                {t.chip}
              </button>
            ))}
          </div>
        </PageShell>
      </section>
      <section className="goto-section goto-plate">
        <PageShell>
          <h2 className="goto-section-head">{tab.heading}</h2>
          <p className="goto-section-intro">{tab.intro}</p>
          <ul role="list" className="m-0 grid list-none gap-5 p-0 tablet:grid-cols-2 wide:grid-cols-3">
            {tab.topics.map((topic) => (
              <li key={topic.title} className="goto-topic-card">
                <h3 className="goto-topic-title">
                  {topic.title}
                  {topic.footnote ? <sup className="goto-topic-fn"> {topic.footnote}</sup> : null}
                </h3>
                <p className="goto-topic-copy">{topic.copy}</p>
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-section-head">{page.alreadyHeading}</h2>
          <p className="goto-section-intro">{page.alreadyCopy}</p>
          <p className="goto-cta-row">
            {page.alreadyCtas.map((cta) => (
              <a key={cta.label} href={cta.href} className="goto-text-cta">
                {cta.label}
              </a>
            ))}
          </p>
        </PageShell>
      </section>
      <section className="goto-section goto-plate">
        <PageShell>
          <h2 className="goto-section-head">{page.perksHeading}</h2>
          <p className="goto-section-intro">{page.perksCopy}</p>
          <ul role="list" className="m-0 grid list-none gap-3 p-0 tablet:grid-cols-3">
            {page.perkShopLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="goto-device-chip">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-section-head">{page.supportHeading}</h2>
          <p className="goto-section-intro">{page.supportSubhead}</p>
          <p className="goto-section-intro">
            {page.supportCopy} <a href={page.supportCta.href} className="link-cta">{page.supportCta.label}</a>
          </p>
        </PageShell>
      </section>
    </>
  );
});

/* ------------------------------- Shopping Help -------------------------------- */

export const ShoppingHelpView = memo(function ShoppingHelpView({ page }: { page: ShoppingHelpPage }) {
  return (
    <>
      <section className="goto-hero">
        <PageShell>
          <h1 className="goto-hero-headline">{page.headline}</h1>
          <p className="goto-hero-intro">{page.intro}</p>
        </PageShell>
      </section>
      <section className="goto-section goto-plate">
        <PageShell>
          <h2 className="goto-section-head">{page.helpHeading}</h2>
          <p className="goto-section-intro">{page.helpCopy}</p>
          <a href={page.helpCta.href} className="goto-pill-cta">
            {page.helpCta.label}
          </a>
        </PageShell>
      </section>
      <section className="goto-section">
        <PageShell>
          <ul role="list" className="m-0 grid list-none gap-x-8 gap-y-3 p-0 tablet:grid-cols-2 wide:grid-cols-3">
            {page.categories.map((category) => (
              <li key={category.label} className="m-0">
                <a href={category.href} className="marketing-directory-link">
                  {category.label}
                </a>
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
    </>
  );
});

/* --------------------------------- Refurbished -------------------------------- */

const FeaturedCard = memo(function FeaturedCard({ card }: { card: RefurbishedCard }) {
  return (
    <li className="marketing-tile goto-featured-card">
      <h3 className="marketing-tile-name">{card.name}</h3>
      <p className="marketing-tile-tagline">{card.tagline}</p>
      <p className="marketing-tile-price">{card.price}</p>
      <p className="marketing-tile-ctas">
        <a href={card.learnHref} className="link-cta">
          Learn more
        </a>
      </p>
    </li>
  );
});

export const RefurbishedView = memo(function RefurbishedView({ page }: { page: RefurbishedPage }) {
  return (
    <>
      <GotoHero headline={page.headline} intro={page.intro} footnote={null} />
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-subhead">{page.shopHeading}</h2>
          <ul role="list" className="m-0 grid list-none gap-3 p-0 tablet:grid-cols-3 wide:grid-cols-6">
            {page.shopChips.map((chip) => (
              <li key={chip.label}>
                <a href={chip.href} className="goto-device-chip">
                  {chip.label}
                </a>
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-section-head">{page.featuredHeading}</h2>
          <ul role="list" className="m-0 grid list-none gap-5 p-0 tablet:grid-cols-3">
            {page.featured.map((card) => (
              <FeaturedCard key={card.name} card={card} />
            ))}
          </ul>
        </PageShell>
      </section>
      <section className="goto-section goto-plate">
        <PageShell>
          <h2 className="goto-section-head">{page.whyHeading}</h2>
          <p className="goto-section-intro goto-why-headline">{page.whyHeadline}</p>
          <ul role="list" className="m-0 grid list-none gap-5 p-0 tablet:grid-cols-2">
            {page.whyCards.map((card, i) => (
              <li key={card.title ?? `why-${i}`} className="goto-value-card">
                {card.title ? <h3 className="goto-value-title">{card.title}</h3> : null}
                <p className="goto-value-copy">{card.copy}</p>
              </li>
            ))}
          </ul>
        </PageShell>
      </section>
      <section className="goto-section">
        <PageShell>
          <h2 className="goto-section-head">{page.holidayHeading}</h2>
          <p className="goto-section-intro">{page.holidayCopy}</p>
        </PageShell>
      </section>
      <section className="goto-section goto-plate">
        <PageShell>
          <h2 className="goto-section-head">{page.tradeInHeading}</h2>
          <p className="goto-section-intro">
            {page.tradeInCopy} <a href={page.tradeInCta.href} className="link-cta">{page.tradeInCta.label}</a>
          </p>
        </PageShell>
      </section>
    </>
  );
});
