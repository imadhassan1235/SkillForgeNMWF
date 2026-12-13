import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";

const publicNavItems = [
  { label: "Programs", href: "/programs" },
  { label: "About", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Experience", href: "/experience" },
];

export function PublicPageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav items={publicNavItems} action={{ label: "Apply", href: "/apply" }} />
      {children}
      <SiteFooter />
    </>
  );
}
