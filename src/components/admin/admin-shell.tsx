import Link from "next/link";
import type { ReactNode } from "react";
import { LayoutDashboard, UsersRound } from "lucide-react";
import { LogoutButton } from "@/components/admin/logout-button";

const navigation = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: UsersRound },
];

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="hidden border-r border-border bg-[#131313] px-5 py-7 lg:flex lg:flex-col">
        <Link href="/" className="px-3 text-lg font-bold tracking-tight">SKILL<span className="text-accent">FORGE</span></Link>
        <p className="mb-4 mt-10 px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Workspace</p>
        <nav aria-label="Admin navigation" className="space-y-1">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex min-h-11 items-center gap-3 rounded-control px-3 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-foreground">
              <Icon aria-hidden="true" className="size-4" />{label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto border-t border-border pt-5"><LogoutButton /></div>
      </aside>

      <div className="min-w-0">
        <header className="border-b border-border bg-[#131313] px-4 py-4 sm:px-7 lg:px-10">
          <div className="flex items-center justify-between gap-4 lg:hidden">
            <Link href="/" className="text-base font-bold tracking-tight">SKILL<span className="text-accent">FORGE</span></Link>
            <LogoutButton />
          </div>
          <nav aria-label="Admin navigation" className="mt-4 flex gap-2 lg:hidden">
            {navigation.map(({ href, label }) => <Link key={href} href={href} className="rounded-control border border-border px-3 py-2 text-sm text-muted hover:text-foreground">{label}</Link>)}
          </nav>
          <div className="hidden items-center justify-between lg:flex">
            <p className="text-sm text-muted">SkillForge administration</p>
            <p className="text-xs text-muted">Private workspace</p>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[88rem] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">{children}</main>
      </div>
    </div>
  );
}

export function ApplicationStatusBadge({ status }: { status: string }) {
  const tone = status === "Selected"
    ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
    : status === "Rejected"
      ? "border-rose-400/25 bg-rose-400/10 text-rose-300"
      : status === "Shortlisted"
        ? "border-accent/30 bg-accent/10 text-accent"
        : "border-border bg-white/5 text-muted";
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${tone}`}>{status}</span>;
}
