"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { useState, type AnchorHTMLAttributes, type KeyboardEvent } from "react";

export type SiteNavItem = {
  label: string;
  href: string;
};

const defaultItems: SiteNavItem[] = [
  { label: "Programs", href: "/#programs" },
  { label: "Tracks", href: "/#tracks" },
  { label: "About", href: "/#why-skillforge" },
  { label: "Contact", href: "/#contact" },
];

type SiteNavProps = {
  items?: SiteNavItem[];
  action?: { label: string; href: string };
};

function Brand({ className }: Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "className">) {
  return (
    <Link href="/" className={className} aria-label="SkillForge home">
      <span className="block text-lg font-bold tracking-[0.14em] text-foreground">SKILLFORGE</span>
      <span className="mt-0.5 block text-xs tracking-wide text-muted">Learn. Build. Experience.</span>
    </Link>
  );
}

export function SiteNav({ items = defaultItems, action }: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleMenuKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
      <Container className="flex min-h-20 items-center justify-between gap-6">
        <Brand className="shrink-0" />

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-medium text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          {action && (
            <Link
              href={action.href}
              className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {action.label}
            </Link>
          )}
        </div>

        <div className="relative md:hidden" onKeyDown={handleMenuKeyDown}>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center rounded-control border border-border text-foreground transition-colors hover:bg-surface focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
          <nav
            id="mobile-primary-navigation"
            aria-label="Mobile navigation"
            className={`${menuOpen ? "flex" : "hidden"} absolute right-0 top-14 w-[min(20rem,calc(100vw-2.5rem))] flex-col gap-1 rounded-card border border-border bg-surface p-3 shadow-card`}
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-control px-4 py-3 text-base font-medium text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            {action && (
              <Link
                href={action.href}
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex min-h-12 items-center justify-center rounded-control bg-accent px-5 font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                {action.label}
              </Link>
            )}
          </nav>
        </div>
      </Container>
    </header>
  );
}
