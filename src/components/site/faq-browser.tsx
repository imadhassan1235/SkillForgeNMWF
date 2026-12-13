"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { PublicPageHero } from "@/components/site/public-page-hero";
import { PublicPageShell } from "@/components/site/public-page-shell";
import { faqCategories, faqs, type FaqCategory } from "@/data/faqs";

const allCategories = "All questions" as const;
type CategoryFilter = FaqCategory | typeof allCategories;

export function FaqBrowser() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(allCategories);
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const filteredFaqs = useMemo(
    () => faqs.filter((faq) => {
      const matchesCategory = activeCategory === allCategories || faq.category === activeCategory;
      const matchesQuery = !normalizedQuery || `${faq.question} ${faq.answer}`.toLocaleLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    }),
    [activeCategory, normalizedQuery],
  );

  const visibleCategories = faqCategories.filter((category) => filteredFaqs.some((faq) => faq.category === category));

  return (
    <PublicPageShell>
      <main>
        <PublicPageHero eyebrow="FREQUENTLY ASKED QUESTIONS" title="Clear answers before you get started." description="Browse by topic or search for a detail about eligibility, programs, learning, or completion." />
        <Section>
          <Container>
            <SectionHeading eyebrow="HELP CENTER" title="What would you like to know?" className="mb-7" />
            <label className="relative block max-w-2xl">
              <span className="sr-only">Search questions and answers</span>
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search topics, programs, pricing…"
                className="pl-12 pr-12"
              />
              {query && (
                <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-control text-muted transition-colors hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <X aria-hidden="true" className="size-4" />
                </button>
              )}
            </label>

            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter FAQs by category">
              {[allCategories, ...faqCategories].map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${activeCategory === category ? "border-accent bg-accent/10 text-accent" : "border-border bg-surface text-muted hover:text-foreground"}`}
                >
                  {category}
                </button>
              ))}
            </div>

            <p className="mt-6 text-sm text-muted" aria-live="polite">{filteredFaqs.length} {filteredFaqs.length === 1 ? "answer" : "answers"}</p>

            {visibleCategories.length > 0 ? (
              <div className="mt-3 space-y-10">
                {visibleCategories.map((category) => (
                  <section key={category} aria-labelledby={`faq-${category.replaceAll(" ", "-")}`}>
                    <h2 id={`faq-${category.replaceAll(" ", "-")}`} className="mb-4 text-xl font-semibold text-foreground">{category}</h2>
                    <div className="divide-y divide-border border-y border-border">
                      {filteredFaqs.filter((faq) => faq.category === category).map((faq) => (
                        <details key={faq.question} className="group py-5">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                            {faq.question}
                            <span aria-hidden="true" className="text-2xl font-normal text-accent transition-transform group-open:rotate-45">+</span>
                          </summary>
                          <p className="max-w-3xl pt-4 pr-8 text-base leading-7 text-muted">{faq.answer}</p>
                        </details>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-card border border-border bg-surface p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-foreground">No matching answers</h2>
                <p className="mt-2 text-base leading-7 text-muted">Try another search term or clear the category filter.</p>
                <button type="button" onClick={() => { setQuery(""); setActiveCategory(allCategories); }} className="mt-4 text-base font-semibold text-accent hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Clear filters</button>
              </div>
            )}
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}
